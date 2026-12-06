import { useCallback, useEffect, useState } from 'react';
import {
  buildDailyPlan,
  collectDailyPlanInput,
  DAILY_PLAN_CHANGE_EVENT,
  getDailyPlanBudget,
  getDoneTaskIds,
  isTaskDone,
  markTaskDone,
  setDailyPlanBudget,
  toDateKey,
  type DailyPlan,
} from '../services/plan/dailyPlan';

export interface UseDailyPlanResult {
  plan: DailyPlan | null;
  loading: boolean;
  error: string | null;
  budget: number;
  refresh: () => Promise<void>;
  updateBudget: (minutes: number) => void;
  toggleTask: (taskId: string) => void;
}

/**
 * Loads today's plan from local learning data, exposes budget controls and
 * persists per-task completion.
 */
export function useDailyPlan(): UseDailyPlanResult {
  const [plan, setPlan] = useState<DailyPlan | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [budget, setBudget] = useState<number>(() => getDailyPlanBudget());

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const input = await collectDailyPlanInput();
      const date = input.date ?? toDateKey();
      setPlan(
        buildDailyPlan({
          ...input,
          budgetMinutes: getDailyPlanBudget(),
          doneTaskIds: getDoneTaskIds(date),
        }),
      );
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : '无法加载今日计划');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const onStorage = (event: StorageEvent) => {
      // Cross-tab changes: refresh when a relevant key changes.
      if (event.key === null || event.key.startsWith('linguaread')) void refresh();
    };
    const onPlanChange = () => {
      void refresh();
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener(DAILY_PLAN_CHANGE_EVENT, onPlanChange);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(DAILY_PLAN_CHANGE_EVENT, onPlanChange);
    };
  }, [refresh]);

  const toggleTask = useCallback(
    (taskId: string) => {
      const date = plan?.date ?? toDateKey();
      const done = !isTaskDone(taskId, date);
      markTaskDone(taskId, done, date);
      setPlan((prev) => {
        if (!prev) return prev;
        const tasks = prev.tasks.map((task) => (task.id === taskId ? { ...task, done } : task));
        const doneTasks = tasks.filter((task) => task.done);
        return {
          ...prev,
          tasks,
          doneCount: doneTasks.length,
          doneMinutes: doneTasks.reduce((sum, task) => sum + task.minutes, 0),
        };
      });
    },
    [plan?.date],
  );

  const updateBudget = useCallback(
    (minutes: number) => {
      setBudget(setDailyPlanBudget(minutes));
      void refresh();
    },
    [refresh],
  );

  return { plan, loading, error, budget, refresh, updateBudget, toggleTask };
}

export default useDailyPlan;
