import { beforeEach, describe, expect, it } from 'vitest';
import { aggregateQuizData, getWeeklySummary } from '../aggregator';
import type { QuizHistory } from '../../../types';

const quiz = (overrides: Partial<QuizHistory> = {}): QuizHistory => ({
  id: 'q1',
  date: '2026-12-13T08:00:00.000Z',
  totalQuestions: 10,
  correctAnswers: 8,
  wrongWords: ['alpha'],
  ...overrides,
} as QuizHistory);

describe('aggregateQuizData', () => {
  it('tolerates legacy records without wrongWords or counters', () => {
    const legacy = [
      { id: 'old-1', date: '2026-12-01', totalQuestions: 10, correctAnswers: 6 },
      { id: 'old-2' },
    ] as unknown as QuizHistory[];
    expect(() => aggregateQuizData(legacy)).not.toThrow();
    const stats = aggregateQuizData(legacy);
    expect(stats.totalQuizzes).toBe(2);
    expect(stats.weakWords).toEqual([]);
    expect(stats.accuracyByDate.every((d) => Number.isFinite(d.accuracy))).toBe(true);
    expect(Number.isFinite(stats.averageAccuracy)).toBe(true);
  });

  it('still counts weak words from well-formed records', () => {
    const stats = aggregateQuizData([quiz(), quiz({ id: 'q2', wrongWords: ['alpha', 'beta'] })]);
    expect(stats.weakWords[0]).toBe('alpha');
    expect(stats.weakWords).toContain('beta');
  });
});

describe('getWeeklySummary', () => {
  beforeEach(() => localStorage.clear());

  it('reads check-ins from the real `linguaread_checkin_records` store', () => {
    const today = new Date();
    const date = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    localStorage.setItem('linguaread_checkin_records', JSON.stringify([{ date, checkedInAt: new Date().toISOString() }]));
    // Legacy key must no longer be the source of truth.
    localStorage.setItem('linguaread_checkins', JSON.stringify([]));
    expect(getWeeklySummary().streak).toBeGreaterThanOrEqual(1);
  });

  it('returns zeroed totals for corrupt storage instead of throwing', () => {
    localStorage.setItem('linguaread_reading_history', '{bad');
    expect(() => getWeeklySummary()).not.toThrow();
  });
});
