import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { clearAllEvents, trackEvent } from '../../analytics/eventBus';
import { createGoal, getGoals, processGoalEvents } from '../goalService';

const makeReadingGoal = () =>
  createGoal({
    title: 'Read 2 articles',
    description: 'Two articles today',
    type: 'daily',
    category: 'reading',
    target: 2,
    current: 0,
    unit: 'articles',
    startDate: new Date().toISOString().split('T')[0],
    completed: false,
  });

describe('goalService auto tracking', () => {
  beforeEach(() => {
    localStorage.clear();
    clearAllEvents();
  });

  afterEach(() => {
    clearAllEvents();
    localStorage.clear();
  });

  it('increments matching goals from analytics events once', () => {
    const goal = makeReadingGoal();
    trackEvent('article_read', { articleId: 'article-1' });

    processGoalEvents();
    expect(getGoals().find((item) => item.id === goal.id)?.current).toBe(1);

    // Re-processing the same event (e.g. after reload) must not double-count.
    processGoalEvents();
    processGoalEvents();
    expect(getGoals().find((item) => item.id === goal.id)?.current).toBe(1);
  });

  it('counts new events and completes the goal at its target', () => {
    const goal = makeReadingGoal();
    trackEvent('article_read', { articleId: 'article-1' });
    processGoalEvents();
    trackEvent('article_read', { articleId: 'article-2' });
    processGoalEvents();

    const updated = getGoals().find((item) => item.id === goal.id);
    expect(updated?.current).toBe(2);
    expect(updated?.completed).toBe(true);
  });

  it('ignores unrelated events and applies amount properties', () => {
    const goal = createGoal({
      title: 'Learn 10 words',
      description: '',
      type: 'daily',
      category: 'vocabulary',
      target: 10,
      current: 0,
      unit: 'words',
      startDate: new Date().toISOString().split('T')[0],
      completed: false,
    });
    trackEvent('page_view', { path: '/articles' });
    trackEvent('words_added', { count: 3 });
    processGoalEvents();

    expect(getGoals().find((item) => item.id === goal.id)?.current).toBe(3);
  });

  it('ignores events that happened before a daily goal started today', () => {
    const goal = makeReadingGoal();
    processGoalEvents([
      {
        type: 'article_read',
        properties: { articleId: 'old' },
        timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
      },
    ]);
    expect(getGoals().find((item) => item.id === goal.id)?.current).toBe(0);
  });
});
