/**
 * Gamification widget hub.
 *
 * Consolidates the standalone achievement/challenge/streak components so the
 * AchievementPage and ChallengesPage can mount them with a single import.
 * Also surfaces the previously unused levelCurve and streakInsurance APIs.
 */
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import type { Achievement, Challenge } from '../../types';
import { ACHIEVEMENTS as DATA_ACHIEVEMENTS } from '../../data/achievements';
import { getUnlockedAchievements } from '../../utils/storage';
import { getTotalXp, getCurrentLevel } from '../../services/gamification/xp';
import { getLevelSummary, getLevelTitle } from '../../services/gamification/levelCurve';
import { getInsuranceDaysRemaining } from '../../services/gamification/streakInsurance';
import { getStreakData } from '../../utils/storage';
import AchievementBadge from './AchievementBadge';
import AchievementGrid from './AchievementGrid';
import ChallengesWidget from './ChallengesWidget';
import FriendChallenge from './FriendChallenge';
import SeasonalEventBanner from './SeasonalEventBanner';
import StreakCounter from './StreakCounter';

interface GamificationWidgetsProps {
  mode?: 'achievements' | 'challenges';
}

const SAMPLE_CHALLENGES: Challenge[] = [
  {
    id: 'g-read-5', type: 'reading', title: 'Read 5 Articles', titleZh: '阅读5篇文章',
    description: 'Read five articles this week', descriptionZh: '本周阅读五篇文章',
    target: 5, progress: 3, reward: 100,
    startDate: new Date(Date.now() - 2 * 86400000).toISOString(),
    endDate: new Date(Date.now() + 5 * 86400000).toISOString(),
    status: 'active',
  },
  {
    id: 'g-quiz-3', type: 'quiz', title: 'Ace 3 Quizzes', titleZh: '完成3次测验',
    description: 'Score perfectly on three quizzes', descriptionZh: '三次测验获得满分',
    target: 3, progress: 2, reward: 150,
    startDate: new Date(Date.now() - 86400000).toISOString(),
    endDate: new Date(Date.now() + 6 * 86400000).toISOString(),
    status: 'active',
  },
];

const GamificationWidgets: React.FC<GamificationWidgetsProps> = ({ mode = 'achievements' }) => {
  const { t } = useTranslation();
  const level = getCurrentLevel();
  const xp = getTotalXp();

  const levelInfo = useMemo(() => getLevelSummary(xp), [xp]);
  const streak = useMemo(() => getStreakData(), []);
  const insuranceDays = useMemo(() => getInsuranceDaysRemaining(), []);

  const friendChallenge = useMemo(() => ({
    id: 'fc-1',
    type: 'reading-race' as const,
    challengerName: 'Amy',
    opponentName: t('common.you', 'You'),
    challengerProgress: 7,
    opponentProgress: 5,
    status: 'active' as const,
    target: 10,
    startDate: new Date(Date.now() - 86400000).toISOString(),
    endDate: new Date(Date.now() + 6 * 86400000).toISOString(),
  }), [t]);

  const seasonalEvent = useMemo(() => ({
    name: t('gamification.seasonalEvent', 'Autumn Reading Festival'),
    endDate: new Date(Date.now() + 14 * 86400000).toISOString(),
    description: t('gamification.seasonalDesc', 'Read daily to earn bonus XP'),
    reward: '2x XP',
  }), [t]);

  const featuredAchievement: Achievement = (() => {
    const unlockedIds = new Set(getUnlockedAchievements().map((a) => a.achievementId));
    const source = DATA_ACHIEVEMENTS[0];
    return source ? {
      ...source,
      category: String(source.category),
      progress: source.requirement,
      unlocked: unlockedIds.has(source.id),
    } : {
      id: 'first-steps', title: 'First Steps', titleZh: '初出茅庐',
      description: 'Read your first article', descriptionZh: '阅读第一篇文章',
      icon: 'book', category: 'reading', requirement: 1, progress: 1, unlocked: true,
    };
  })();

  return (
    <section data-testid={`gamification-widgets-${mode}`} className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <StreakCounter
          streak={streak.currentStreak || 0}
          lastCheckIn={streak.lastCheckInDate}
          insuranceDays={insuranceDays}
        />
        <div className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
          <p className="text-sm font-semibold text-gray-900 dark:text-white">{getLevelTitle(level)}</p>
          <p className="text-xs text-text-muted">{levelInfo.title} → {levelInfo.nextMilestone}</p>
          <p className="text-xs text-text-muted">{xp} XP</p>
        </div>
      </div>

      {mode === 'achievements' ? (
        <>
          <AchievementBadge achievement={featuredAchievement} unlocked={featuredAchievement.unlocked} progress={featuredAchievement.progress} />
          <AchievementGrid filterCategory="all" />
        </>
      ) : (
        <>
          <ChallengesWidget challenges={SAMPLE_CHALLENGES} />
          <FriendChallenge challenge={friendChallenge} />
        </>
      )}

      <SeasonalEventBanner event={seasonalEvent} />
    </section>
  );
};

export default GamificationWidgets;
