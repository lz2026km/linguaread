import React, { useMemo, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Target,
  BookOpen,
  FileText,
  Brain,
  Flame,
  Edit3,
  Save,
  Check,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import Button from '../ui/Button';


interface ReadingGoalsWidgetProps {
  goals: {
    dailyReading: { current: number; target: number };
    weeklyArticles: { current: number; target: number };
    monthlyVocab: { current: number; target: number };
    streakGoal: { current: number; target: number };
  };
  onEditGoals?: (goals: ReadingGoalsWidgetProps['goals']) => void;
}

const goalConfig = [
  {
    key: 'dailyReading' as const,
    label: 'Daily Reading',
    unit: 'min',
    icon: BookOpen,
    color: 'from-indigo-500 to-cyan-500',
    bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
  },
  {
    key: 'weeklyArticles' as const,
    label: 'Weekly Articles',
    unit: 'articles',
    icon: FileText,
    color: 'from-violet-500 to-violet-500',
    bgColor: 'bg-violet-50 dark:bg-violet-900/20',
  },
  {
    key: 'monthlyVocab' as const,
    label: 'Monthly Vocabulary',
    unit: 'words',
    icon: Brain,
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-50 dark:bg-green-900/20',
  },
  {
    key: 'streakGoal' as const,
    label: 'Streak Goal',
    unit: 'days',
    icon: Flame,
    color: 'from-orange-500 to-amber-500',
    bgColor: 'bg-orange-50 dark:bg-orange-900/20',
  },
];

export default function ReadingGoalsWidget({ goals, onEditGoals }: ReadingGoalsWidgetProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isEditing, setIsEditing] = useState(false);
  const [editValues, setEditValues] = useState(goals);

  const goalStats = useMemo(() => {
    return goalConfig.map((config) => {
      const goal = goals[config.key];
      const percentage = Math.min(100, Math.round((goal.current / goal.target) * 100));
      const completed = goal.current >= goal.target;
      return { ...config, ...goal, percentage, completed };
    });
  }, [goals]);

  const completedCount = useMemo(
    () => goalStats.filter((g) => g.completed).length,
    [goalStats]
  );

  const handleSave = useCallback(() => {
    onEditGoals?.(editValues);
    setIsEditing(false);
  }, [editValues, onEditGoals]);

  const handleTargetChange = useCallback(
    (key: keyof ReadingGoalsWidgetProps['goals'], value: number) => {
      setEditValues((prev) => ({
        ...prev,
        [key]: { ...prev[key], target: Math.max(1, value) },
      }));
    },
    []
  );

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
      className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-indigo-500" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
            Reading Goals
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {completedCount > 0 && (
            <span className="px-2 py-0.5 text-2xs font-medium bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 rounded-full">
              {completedCount}/{goalConfig.length} done
            </span>
          )}
          {onEditGoals && (
            <Button variant="ghost"
              type="button"
              aria-label={isEditing ? '保存阅读目标' : '编辑阅读目标'}
              title={isEditing ? '保存阅读目标' : '编辑阅读目标'}
              onClick={() => {
                if (isEditing) {
                  handleSave();
                } else {
                  setEditValues(goals);
                  setIsEditing(true);
                }
              }}
              className="p-1.5 text-text-muted hover:text-indigo-500 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              {isEditing ? <Save className="w-3.5 h-3.5" aria-hidden="true" /> : <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />}
            </Button>
          )}
        </div>
      </div>

      {/* Goals */}
      <div className="space-y-3">
        {goalStats.map((goal, _i) => (
          <motion.div
            key={goal.key}
            initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${goal.bgColor}`}
              >
                <goal.icon className={`w-4 h-4 bg-gradient-to-br ${goal.color} text-current`} style={{ color: goal.completed ? 'var(--color-success)' : undefined }} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-200">
                    {goal.label}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {isEditing ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          value={editValues[goal.key].target}
                          onChange={(e) =>
                            handleTargetChange(goal.key, Number(e.target.value))
                          }
                          className="w-14 px-1.5 py-0.5 text-2xs text-right bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:text-white"
                        />
                        <span className="text-2xs text-text-muted">{goal.unit}</span>
                      </div>
                    ) : (
                      <span className="text-2xs text-text-muted">
                        {goal.current}/{goal.target} {goal.unit}
                      </span>
                    )}
                    {goal.completed && (
                      <motion.span
                        initial={prefersReducedMotion ? false : { scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                        className="flex h-4 w-4 items-center justify-center rounded-full bg-green-500"
                      >
                        <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
                      </motion.span>
                    )}
                  </div>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                  <motion.div
                    initial={prefersReducedMotion ? false : { width: 0 }}
                    animate={{ width: `${goal.percentage}%` }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut' }}
                    className={`h-full rounded-full ${
                      goal.completed ? 'bg-green-500' : `bg-gradient-to-r ${goal.color}`
                    }`}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
