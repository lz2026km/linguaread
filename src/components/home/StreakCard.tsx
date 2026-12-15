import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Flame, Check } from 'lucide-react';
import { useApp } from '../../context/useApp';

export interface StreakDay {
  label: string;
  active: boolean;
  isToday: boolean;
}

interface StreakCardProps {
  streak: number;
  /** Optional Mon→Sun activity strip; when omitted only the streak is shown. */
  days?: StreakDay[];
}

/**
 * Compact "连续打卡" card for the dashboard's actionable top row.
 * Purely presentational: it shares the semantic surface tokens so dark mode
 * needs no duplicate rules, and it owns no storage reads of its own.
 */
const StreakCard: React.FC<StreakCardProps> = ({ streak, days }) => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const checkedThisWeek = days?.filter((d) => d.active).length ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="surface-card flex h-full flex-col p-4"
      aria-label={t('home.streakCard', '连续打卡')}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-control bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-e1">
            <Flame className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-text-primary">
              {t('home.streakCard', '连续打卡')}
            </p>
            <p className="text-2xs text-text-muted">{t('home.keepItGoing', 'Keep it going')}</p>
          </div>
        </div>
        {checkedThisWeek > 0 && (
          <span className="flex-shrink-0 rounded-full bg-violet-50 px-2 py-0.5 text-2xs font-semibold text-violet-600 dark:bg-violet-900/30 dark:text-violet-300">
            {t('home.weekly', '本周')} {checkedThisWeek}/7
          </span>
        )}
      </div>

      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="text-3xl font-black tabular-nums leading-none text-text-primary">{streak}</span>
        <span className="text-sm font-semibold text-text-secondary">{t('home.days', '天')}</span>
        {streak > 0 && (
          <span className="ml-auto text-2xs font-medium text-amber-600 dark:text-amber-400">
            {t('home.streakOn', '连续学习中')}
          </span>
        )}
      </div>

      {days && days.length > 0 && (
        <div className="mt-auto flex items-center justify-between gap-1 pt-2.5" aria-hidden="true">
          {days.map((day) => (
            <div key={day.label} className="flex flex-1 flex-col items-center gap-1">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-2xs ${
                  day.active
                    ? 'bg-gradient-to-br from-indigo-500 to-violet-500 text-white'
                    : darkMode
                      ? 'bg-gray-700 text-text-muted'
                      : 'bg-surface-raised text-text-muted ring-1 ring-inset ring-border-subtle'
                }`}
              >
                {day.active ? <Check className="h-3 w-3" /> : day.label}
              </span>
              <span className={`text-[10px] ${day.isToday ? 'font-semibold text-violet-600 dark:text-violet-300' : 'text-text-muted'}`}>
                {day.label}{day.isToday ? '·今' : ''}
              </span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default StreakCard;
