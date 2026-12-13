import { describe, expect, it, beforeEach } from 'vitest';
import {
  collectLocalLearningMetrics,
  countInRange,
  formatChange,
  getWeekRange,
  percentChange,
} from '../localLearningStats';

const NOW = new Date('2026-12-13T10:30:00'); // Sunday, so this week starts 12-13
const put = (key: string, value: unknown) => localStorage.setItem(key, JSON.stringify(value));

describe('localLearningStats (honest local-only metrics)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('reports an honest empty state instead of inventing activity', () => {
    const metrics = collectLocalLearningMetrics(NOW);
    expect(metrics.hasData).toBe(false);
    expect(metrics.articlesTotal).toBe(0);
    expect(metrics.wordsTotal).toBe(0);
    expect(metrics.quizzesTotal).toBe(0);
    expect(metrics.retentionRate).toBeNull();
    expect(metrics.bestStudyPeriod).toBeNull();
    expect(metrics.thisWeek).toEqual({ articlesRead: 0, wordsLearned: 0, quizzesTaken: 0 });
    expect(metrics.lastWeek).toEqual({ articlesRead: 0, wordsLearned: 0, quizzesTaken: 0 });
  });

  it('derives this-week vs last-week counts from real local records', () => {
    put('linguaread_reading_history', [
      { articleId: 'a1', readAt: '2026-12-13T09:00:00', title: 'A1' },
      { articleId: 'a2', readAt: '2026-12-13T10:00:00', title: 'A2' },
      { articleId: 'a3', readAt: '2026-12-08T10:00:00', title: 'A3' },
    ]);
    put('linguaread_favorites', [
      { id: 'w1', word: 'alpha', createdAt: '2026-12-13T08:00:00' },
      { id: 'w2', word: 'beta', createdAt: '2026-12-13T09:00:00' },
      { id: 'w3', word: 'gamma', createdAt: '2026-12-13T10:00:00' },
      { id: 'w4', word: 'delta', createdAt: '2026-12-07T10:00:00' },
    ]);
    put('linguaread_quiz_history', [
      { id: 'q1', date: '2026-12-13T08:30:00', totalQuestions: 10, correctAnswers: 8, wrongWords: [] },
      { id: 'q2', date: '2026-12-13T09:30:00', totalQuestions: 10, correctAnswers: 9, wrongWords: [] },
      { id: 'q3', date: '2026-12-08T10:00:00', totalQuestions: 10, correctAnswers: 7, wrongWords: [] },
      { id: 'q4', date: '2026-12-09T10:00:00', totalQuestions: 10, correctAnswers: 7, wrongWords: [] },
      { id: 'q5', date: '2026-12-10T10:00:00', totalQuestions: 10, correctAnswers: 7, wrongWords: [] },
      { id: 'q6', date: '2026-12-11T10:00:00', totalQuestions: 10, correctAnswers: 7, wrongWords: [] },
    ]);
    put('linguaread_review_records', [
      { id: 'r1', word: 'alpha', reviewStage: 5, nextReviewDate: '2027-01-01' },
      { id: 'r2', word: 'beta', reviewStage: 2, nextReviewDate: '2026-12-20' },
    ]);
    put('linguaread_checkin_records', [{ date: '2026-12-13', checkedInAt: '2026-12-13T08:00:00' }]);
    // getReadingTime() reads a raw numeric string (as written by addReadingTime).
    localStorage.setItem('linguaread_reading_time', '3600');

    const metrics = collectLocalLearningMetrics(NOW);
    expect(metrics.hasData).toBe(true);
    expect(metrics.thisWeek).toEqual({ articlesRead: 2, wordsLearned: 3, quizzesTaken: 2 });
    expect(metrics.lastWeek).toEqual({ articlesRead: 1, wordsLearned: 1, quizzesTaken: 4 });
    expect(metrics.articlesTotal).toBe(3);
    expect(metrics.wordsTotal).toBe(4);
    expect(metrics.quizzesTotal).toBe(6);
    expect(metrics.readingSecondsTotal).toBe(3600);
    expect(metrics.masteredWords).toBe(1);
    expect(metrics.retentionRate).toBe(25);
    expect(metrics.totalCheckIns).toBe(1);
    expect(metrics.bestStudyPeriod).toBe('上午');
    expect(formatChange(metrics.thisWeek.quizzesTaken, metrics.lastWeek.quizzesTaken)).toBe('-50%');
  });

  it('never prints a percentage when there is no honest baseline', () => {
    expect(percentChange(0, 0)).toBeNull();
    expect(percentChange(5, 0)).toBeNull();
    expect(percentChange(10, 5)).toBe(100);
    expect(formatChange(3, 4)).toBe('-25%');
    expect(formatChange(4, 4)).toBe('持平');
  });

  it('uses Sunday as the week boundary and excludes the next week', () => {
    const thisWeek = getWeekRange(0, NOW);
    const lastWeek = getWeekRange(-1, NOW);
    // Compare in local time — the app intentionally uses a local Sunday boundary.
    expect(thisWeek.start).toBe(new Date(2026, 11, 13).getTime());
    expect(lastWeek.start).toBe(new Date(2026, 11, 6).getTime());
    expect(countInRange(['2026-12-20T00:00:00'], thisWeek)).toBe(0);
    expect(countInRange(['2026-12-13T00:00:00'], thisWeek)).toBe(1);
    expect(countInRange(['not-a-date'], thisWeek)).toBe(0);
  });
});
