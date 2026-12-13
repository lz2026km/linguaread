/**
 * Home dashboard widget hub — compact composition.
 *
 * The actionable trio (今日目标 / 连续打卡 / 继续学习) sits at the top in a
 * 2–3 column grid; the XP bar joins them as a slim companion. Secondary widgets
 * (每日一词 / 每日名言 / 排行榜 / 最近活动) are folded into a "更多" disclosure
 * so the whole hub stays under one viewport without losing any functionality.
 */
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, Quote, Trophy, Clock } from 'lucide-react';
import HeroBanner from './HeroBanner';
import DailyGoalRing from './DailyGoalRing';
import XpLevelBar from './XpLevelBar';
import WordOfTheDay from './WordOfTheDay';
import QuoteOfTheDay from './QuoteOfTheDay';
import LeaderboardMini from './LeaderboardMini';
import RecentActivityFeed from './RecentActivityFeed';
import NotificationsBadge from './NotificationsBadge';
import QuickAddFab from './QuickAddFab';
import ContinueLearningStrip from './ContinueLearningStrip';
import StreakCard, { type StreakDay } from './StreakCard';
import DashboardMorePanel from '../visual/DashboardMorePanel';
import {
  dashboardActivities,
  dashboardLeaderboard,
  dashboardQuotes,
  dashboardWords,
} from './homeSummary';
import { getTotalXp, getXpProgress } from '../../services/gamification/xp';
import {
  getStreakData,
  getReadingTime,
  getReadArticlesCount,
  getCheckInDatesByMonth,
} from '../../utils/storage';

interface ContinueItem {
  id: string;
  title: string;
  type: 'article' | 'course';
  progress: number;
  lastAccessed: string;
}

const DEFAULT_CONTINUE_ITEMS: ContinueItem[] = [
  {
    id: 'course-foundations',
    title: 'English Foundations',
    type: 'course',
    progress: 42,
    lastAccessed: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'article-climate',
    title: 'Climate Change and Its Global Impact',
    type: 'article',
    progress: 68,
    lastAccessed: new Date(Date.now() - 86400000).toISOString(),
  },
];

const HomeDashboardWidgets: React.FC = () => {
  const { t } = useTranslation();

  const stats = useMemo(() => {
    const xp = getTotalXp();
    const progress = getXpProgress(xp);
    const streak = getStreakData();
    return {
      xp,
      level: progress.level,
      xpToNext: progress.xpToNext,
      streak: streak.currentStreak || 0,
      articlesRead: getReadArticlesCount(),
      studyMinutes: Math.round(getReadingTime() / 60),
      wordsLearned: dashboardWords.length,
    };
  }, []);

  const continueItems = useMemo(
    () => DEFAULT_CONTINUE_ITEMS.map((item) => ({ ...item, lastAccessed: new Date(item.lastAccessed).toISOString() })),
    [],
  );

  // Mon → Sun activity strip for the streak card, from real check-in records.
  const weeklyDays = useMemo<StreakDay[]>(() => {
    const now = new Date();
    const todayKey = now.toISOString().split('T')[0];
    const dayOfWeek = now.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(now);
    monday.setDate(now.getDate() + mondayOffset);
    const checkInDates = getCheckInDatesByMonth(now.getFullYear(), now.getMonth() + 1);
    return ['一', '二', '三', '四', '五', '六', '日'].map((label, i) => {
      const day = new Date(monday);
      day.setDate(monday.getDate() + i);
      const key = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
      return { label, active: checkInDates.includes(key), isToday: key === todayKey };
    });
  }, []);

  const moreTabs = useMemo(
    () => [
      {
        id: 'word',
        label: t('home.wordOfDay', '每日一词'),
        icon: <BookOpen className="h-4 w-4" aria-hidden="true" />,
        content: <WordOfTheDay words={dashboardWords} />,
      },
      {
        id: 'quote',
        label: t('home.quoteOfDay', '每日名言'),
        icon: <Quote className="h-4 w-4" aria-hidden="true" />,
        content: <QuoteOfTheDay quotes={dashboardQuotes} />,
      },
      {
        id: 'leaderboard',
        label: t('home.leaderboard', '排行榜'),
        icon: <Trophy className="h-4 w-4" aria-hidden="true" />,
        content: <LeaderboardMini users={dashboardLeaderboard} />,
      },
      {
        id: 'activity',
        label: t('common.recentActivity', '最近活动'),
        icon: <Clock className="h-4 w-4" aria-hidden="true" />,
        content: <RecentActivityFeed activities={dashboardActivities} maxItems={5} />,
      },
    ],
    [t],
  );

  return (
    <section data-testid="home-dashboard-widgets" className="space-y-3" aria-label={t('home.dashboard', '学习概览')}>
      {/* Utility row: compact greeting + notifications + quick add. */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        {/* Demoted to a compact summary: HomePage owns the single hero. */}
        <div className="min-w-0 flex-1">
          <HeroBanner
            compact
            streak={stats.streak}
            articlesRead={stats.articlesRead}
            wordsLearned={stats.wordsLearned}
            studyMinutes={stats.studyMinutes}
          />
        </div>
        <div className="flex items-center gap-2">
          <NotificationsBadge count={0} />
          <QuickAddFab />
        </div>
      </div>

      {/* Actionable top row: 今日目标 / 连续打卡 / 经验等级. */}
      <div data-testid="dashboard-primary-grid" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <DailyGoalRing current={stats.articlesRead} goal={5} compact />
        <StreakCard streak={stats.streak} days={weeklyDays} />
        <XpLevelBar xp={stats.xp} level={stats.level} xpToNext={stats.xpToNext} />
      </div>

      {/* 继续学习 stays above the fold in its own compact strip. */}
      <ContinueLearningStrip items={continueItems} compact />

      {/* Secondary widgets are reachable via the "更多" disclosure. */}
      <DashboardMorePanel label={t('home.more', '更多')} tabs={moreTabs} />
    </section>
  );
};

export default HomeDashboardWidgets;
