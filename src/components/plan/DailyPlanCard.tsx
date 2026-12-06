import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Clock,
  ListChecks,
  RefreshCw,
  RotateCcw,
  Target,
} from 'lucide-react';
import Button from '../ui/Button';
import { useDailyPlan } from '../../hooks/useDailyPlan';
import type { DailyPlanTaskType } from '../../services/plan/dailyPlan';

const TASK_ICONS: Record<DailyPlanTaskType, React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>> = {
  review: RotateCcw,
  course: BookOpen,
  weak: AlertTriangle,
  goal: Target,
  checkin: CalendarCheck,
};

const BUDGET_OPTIONS = [5, 10, 15, 30, 60];

interface DailyPlanCardProps {
  className?: string;
}

/**
 * Today's learning plan composed from SRS due cards, the next course unit,
 * weak areas, active goals and the user's time budget.
 */
const DailyPlanCard: React.FC<DailyPlanCardProps> = ({ className = '' }) => {
  const { t } = useTranslation();
  const { plan, loading, error, budget, refresh, updateBudget, toggleTask } = useDailyPlan();

  const tasks = plan?.tasks ?? [];
  const progress = tasks.length > 0 ? Math.round(((plan?.doneCount ?? 0) / tasks.length) * 100) : 0;
  const budgetOptions = BUDGET_OPTIONS.includes(budget)
    ? BUDGET_OPTIONS
    : [...BUDGET_OPTIONS, budget].sort((a, b) => a - b);

  return (
    <section
      aria-labelledby="daily-plan-title"
      className={`rounded-card border border-gray-200 bg-white p-4 shadow-e1 dark:border-gray-700 dark:bg-gray-800 xl:p-6 ${className}`}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-control bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
            <ListChecks className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <h2 id="daily-plan-title" className="text-base font-semibold text-gray-800 dark:text-gray-100">
              {t('dailyPlan.title', '今日学习计划')}
            </h2>
            <p className="text-xs text-text-muted">
              {t('dailyPlan.subtitle', '按你的时间预算自动排好今天的学习内容')}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="daily-plan-budget" className="text-xs text-text-muted">
            {t('dailyPlan.budget', '每日时长')}
          </label>
          <select
            id="daily-plan-budget"
            value={budget}
            onChange={(event) => updateBudget(Number(event.target.value))}
            className="rounded-control border border-gray-200 bg-white px-2 py-1.5 text-xs text-gray-700 focus:border-indigo-500 focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-gray-200"
          >
            {budgetOptions.map((minutes) => (
              <option key={minutes} value={minutes}>
                {minutes} {t('dailyPlan.minutesUnit', '分钟')}
              </option>
            ))}
          </select>
          <Button
            variant="ghost"
            size="sm"
            className="!px-2"
            onClick={() => void refresh()}
            aria-label={t('dailyPlan.refresh', '刷新今日计划')}
            title={t('dailyPlan.refresh', '刷新今日计划')}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </div>

      <div className="mb-4">
        <div className="mb-1 flex items-center justify-between text-xs text-text-muted">
          <span>
            {t('dailyPlan.progress', '完成进度')} {plan?.doneCount ?? 0}/{tasks.length}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            {t('dailyPlan.estimated', '预计')} {plan?.totalMinutes ?? 0} {t('dailyPlan.minutesUnit', '分钟')}
          </span>
        </div>
        <div
          className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label={t('dailyPlan.progressLabel', '今日计划完成度')}
        >
          <div className="h-full rounded-full bg-indigo-500 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {loading && tasks.length === 0 ? (
        <div className="space-y-2" aria-busy="true">
          {[0, 1, 2].map((index) => (
            <div key={index} className="h-14 animate-pulse rounded-control bg-gray-100 dark:bg-gray-700/60" />
          ))}
        </div>
      ) : error ? (
        <div className="flex flex-col items-start gap-2 rounded-control bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-300" role="alert">
          <span>{error}</span>
          <Button variant="outline" size="xs" onClick={() => void refresh()}>
            {t('common.retry', '重试')}
          </Button>
        </div>
      ) : tasks.length === 0 ? (
        <p className="rounded-control bg-gray-50 p-4 text-sm text-text-muted dark:bg-gray-700/40" role="status">
          {t('dailyPlan.empty', '今天没有待办任务，去探索新内容或休息一下。')}
        </p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => {
            const Icon = TASK_ICONS[task.type];
            return (
              <li
                key={task.id}
                className={`flex flex-wrap items-center gap-3 rounded-control border px-3 py-2.5 transition-colors ${
                  task.done
                    ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/40 dark:bg-emerald-900/10'
                    : 'border-gray-100 bg-gray-50/60 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900/30 dark:hover:bg-gray-900/50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  aria-label={t('dailyPlan.markDone', '标记「{{title}}」完成', { title: task.title })}
                  className="h-4 w-4 flex-shrink-0 accent-indigo-600"
                />
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-control bg-white text-indigo-600 shadow-sm dark:bg-gray-800 dark:text-indigo-400">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className={`truncate text-sm font-medium ${task.done ? 'text-text-muted line-through' : 'text-gray-800 dark:text-gray-100'}`}>
                    {task.title}
                  </p>
                  <p className="truncate text-xs text-text-muted">{task.description}</p>
                </div>
                <span className="flex-shrink-0 rounded-full bg-white px-2 py-0.5 text-2xs text-text-muted dark:bg-gray-800">
                  {task.minutes} {t('dailyPlan.minutesUnit', '分钟')}
                </span>
                <Link
                  to={task.href}
                  className="flex flex-shrink-0 items-center gap-1 rounded-control px-2 py-1 text-xs font-medium text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-900/30"
                >
                  {task.ctaLabel}
                  <ArrowRight className="h-3 w-3" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {plan && (plan.trimmedCount > 0 || plan.overBudget) && (
        <p className="mt-3 flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400" role="status">
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden />
          {plan.overBudget
            ? t('dailyPlan.overBudget', '任务略超时间预算，可分两次完成')
            : t('dailyPlan.trimmed', '另有 {{count}} 项任务因时间预算未排入今日计划', { count: plan.trimmedCount })}
        </p>
      )}
    </section>
  );
};

export default DailyPlanCard;
