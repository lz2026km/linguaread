/**
 * Home dashboard widget hub.
 *
 * Mounts every standalone home widget that previously had no call site.
 * HomePage is owned by the interaction workstream; import and render
 * `<HomeDashboardWidgets />` inside its PageContainer to activate them.
 */
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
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
import {
  dashboardActivities,
  dashboardLeaderboard,
  dashboardQuotes,
  dashboardWords,
} from './homeSummary';
import { getTotalXp, getXpProgress } from '../../services/gamification/xp';
import { getStreakData, getReadingTime, getReadArticlesCount } from '../../utils/storage';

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

  return (
    <section data-testid="home-dashboard-widgets" className="space-y-5" aria-label={t('home.dashboard', '学习概览')}>
      <div className="flex items-center justify-between gap-3 flex-wrap">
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
        <div className="flex items-center gap-3">
          <NotificationsBadge count={0} />
          <QuickAddFab />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <DailyGoalRing current={stats.articlesRead} goal={5} />
        <XpLevelBar xp={stats.xp} level={stats.level} xpToNext={stats.xpToNext} />
        <WordOfTheDay words={dashboardWords} />
        <QuoteOfTheDay quotes={dashboardQuotes} />
        <LeaderboardMini users={dashboardLeaderboard} />
        <RecentActivityFeed activities={dashboardActivities} maxItems={5} />
      </div>

      <ContinueLearningStrip items={continueItems} />
    </section>
  );
};

export default HomeDashboardWidgets;
