import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Clock, Library, BookOpen, GraduationCap, School, Calendar, Check, X, ChevronLeft, ChevronRight, FileText, ClipboardList, Gamepad2, Lightbulb, Globe, Bot, Video, Pin, Flame } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import UpNextRecommendations from '../components/home/UpNextRecommendations';
import HomeDashboardWidgets from '../components/home/HomeDashboardWidgets';
import ContinueResumeCard from '../components/home/ContinueResumeCard';
import type { CourseTitleMap } from '../components/home/continueResumeData';
import LearningParamsSummary from '../components/home/LearningParamsSummary';
import ProfileWelcomeCard from '../components/home/ProfileWelcomeCard';
import DailyPlanCard from '../components/plan/DailyPlanCard';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import ProgressRing from '../components/ui/ProgressRing';
import XpWidget from '../components/XpWidget';
import { LEVELS, Level } from '../types';
import type { HomeDigest } from '../services/home/homeDigest';
import { getCompactHomeDigest } from '../components/home/homeCompactDigest';
import { getCountryOfTheDay, Country } from '../data/countries';
import { useApp } from '../context/useApp';
import { getReadingTime, formatReadingTime, getCourseOverallProgress, checkIn, isCheckedIn, getMonthlyCheckInCount, getYearlyCheckInCount, getCheckInDatesByMonth } from '../utils/storage';
import { addXp } from '../services/gamification/xp';
import { useToast } from '../components/ui/useToast';
import { logger } from '../utils/logger';
import { isOnboardingComplete, loadOnboarding } from '../services/onboarding/profileStorage';
import { normalizePlacementLevel } from '../services/onboarding/placement';
import { trackEvent } from '../services/analytics/eventBus';
import { processGoalEvents } from '../services/goals/goalService';
import { markTaskDone } from '../services/plan/dailyPlan';
import { prefetchRoute } from '../components/perf/prefetchRoute';

const HomePage: React.FC = () => {
  const { selectedLevel, setSelectedLevel, favorites, darkMode } = useApp();
  const { t } = useTranslation();
  const { toast } = useToast();
  const [totalReadingTime, setTotalReadingTime] = useState(0);

  // 打卡相关状态
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [checkInSuccess, setCheckInSuccess] = useState(false);
  const [todayCheckedIn, setTodayCheckedIn] = useState(false);
  const checkInTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (checkInTimerRef.current) clearTimeout(checkInTimerRef.current);
  }, []);

  // 今日国家
  const [countryOfTheDay, setCountryOfTheDay] = useState<Country | null>(null);
  // 首页摘要：来自构建期生成的紧凑索引，无需在首屏后加载数十 MB 语料
  const [digest] = useState<HomeDigest>(() => getCompactHomeDigest());

  useEffect(() => {
    setTotalReadingTime(getReadingTime());
    const today = new Date().toISOString().split('T')[0];
    setTodayCheckedIn(isCheckedIn(today));
    setCountryOfTheDay(getCountryOfTheDay());
  }, []);

  // 首屏完成后利用空闲时间预取轻量路由块（列表/听力/搜索均已改为紧凑索引），
  // 不阻塞首屏，也不预取任何完整重型语料。
  useEffect(() => {
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout?: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const run = () => {
      for (const to of ['/articles', '/listening', '/search']) {
        prefetchRoute(to).catch(() => {});
      }
    };
    if (typeof idleWindow.requestIdleCallback === 'function') {
      const handle = idleWindow.requestIdleCallback(run, { timeout: 2500 });
      return () => idleWindow.cancelIdleCallback?.(handle);
    }
    const handle = window.setTimeout(run, 1800);
    return () => window.clearTimeout(handle);
  }, []);

  // Apply the placement level from onboarding as the default level the first
  // time the app runs (before the user has made an explicit level choice).
  useEffect(() => {
    if (!isOnboardingComplete()) return;
    const profile = loadOnboarding();
    if (!profile) return;
    let hasStoredLevel = false;
    try {
      hasStoredLevel = localStorage.getItem('linguaread_selected_level') !== null;
    } catch {
      hasStoredLevel = false;
    }
    if (hasStoredLevel) return;
    const placed = normalizePlacementLevel(profile.level);
    if (placed) setSelectedLevel(placed);
  }, [setSelectedLevel]);

  const { monthlyCount, yearlyCount, checkInDates } = useMemo(
    () => ({
      monthlyCount: getMonthlyCheckInCount(selectedYear, selectedMonth),
      yearlyCount: getYearlyCheckInCount(selectedYear),
      checkInDates: getCheckInDatesByMonth(selectedYear, selectedMonth),
    }),
    [selectedYear, selectedMonth]
  );

  // 本周活跃度（周一 → 周日），用于首页的轻量打卡柱状图
  const weeklyActivity = useMemo(() => {
    const now = new Date();
    const todayKey = now.toISOString().split('T')[0];
    const dayOfWeek = now.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(now);
    monday.setDate(now.getDate() + mondayOffset);
    const labels = ['一', '二', '三', '四', '五', '六', '日'];
    return labels.map((label, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      return { label, key, active: checkInDates.includes(key), isToday: key === todayKey };
    });
  }, [checkInDates]);

  const weeklyCheckedCount = weeklyActivity.filter((d) => d.active).length;

  const handleCheckIn = () => {
    const result = checkIn();
    if (result) {
      setCheckInSuccess(true);
      setTodayCheckedIn(true);
      // Feed the learning-event bus so goals/quests can auto-track check-ins.
      trackEvent('check_in', { date: result.date });
      processGoalEvents();
      // Tick the check-in task off in today's plan card.
      markTaskDone(`checkin:${result.date}`);
      try {
        addXp('checkIn');
      } catch (error) {
        logger.error('[HomePage] Could not award check-in XP:', error);
        toast({ description: t('home.xpFailed', '打卡成功，但经验值记录失败，请稍后重试'), variant: 'warning' });
      }
      if (checkInTimerRef.current) clearTimeout(checkInTimerRef.current);
      checkInTimerRef.current = setTimeout(() => {
        checkInTimerRef.current = null;
        setCheckInSuccess(false);
      }, 2000);
    }
  };

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month - 1, 1).getDay();
  };

  const examLevels = digest?.examLevels ?? [];

  // 首页已有课程预览数据，直接复用它为“继续学习”卡片补上中文课程名。
  const courseTitles = useMemo<CourseTitleMap>(() => {
    const map: Record<string, { title: string; unitCount: number }> = {};
    for (const course of digest?.coursePreview ?? []) {
      map[course.id] = { title: course.titleZh, unitCount: course.unitCount };
    }
    return map;
  }, [digest]);
  const selectedLevelLabel = LEVELS.find((level) => level.id === selectedLevel)?.nameZh;

  // 每日谚语 / 习语（按日期轮换）
  const todayQuote = digest?.quote ?? null;
  const todayIdiom = digest?.idiom ?? null;

  // 背景色
  const bgClass = darkMode ? 'bg-gradient-to-b from-gray-900 to-gray-800' : 'bg-gradient-to-b from-indigo-50/50 to-white';
  const cardBgClass = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100';
  const textPrimaryClass = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondaryClass = 'text-text-muted';

  return (
    <div className={`min-h-screen ${bgClass}`}>
      <Header />

      <PageContainer width="wide">
        <PageHeader
          title={t('home.welcome', '欢迎来到老刘爱英语')}
          subtitle={t('home.subtitle', '选择您的学习级别，开始双语阅读之旅')}
          icon={<Sparkles />}
          actions={
            <Button aria-label="打开学习日历" size="sm" variant="soft" icon={<Calendar />} onClick={() => setShowCheckIn(true)}>
              {todayCheckedIn ? t('home.checkedIn', '已打卡') : t('home.checkIn', '打卡')}
            </Button>
          }
          className="mb-4"
        />
        {/* ① Hero 带：欢迎语 + 级别快捷切换 + 每日谚语 */}
        <section data-testid="home-hero" className="relative mb-4 overflow-hidden rounded-card-lg bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white shadow-e3 xl:mb-5">
          {/* 渐变网格 + 光晕：纯装饰，不参与无障碍树 */}
          <div className="bg-mesh absolute inset-0 opacity-95" aria-hidden="true" />
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/15 blur-3xl motion-safe:animate-glow-pulse" aria-hidden="true" />
          <div className="absolute -bottom-28 -left-10 h-56 w-56 rounded-full bg-fuchsia-300/25 blur-3xl" aria-hidden="true" />
          <div className="bg-dots absolute inset-0 text-white/[0.07]" aria-hidden="true" />

          <div className="relative z-10 flex flex-col gap-6 p-6 xl:flex-row xl:items-center xl:gap-10 xl:p-8">
            <div className="min-w-0 flex-1">
              <p className="eyebrow flex items-center gap-2 text-white/85">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                DAILY READING · 每日阅读
              </p>
              <h2 className="mt-2 text-2xl font-black leading-zh text-white xl:text-4xl">
                {t('home.heroTitle', '每天进步一点点')}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-white/85 xl:text-base">
                {t('home.heroSubtitle', '与全球学习者一起，开启双语阅读之旅')}
              </p>
              <p className="mt-1 text-xs text-white/80">{t('home.heroTagline', 'Read a little every day, grow a lot over time.')}</p>

              {/* 主行动按钮 */}
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  to="/articles"
                  className="inline-flex h-11 items-center gap-2 rounded-control bg-white px-5 text-sm font-bold text-indigo-700 shadow-e2 transition-all duration-fast hover:-translate-y-0.5 hover:shadow-e3 focus-glow"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  {t('home.startReading', '开始阅读')}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/courses"
                  className="inline-flex h-11 items-center gap-2 rounded-control border border-white/30 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur transition-all duration-fast hover:-translate-y-0.5 hover:bg-white/20 focus-glow"
                >
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  {t('home.viewCourses', '浏览课程')}
                </Link>
              </div>

              {/* 级别快捷切换 */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs text-white/70">{t('home.selectLevelLabel', '学习级别')}</span>
                {LEVELS.map((level) => (
                  <Button
                    key={level.id}
                    onClick={() => setSelectedLevel(level.id as Level)}
                    size="sm"
                    variant="soft"
                    className={`!h-auto !px-4 !py-2 !rounded-xl !text-sm !gap-1.5 transition-all ${
                      selectedLevel === level.id
                        ? '!bg-white !text-indigo-700 shadow-md'
                        : '!bg-white/15 !text-white hover:!bg-white/25'
                    }`}
                    aria-label={t('home.selectLevel', '选择' + level.nameZh)}
                  >
                    <span aria-hidden="true">{level.icon}</span>
                    <span>{level.nameZh}</span>
                    {selectedLevel === level.id && <Check className="h-3.5 w-3.5" />}
                  </Button>
                ))}
              </div>
            </div>

            {/* 每日谚语 / 习语卡片 */}
            <div className="glass-strong xl:w-[380px] flex-shrink-0 rounded-card p-5 text-text-primary shadow-e3">
              <div className="mb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
                <span className="text-xs font-semibold text-text-secondary">{t('home.dailyQuote', '每日谚语')}</span>
                <span className="ml-auto text-[10px] tracking-widest text-text-muted">DAILY</span>
              </div>
              <p className="mb-1 font-serif text-sm italic leading-relaxed text-text-primary">
                {todayQuote ? `"${todayQuote.text}"` : '\u00a0'}
              </p>
              <p className="text-right text-xs text-text-muted">— {todayQuote?.author ?? ''}</p>
              <div className="hairline-top mt-3 pt-3">
                <p className="mb-0.5 text-xs text-text-primary">
                  <Pin className="mr-1 inline h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
                  <span className="font-semibold">{t('home.idiom', '习语：')}</span>{todayIdiom?.phrase ?? ''}
                </p>
                <p className="text-xs text-text-muted">{todayIdiom?.meaning ?? ''}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 学习概览：放在 Hero 之后，首屏先看到主行动，再看到仪表盘。 */}
        <div className="mb-4 xl:mb-5">
          <HomeDashboardWidgets />
        </div>

        {/* 学习快捷卡片：继续上次内容 + 当前学习参数（不改动 Hero / 仪表盘结构） */}
        <section
          data-testid="home-learning-shortcuts"
          className="grid grid-cols-1 gap-4 mb-4 xl:grid-cols-2 xl:gap-5 xl:mb-5"
        >
          <ContinueResumeCard courseTitles={courseTitles} />
          <LearningParamsSummary levelLabel={selectedLevelLabel} />
        </section>

        {/* 个性化：测评级别 / 目标 / 兴趣 / 提醒时间 */}
        <ProfileWelcomeCard className="mb-4 xl:mb-5" />

        {/* 经验等级带 */}
        <XpWidget className="mb-4 xl:mb-5" />

        {/* 今日学习计划：SRS / 课程 / 薄弱点 / 目标 / 打卡 */}
        <DailyPlanCard className="mb-4 xl:mb-5" />

        {/* ② 指标条：累计时长 / 本月打卡 / 生词本 / 文章库 / 打卡按钮 */}
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5 xl:gap-4 mb-4 xl:mb-5"
        >
          <div className="surface-card hover-lift flex items-center gap-3 p-4">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-control bg-gradient-to-br from-indigo-50 to-violet-100 text-indigo-600 dark:from-indigo-900/40 dark:to-violet-900/30 dark:text-indigo-300">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-lg font-bold tabular-nums tracking-tight text-text-primary">{totalReadingTime > 0 ? formatReadingTime(totalReadingTime) : '0分钟'}</p>
              <p className="text-xs text-text-muted">累计时长</p>
            </div>
          </div>

          <div className="surface-card hover-lift flex items-center gap-3 p-4">
            <ProgressRing
              progress={Math.min(100, (monthlyCount / 30) * 100)}
              size={46}
              strokeWidth={5}
              showLabel={false}
              color="#34d399"
              label="本月打卡进度"
              className="flex-shrink-0"
            />
            <div className="min-w-0">
              <p className="truncate text-lg font-bold tabular-nums tracking-tight text-text-primary">{monthlyCount} <span className="text-sm font-medium text-text-muted">天</span></p>
              <p className="text-xs text-text-muted">本月打卡 / 30</p>
            </div>
          </div>

          <Link to="/vocabulary" className="surface-card hover-lift flex items-center gap-3 p-4">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-control bg-gradient-to-br from-rose-50 to-pink-100 text-rose-500 dark:from-rose-900/40 dark:to-pink-900/30 dark:text-rose-300">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-lg font-bold tabular-nums tracking-tight text-text-primary">{favorites.length} <span className="text-sm font-medium text-text-muted">个</span></p>
              <p className="text-xs text-text-muted">生词本</p>
            </div>
          </Link>

          <Link to="/articles" className="surface-card hover-lift flex items-center gap-3 p-4">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-control bg-gradient-to-br from-amber-50 to-orange-100 text-amber-600 dark:from-amber-900/40 dark:to-orange-900/30 dark:text-amber-300">
              <Library className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-lg font-bold tabular-nums tracking-tight text-text-primary">{digest?.articleCount ?? 0} <span className="text-sm font-medium text-text-muted">篇</span></p>
              <p className="text-xs text-text-muted">文章库</p>
            </div>
          </Link>

          <Button
            onClick={() => setShowCheckIn(true)}
            variant={todayCheckedIn ? 'success' : 'primary'}
            className="!h-auto !py-4 !rounded-card col-span-2 sm:col-span-1 !justify-start !text-left shadow-e1 hover:shadow-glow"
          >
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-control bg-white/20">
              <Calendar className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 text-left">
              <span className="block truncate text-lg font-bold">{todayCheckedIn ? t('home.checkedIn', '已打卡') : t('home.checkIn', '打卡')}</span>
              <span className="block text-xs text-white/85">{todayCheckedIn ? t('home.tomorrow', '明天继续加油') : t('home.checkInXp', '立即打卡 +10 XP')}</span>
            </span>
          </Button>
        </motion.section>

        {/* ③ 功能磁贴带：AI助手 / 单词游戏 / 视频学习 / 学习方法 */}
        <section className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 gap-3 xl:gap-4 mb-4 xl:mb-5">
          <Link
            to="/ai-assistant"
            className={`${darkMode ? 'from-violet-900 to-indigo-900' : 'from-violet-500 to-indigo-600'} bg-gradient-to-br rounded-card p-4 xl:p-5 text-white hover:shadow-e2 transition-all duration-fast focus-glow flex items-center gap-3 motion-safe:hover:-translate-y-0.5`}
          >
            <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Bot className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm xl:text-base font-bold">AI助手</h3>
              <p className="text-white/85 text-xs hidden xl:block">英语问题智能解答</p>
            </div>
            <ArrowRight className="w-4 h-4 text-white/85 hidden xl:block flex-shrink-0" />
          </Link>
          <Link
            to="/word-game"
            className={`${darkMode ? 'from-violet-900 to-violet-900' : 'from-violet-500 to-violet-600'} bg-gradient-to-br rounded-card p-4 xl:p-5 text-white hover:shadow-e2 transition-all duration-fast focus-glow flex items-center gap-3 motion-safe:hover:-translate-y-0.5`}
          >
            <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm xl:text-base font-bold">单词游戏</h3>
              <p className="text-white/85 text-xs hidden xl:block">通过游戏轻松记单词</p>
            </div>
            <ArrowRight className="w-4 h-4 text-white/85 hidden xl:block flex-shrink-0" />
          </Link>
          <Link
            to="/video-learning"
            className={`${darkMode ? 'from-rose-900 to-pink-900' : 'from-rose-500 to-pink-600'} bg-gradient-to-br rounded-card p-4 xl:p-5 text-white hover:shadow-e2 transition-all duration-fast focus-glow flex items-center gap-3 motion-safe:hover:-translate-y-0.5`}
          >
            <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Video className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm xl:text-base font-bold">视频学习</h3>
              <p className="text-white/85 text-xs hidden xl:block">看视频学地道英语</p>
            </div>
            <ArrowRight className="w-4 h-4 text-white/85 hidden xl:block flex-shrink-0" />
          </Link>
          <Link
            to="/learning-methods"
            className={`${darkMode ? 'from-amber-900 to-orange-900' : 'from-amber-500 to-orange-600'} bg-gradient-to-br rounded-card p-4 xl:p-5 text-white hover:shadow-e2 transition-all duration-fast focus-glow flex items-center gap-3 motion-safe:hover:-translate-y-0.5`}
          >
            <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm xl:text-base font-bold">学习方法</h3>
              <p className="text-white/85 text-xs hidden xl:block">掌握高效学习技巧</p>
            </div>
            <ArrowRight className="w-4 h-4 text-white/85 hidden xl:block flex-shrink-0" />
          </Link>
        </section>

        {/* ④ 学习带：今日学习路径 (2/3) + 每日国家 (1/3) */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 xl:gap-5 mb-4 xl:mb-5 items-stretch">
          <div className={`${cardBgClass} rounded-xl p-5 shadow-sm border xl:col-span-2`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <GraduationCap className={`w-5 h-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                <h2 className={`text-base font-semibold ${textPrimaryClass}`}>今日学习</h2>
              </div>
              <span className={`text-xs ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>学习路径</span>
            </div>
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
              {[
                { step: 1, label: '每日阅读', desc: '完成1篇双语文章', icon: BookOpen, path: '/articles' },
                { step: 2, label: '词汇巩固', desc: '复习5个生词', icon: Lightbulb, path: '/vocabulary' },
                { step: 3, label: '视频学习', desc: '观看1个英语视频', icon: Video, path: '/video-learning' },
                { step: 4, label: '效果检查', desc: '完成课后练习', icon: ClipboardList, path: '/courses' },
              ].map((item) => (
                <Link
                  key={item.step}
                  to={item.path}
                  className={`flex flex-col gap-2 rounded-control p-3.5 transition-colors focus-glow group ${
                    darkMode ? 'bg-gray-700/60 hover:bg-gray-700' : 'bg-gray-50 hover:bg-indigo-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                      darkMode ? 'bg-indigo-900 text-indigo-400' : 'bg-indigo-100 text-indigo-600'
                    }`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-300">{t('home.step', '第')}{item.step}{t('home.stepUnit', '步')}</span>
                  </div>
                  <div className="min-w-0">
                    <p className={`text-sm font-medium ${textPrimaryClass} truncate`}>{item.label}</p>
                    <p className={`text-xs ${textSecondaryClass} truncate`}>{item.desc}</p>
                  </div>
                  <span className={`flex items-center gap-1 text-xs font-medium ${darkMode ? 'text-indigo-400' : 'text-indigo-600'} opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity`}>
                    开始 <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>

            {/* 本周活跃度：轻量柱状图，数据来自真实打卡记录 */}
            <div className="hairline-top mt-4 pt-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-text-primary">本周活跃度</h3>
                  <span className="hidden text-[11px] text-text-muted sm:inline">Weekly activity</span>
                </div>
                <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-600 dark:bg-violet-900/30 dark:text-violet-300">
                  已打卡 <span className="tabular-nums">{t('home.checkedInDays', { count: weeklyCheckedCount, defaultValue: '{{count}}/7 天' })}</span>
                </span>
              </div>
              <div className="flex h-24 items-stretch gap-2" role="img" aria-label={t('home.weeklyCheckInAria', { count: weeklyCheckedCount, defaultValue: '本周打卡 {{count}} 天' })}>
                {weeklyActivity.map((day) => (
                  <div key={day.key} className="flex flex-1 flex-col items-center gap-1.5">
                    <div className="flex w-full flex-1 items-end overflow-hidden rounded-md bg-surface-raised ring-1 ring-inset ring-border-subtle">
                      <div
                        className={`w-full rounded-md transition-all duration-slow ${
                          day.active
                            ? `bg-gradient-to-t from-indigo-500 to-violet-500 ${day.isToday ? 'h-full' : 'h-3/4'}`
                            : 'h-1.5 bg-border-default'
                        }`}
                      />
                    </div>
                    <span className={`text-[11px] font-medium ${day.isToday ? 'text-violet-600 dark:text-violet-300' : 'text-text-muted'}`}>
                      {day.label}{day.isToday ? '·今' : ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {countryOfTheDay && (
            <div className={`${cardBgClass} rounded-xl shadow-sm border overflow-hidden flex flex-col`}>
              <div className={`p-4 ${darkMode ? 'bg-gradient-to-r from-indigo-900 to-indigo-900' : 'bg-gradient-to-r from-indigo-500 to-indigo-600'} text-white`}>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{countryOfTheDay.flag}</span>
                  <div>
                    <h3 className="text-base font-bold">{countryOfTheDay.name}</h3>
                    <p className="text-white/85 text-sm">{countryOfTheDay.nameZh}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-2 text-xs text-white/85">
                  <span>首都: {countryOfTheDay.capital}</span>
                  <span>语言: {countryOfTheDay.language}</span>
                </div>
              </div>
              <div className="p-4 flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded ${darkMode ? 'bg-indigo-900/50 text-indigo-300' : 'bg-indigo-50 text-indigo-600'}`}>
                    难度: {countryOfTheDay.difficulty}
                  </span>
                  <span className={`text-xs ${textSecondaryClass}`}>每日更新</span>
                </div>
                <p className={`text-sm leading-relaxed font-serif text-text-muted line-clamp-6`}>
                  {countryOfTheDay.introduction}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* ⑤ 课程带：英语官方课程 (2/3) + 考前冲刺 (1/3) */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 xl:gap-5 mb-4 xl:mb-5 items-stretch">
          <div className={`${cardBgClass} rounded-xl p-5 shadow-sm border xl:col-span-2`}>
            <Link
              to="/courses"
              className={`flex items-center justify-between p-4 rounded-xl mb-4 ${darkMode ? 'bg-gradient-to-r from-indigo-900 to-violet-900 hover:from-indigo-800 hover:to-violet-800' : 'bg-gradient-to-r from-indigo-500 to-violet-600 hover:shadow-xl'} transition-all`}
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center">
                  <Library className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-base xl:text-lg font-bold text-white">英语官方课程</h3>
                  <p className="text-white/85 text-xs xl:text-sm">官方教材，同步学习 · 共 {digest?.courseCount ?? 0} 门课程</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-white flex-shrink-0" />
            </Link>
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
              {digest?.coursePreview.map((course) => {
                const progress = getCourseOverallProgress(course.id, course.unitCount);
                return (
                  <Link
                    key={course.id}
                    to={`/courses/${course.id}`}
                    className={`rounded-xl p-3 transition-colors ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-indigo-50'}`}
                  >
                    <div className="flex items-center gap-1.5 mb-2">
                      {course.level === 'elementary' && <School className="w-4 h-4 text-green-500 flex-shrink-0" />}
                      {course.level === 'junior' && <BookOpen className="w-4 h-4 text-indigo-500 flex-shrink-0" />}
                      {course.level === 'senior' && <GraduationCap className="w-4 h-4 text-violet-500 flex-shrink-0" />}
                      {course.level === 'university' && <Library className="w-4 h-4 text-amber-500 flex-shrink-0" />}
                      <span className={`text-sm font-medium truncate ${textPrimaryClass}`}>{course.titleZh}</span>
                    </div>
                    <div className={`h-1.5 ${darkMode ? 'bg-gray-600' : 'bg-gray-200'} rounded-full overflow-hidden mb-1.5`}>
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${progress}%` }} />
                    </div>
                    <span className={`text-xs ${textSecondaryClass}`}>{progress}% 完成</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <Link
            to="/exam-papers"
            className={`${darkMode ? 'bg-gradient-to-br from-red-900 to-orange-900 hover:from-red-800 hover:to-orange-800' : 'bg-gradient-to-br from-red-500 to-orange-500 hover:shadow-xl'} rounded-xl p-5 text-white transition-all flex flex-col justify-between`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">考前冲刺</h3>
                <p className="text-white/85 text-sm">快速进入考试准备模式</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {examLevels.map((level) => (
                  <span key={level.id} className="text-xs bg-white/20 px-2.5 py-1 rounded-full">{level.name}</span>
                ))}
              </div>
              <ArrowRight className="w-5 h-5 flex-shrink-0" />
            </div>
          </Link>
        </section>

        {/* ⑥ 信息带：考试试卷集 / 快速浏览 / 学习小贴士 / 每日推荐 */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-5 items-stretch">
          <div className={`${cardBgClass} rounded-xl p-5 shadow-sm border`}>
            <div className="flex items-center space-x-2 mb-4">
              <ClipboardList className="w-5 h-5 text-red-500" />
              <h2 className={`text-base font-semibold ${textPrimaryClass}`}>考试试卷集</h2>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {examLevels.map((level) => {
                const examCount = level.count;
                return (
                  <Link
                    key={level.id}
                    to="/exam-papers"
                    className={`${level.color} rounded-xl p-3 text-white hover:opacity-80 transition-opacity`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs opacity-80">{level.name}</span>
                      <FileText className="w-3.5 h-3.5 opacity-60" />
                    </div>
                    <p className="font-bold text-base">{examCount}套</p>
                    <p className="text-xs opacity-70">试卷</p>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className={`${cardBgClass} rounded-xl p-5 shadow-sm border`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Globe className="w-5 h-5 text-indigo-500" />
                <h2 className={`text-base font-semibold ${textPrimaryClass}`}>快速浏览</h2>
              </div>
              <Link
                to="/articles"
                className={`text-xs ${darkMode ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'} flex items-center gap-1`}
              >
                查看全部 <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: t('level.elementary', '小学'), level: 'elementary', icon: BookOpen, color: darkMode ? 'bg-green-900/60 hover:bg-green-900 text-green-300' : 'bg-green-50 hover:bg-green-100 text-green-700', count: digest?.articleCountByLevel.elementary ?? 0 },
                { label: t('level.junior', '初中'), level: 'junior', icon: Library, color: darkMode ? 'bg-indigo-900/60 hover:bg-indigo-900 text-indigo-300' : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700', count: digest?.articleCountByLevel.junior ?? 0 },
                { label: t('level.senior', '高中'), level: 'senior', icon: GraduationCap, color: darkMode ? 'bg-violet-900/60 hover:bg-violet-900 text-violet-300' : 'bg-violet-50 hover:bg-violet-100 text-violet-700', count: digest?.articleCountByLevel.senior ?? 0 },
                { label: t('level.university', '大学'), level: 'university', icon: School, color: darkMode ? 'bg-amber-900/60 hover:bg-amber-900 text-amber-300' : 'bg-amber-50 hover:bg-amber-100 text-amber-700', count: digest?.articleCountByLevel.university ?? 0 },
              ].map((item) => (
                <Link
                  key={item.level}
                  to={`/articles?level=${item.level}`}
                  className={`rounded-xl p-3 text-center transition-colors ${item.color}`}
                >
                  <item.icon className="w-6 h-6 mx-auto mb-1" aria-hidden="true" />
                  <div className="text-sm font-medium">{item.label}</div>
                  <div className={`text-xs ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>{item.count}篇</div>
                </Link>
              ))}
            </div>
          </div>

          <div className={`${cardBgClass} rounded-xl p-5 shadow-sm border`}>
            <div className="flex items-center space-x-2 mb-4">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <h2 className={`text-base font-semibold ${textPrimaryClass}`}>学习小贴士</h2>
            </div>
            <div className="space-y-3">
              {[
                '每天坚持阅读10分钟，效果远超周末突击',
                '遇到不懂的单词，先联系上下文猜意思，再查词典',
                '大声朗读有助于记忆，发音也更标准',
                '用英语写日记，哪怕只有几句话',
              ].map((tip, i) => (
                <div key={i} className={`flex items-start gap-2 text-xs xl:text-sm text-text-muted`}>
                  <Pin className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>

        </section>

        {/* ⑦ 每日推荐：真实推荐引擎（services/recommendation） */}
        <section className="mt-4 xl:mt-5">
          <div className="flex items-center space-x-2 mb-3 px-1">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <h2 className={`text-base xl:text-lg font-semibold ${textPrimaryClass}`}>每日推荐</h2>
          </div>
          <UpNextRecommendations />
        </section>
      </PageContainer>


      {/* 打卡弹窗 */}
      {showCheckIn && (
        <div className="fixed inset-0 z-modal flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm">
          <div className="surface-card relative w-full max-w-sm overflow-hidden shadow-e4">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" />
            {/* 打卡成功提示 */}
            {checkInSuccess && (
              <div className="glass-strong absolute inset-0 z-10 flex items-center justify-center">
                <div className="text-center" role="status" aria-live="polite">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-500" />
                  </div>
                  <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">{t('home.checkInSuccess', '打卡成功！')}</p>
                </div>
              </div>
            )}

            {/* 弹窗头部 */}
            <div className={`flex items-center justify-between p-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
              <h3 className={`text-lg font-semibold ${textPrimaryClass}`}>学习打卡</h3>
              <Button
                onClick={() => setShowCheckIn(false)}
                variant="ghost"
                size="sm"
                className="icon-button !px-1.5 text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-gray-200"
                aria-label={t('common.close', '关闭')}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* 打卡内容 */}
            <div className="p-4">
              {/* 打卡按钮 */}
              <Button
                onClick={handleCheckIn}
                disabled={todayCheckedIn}
                variant={todayCheckedIn ? 'secondary' : 'primary'}
                size="lg"
                fullWidth
                className="mb-4"
              >
                {todayCheckedIn ? t('home.todayCheckedIn', '今日已打卡') : t('home.checkInNow', '立即打卡')}
              </Button>

              {/* 统计信息 */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className={`${darkMode ? 'bg-indigo-900/50' : 'bg-indigo-50'} rounded-xl p-3 text-center`}>
                  <p className={`text-2xl font-bold ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>{monthlyCount}</p>
                  <p className={`text-xs ${textSecondaryClass}`}>本月打卡</p>
                </div>
                <div className={`${darkMode ? 'bg-green-900/50' : 'bg-green-50'} rounded-xl p-3 text-center`}>
                  <p className={`text-2xl font-bold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>{yearlyCount}</p>
                  <p className={`text-xs ${textSecondaryClass}`}>本年打卡</p>
                </div>
              </div>

              {/* 月份选择 */}
              <div className="flex items-center justify-between mb-3">
                <Button
                  onClick={() => {
                    if (selectedMonth === 1) {
                      setSelectedMonth(12);
                      setSelectedYear(selectedYear - 1);
                    } else {
                      setSelectedMonth(selectedMonth - 1);
                    }
                  }}
                  variant="ghost"
                  size="sm"
                  className="icon-button !px-2"
                  aria-label={t('home.prevMonth', '上个月')}
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </Button>
                <span className={`font-medium ${textPrimaryClass}`}>
                  {selectedYear}年{selectedMonth}月
                </span>
                <Button
                  onClick={() => {
                    if (selectedMonth === 12) {
                      setSelectedMonth(1);
                      setSelectedYear(selectedYear + 1);
                    } else {
                      setSelectedMonth(selectedMonth + 1);
                    }
                  }}
                  variant="ghost"
                  size="sm"
                  className="icon-button !px-2"
                  aria-label={t('home.nextMonth', '下个月')}
                >
                  <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </Button>
              </div>

              {/* 日历 */}
              <div className="grid grid-cols-7 gap-1 text-center">
                {['日', '一', '二', '三', '四', '五', '六'].map((day, index) => (
                  <div key={index} className={`text-xs py-1 ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>
                    {day}
                  </div>
                ))}
                {Array.from({ length: getFirstDayOfMonth(selectedYear, selectedMonth) }).map((_, index) => (
                  <div key={`empty-${index}`} className="p-2" />
                ))}
                {Array.from({ length: getDaysInMonth(selectedYear, selectedMonth) }).map((_, index) => {
                  const day = index + 1;
                  const dateStr = `${selectedYear}-${String(selectedMonth).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  const isChecked = checkInDates.includes(dateStr);
                  const isToday = new Date().toISOString().split('T')[0] === dateStr;

                  return (
                    <div
                      key={day}
                      className={`p-2 text-sm rounded-full ${
                        isChecked
                          ? 'bg-green-500 text-white'
                          : isToday
                          ? darkMode ? 'bg-indigo-900 text-indigo-300' : 'bg-indigo-100 text-indigo-600'
                          : 'text-text-muted'
                      }`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
