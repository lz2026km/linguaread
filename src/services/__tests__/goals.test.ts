import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  getGoals,
  createGoal,
  incrementGoalProgress,
  updateGoal,
  deleteGoal,
  getCompletionRate,
  resetDailyGoals,
} from '../goals/goalService';

describe('goalService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('seeds default goals on first read', () => {
    const goals = getGoals();
    expect(goals.length).toBeGreaterThan(0);
    expect(goals.every(goal => typeof goal.id === 'string')).toBe(true);
  });

  it('creates, updates and increments a goal', () => {
    const created = createGoal({
      title: 'Read 2 articles',
      description: 'Read two articles today',
      type: 'daily',
      category: 'reading',
      target: 2,
      current: 0,
      unit: 'articles',
      startDate: '2026-12-03',
      completed: false,
    });

    const incremented = incrementGoalProgress(created.id, 1);
    expect(incremented?.current).toBe(1);
    expect(incremented?.completed).toBe(false);

    const completed = incrementGoalProgress(created.id, 5);
    expect(completed?.current).toBe(2);
    expect(completed?.completed).toBe(true);

    const updated = updateGoal(created.id, { title: 'Read more' });
    expect(updated?.title).toBe('Read more');

    expect(getCompletionRate()).toBeGreaterThan(0);
    expect(deleteGoal(created.id)).toBe(true);
    expect(getGoals().some(goal => goal.id === created.id)).toBe(false);
  });

  it('resets daily goal progress only', () => {
    const created = createGoal({
      title: 'Daily words',
      description: 'Learn words',
      type: 'daily',
      category: 'vocabulary',
      target: 10,
      current: 4,
      unit: 'words',
      startDate: '2026-12-03',
      completed: false,
    });
    incrementGoalProgress(created.id, 2);
    resetDailyGoals();
    const afterReset = getGoals().find(goal => goal.id === created.id);
    expect(afterReset?.current).toBe(0);
    expect(afterReset?.completed).toBe(false);
  });
});
