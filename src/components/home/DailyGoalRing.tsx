import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { useApp } from '../../context/useApp';

interface DailyGoalRingProps {
  current: number;
  goal: number;
  label?: string;
  /**
   * Compact hub variant: smaller ring and no redundant progress bar so the
   * actionable top row of the dashboard stays above the fold. The default
   * behaviour is unchanged for any other call site.
   */
  compact?: boolean;
}

const getProgressColor = (ratio: number) => {
  if (ratio >= 1) return { start: 'var(--color-success)', end: 'var(--chart-green-strong)', text: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-900/20' };
  if (ratio >= 0.5) return { start: 'var(--color-warning)', end: 'var(--chart-amber-dark)', text: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20' };
  return { start: 'var(--color-danger)', end: 'var(--chart-red-strong)', text: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20' };
};

const DailyGoalRing: React.FC<DailyGoalRingProps> = ({
  current,
  goal,
  label,
  compact = false,
}) => {
  const { t } = useTranslation();
  const { darkMode } = useApp();

  const safeGoal = Math.max(goal, 1);
  const ratio = Math.min(current / safeGoal, 1);
  const percentage = Math.round((current / safeGoal) * 100);
  const colors = getProgressColor(ratio);

  const ringSize = compact ? 104 : 150;
  const strokeWidth = compact ? 10 : 12;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - ratio * circumference;
  const uniqueId = useMemo(() => `ring-${Math.random().toString(36).slice(2, 9)}`, []);

  const displayLabel = label || t('home.dailyGoal');
  const isComplete = ratio >= 1;
  const remaining = Math.max(safeGoal - current, 0);

  const getStatusMessage = (): string => {
    if (isComplete) return t('home.checkIn');
    if (ratio >= 0.5) return `${remaining}m ${t('home.readingTime')}`;
    return `${remaining}m ${t('home.readingTime')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
      className={`flex flex-col items-center ${compact ? 'p-3' : 'p-5'} rounded-card ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      } shadow-e1 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}
    >
      <div className="relative inline-flex items-center justify-center">
        <svg width={ringSize} height={ringSize} className="-rotate-90">
          <defs>
            <linearGradient id={`${uniqueId}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={colors.start} />
              <stop offset="100%" stopColor={colors.end} />
            </linearGradient>
            <filter id={`${uniqueId}-glow`}>
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <circle
            cx={ringSize / 2}
            cy={ringSize / 2}
            r={radius}
            fill="none"
            stroke={darkMode ? 'var(--text-secondary)' : 'var(--chart-grid)'}
            strokeWidth={strokeWidth}
          />

          {ratio > 0 && (
            <motion.circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill="none"
              stroke={`url(#${uniqueId}-grad)`}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeLinecap="round"
              filter={`url(#${uniqueId}-glow)`}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
            />
          )}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.4, type: 'spring' }}
            className="flex flex-col items-center"
          >
            {isComplete ? (
              <CheckCircle className={`text-green-500 ${compact ? 'w-5 h-5 mb-0.5' : 'w-6 h-6 mb-1'}`} />
            ) : null}
            <span className={`font-bold ${compact ? 'text-xl' : 'text-3xl'} ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {percentage}%
            </span>
            <span className="text-xs text-text-muted mt-0.5">
              {current} / {goal} min
            </span>
          </motion.div>
        </div>
      </div>

      <div className={`${compact ? 'mt-2' : 'mt-4'} text-center w-full`}>
        <p className={`text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
          {displayLabel}
        </p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className={`text-xs font-medium ${compact ? 'mt-0.5' : 'mt-1.5'} ${colors.text}`}
        >
          {getStatusMessage()}
        </motion.p>
      </div>

      {/* The ring already encodes progress; the linear bar is redundant in the
          compact hub layout, so drop it there. */}
      {!compact && (
        <div className={`mt-3 w-full rounded-full h-1.5 overflow-hidden ${
          darkMode ? 'bg-gray-700' : 'bg-gray-100'
        }`}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: `linear-gradient(to right, ${colors.start}, ${colors.end})` }}
            initial={{ width: '0%' }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
          />
        </div>
      )}
    </motion.div>
  );
};

export default DailyGoalRing;

