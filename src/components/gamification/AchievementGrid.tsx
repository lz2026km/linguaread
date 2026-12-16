import React, { useId, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Lock, Star, X } from 'lucide-react';
import { ACHIEVEMENTS, Achievement } from '../../data/achievements';
import { getUnlockedAchievements } from '../../utils/storage';
import Button from '../ui/Button';
import { useTranslation } from 'react-i18next';
import { useDialogFocus } from '../../hooks/useDialogFocus';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';


interface AchievementGridProps {
  filterCategory?: string;
}

const CATEGORIES = ['all', 'reading', 'quiz', 'streak', 'explore', 'special'];

const categoryLabels: Record<string, string> = {
  all: 'All',
  reading: 'Reading',
  quiz: 'Quiz',
  streak: 'Streak',
  explore: 'Explore',
  special: 'Special',
};

export default function AchievementGrid({ filterCategory = 'all' }: AchievementGridProps) {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState(filterCategory);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const detailTitleId = useId();
  const detailDialog = useDialogFocus(selectedAchievement !== null, () => setSelectedAchievement(null), {
    labelledBy: detailTitleId,
  });

  const unlockedIds = useMemo(() => {
    const unlocked = getUnlockedAchievements();
    return new Set(unlocked.map((u) => u.achievementId));
  }, []);

  const filteredAchievements = useMemo(() => {
    if (selectedCategory === 'all') return ACHIEVEMENTS;
    return ACHIEVEMENTS.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  const unlockedCount = useMemo(
    () => filteredAchievements.filter((a) => unlockedIds.has(a.id)).length,
    [filteredAchievements, unlockedIds]
  );

  return (
    <div className="space-y-4">
      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {CATEGORIES.map((cat) => (
          <Button variant="ghost"
            key={cat}
            type="button"
            aria-pressed={selectedCategory === cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-full whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-indigo-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {categoryLabels[cat]}
          </Button>
        ))}
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between text-xs text-text-muted">
        <span>
          {t('miscUi.unlockedCount', { count: unlockedCount, total: filteredAchievements.length, defaultValue: '{{count}}/{{total}} unlocked' })}
        </span>
        <div className="flex items-center gap-1">
          <Trophy className="w-3 h-3 text-amber-500" aria-hidden="true" />
          {t('miscUi.totalCount', { count: unlockedIds.size, total: ACHIEVEMENTS.length, defaultValue: '{{count}}/{{total}} total' })}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-3">
        {filteredAchievements.map((achievement, i) => {
          const isUnlocked = unlockedIds.has(achievement.id);
          return (
            <motion.button
              key={achievement.id}
              type="button"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: prefersReducedMotion ? 0 : i * 0.03, duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setSelectedAchievement(achievement)}
              aria-haspopup="dialog"
              className={`relative flex flex-col items-center p-3 rounded-control border transition-all ${
                isUnlocked
                  ? 'bg-gradient-to-b from-amber-50 to-white dark:from-amber-900/20 dark:to-gray-800 border-amber-200 dark:border-amber-700/50 hover:shadow-md'
                  : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 opacity-60 hover:opacity-80'
              }`}
            >
              <span className="text-2xl mb-1" aria-hidden="true">{achievement.icon}</span>
              <span className="text-2xs font-medium text-gray-600 dark:text-text-muted text-center line-clamp-2">
                {achievement.titleZh}
              </span>
              {!isUnlocked && (
                <div className="absolute top-1.5 right-1.5">
                  <Lock className="w-3 h-3 text-text-muted" />
                </div>
              )}
              {isUnlocked && (
                <div className="absolute top-1.5 right-1.5">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setSelectedAchievement(null)}
              aria-hidden="true"
            />
            <motion.div
              ref={detailDialog.ref}
              {...detailDialog.dialogProps}
              initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.9, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="relative z-10 w-full max-w-sm bg-white dark:bg-gray-800 rounded-card p-6 shadow-xl outline-none"
            >
              <Button variant="ghost"
                type="button"
                onClick={() => setSelectedAchievement(null)}
                aria-label={t('common.close', 'Close')}
                className="absolute top-4 right-4 p-1 text-text-muted hover:text-gray-600 dark:hover:text-text-muted"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </Button>

              <div className="text-center space-y-3">
                <span className="text-5xl" aria-hidden="true">{selectedAchievement.icon}</span>
                <h3 id={detailTitleId} className="text-lg font-bold text-gray-900 dark:text-white">
                  {selectedAchievement.titleZh}
                </h3>
                <p className="text-sm text-text-muted">
                  {selectedAchievement.descriptionZh}
                </p>
                <div className="flex items-center justify-center gap-2">
                  {unlockedIds.has(selectedAchievement.id) ? (
                    <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full">
                      {t('miscUi.unlocked', 'Unlocked')}
                    </span>
                  ) : (
                    <span className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-text-muted rounded-full">
                      Requirement: {selectedAchievement.requirement}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
