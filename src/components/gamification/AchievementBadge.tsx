import { useId, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock } from 'lucide-react';
import type { Achievement } from '../../types';
import Button from '../ui/Button';
import { useTranslation } from 'react-i18next';
import { useDialogFocus } from '../../hooks/useDialogFocus';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';


interface AchievementBadgeProps {
  achievement: Achievement;
  unlocked: boolean;
  progress?: number;
}

export default function AchievementBadge({ achievement, unlocked, progress = 0 }: AchievementBadgeProps) {
  const { t } = useTranslation();
  const [showDetails, setShowDetails] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const detailTitleId = useId();
  const detailDialog = useDialogFocus(showDetails, () => setShowDetails(false), {
    labelledBy: detailTitleId,
  });
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <>
      <motion.button
        type="button"
        whileHover={prefersReducedMotion ? undefined : { scale: 1.1 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
        onClick={() => setShowDetails(true)}
        aria-haspopup="dialog"
        className={`relative flex flex-col items-center gap-2 rounded-control p-3 transition-colors ${
          unlocked
            ? 'bg-amber-50 dark:bg-amber-900/20'
            : 'bg-gray-100 dark:bg-gray-800'
        }`}
      >
        <div className="relative">
          <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r={radius}
              fill="none"
              stroke={unlocked ? 'var(--color-warning)' : 'var(--border-default)'}
              strokeWidth="3"
              className="dark:stroke-gray-700"
            />
            {progress > 0 && !unlocked && (
              <circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="3"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="dark:stroke-gray-600"
              />
            )}
          </svg>

          <div
            aria-hidden="true"
            className={`absolute inset-0 flex items-center justify-center text-2xl ${
              unlocked ? '' : ' grayscale opacity-40'
            }`}
          >
            {unlocked ? achievement.icon : <Lock className="h-5 w-5 text-text-muted" />}
          </div>

          {unlocked && (
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-green-500 shadow"
            >
              <span className="text-2xs text-white">✓</span>
            </motion.div>
          )}
        </div>

        <span
          className={`max-w-[80px] truncate text-center text-xs font-medium ${
            unlocked ? 'text-gray-900 dark:text-white' : 'text-text-muted'
          }`}
        >
          {achievement.title}
        </span>
      </motion.button>

      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setShowDetails(false)}
          >
            <motion.div
              ref={detailDialog.ref}
              {...detailDialog.dialogProps}
              initial={prefersReducedMotion ? false : { scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.8, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xs rounded-card bg-white p-6 shadow-2xl dark:bg-gray-800 outline-none"
            >
              <div className="flex flex-col items-center text-center">
                <div
                  aria-hidden="true"
                  className={`mb-3 text-5xl ${
                    unlocked ? '' : ' grayscale opacity-40'
                  }`}
                >
                  {unlocked ? achievement.icon : <Lock className="h-10 w-10 text-text-muted" />}
                </div>

                <h3 id={detailTitleId} className="text-lg font-bold text-gray-900 dark:text-white">
                  {achievement.title}
                </h3>
                <p className="mt-1 text-xs text-text-muted">
                  {achievement.titleZh}
                </p>

                <p className="mt-3 text-sm text-gray-600 dark:text-text-muted">
                  {achievement.description}
                </p>

                {unlocked ? (
                  <div className="mt-4 rounded-full bg-green-100 px-4 py-1.5 dark:bg-green-900/30">
                    <span className="text-xs font-semibold text-green-700 dark:text-green-400">
                      Unlocked
                    </span>
                  </div>
                ) : (
                  <div className="mt-4 w-full">
                    <div className="flex items-center justify-between text-xs text-text-muted">
                      <span>{t('miscUi.progress', 'Progress')}</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                      <div
                        className="h-full rounded-full bg-amber-400"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

                <Button variant="ghost"
                  onClick={() => setShowDetails(false)}
                  className="mt-5 w-full rounded-control bg-gray-100 px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
