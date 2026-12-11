import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import '../../i18n';
import { motion } from 'framer-motion';
import { Flame, Trophy, Target } from 'lucide-react';

interface StudyStreakWidgetProps {
  currentStreak: number;
  bestStreak: number;
  last30Days?: string[];
  streakGoal?: number;
}

export default function StudyStreakWidget({
  currentStreak,
  bestStreak,
  last30Days = [],
  streakGoal = 30,
}: StudyStreakWidgetProps) {
  const { t } = useTranslation();
  const checkedInSet = useMemo(() => new Set(last30Days), [last30Days]);

  const days = useMemo(() => {
    const today = new Date();
    const result: { date: string; checkedIn: boolean; isToday: boolean }[] = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const isToday = i === 0;
      result.push({
        date: dateStr,
        checkedIn: checkedInSet.has(dateStr),
        isToday,
      });
    }
    return result;
  }, [checkedInSet]);

  const streakProgress = Math.min(100, Math.round((currentStreak / streakGoal) * 100));

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
    >
      <div className="flex items-center gap-2 mb-4">
        <Flame className="w-4 h-4 text-orange-500" />
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{t('analysis.studyStreak')}</h3>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-control bg-orange-100 dark:bg-orange-900/30">
            <Flame className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{currentStreak}</p>
            <p className="text-2xs text-text-muted">{t('analysis.current')}</p>
          </div>
        </div>
        <div className="w-px h-8 bg-gray-200 dark:bg-gray-700" />
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-control bg-amber-100 dark:bg-amber-900/30">
            <Trophy className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{bestStreak}</p>
            <p className="text-2xs text-text-muted">{t('analysis.best')}</p>
          </div>
        </div>
      </div>

      {/* Streak Goal */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1">
            <Target className="w-3 h-3 text-indigo-500" />
            <span className="text-2xs font-medium text-gray-600 dark:text-text-muted">
              {t('analysis.goalDays', { days: streakGoal })}
            </span>
          </div>
          <span className="text-2xs font-medium text-indigo-600 dark:text-indigo-400">
            {streakProgress}%
          </span>
        </div>
        <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${streakProgress}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-orange-400 to-amber-500 rounded-full"
          />
        </div>
      </div>

      {/* Calendar Dots */}
      <div className="space-y-2">
        <p className="text-2xs font-medium text-text-muted uppercase tracking-wider">
          {t('analysis.last30Days')}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {days.map((day, i) => (
            <motion.div
              key={day.date}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.01 }}
              className={`w-3 h-3 rounded-sm transition-colors ${
                day.checkedIn
                  ? 'bg-orange-500'
                  : day.isToday
                    ? 'bg-indigo-300 dark:bg-indigo-600'
                    : 'bg-gray-100 dark:bg-gray-700'
              }`}
              title={`${day.date}${day.checkedIn ? t('analysis.checkedIn') : ''}`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
