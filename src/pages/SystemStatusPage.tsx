import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Activity, Gauge, AlertTriangle, CheckCircle, XCircle, RefreshCw,
  Cpu, Wifi, Monitor, HardDrive, Play, Square, Bug, Zap, Clock, FileCheck, Shield, Server
} from 'lucide-react';
import Header from '../components/Header';
import {
  validateArticle, validateCourseUnit, validateVocabulary,
  checkForEncodingIssues, validateAllDataFiles, isValidUTF8,
} from '../services/quality/contentQualityGuard';
import { sanitizeContent } from '../services/security/sanitize';
import {
  initWebVitals, getAllMetrics, getVitalsSummary,
  type WebVitalMetric,
} from '../services/perf/webVitals';
import {
  startObserving, stopObserving, getLongTaskStats, resetStats, isObservingTasks,
} from '../services/perf/longTaskObserver';
import { captureException, captureMessage } from '../services/error/sentryService';
import { createClient, type ApiClient } from '../services/api/client';
import { calculateDelay, type RetryOptions } from '../services/api/middleware/retry';
import { useVisibilityChange } from '../hooks/useVisibilityChange';

const API_TIMEOUT = 5000;
const API_RETRIES = 1;
const RETRY_POLICY: RetryOptions = {
  maxRetries: 3,
  baseDelay: 1000,
  maxDelay: 30000,
  retryOn: [429, 500, 502, 503, 504],
  jitter: true,
};
const RETRY_DELAYS = [0, 1, 2].map(attempt => calculateDelay(attempt, { ...RETRY_POLICY, jitter: false }));

type ApiCacheStats = ReturnType<ApiClient['cache']['getStats']>;

const formatDelay = (ms: number): string => (ms >= 1000 ? `${(ms / 1000).toFixed(1)}s` : `${ms}ms`);

const ratingColor = (rating: WebVitalMetric['rating']): string => {
  if (rating === 'good') return 'text-green-600 bg-green-50 dark:bg-green-900/30 dark:text-green-400';
  if (rating === 'needs-improvement') return 'text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-400';
  return 'text-red-600 bg-red-50 dark:bg-red-900/30 dark:text-red-400';
};

const ratingIcon = (rating: WebVitalMetric['rating']) => {
  if (rating === 'good') return <CheckCircle className="w-4 h-4" />;
  if (rating === 'needs-improvement') return <AlertTriangle className="w-4 h-4" />;
  return <XCircle className="w-4 h-4" />;
};

const VITAL_LABELS: Record<string, { label: string; desc: string; unit: string }> = {
  LCP: { label: 'LCP 最大内容绘制', desc: '页面主要内容加载时间', unit: 'ms' },
  FID: { label: 'FID 首次输入延迟', desc: '首次交互响应时间', unit: 'ms' },
  CLS: { label: 'CLS 布局偏移', desc: '视觉稳定性指标', unit: '' },
  FCP: { label: 'FCP 首次内容绘制', desc: '首次渲染时间', unit: 'ms' },
  TTFB: { label: 'TTFB 首字节时间', desc: '服务器响应速度', unit: 'ms' },
};

const conditionLabel = (metric: WebVitalMetric): string => {
  const names = metric.name.toLowerCase();
  const v = metric.value;
  if (names === 'lcp') return v <= 2500 ? '优 (≤2.5s)' : v <= 4000 ? '待改善 (≤4s)' : '差 (>4s)';
  if (names === 'fid') return v <= 100 ? '优 (≤100ms)' : v <= 300 ? '待改善 (≤300ms)' : '差 (>300ms)';
  if (names === 'cls') return v <= 0.1 ? '优 (≤0.1)' : v <= 0.25 ? '待改善 (≤0.25)' : '差 (>0.25)';
  if (names === 'fcp') return v <= 1800 ? '优 (≤1.8s)' : v <= 3000 ? '待改善 (≤3s)' : '差 (>3s)';
  if (names === 'ttfb') return v <= 800 ? '优 (≤800ms)' : v <= 1800 ? '待改善 (≤1.8s)' : '差 (>1.8s)';
  return '';
};

const SystemStatusPage: React.FC = () => {
  const [metrics, setMetrics] = useState<WebVitalMetric[]>([]);
  const [summary, setSummary] = useState<ReturnType<typeof getVitalsSummary> | null>(null);
  const [observing, setObserving] = useState(false);
  const [taskStats, setTaskStats] = useState<ReturnType<typeof getLongTaskStats> | null>(null);
  const [tests, setTests] = useState<string[]>([]);
  const [online, setOnline] = useState(navigator.onLine);
  const { isVisible } = useVisibilityChange();

  const [qualityResult, setQualityResult] = useState<{
    ranAt: string;
    passed: number;
    failed: number;
    errors: string[];
  } | null>(null);
  const [qualityRunning, setQualityRunning] = useState(false);
  const [xssInput, setXssInput] = useState(
    `<script>alert('XSS')</script><img src="x" onerror="alert('XSS')"><b>安全内容</b>`
  );

  const apiBaseUrl = (import.meta.env as unknown as Record<string, string | undefined>).VITE_API_BASE_URL ?? '';
  const apiClient = useMemo(
    () => createClient({ baseUrl: apiBaseUrl, timeout: API_TIMEOUT, retries: API_RETRIES }),
    [apiBaseUrl]
  );
  const [apiCacheStats, setApiCacheStats] = useState<ApiCacheStats | null>(null);
  const [apiTesting, setApiTesting] = useState(false);
  const [apiTestResult, setApiTestResult] = useState<{ ok: boolean; message: string; latency: number } | null>(null);

  const sanitizedPreview = useMemo(() => {
    try {
      return sanitizeContent(xssInput);
    } catch {
      return '';
    }
  }, [xssInput]);
  const xssBlocked = sanitizedPreview !== xssInput;

  const refresh = useCallback(() => {
    setMetrics(getAllMetrics());
    setSummary(getVitalsSummary());
    setTaskStats(getLongTaskStats());
    setObserving(isObservingTasks());
    try {
      setApiCacheStats(apiClient.cache.getStats());
    } catch {
      setApiCacheStats(null);
    }
  }, [apiClient]);

  useEffect(() => {
    try { initWebVitals(); } catch (error) { console.warn('[SystemStatusPage] Web vitals init failed:', error); }
    startObserving();
    refresh();
    // Pause the 3s polling loop while the tab is hidden.
    const timer = isVisible ? setInterval(refresh, 3000) : undefined;
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      if (timer) clearInterval(timer);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [refresh, isVisible]);

  const pushTest = (text: string) => {
    setTests(prev => [text, ...prev].slice(0, 5));
  };

  const handleTestError = () => {
    try {
      captureException(new Error('系统状态页测试异常 - ' + new Date().toLocaleTimeString()));
      captureMessage('系统状态测试消息', 'info');
      pushTest('已上报测试事件到监控服务');
    } catch {
      pushTest('上报失败');
    }
  };

  const handleApiTest = async () => {
    // With no explicit VITE_API_BASE_URL the client resolves relative paths
    // against window.location.origin, so the test can still run.
    setApiTesting(true);
    setApiTestResult(null);
    const started = performance.now();
    try {
      const response = await apiClient.get<unknown>('/');
      const latency = Math.round(performance.now() - started);
      setApiTestResult({
        ok: response.ok,
        message: `请求成功（HTTP ${response.status}）`,
        latency,
      });
    } catch (e) {
      const latency = Math.round(performance.now() - started);
      setApiTestResult({
        ok: false,
        message: e instanceof Error ? `请求失败：${e.message}` : '请求失败',
        latency,
      });
    } finally {
      try {
        setApiCacheStats(apiClient.cache.getStats());
      } catch {
        setApiCacheStats(null);
      }
      setApiTesting(false);
    }
  };

  const runQualityCheck = useCallback(() => {
    setQualityRunning(true);
    try {
      const errors: string[] = [];
      let passed = 0;
      let failed = 0;

      const record = (name: string, result: { valid: boolean; errors: string[] }) => {
        if (result.valid) {
          passed++;
        } else {
          failed++;
          errors.push(`${name}: ${result.errors.join('; ')}`);
        }
      };

      const dataFiles = validateAllDataFiles();
      passed += dataFiles.passed;
      failed += dataFiles.failed;
      errors.push(...dataFiles.errors);

      record('示例文章', validateArticle({
        id: 'sample-article',
        title: '示例文章',
        contentEn: 'This is a sample article used for the content quality check.',
        contentZh: '这是一篇用于内容质量检查的示例文章。',
      }));
      record('示例课程单元', validateCourseUnit({
        id: 'sample-unit',
        title: '示例课程单元',
        content: '示例课程单元内容',
      }));
      record('示例词汇', validateVocabulary({
        word: 'example',
        meaning: '例子',
        phonetic: '/ɪɡˈzɑːmpl/',
      }));

      const encoding = checkForEncodingIssues('中文编码检查示例文本');
      if (encoding.hasIssues) {
        failed++;
        errors.push(`示例文本存在 ${encoding.problematicChars} 个异常编码字符`);
      } else {
        passed++;
      }

      if (isValidUTF8(new TextEncoder().encode('UTF-8 编码校验示例'))) {
        passed++;
      } else {
        failed++;
        errors.push('示例文本不是合法的 UTF-8 编码');
      }

      setQualityResult({
        ranAt: new Date().toLocaleTimeString(),
        passed,
        failed,
        errors: errors.slice(0, 5),
      });
    } catch (e) {
      setQualityResult({
        ranAt: new Date().toLocaleTimeString(),
        passed: 0,
        failed: 1,
        errors: [e instanceof Error ? e.message : String(e)],
      });
    } finally {
      setQualityRunning(false);
    }
  }, []);

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { effectiveType?: string; downlink?: number };
    hardwareConcurrency?: number;
  };

  const envItems = [
    { icon: Monitor, label: '屏幕分辨率', value: `${window.screen.width} × ${window.screen.height}` },
    { icon: Cpu, label: 'CPU 核心', value: nav.hardwareConcurrency ? `${nav.hardwareConcurrency} 核` : '未知' },
    { icon: HardDrive, label: '设备内存', value: nav.deviceMemory ? `≥ ${nav.deviceMemory} GB` : '未知' },
    { icon: Wifi, label: '网络状态', value: online ? '在线' : '离线' },
    { icon: Zap, label: '网络类型', value: nav.connection?.effectiveType ?? '未知' },
    { icon: Activity, label: '运行环境', value: /windows/i.test(navigator.userAgent) ? 'Windows' : /mac/i.test(navigator.userAgent) ? 'macOS' : /android/i.test(navigator.userAgent) ? 'Android' : /iphone|ipad/i.test(navigator.userAgent) ? 'iOS' : '其他' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title="系统状态" />

      <div className="pt-20 pb-24 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-5xl xl:max-w-6xl 2xl:max-w-[1600px] mx-auto">
        <p className="mb-4 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
          演示数据：API、通知与错误上报测试仅在本机模拟，不代表线上服务状态
        </p>
        {/* 性能指标总览 */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Gauge className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h2 className="font-bold text-gray-800 dark:text-gray-100">核心性能指标 (Web Vitals)</h2>
            </div>
            <button
              onClick={refresh}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" /> 刷新
            </button>
          </div>

          {metrics.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-8 text-center">
              <Activity className="w-8 h-8 text-gray-300 dark:text-gray-500 mx-auto mb-2" />
              <p className="text-sm text-gray-500 dark:text-gray-400">正在采集性能数据，请稍候...</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {metrics.map(m => {
                const meta = VITAL_LABELS[m.name] ?? { label: m.name, desc: '', unit: '' };
                return (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">{m.name}</span>
                      <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${ratingColor(m.rating)}`}>
                        {ratingIcon(m.rating)}
                        {m.rating === 'good' ? '优' : m.rating === 'needs-improvement' ? '待改善' : '差'}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                      {m.value.toFixed(m.name === 'CLS' ? 3 : 0)}
                      <span className="text-sm font-normal text-gray-500 ml-1">{meta.unit}</span>
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{meta.label}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{conditionLabel(m)}</p>
                  </motion.div>
                );
              })}
            </div>
          )}

          {summary && (
            <div className="mt-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
              <div>
                <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{summary.fcp !== null ? Math.round(summary.fcp) + 'ms' : '—'}</p>
                <p className="text-xs text-gray-500">FCP</p>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{summary.lcp !== null ? Math.round(summary.lcp) + 'ms' : '—'}</p>
                <p className="text-xs text-gray-500">LCP</p>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{summary.fid !== null ? Math.round(summary.fid) + 'ms' : '—'}</p>
                <p className="text-xs text-gray-500">FID</p>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{summary.cls !== null ? summary.cls.toFixed(3) : '—'}</p>
                <p className="text-xs text-gray-500">CLS</p>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{summary.ttfb !== null ? Math.round(summary.ttfb) + 'ms' : '—'}</p>
                <p className="text-xs text-gray-500">TTFB</p>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{Math.round(summary.engagementTime / 1000)}s</p>
                <p className="text-xs text-gray-500">页面活跃</p>
              </div>
            </div>
          )}
        </section>

        {/* 长任务监控 */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h2 className="font-bold text-gray-800 dark:text-gray-100">长任务监控</h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => { resetStats(); refresh(); }}
                className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                重置
              </button>
              <button
                onClick={() => {
                  if (observing) {
                    stopObserving();
                  } else {
                    startObserving();
                  }
                  setObserving(!observing);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  observing
                    ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'
                    : 'bg-indigo-600 text-white'
                }`}
              >
                {observing ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {observing ? '停止监控' : '开始监控'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-3">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 text-center">
              <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{taskStats?.count ?? 0}</p>
              <p className="text-xs text-gray-500 mt-0.5">长任务次数</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 text-center">
              <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{Math.round(taskStats?.totalBlockingTime ?? 0)}ms</p>
              <p className="text-xs text-gray-500 mt-0.5">总阻塞时间</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 text-center">
              <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{Math.round(taskStats?.averageDuration ?? 0)}ms</p>
              <p className="text-xs text-gray-500 mt-0.5">平均时长</p>
            </div>
          </div>

          {taskStats && taskStats.recentTasks.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">最近长任务</p>
              <div className="space-y-1.5">
                {taskStats.recentTasks.slice(0, 5).map((t) => (
                  <div key={`${t.startTime}-${t.duration}`} className="flex items-center justify-between text-xs">
                    <span className="text-gray-600 dark:text-gray-300">{new Date(t.startTime).toLocaleTimeString()}</span>
                    <span className={`font-medium ${t.duration > 200 ? 'text-red-500' : 'text-amber-500'}`}>
                      {Math.round(t.duration)}ms
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 运行环境 */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Cpu className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="font-bold text-gray-800 dark:text-gray-100">运行环境</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
            {envItems.map(e => {
              const Icon = e.icon;
              return (
                <div key={e.label} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-xs text-gray-500 dark:text-gray-400">{e.label}</span>
                  </div>
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-100 truncate">{e.value}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* API 层状态 */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Server className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h2 className="font-bold text-gray-800 dark:text-gray-100">API 层状态</h2>
            </div>
            <button
              onClick={handleApiTest}
              disabled={apiTesting}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 transition-colors disabled:opacity-60"
            >
              <Play className={`w-3.5 h-3.5 ${apiTesting ? 'animate-pulse' : ''}`} />
              {apiTesting ? '请求中...' : '测试请求'}
            </button>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 space-y-3">
            {apiBaseUrl ? (
              <p className="text-xs text-gray-500 dark:text-gray-400 break-all">
                客户端 baseURL：
                <span className="font-medium text-gray-700 dark:text-gray-200">{apiBaseUrl}</span>
              </p>
            ) : (
              <div className="flex items-center gap-2 rounded-lg bg-amber-50 dark:bg-amber-900/20 px-3 py-2">
                <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span className="text-xs text-amber-600 dark:text-amber-400">
                  API 层未显式配置（未设置 VITE_API_BASE_URL），测试请求将使用当前站点地址（window.location.origin）
                </span>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-lg bg-gray-50 dark:bg-gray-900/50 p-3">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">请求超时</p>
                <p className="text-sm font-bold text-gray-800 dark:text-gray-100">{API_TIMEOUT}ms</p>
              </div>
              <div className="rounded-lg bg-gray-50 dark:bg-gray-900/50 p-3">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">客户端重试</p>
                <p className="text-sm font-bold text-gray-800 dark:text-gray-100">{API_RETRIES} 次</p>
              </div>
              <div className="rounded-lg bg-gray-50 dark:bg-gray-900/50 p-3">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">缓存条目</p>
                <p className="text-sm font-bold text-gray-800 dark:text-gray-100">
                  {apiCacheStats ? `${apiCacheStats.size} / ${apiCacheStats.maxSize}` : '—'}
                </p>
              </div>
              <div className="rounded-lg bg-gray-50 dark:bg-gray-900/50 p-3">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">缓存命中率</p>
                <p className="text-sm font-bold text-gray-800 dark:text-gray-100">
                  {apiCacheStats ? `${apiCacheStats.hitRate.toFixed(1)}%` : '—'}
                </p>
              </div>
            </div>

            {apiCacheStats && (
              <p className="text-xs text-gray-500 dark:text-gray-400">
                缓存中间件（LRU）：命中 {apiCacheStats.hits} 次 · 未命中 {apiCacheStats.misses} 次
              </p>
            )}
            <p className="text-xs text-gray-500 dark:text-gray-400">
              重试中间件：最多 {RETRY_POLICY.maxRetries} 次指数退避（{RETRY_DELAYS.map(formatDelay).join(' → ')}），
              可重试状态码 {RETRY_POLICY.retryOn.join(' / ')}
            </p>

            {apiTestResult && (
              <p
                className={`text-xs flex items-center gap-1.5 ${
                  apiTestResult.ok
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-red-500 dark:text-red-400'
                }`}
              >
                {apiTestResult.ok ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                {apiTestResult.message}
                {apiTestResult.latency > 0 ? ` · 延迟 ${apiTestResult.latency}ms` : ''}
              </p>
            )}
          </div>
        </section>

        {/* 监控测试 */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Bug className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="font-bold text-gray-800 dark:text-gray-100">监控服务测试</h2>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4">
            <div className="flex items-center gap-2 mb-3">
              <button
                onClick={handleTestError}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 transition-colors"
              >
                上报测试事件
              </button>
              <span className="text-xs text-gray-500 dark:text-gray-400">验证错误监控链路可用性</span>
            </div>
            {tests.length > 0 && (
              <div className="space-y-1">
                {tests.map((t) => (
                  <p key={t} className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                    <CheckCircle className="w-3 h-3 text-green-500" /> {t}
                  </p>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 内容质量检查 */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h2 className="font-bold text-gray-800 dark:text-gray-100">内容质量检查</h2>
            </div>
            <button
              onClick={runQualityCheck}
              disabled={qualityRunning}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 transition-colors disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${qualityRunning ? 'animate-spin' : ''}`} /> 运行检查
            </button>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4">
            {qualityResult ? (
              <>
                <div className="grid grid-cols-3 gap-3 mb-3">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">{qualityResult.passed}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">通过</p>
                  </div>
                  <div className="text-center">
                    <p className={`text-2xl font-bold ${qualityResult.failed > 0 ? 'text-red-500' : 'text-gray-400'}`}>{qualityResult.failed}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">失败</p>
                  </div>
                  <div className="text-center">
                    <p className={`text-xl font-bold ${qualityResult.failed > 0 ? 'text-amber-500' : 'text-green-600 dark:text-green-400'}`}>
                      {qualityResult.failed > 0 ? '存在异常' : '全部通过'}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">总体结果</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">检查时间: {qualityResult.ranAt}</p>
                {qualityResult.errors.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {qualityResult.errors.map((err, i) => (
                      <p key={`${err}-${i}`} className="text-xs text-red-500 dark:text-red-400 break-all">• {err}</p>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <CheckCircle className="w-4 h-4 text-gray-300 dark:text-gray-600" />
                点击“运行检查”校验题库与示例数据的完整性和编码质量
              </div>
            )}
          </div>
        </section>

        {/* 安全防护 */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="font-bold text-gray-800 dark:text-gray-100">安全防护（XSS 净化演示）</h2>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 space-y-3">
            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">
                输入内容（实时净化）
              </label>
              <textarea
                value={xssInput}
                onChange={(e) => setXssInput(e.target.value)}
                rows={2}
                className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-sm text-gray-800 dark:text-gray-100 p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none font-mono"
                placeholder="尝试输入 <script>alert(1)</script> 等危险内容"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="rounded-lg border border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-900/10 p-3">
                <p className="text-xs font-semibold text-red-500 dark:text-red-400 mb-1">净化前</p>
                <pre className="text-xs text-gray-700 dark:text-gray-300 whitespace-pre-wrap break-all font-mono">{xssInput || '（空）'}</pre>
              </div>
              <div className="rounded-lg border border-green-200 dark:border-green-900/50 bg-green-50/50 dark:bg-green-900/10 p-3">
                <p className="text-xs font-semibold text-green-600 dark:text-green-400 mb-1">净化后</p>
                <pre className="text-xs text-gray-700 dark:text-gray-300 whitespace-pre-wrap break-all font-mono">{sanitizedPreview || '（空）'}</pre>
              </div>
            </div>
            <p className={`text-xs flex items-center gap-1.5 ${xssBlocked ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`}>
              {xssBlocked ? <CheckCircle className="w-3 h-3" /> : <Shield className="w-3 h-3" />}
              {xssBlocked ? '已拦截并净化潜在危险内容（脚本、事件属性等）' : '当前输入未检测到危险内容，输出与输入一致'}
            </p>
          </div>
        </section>
      </div>

    </div>
  );
};

export default SystemStatusPage;
