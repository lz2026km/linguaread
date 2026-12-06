import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Clock, Library, BookOpen, GraduationCap, School, Calendar, Check, X, ChevronLeft, ChevronRight, FileText, ClipboardList, Gamepad2, Lightbulb, Globe, Bot, Video, Pin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import UpNextRecommendations from '../components/home/UpNextRecommendations';
import HomeDashboardWidgets from '../components/home/HomeDashboardWidgets';
import ProfileWelcomeCard from '../components/home/ProfileWelcomeCard';
import DailyPlanCard from '../components/plan/DailyPlanCard';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import XpWidget from '../components/XpWidget';
import { LEVELS, Level } from '../types';
import { loadHomeDigest, type HomeDigest } from '../services/home/homeDigest';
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
  // 首页摘要：内容语料在首屏后按需加载，只保留计数与预览数据
  const [digest, setDigest] = useState<HomeDigest | null>(null);

  useEffect(() => {
    setTotalReadingTime(getReadingTime());
    const today = new Date().toISOString().split('T')[0];
    setTodayCheckedIn(isCheckedIn(today));
    setCountryOfTheDay(getCountryOfTheDay());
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

  useEffect(() => {
    let cancelled = false;
    loadHomeDigest()
      .then((value) => {
        if (!cancelled) setDigest(value);
      })
      .catch(() => {
        // Content digest is decorative; the page stays usable without it.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const { monthlyCount, yearlyCount, checkInDates } = useMemo(
    () => ({
      monthlyCount: getMonthlyCheckInCount(selectedYear, selectedMonth),
      yearlyCount: getYearlyCheckInCount(selectedYear),
      checkInDates: getCheckInDatesByMonth(selectedYear, selectedMonth),
    }),
    [selectedYear, selectedMonth]
  );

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

  // 每日谚语 / 习语（按日期轮换）
  const todayQuote = digest?.quote ?? null;
  const todayIdiom = digest?.idiom ?? null;

  // 背景色
  const bgClass = darkMode ? 'bg-gradient-to-b from-gray-900 to-gray-800' : 'bg-gradient-to-b from-indigo-50/50 to-white';
  const cardBgClass = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100';
  const textPrimaryClass = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondaryClass = darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500';

  return (
    <div className={`min-h-screen ${bgClass}`}>
      <Header />

      <HomeDashboardWidgets />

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
        <section className="rounded-card p-6 xl:p-8 mb-4 xl:mb-5 bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 text-white shadow-lg">
          <div className="flex flex-col xl:flex-row xl:items-center gap-6 xl:gap-10">
            <div className="flex-1 min-w-0">
              <h2 className="text-xl xl:text-2xl font-bold mb-1.5 text-white">{t('home.heroTitle', '每天进步一点点')}</h2>
              <p className="text-white/85 text-sm xl:text-base mb-5">{t('home.heroSubtitle', '与全球学习者一起，开启双语阅读之旅')}</p>
              <div className="flex flex-wrap gap-2">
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
                    {selectedLevel === level.id && <Check className="w-3.5 h-3.5" />}
                  </Button>
                ))}
              </div>
            </div>
            <div className="xl:w-[400px] flex-shrink-0 bg-white/10 backdrop-blur rounded-xl p-4 border border-white/15">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-yellow-300" />
                <span className="text-xs font-medium text-white/85">{t('home.dailyQuote', '每日谚语')}</span>
              </div>
              <p className="text-sm italic mb-1 leading-relaxed">
                {todayQuote ? `"${todayQuote.text}"` : '\u00a0'}
              </p>
              <p className="text-xs text-white/85 text-right">— {todayQuote?.author ?? ''}</p>
              <div className="border-t border-white/15 mt-2 pt-2">
                <p className="text-xs mb-0.5">
                  <Pin className="inline w-3.5 h-3.5 text-yellow-300 mr-1" aria-hidden="true" />
                  <span className="font-medium">{t('home.idiom', '习语：')}</span>{todayIdiom?.phrase ?? ''}
                </p>
                <p className="text-xs text-white/85">{todayIdiom?.meaning ?? ''}</p>
              </div>
            </div>
          </div>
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
          className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 xl:gap-4 mb-4 xl:mb-5"
        >
          <div className={`${cardBgClass} rounded-xl p-4 shadow-sm border flex items-center gap-3`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${darkMode ? 'bg-indigo-900/60 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
              <Clock className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className={`text-lg font-bold ${textPrimaryClass} truncate`}>{totalReadingTime > 0 ? formatReadingTime(totalReadingTime) : '0分钟'}</p>
              <p className={`text-xs ${textSecondaryClass}`}>累计时长</p>
            </div>
          </div>
          <div className={`${cardBgClass} rounded-xl p-4 shadow-sm border flex items-center gap-3`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${darkMode ? 'bg-green-900/60 text-green-400' : 'bg-green-50 text-green-600'}`}>
              <Calendar className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className={`text-lg font-bold ${textPrimaryClass} truncate`}>{monthlyCount} 天</p>
              <p className={`text-xs ${textSecondaryClass}`}>本月打卡</p>
            </div>
          </div>
          <Link to="/vocabulary" className={`${cardBgClass} rounded-xl p-4 shadow-sm border flex items-center gap-3 hover:shadow-md transition-shadow`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${darkMode ? 'bg-rose-900/60 text-rose-400' : 'bg-rose-50 text-rose-500'}`}>
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className={`text-lg font-bold ${textPrimaryClass} truncate`}>{favorites.length} 个</p>
              <p className={`text-xs ${textSecondaryClass}`}>生词本</p>
            </div>
          </Link>
          <Link to="/articles" className={`${cardBgClass} rounded-xl p-4 shadow-sm border flex items-center gap-3 hover:shadow-md transition-shadow`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${darkMode ? 'bg-amber-900/60 text-amber-400' : 'bg-amber-50 text-amber-600'}`}>
              <Library className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className={`text-lg font-bold ${textPrimaryClass} truncate`}>{digest?.articleCount ?? 0} 篇</p>
              <p className={`text-xs ${textSecondaryClass}`}>文章库</p>
            </div>
          </Link>
          <Button
            onClick={() => setShowCheckIn(true)}
            variant={todayCheckedIn ? 'success' : 'primary'}
            className="!h-auto !py-4 !rounded-card col-span-2 sm:col-span-1 !justify-start !text-left shadow-sm"
          >
            <span className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <Calendar className="w-5 h-5" />
            </span>
            <span className="min-w-0 text-left">
              <span className="block text-lg font-bold truncate">{todayCheckedIn ? t('home.checkedIn', '已打卡') : t('home.checkIn', '打卡')}</span>
              <span className="block text-xs text-white/85">{todayCheckedIn ? t('home.tomorrow', '明天继续加油') : t('home.checkInXp', '立即打卡 +10 XP')}</span>
            </span>
          </Button>
        </motion.section>

        {/* ③ 功能磁贴带：AI助手 / 单词游戏 / 视频学习 / 学习方法 */}
        <section className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 gap-3 xl:gap-4 mb-4 xl:mb-5">
          <Link
            to="/ai-assistant"
            className={`${darkMode ? 'from-violet-900 to-indigo-900' : 'from-violet-500 to-indigo-600'} bg-gradient-to-br rounded-card p-4 xl:p-5 text-white hover:shadow-lg transition-shadow flex items-center gap-3`}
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
            className={`${darkMode ? 'from-violet-900 to-violet-900' : 'from-violet-500 to-violet-600'} bg-gradient-to-br rounded-card p-4 xl:p-5 text-white hover:shadow-lg transition-shadow flex items-center gap-3`}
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
            className={`${darkMode ? 'from-rose-900 to-pink-900' : 'from-rose-500 to-pink-600'} bg-gradient-to-br rounded-card p-4 xl:p-5 text-white hover:shadow-lg transition-shadow flex items-center gap-3`}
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
            className={`${darkMode ? 'from-amber-900 to-orange-900' : 'from-amber-500 to-orange-600'} bg-gradient-to-br rounded-card p-4 xl:p-5 text-white hover:shadow-lg transition-shadow flex items-center gap-3`}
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
                  className={`flex flex-col gap-2 p-3.5 rounded-xl transition-colors group ${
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
                  <span className={`flex items-center gap-1 text-xs font-medium ${darkMode ? 'text-indigo-400' : 'text-indigo-600'} opacity-0 group-hover:opacity-100 transition-opacity`}>
                    开始 <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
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
                <p className={`text-sm leading-relaxed font-serif ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'} line-clamp-6`}>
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
                <div key={i} className={`flex items-start gap-2 text-xs xl:text-sm ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>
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
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-surface'} rounded-card w-full max-w-sm overflow-hidden`}>
            {/* 打卡成功提示 */}
            {checkInSuccess && (
              <div className="absolute inset-0 z-10 bg-white/95 dark:bg-gray-800/95 flex items-center justify-center">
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
                className="!px-1.5 text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-gray-200"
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
                  className="!px-2"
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
                  className="!px-2"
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
                          : darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'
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
