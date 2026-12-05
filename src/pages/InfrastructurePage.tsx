import React, { useEffect, useState } from 'react';
import { Server, Activity, RefreshCw, ShieldCheck, DownloadCloud } from 'lucide-react';
import Header from '../components/Header';
import { createClient } from '../services/api/client';
import { initWebVitals, getVitalsSummary, getAllMetrics } from '../services/perf/webVitals';
import { captureMessage } from '../services/error/sentryService';
import { checkForUpdates, applyUpdate, subscribePush, unsubscribePush, isOnline } from '../services/pwa';
import {
  initSyncManager,
  getSyncQueue,
  getSyncStatus,
  forceSyncNow,
  retrySyncItem,
  removeSyncItem,
} from '../services/offline/syncManager';
import {
  initCloudBackup,
  createBackup,
  listBackups,
  restoreBackup,
  getBackupStatus,
} from '../services/backup/cloudBackup';
import { exportAllData, downloadBlob, createExportBlob } from '../services/dataExport';
import { exportToJSON, exportToCSV, exportToPDF } from '../services/backup/exportFormats';
import { getFavoriteWords } from '../utils/storage';
import { checkForEncodingIssues } from '../services/quality/contentQualityGuard';
import { sanitize } from '../services/security/sanitize';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';

const panel = 'bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700';

const InfrastructurePage: React.FC = () => {
  const [log, setLog] = useState<string[]>([]);
  const [vitals, setVitals] = useState<ReturnType<typeof getVitalsSummary> | null>(null);
  const [syncQueue, setSyncQueue] = useState(getSyncQueue());
  const [backups, setBackups] = useState(listBackups());
  const [ugc, setUgc] = useState('<img src=x onerror="alert(1)">Hello <b>world</b>');
  const { copy, isCopied } = useCopyToClipboard();

  const append = (line: string) => setLog(prev => [line, ...prev].slice(0, 30));

  useEffect(() => {
    initWebVitals();
    initSyncManager();
    initCloudBackup();
    setVitals(getVitalsSummary());
    setSyncQueue(getSyncQueue());
    setBackups(listBackups());
    append(`网络状态：${isOnline() ? '在线' : '离线'}`);
    append(`同步队列：${getSyncQueue().length} 项 / 待同步 ${getSyncStatus().pendingItems}`);
    append(`备份状态：${getBackupStatus().backupCount} 个备份 · 上次 ${getBackupStatus().lastBackupTime || '无'}`);
  }, []);

  const testApi = async () => {
    const client = createClient({ baseUrl: '', retries: 2, cache: true });
    try {
      const response = await client.get<{ ok: boolean }>('/api/health', { timeout: 3000 });
      append(`API 请求：${response.status}（缓存与重试中间件已启用）`);
    } catch (error) {
      append(`API 请求失败（已重试 2 次）：${String(error)}`);
    }
  };

  const refreshSync = () => {
    setSyncQueue(getSyncQueue());
    append(`同步队列刷新：${getSyncQueue().length} 项`);
  };

  const download = (name: string, blob: Blob) => {
    downloadBlob(blob, name);
    append(`已导出 ${name}（${blob.size} 字节）`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header showBack title="基础设施" />
      <div className="pt-20 px-3 sm:px-4 max-w-4xl mx-auto space-y-5">
        <div className="flex items-center gap-3">
          <Server className="w-7 h-7 text-indigo-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">基础设施控制台</h1>
            <p className="text-sm text-gray-500">API · 监控 · PWA · 离线同步 · 备份与导出 · 安全</p>
          </div>
        </div>

        <div className={`${panel} space-y-2`}>
          <h2 className="font-semibold text-gray-800 dark:text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-500" />运行时监控与 API
          </h2>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => void testApi()} className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs">测试 API（重试+缓存）</button>
            <button onClick={() => {
              initWebVitals();
              setVitals(getVitalsSummary());
              append(`Web Vitals：LCP ${getAllMetrics().length} 条指标`);
            }} className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">刷新性能指标</button>
            <button onClick={() => { captureMessage('手动测试事件', 'info'); append('Sentry：已记录测试事件'); }}
              className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">Sentry 测试事件</button>
            <button onClick={() => {
              const result = checkForEncodingIssues('测试文本 Hello');
              append(`质量检查：${JSON.stringify(result).slice(0, 120)}`);
            }} className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">内容质量检查</button>
          </div>
          {vitals && (
            <p className="text-xs text-gray-500">
              性能摘要：{JSON.stringify(vitals).slice(0, 200)}
            </p>
          )}
          <p className="text-xs text-gray-500">
            Sentry 运行时：已接入 captureMessage / captureException，测试事件按钮可验证上报链路
          </p>
        </div>

        <div className={`${panel} space-y-2`}>
          <h2 className="font-semibold text-gray-800 dark:text-white flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-violet-500" />PWA 与离线同步
          </h2>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => void checkForUpdates()
              .then(result => append(result.state === 'available' ? '发现新版本，可应用更新' : result.state === 'up-to-date' ? '已是最新版本' : `检查更新：${result.state}${result.reason ? `（${result.reason}）` : ''}`))
              .catch(err => append(`检查更新失败：${String(err)}`))}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs">检查更新</button>
            <button onClick={() => { append(applyUpdate() ? '已请求应用更新' : '没有待应用的更新（请先检查更新）'); }}
              className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">应用更新</button>
            <button onClick={() => void subscribePush()
              .then(result => append(result.status === 'subscribed' ? '推送订阅成功' : `推送未订阅：${result.status}`))
              .catch(err => append(`推送订阅失败：${String(err)}`))}
              className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">订阅推送</button>
            <button onClick={() => void unsubscribePush()
              .then(() => append('已取消推送订阅'))
              .catch(err => append(`取消推送订阅失败：${String(err)}`))}
              className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">取消推送</button>
            <button onClick={() => void forceSyncNow()
              .then(() => { refreshSync(); append('已强制执行同步'); })
              .catch(err => append(`同步失败：${String(err)}`))}
              className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">立即同步</button>
          </div>
          <div className="mt-2 space-y-1">
            {syncQueue.length === 0 ? <p className="text-xs text-gray-500">同步队列为空</p> : syncQueue.map(item => (
              <div key={item.id} className="flex items-center justify-between rounded-lg bg-gray-50 dark:bg-gray-700/50 p-2 text-xs">
                <span className="truncate">{item.action} · {item.status}</span>
                <span className="flex gap-2">
                  <button onClick={() => { retrySyncItem(item.id); refreshSync(); }} className="text-indigo-600">重试</button>
                  <button onClick={() => { removeSyncItem(item.id); refreshSync(); }} className="text-red-500">移除</button>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className={`${panel} space-y-2`}>
          <h2 className="font-semibold text-gray-800 dark:text-white flex items-center gap-2">
            <DownloadCloud className="w-4 h-4 text-amber-500" />备份与数据导出
          </h2>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => void createBackup()
              .then(b => { setBackups(listBackups()); append(b ? `备份已创建：${b.id}` : '备份失败'); })
              .catch(err => append(`备份失败：${String(err)}`))}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs">创建云备份</button>
            <button onClick={() => download('linguaread-full.json', createExportBlob(exportAllData()))}
              className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">导出全部 JSON</button>
            <button onClick={() => {
              exportToCSV(getFavoriteWords().map(w => ({ word: w.word, definition: w.definition || '', example: w.exampleSentence })));
              append('已导出词汇 CSV');
            }} className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">导出词汇 CSV</button>
            <button onClick={() => {
              exportToJSON(getFavoriteWords().map(w => ({ word: w.word, definition: w.definition || '', example: w.exampleSentence })));
              append('已导出词汇 JSON');
            }} className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">exportFormats JSON</button>
            <button onClick={() => {
              exportToPDF(getFavoriteWords().map(w => ({ word: w.word, definition: w.definition || '' })), '学习报告');
              append('已导出词汇 PDF');
            }} className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">导出 PDF</button>
          </div>
          <div className="mt-2 space-y-1">
            {backups.length === 0 ? <p className="text-xs text-gray-500">暂无备份</p> : backups.map(backup => (
              <div key={backup.id} className="flex items-center justify-between rounded-lg bg-gray-50 dark:bg-gray-700/50 p-2 text-xs">
                <span className="truncate">{backup.id} · {new Date(backup.timestamp).toLocaleString()}</span>
                <button onClick={() => void restoreBackup(backup.id)
                  .then(ok => append(ok ? '备份已恢复' : '恢复失败'))
                  .catch(err => append(`恢复失败：${String(err)}`))}
                  className="text-indigo-600">恢复</button>
              </div>
            ))}
          </div>
        </div>

        <div className={`${panel} space-y-2`}>
          <h2 className="font-semibold text-gray-800 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-green-500" />UGC 安全净化
          </h2>
          <input value={ugc} onChange={e => setUgc(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm" />
          <div className="rounded-xl bg-gray-50 dark:bg-gray-700/50 p-3 text-xs break-all">
            <span className="text-gray-500">净化后：</span>{sanitize(ugc)}
          </div>
        </div>

        <div className={`${panel} font-mono text-xs space-y-1`}>
          <h2 className="font-sans font-semibold text-gray-800 dark:text-white mb-2">操作日志</h2>
          <button
            type="button"
            onClick={() => void copy(log.join('\n'))}
            className="mb-2 px-2 py-1 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
          >
            {isCopied ? '已复制' : '复制日志'}
          </button>
          {log.length === 0 ? <p className="text-gray-400">暂无操作</p> : log.map((line, i) => (
            <p key={`${line}-${i}`} className="text-gray-600 dark:text-gray-300 break-words">{line}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfrastructurePage;
