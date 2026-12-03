import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Calendar, Flame, Clock, TrendingUp, BookOpen, Target, CheckCircle2, BarChart3, Trophy, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import StatsWidgets from '../components/analytics/StatsWidgets';
import ServiceDiagnosticsPanel from '../components/analytics/ServiceDiagnosticsPanel';
import ExperimentPreviewBridge from '../components/guides/ExperimentPreviewBridge';
import ChartSkeleton from '../components/skeletons/ChartSkeleton';
import {
  getTotalCheckInCount,

  getCheckInDatesByMonth,
  getReadingTime,
  formatReadingTime,
  getReadArticlesCount,
  checkIn,
  isCheckedIn,
  updateStreakOnCheckIn,
  getStreakData,
  getUnlockedAchievements,
  getUnlockedCount,
  getFavoriteWords,
} from '../utils/storage';
import { ACHIEVEMENTS, getAchievementById } from '../data/achievements';
import { useApp } from '../context/useApp';
import XpHistoryChart from '../components/gamification/XpHistoryChart';
import StreakCalendar from '../components/gamification/StreakCalendar';
import { getXpHistory } from '../services/gamification/xp';
import {
  getDeckStats,
  getNextCard,
  recordReview,
  addCardsToSchedule,
  type DeckStats,
} from '../services/srs/scheduler';
import type { Grade } from '../services/srs/fsrs';
import Button from '../components/ui/Button';

const StatsPage: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const [loading, setLoading] = useState(true);
  const [checkInSuccess, setCheckInSuccess] = useState(false);
  const [todayChecked, setTodayChecked] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [totalReadingTime, setTotalReadingTime] = useState(0);
  const [totalReadArticles, setTotalReadArticles] = useState(0);
  const [totalCheckIns, setTotalCheckIns] = useState(0);
  const [streakData, setStreakData] = useState({ currentStreak: 0, lastCheckInDate: '', longestStreak: 0 });
  const [unlockedCount, setUnlockedCount] = useState(0);
  const [xpHistory, setXpHistory] = useState<{ date: string; amount: number }[]>([]);
  const [deckStats, setDeckStats] = useState<DeckStats>({ due: 0, newCards: 0, learning: 0, review: 0, total: 0, mastered: 0 });
  const [nextSrsCard, setNextSrsCard] = useState(() => getNextCard());
  const [srsMessage, setSrsMessage] = useState('');
  const checkInTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (checkInTimerRef.current) clearTimeout(checkInTimerRef.current);
    };
  }, []);

  const refreshSrs = () => {
    setDeckStats(getDeckStats());
    setNextSrsCard(getNextCard());
  };

  const handleSeedSrs = () => {
    const words = getFavoriteWords().slice(0, 20).map(word => ({
      word: word.word,
      phonetic: word.phonetic,
      definition: word.definition,
      example: word.exampleSentence,
    }));
    const added = addCardsToSchedule(words);
    setSrsMessage(words.length === 0
      ? '收藏夹暂无单词，请先添加生词'
      : `已加入 ${added.length} 张复习卡（共检查 ${words.length} 个单词）`);
    refreshSrs();
  };

  const handleGrade = (grade: Grade) => {
    if (!nextSrsCard) return;
    recordReview(nextSrsCard.id, grade);
    setSrsMessage(`已记录「${nextSrsCard.word}」的复习评分 ${grade}`);
    refreshSrs();
  };

  // 加载数据
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setTodayChecked(isCheckedIn(today));
    setTotalReadingTime(getReadingTime());
    setTotalReadArticles(getReadArticlesCount());
    setTotalCheckIns(getTotalCheckInCount());
    setStreakData(getStreakData());
    setUnlockedCount(getUnlockedCount());
    try {
      setXpHistory(getXpHistory().map(action => ({ date: action.timestamp, amount: action.amount })));
    } catch {
      console.warn('[StatsPage] XP history unavailable');
      setXpHistory([]);
    }
    refreshSrs();
    setLoading(false);
  }, []);

  // 打卡操作
  const handleCheckIn = () => {
    const today = new Date().toISOString().split('T')[0];
    if (isCheckedIn(today)) return;

    const result = checkIn();
    if (result) {
      const newStreak = updateStreakOnCheckIn();
      setTodayChecked(true);
      setTotalCheckIns(prev => prev + 1);
      setStreakData(newStreak);
      setCheckInSuccess(true);
      if (checkInTimerRef.current) clearTimeout(checkInTimerRef.current);
      checkInTimerRef.current = setTimeout(() => setCheckInSuccess(false), 2000);
    }
  };

  // 生成当月日历热力图数据
  const calendarData = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth() + 1;
    const firstDay = new Date(year, month - 1, 1);
    const lastDay = new Date(year, month, 0);
    const startWeekDay = firstDay.getDay();
    const daysInMonth = lastDay.getDate();

    const checkedDates = getCheckInDatesByMonth(year, month);

    const cells: { day: number; checked: boolean }[] = [];
    // 填充空白
    for (let i = 0; i < startWeekDay; i++) {
      cells.push({ day: 0, checked: false });
    }
    // 填入日期
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ day: d, checked: checkedDates.includes(dateStr) });
    }
    return cells;
  }, [currentMonth]);

  // 切换月份
  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));

  const monthName = currentMonth.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' });

  // 周一~周日
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  // 获取最新解锁的成就
  const recentAchievements = useMemo(() => {
    const unlocked = getUnlockedAchievements();
    return unlocked.slice(-3).map(u => getAchievementById(u.achievementId)).filter(Boolean);
  }, []);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header showBack title={t('stats.title', '学习统计')} />

      <PageContainer width="wide" className="space-y-4">
        <PageHeader
          title={t('stats.title', '学习统计')}
          subtitle={t('stats.subtitle', '记录每一次进步，坚持就是胜利')}
          icon={<BarChart3 className="w-5 h-5" />}
          actions={<span className="rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-3 py-1 text-xs font-medium">{t('stats.totalCheckIns', '累计打卡')} {totalCheckIns}</span>}
        />
        <StatsWidgets />
        <ServiceDiagnosticsPanel />
        <ExperimentPreviewBridge />

        {/* SRS 复习调度（scheduler + fsrs） */}
        <section className={`rounded-card p-5 shadow-e1 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-500" />
              <h2 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {t('stats.srsTitle', '间隔复习计划')}
              </h2>
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-300">
              {t('stats.srsSummary', '待复习 {{due}} · 新卡 {{newCards}} · 已掌握 {{mastered}}', {
                due: deckStats.due,
                newCards: deckStats.newCards,
                mastered: deckStats.mastered,
              })}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleSeedSrs}>
              {t('stats.srsSeed', '将收藏单词加入复习')}
            </Button>
            {nextSrsCard && (
              <>
                <span className="text-sm text-gray-700 dark:text-gray-200">
                  {nextSrsCard.word}
                  {nextSrsCard.phonetic ? ` /${nextSrsCard.phonetic}/` : ''}
                </span>
                {([1, 2, 3, 4] as Grade[]).map(grade => (
                  <Button key={grade} variant="ghost" size="sm" onClick={() => handleGrade(grade)}>
                    {t('stats.srsGrade', '评分 {{n}}', { n: grade })}
                  </Button>
                ))}
              </>
            )}
          </div>
          {srsMessage && <p role="status" className="mt-2 text-xs text-indigo-600 dark:text-indigo-300">{srsMessage}</p>}
        </section>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 xl:gap-6 items-start">
          <div className="space-y-4">
        {/* 打卡卡片 */}
        <section className={`rounded-card p-5 shadow-e1 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              <h2 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{t('stats.todayCheckIn', '今日打卡')}</h2>
            </div>
            {streakData.currentStreak > 0 && (
              <div className="flex items-center gap-1 text-orange-500">
                <Flame className="w-4 h-4 fill-current" />
                <span className="text-sm font-medium">连续 {streakData.currentStreak} 天</span>
              </div>
            )}
          </div>

          <Button
            onClick={handleCheckIn}
            disabled={todayChecked}
            size="lg"
            fullWidth
            variant={todayChecked ? 'outline' : 'primary'}
            icon={todayChecked || checkInSuccess ? <CheckCircle2 className="w-5 h-5" /> : <Target className="w-5 h-5" />}
            className={`text-lg transition-all duration-300 active:scale-[0.98] ${checkInSuccess ? 'bg-violet-600 hover:bg-violet-700' : ''}`}
          >
            {todayChecked ? t('stats.checkedIn', '已打卡') : checkInSuccess ? t('stats.checkInSuccess', '打卡成功！') : t('stats.checkIn', '点击打卡')}
          </Button>
          <div aria-live="polite" className="sr-only">{checkInSuccess ? t('stats.checkInSuccess', '打卡成功！') : ''}</div>

          <p className={`text-center text-sm mt-3 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
            累计打卡 <span className="font-semibold text-indigo-500">{totalCheckIns}</span> 天
          </p>
        </section>

        {/* 统计概览 */}
        <section className="grid grid-cols-2 gap-3">
          <div className={`rounded-card p-4 shadow-e1 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-amber-500" />
              <span className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>今日学习时长</span>
            </div>
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              {formatReadingTime(totalReadingTime)}
            </p>
          </div>

          <div className={`rounded-card p-4 shadow-e1 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-green-500" />
              <span className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>累计阅读</span>
            </div>
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              {totalReadArticles} 篇
            </p>
          </div>

          <div className={`rounded-card p-4 shadow-e1 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-indigo-500" />
              <span className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>最长连续</span>
            </div>
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              {streakData.longestStreak} 天
            </p>
          </div>

          <div className={`rounded-card p-4 shadow-e1 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>{t('stats.unlocked', '已解锁成就')}</span>
            </div>
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              {unlockedCount}/{ACHIEVEMENTS.length}
            </p>
          </div>
        </section>

          </div>

          {/* 本周热力图 */}
        <div className="space-y-4">
        <section className={`rounded-card p-5 shadow-e1 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              <h2 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{t('stats.calendar', '本月打卡日历')}</h2>
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={prevMonth} variant="ghost" size="sm" aria-label={t('stats.prevMonth', '上个月')} icon={<ChevronLeft className="w-4 h-4" />} />
              <span className={`text-sm font-medium min-w-[80px] text-center ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {monthName}
              </span>
              <Button onClick={nextMonth} variant="ghost" size="sm" aria-label={t('stats.nextMonth', '下个月')} icon={<ChevronRight className="w-4 h-4" />} />
            </div>
          </div>

          {/* 星期标题 */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {weekDays.map(day => (
              <div key={day} className={`text-center text-xs py-1 font-medium ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                {day}
              </div>
            ))}
          </div>

          {/* 日历格子 */}
          <div className="grid grid-cols-7 gap-1">
            {calendarData.map((cell, idx) => (
              <div
                key={cell.day > 0 ? `${cell.day}-${idx}` : `empty-${idx}`}
                className={`aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
                  cell.day === 0
                    ? ''
                    : cell.checked
                    ? 'bg-gradient-to-br from-green-400 to-emerald-500 text-white'
                    : darkMode
                    ? 'bg-gray-700 text-text-muted'
                    : 'bg-gray-100 text-text-muted'
                }`}
              >
                {cell.day > 0 ? cell.day : ''}
              </div>
            ))}
          </div>

          {/* 图例 */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded bg-gradient-to-br from-green-400 to-emerald-500" />
              <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>已打卡</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className={`w-4 h-4 rounded ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`} />
              <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>未打卡</span>
            </div>
          </div>
        </section>

        {loading ? <ChartSkeleton /> : <XpHistoryChart history={xpHistory} />}
        <StreakCalendar currentStreak={streakData.currentStreak} />
        </div>

        </div>

        {/* 最近解锁成就 */}
        {recentAchievements.length > 0 && (
          <section className={`rounded-card p-5 shadow-e1 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <h2 className={`font-semibold mb-3 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              <Trophy className="w-5 h-5 text-amber-500" />
              {t('stats.recentUnlocks', '最近解锁')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2 xl:gap-3">
              {recentAchievements.map(achievement => achievement && (
                <div key={achievement.id} className={`flex items-center gap-3 p-3 rounded-control ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <span className="text-2xl">{achievement.icon}</span>
                  <div>
                    <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{achievement.titleZh}</p>
                    <p className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>{achievement.descriptionZh}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </PageContainer>
    </div>
  );
};

export default StatsPage;