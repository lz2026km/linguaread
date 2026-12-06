import { describe, it, expect } from 'vitest';
import { buildDailyPlan, type DailyPlanInput } from '../dailyPlan';

const fullInput: DailyPlanInput = {
  date: '2026-12-06',
  budgetMinutes: 60,
  dueCards: 6,
  nextUnit: {
    courseId: 'ele-course-1',
    courseTitleZh: '人教版小学英语',
    unitId: 'ele-g3s1-u1',
    unitTitleZh: '你好！',
  },
  goals: [
    { id: 'g1', title: 'Learn 10 New Words', current: 4, target: 10, unit: 'words', category: 'vocabulary', completed: false },
    { id: 'g2', title: 'Finished goal', current: 5, target: 5, unit: 'items', category: 'reading', completed: true },
  ],
  wrongWords: [
    { id: 'w1', word: 'there', wrongType: 'spelling', mastered: false },
    { id: 'w2', word: 'their', wrongType: 'meaning', mastered: true },
  ],
  quizHistory: [
    { id: 'q1', date: '2026-12-05', totalQuestions: 10, correctAnswers: 6, wrongWords: ['there'] },
  ],
  checkedInToday: false,
  doneTaskIds: [],
};

describe('buildDailyPlan', () => {
  it('composes review, course, weak, goal and check-in tasks in priority order', () => {
    const plan = buildDailyPlan(fullInput);
    expect(plan.tasks.map((task) => task.type)).toEqual(['review', 'course', 'weak', 'goal', 'checkin']);
    expect(plan.totalMinutes).toBeGreaterThan(0);
    expect(plan.tasks[0]).toMatchObject({
      title: '复习 6 张闪卡',
      href: '/flashcards',
      minutes: 3,
    });
    expect(plan.tasks[1].href).toBe('/courses/ele-course-1/units/ele-g3s1-u1');
    expect(plan.tasks[2].description).toContain('1 个错题待攻克');
    expect(plan.tasks[3].id).toBe('goal:2026-12-06:g1');
    expect(plan.tasks[4].id).toBe('checkin:2026-12-06');
  });

  it('skips the check-in task when the user already checked in', () => {
    const plan = buildDailyPlan({ ...fullInput, checkedInToday: true });
    expect(plan.tasks.some((task) => task.type === 'checkin')).toBe(false);
  });

  it('trims low-priority tasks to the time budget', () => {
    const plan = buildDailyPlan({ ...fullInput, budgetMinutes: 5, checkedInToday: true });
    // review (3) fits; course/weak/goal do not fit in the remaining 2 minutes.
    expect(plan.tasks).toHaveLength(1);
    expect(plan.tasks[0].type).toBe('review');
    expect(plan.trimmedCount).toBe(3);
    expect(plan.overBudget).toBe(false);
  });

  it('marks done tasks and reports done minutes', () => {
    const plan = buildDailyPlan({ ...fullInput, doneTaskIds: ['review:2026-12-06'] });
    expect(plan.tasks[0].done).toBe(true);
    expect(plan.doneCount).toBe(1);
    expect(plan.doneMinutes).toBe(3);
  });

  it('keeps at least one task even when the first exceeds the budget', () => {
    const plan = buildDailyPlan({ ...fullInput, budgetMinutes: 1 });
    expect(plan.tasks).toHaveLength(1);
    expect(plan.overBudget).toBe(true);
  });
});
