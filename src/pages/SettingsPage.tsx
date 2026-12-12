import Button from '../components/ui/Button';
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { X, Moon, Sun, ChevronDown, ChevronUp, Settings2, Accessibility, Megaphone, User, Palette, Plug, Shield, HelpCircle, Languages, Bell, Lightbulb, SlidersHorizontal, RefreshCw, GraduationCap } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import VoiceSelector from '../components/VoiceSelector';
import HighContrastToggle from '../components/a11y/HighContrastToggle';
import ScreenReaderToggle from '../components/settings/ScreenReaderToggle';
import SettingsPanelsBridge from '../components/settings/SettingsPanelsBridge';
import LearningParamsPanel from './settings/LearningParamsPanel';
import { initFeatureFlags, getAllFeatureFlags, setFeatureFlagOverride, isFeatureEnabled, DEFAULT_FLAG_DEFINITIONS } from '../services/featureFlags/featureFlags';
import { initExperiments, getAllAssignments } from '../services/experiments/abTesting';
import { announce } from '../services/a11y/screenReader';
import { useApp } from '../context/useApp';
import { useToast } from '../components/ui/useToast';
import { APP_VERSION } from '../constants/version';
import { VERSION_HISTORY as versionHistory } from '../constants/changelog';
import { checkForUpdates, applyUpdate, onUpdateAvailable } from '../services/pwa';
import { summarizeOnboarding, type OnboardingSummary } from '../services/onboarding/profileStorage';

type FlagMap = ReturnType<typeof getAllFeatureFlags>;
type ExperimentAssignment = ReturnType<typeof getAllAssignments>[number];
type UpdateState = 'idle' | 'checking' | 'up-to-date' | 'available' | 'error' | 'unavailable';

const SettingsPage: React.FC = () => {
  const { t } = useTranslation();
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [flags, setFlags] = useState<FlagMap>({});
  const [assignments, setAssignments] = useState<ExperimentAssignment[]>([]);
  const [a11yStatus, setA11yStatus] = useState('');
  const [updateState, setUpdateState] = useState<UpdateState>('idle');
  const [updateMessage, setUpdateMessage] = useState('');
  const [onboardingSummary, setOnboardingSummary] = useState<OnboardingSummary | null>(() => summarizeOnboarding());
  const { darkMode, toggleDarkMode } = useApp();
  const { toast } = useToast();
  const versionDialogRef = useRef<HTMLDivElement>(null);
  const versionCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      initFeatureFlags({ flags: DEFAULT_FLAG_DEFINITIONS });
      setFlags(getAllFeatureFlags());
    } catch (error) {
      console.error('[Settings] Feature flag service unavailable:', error);
      setFlags({});
      toast({ description: t('settings.flagsUnavailable', '功能开关服务不可用，正在显示默认配置'), variant: 'warning' });
    }

    try {
      initExperiments([], 'local');
      setAssignments(getAllAssignments());
    } catch (error) {
      console.error('[Settings] Experiment service unavailable:', error);
      setAssignments([]);
      toast({ description: t('settings.experimentsUnavailable', 'Experiment service unavailable — showing default assignments'), variant: 'warning' });
    }
  }, [t, toast]);

  useEffect(() => {
    const sync = () => setOnboardingSummary(summarizeOnboarding());
    window.addEventListener('storage', sync);
    window.addEventListener('linguaread:onboarding-updated', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('linguaread:onboarding-updated', sync);
    };
  }, []);

  // Version-history dialog: Escape/backdrop close + focus management.
  useEffect(() => {
    if (!showVersionHistory) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => versionCloseRef.current?.focus(), 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setShowVersionHistory(false);
        return;
      }
      if (event.key !== 'Tab' || !versionDialogRef.current) return;
      const focusables = Array.from(
        versionDialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute('disabled'));
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [showVersionHistory]);

  const handleFlagToggle = (flag: string) => {
    try {
      const next = !isFeatureEnabled(flag);
      setFeatureFlagOverride(flag, next);
      setFlags(getAllFeatureFlags());
    } catch (error) {
      console.error('[Settings] Could not override feature flag:', error);
      toast({
        description: t('settings.flagOverrideFailed', '功能开关更新失败，已保留原状态'),
        variant: 'error',
      });
    }
  };

  const handleAnnounceTest = () => {
    try {
      announce('屏幕阅读器公告测试：无障碍功能运行正常。');
      setA11yStatus('已发送屏幕阅读器公告测试，请留意语音播报');
    } catch (error) {
      console.error('[Settings] Screen reader announcement failed:', error);
      setA11yStatus('屏幕阅读器公告服务不可用');
    }
  };

  useEffect(
    () =>
      onUpdateAvailable(() => {
        setUpdateState('available');
        setUpdateMessage('发现新版本，可立即更新');
      }),
    []
  );

  const handleCheckUpdates = async () => {
    if (updateState === 'checking') return;
    setUpdateState('checking');
    setUpdateMessage('正在检查更新…');

    const result = await checkForUpdates();
    setUpdateState(result.state);

    if (result.state === 'available') {
      setUpdateMessage('发现新版本，可立即更新');
      toast({ description: '发现新版本，可立即更新', variant: 'success' });
      return;
    }
    if (result.state === 'up-to-date') {
      setUpdateMessage(`已是最新版本 v${APP_VERSION}`);
      toast({ description: `已是最新版本 v${APP_VERSION}`, variant: 'success' });
      return;
    }
    if (result.state === 'unavailable') {
      const message = result.reason || '当前环境不支持检查更新';
      setUpdateMessage(message);
      toast({ description: message, variant: 'warning' });
      return;
    }

    const message = result.reason ? `检查更新失败：${result.reason}` : '检查更新失败，请稍后重试';
    setUpdateMessage(message);
    toast({ description: message, variant: 'error' });
  };

  const handleApplyUpdate = () => {
    if (!applyUpdate()) {
      setUpdateState('error');
      setUpdateMessage('未找到可应用的新版本，请重新检查或稍后重试');
      toast({ description: '未找到可应用的新版本，请重新检查或稍后重试', variant: 'error' });
      return;
    }
    setUpdateState('checking');
    setUpdateMessage('正在应用更新，页面即将刷新…');
    toast({ description: '正在应用更新…', variant: 'info' });
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header showBack title={t('settings.pageTitle', '设置')} />

      <SettingsPanelsBridge />

      <PageContainer width="default">
        <PageHeader
          title={t('settings.pageTitle', '设置')}
          subtitle={t('settings.pageSubtitle', '个性化你的学习体验')}
          icon={<SlidersHorizontal className="w-5 h-5" />}
        />
        {/* 设置中心入口 */}
        <section className="mb-6">
          <div className={`rounded-2xl shadow-sm border overflow-hidden ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <div className={`px-4 sm:px-6 pt-4 pb-2`}>
              <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>设置中心</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-px bg-gray-100 dark:bg-gray-700">
              {[
                { to: '/settings/account', icon: User, label: '账户设置', desc: '邮箱/密码' },
                { to: '/settings/appearance', icon: Palette, label: '外观设置', desc: '主题/字号' },
                { to: '/settings/language', icon: Languages, label: '语言设置', desc: '界面语言' },
                { to: '/settings/notifications', icon: Bell, label: '通知设置', desc: '提醒/免打扰' },
                { to: '/settings/data', icon: Shield, label: '数据隐私', desc: '导出/删除' },
                { to: '/settings/apps', icon: Plug, label: '连接应用', desc: '第三方同步' },
                { to: '/settings/help', icon: HelpCircle, label: '帮助中心', desc: 'FAQ/指南' },
                { to: '/data-management', icon: Settings2, label: '数据管理', desc: '备份/导入' },
              ].map(item => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center gap-3 p-4 transition-colors ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-surface hover:bg-indigo-50'}`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${darkMode ? 'bg-indigo-900/60 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className={`text-sm font-medium truncate ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>{item.label}</p>
                      <p className={`text-xs truncate ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>{item.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 学习偏好与重新测评 */}
        <section className="mb-6" aria-labelledby="learning-profile-title">
          <div className={`rounded-2xl p-4 sm:p-6 shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <GraduationCap className={`w-5 h-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} aria-hidden="true" />
                <div>
                  <h3 id="learning-profile-title" className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    {t('settings.learningProfile', '学习偏好与水平')}
                  </h3>
                  <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    {t('settings.learningProfileHint', '测评结果会同步到首页推荐与每日计划')}
                  </p>
                </div>
              </div>
              <Link
                to="/onboarding?retake=1"
                className="inline-flex items-center gap-1.5 rounded-control bg-indigo-600 px-3 py-2 text-xs font-medium text-white hover:bg-indigo-700"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                {t('settings.retakePlacement', '重新测评')}
              </Link>
            </div>

            {onboardingSummary ? (
              <>
                <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    { label: t('settings.profileLevel', '当前等级'), value: onboardingSummary.levelLabel || t('settings.profileLevelUnset', '未定级') },
                    { label: t('settings.profileGoal', '学习目标'), value: onboardingSummary.goalLabel || '—' },
                    { label: t('settings.profileMinutes', '每日时长'), value: `${onboardingSummary.dailyMinutes} 分钟` },
                    { label: t('settings.profileReminder', '提醒时间'), value: onboardingSummary.notifications ? onboardingSummary.reminderTime : t('common.off', '已关闭') },
                  ].map((item) => (
                    <div key={item.label} className={`rounded-xl px-3 py-2.5 border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                      <dt className={`text-2xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{item.label}</dt>
                      <dd className={`mt-0.5 text-sm font-medium truncate ${darkMode ? 'text-white' : 'text-gray-800'}`}>{item.value}</dd>
                    </div>
                  ))}
                </dl>
                {onboardingSummary.interests.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {onboardingSummary.interests.map((interest) => (
                      <span key={interest.id} className="rounded-full bg-indigo-50 px-2 py-0.5 text-2xs text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300">
                        {interest.label}
                      </span>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <p className={`mt-4 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {t('settings.noProfile', '还没有完成入学测评，点击「重新测评」开始。')}
              </p>
            )}
          </div>
        </section>

        {/* 学习参数：集中展示并支持恢复默认值 */}
        <section className="mb-6" aria-label="学习参数概览">
          <LearningParamsPanel />
        </section>

        {/* 语音设置 */}
        <section className="mb-6">
          <VoiceSelector />
        </section>

        {/* 夜晚阅读模式 */}
        <section className="mb-6">
          <div className={`rounded-2xl p-4 sm:p-6 shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                {darkMode ? (
                  <Moon className="w-5 h-5 text-indigo-400 mr-2" />
                ) : (
                  <Sun className="w-5 h-5 text-amber-500 mr-2" />
                )}
                <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>夜晚阅读模式</h3>
              </div>
              <Button variant="ghost"
                onClick={toggleDarkMode}
                role="switch"
                aria-checked={darkMode}
                aria-label={t('settings.darkMode', '夜晚阅读模式')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors !px-0 ${
                  darkMode ? 'bg-indigo-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-surface transition-transform ${
                    darkMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </Button>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
              开启后在阅读时可获得更舒适的夜间阅读体验
            </p>
          </div>
        </section>

        {/* 高级设置 */}
        <section className="mb-6">
          <div className={`rounded-2xl shadow-sm border overflow-hidden ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <Button variant="ghost"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              className="w-full flex items-center justify-between p-4 sm:p-6"
            >
              <div className="flex items-center">
                <Settings2 className={`w-5 h-5 mr-2 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>高级设置</h3>
              </div>
              {showAdvanced ? (
                <ChevronUp className={`w-5 h-5 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`} />
              ) : (
                <ChevronDown className={`w-5 h-5 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`} />
              )}
            </Button>

            {showAdvanced && (
              <div className={`px-4 sm:px-6 pb-4 sm:pb-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                {/* 功能开关 */}
                <div className="pt-4">
                  <h4 className={`text-sm font-semibold mb-3 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-700'}`}>功能开关</h4>
                  {Object.keys(flags).length === 0 ? (
                    <p className={`text-sm py-3 text-center rounded-xl ${darkMode ? 'text-gray-600 dark:text-gray-300 bg-gray-700/50' : 'text-gray-500 bg-gray-50'}`}>
                      暂无可用功能开关
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {Object.entries(flags)
                        .sort(([a], [b]) => a.localeCompare(b))
                        .map(([name, value]) => {
                          const enabled = isFeatureEnabled(name);
                          return (
                            <div
                              key={name}
                              className={`flex items-center justify-between rounded-xl px-3 py-2.5 border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                            >
                              <div className="min-w-0 pr-3">
                                <p className={`text-sm font-medium truncate ${darkMode ? 'text-white' : 'text-gray-800'}`}>{name}</p>
                                <p className={`text-xs truncate ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>当前值：{String(value)}</p>
                              </div>
                              <Button variant="ghost"
                                onClick={() => handleFlagToggle(name)}
                                role="switch"
                                aria-checked={enabled}
                                aria-label={`功能开关 ${name}`}
                                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${enabled ? 'bg-indigo-600' : darkMode ? 'bg-gray-600' : 'bg-gray-300'}`}
                              >
                                <span className={`inline-block h-4 w-4 transform rounded-full bg-surface transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
                              </Button>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>

                {/* 实验分组 */}
                <div className="pt-5">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={`text-sm font-semibold ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-700'}`}>实验分组</h4>
                    <Link to="/experiments" className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400">
                      管理实验分组 →
                    </Link>
                  </div>
                  {assignments.length === 0 ? (
                    <p className={`text-sm py-3 text-center rounded-xl ${darkMode ? 'text-gray-600 dark:text-gray-300 bg-gray-700/50' : 'text-gray-500 bg-gray-50'}`}>
                      暂无实验分组数据
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {assignments.map((item) => (
                        <div
                          key={item.experimentId}
                          className={`rounded-xl px-3 py-2.5 border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className={`text-sm font-medium truncate ${darkMode ? 'text-white' : 'text-gray-800'}`}>{item.experimentId}</p>
                            <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full shrink-0">{item.variantId}</span>
                          </div>
                          <p className={`text-xs mt-1 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
                            分配时间：{new Date(item.assignedAt).toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 无障碍 */}
        <section className="mb-6">
          <div className={`rounded-2xl p-4 sm:p-6 shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <div className="flex items-center">
              <Accessibility className={`w-5 h-5 mr-2 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
              <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>无障碍</h3>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
              为屏幕阅读器用户提供语音公告支持，可开启高对比度模式提升可读性
            </p>

            <div className="mt-4 space-y-3">
              <div className={`flex items-center justify-between rounded-xl px-3 py-2.5 border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>高对比度模式</span>
                <HighContrastToggle showLabel={false} />
              </div>

              <ScreenReaderToggle />

              <Button variant="ghost"
                onClick={handleAnnounceTest}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white dark:text-white text-sm font-medium px-4 py-2.5 transition-colors"
              >
                <Megaphone className="w-4 h-4" />
                屏幕阅读器公告测试
              </Button>

              {a11yStatus && (
                <p role="status" className={`text-sm text-center ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
                  {a11yStatus}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 应用信息 */}
        <section className="mt-8">
          <div className={`rounded-2xl p-6 shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-4`}>关于应用</h3>
            <div className="space-y-3">
              <div
                className={`flex justify-between items-center cursor-pointer hover:bg-gray-50 -mx-2 px-2 py-1 rounded-lg ${darkMode ? 'hover:bg-gray-700' : ''}`}
                onClick={() => setShowVersionHistory(true)}
              >
                <span className={darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}>版本</span>
                <div className="flex items-center gap-2">
                  <span className={darkMode ? 'text-white font-medium' : 'text-gray-800 font-medium'}>{APP_VERSION}</span>
                  <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">查看历史</span>
                </div>
              </div>

              <div className={`rounded-xl border px-3 py-3 ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>应用更新</span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCheckUpdates}
                      disabled={updateState === 'checking'}
                      icon={<RefreshCw className={updateState === 'checking' ? 'animate-spin' : ''} />}
                    >
                      {updateState === 'checking' ? '检查中…' : '检查更新'}
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handleApplyUpdate}
                      disabled={updateState !== 'available'}
                    >
                      立即更新
                    </Button>
                  </div>
                </div>
                {updateMessage && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`mt-2 text-xs ${
                      updateState === 'available'
                        ? 'text-green-600 dark:text-green-400'
                        : updateState === 'error'
                          ? 'text-red-600 dark:text-red-400'
                          : updateState === 'unavailable'
                            ? 'text-amber-600 dark:text-amber-400'
                            : darkMode
                              ? 'text-gray-300'
                              : 'text-gray-500'
                    }`}
                  >
                    {updateMessage}
                  </p>
                )}
              </div>

              <div className="flex justify-between items-center">
                <span className={darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}>功能</span>
                <span className={`${darkMode ? 'text-white' : 'text-gray-800'} font-medium text-right`}>双语阅读 + 单词测试 + 官方课程</span>
              </div>
              <div className="flex justify-between items-center">
                <span className={darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}>软件所有人</span>
                <span className={darkMode ? 'text-white font-medium' : 'text-gray-800 font-medium'}>LZ</span>
              </div>
            </div>
          </div>
        </section>

        {/* 使用提示 */}
        <section className="mt-6">
          <div className={`rounded-2xl p-4 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-amber-50 border-amber-100'}`}>
            <h4 className={`font-medium mb-2 flex items-center gap-1.5 ${darkMode ? 'text-white' : 'text-amber-800'}`}>
              <Lightbulb className="w-4 h-4" />{t('settings.tips', '使用提示')}
            </h4>
            <ul className={`text-sm space-y-1 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-amber-700'}`}>
              <li>• 点击单词可查看音标和释义</li>
              <li>• 点击喇叭图标可朗读文章</li>
              <li>• 单词测试时可设置自动播放读音</li>
              <li>• 在设置中可选择男声/女声</li>
            </ul>
          </div>
        </section>
      </PageContainer>

      {/* 版本历史弹窗 */}
      {showVersionHistory && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setShowVersionHistory(false);
          }}
        >
          <div
            ref={versionDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="version-history-title"
            className={`rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-surface'}`}
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-700">
              <h3 id="version-history-title" className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>版本历史</h3>
              <Button
                ref={versionCloseRef}
                onClick={() => setShowVersionHistory(false)}
                aria-label={t('settings.closeVersionHistory', '关闭版本历史')}
                variant="ghost"
                size="sm"
                className="!px-2"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="overflow-y-auto max-h-[calc(80vh-60px)] p-4">
              <div className="space-y-4">
                {versionHistory.map((item) => (
                  <div key={item.version} className={`p-4 rounded-xl border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex justify-between items-center mb-2">
                      <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>v{item.version}</h4>
                      <span className={`text-xs ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>{item.date}</span>
                    </div>
                    <ul className={`text-sm space-y-1 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>
                      {item.changes.map((change, cIndex) => (
                        <li key={cIndex}>• {change}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
