import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import '../../i18n';
import { motion } from 'framer-motion';
import { BookOpen, FileText, Brain, ClipboardCheck, Check } from 'lucide-react';

interface Goal {
  id: string;
  label: string;
  icon: string;
  current: number;
  target: number;
  unit: string;
}

interface GoalProgressProps {
  goals: Goal[];
}

const ICON_MAP: Record<string, React.ReactNode> = {
  reading: <BookOpen className="h-4 w-4" />,
  articles: <FileText className="h-4 w-4" />,
  words: <Brain className="h-4 w-4" />,
  quizzes: <ClipboardCheck className="h-4 w-4" />,
};

const COLOR_MAP: Record<string, { bar: string; bg: string; text: string }> = {
  reading: { bar: 'bg-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-900/20', text: 'text-indigo-600 dark:text-indigo-400' },
  articles: { bar: 'bg-violet-500', bg: 'bg-violet-50 dark:bg-violet-900/20', text: 'text-violet-600 dark:text-violet-400' },
  words: { bar: 'bg-green-500', bg: 'bg-green-50 dark:bg-green-900/20', text: 'text-green-600 dark:text-green-400' },
  quizzes: { bar: 'bg-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-600 dark:text-amber-400' },
};

function getIcon(key: string): React.ReactNode {
  return ICON_MAP[key] ?? <BookOpen className="h-4 w-4" />;
}

function getColors(key: string) {
  return COLOR_MAP[key] ?? COLOR_MAP.reading;
}

export default function GoalProgress({ goals }: GoalProgressProps) {
  const { t } = useTranslation();
  const goalStats = useMemo(() => {
    return goals.map((goal) => {
      const percentage = Math.min(100, Math.round((goal.current / goal.target) * 100));
      const completed = goal.current >= goal.target;
      return { ...goal, percentage, completed };
    });
  }, [goals]);

  const completedCount = useMemo(
    () => goalStats.filter((g) => g.completed).length,
    [goalStats]
  );

  return (
    <div className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          {t('analysis.goalsProgress')}
        </h3>
        {completedCount > 0 && (
          <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
            {t('analysis.completedCount', { count: completedCount, total: goals.length })}
          </span>
        )}
      </div>

      <div className="space-y-3">
        {goalStats.map((goal, i) => {
          const colors = getColors(goal.icon);
          return (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${colors.bg} ${colors.text}`}>
                  {getIcon(goal.icon)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="truncate text-xs font-medium text-gray-700 dark:text-gray-200">
                      {goal.label}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-2xs text-text-muted">
                        {goal.current.toLocaleString()}/{goal.target.toLocaleString()} {goal.unit}
                      </span>
                      {goal.completed && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="flex h-4 w-4 items-center justify-center rounded-full bg-green-500"
                        >
                          <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
                        </motion.span>
                      )}
                    </div>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${goal.percentage}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut', delay: i * 0.1 }}
                      className={`h-full rounded-full ${goal.completed ? 'bg-green-500' : colors.bar}`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
