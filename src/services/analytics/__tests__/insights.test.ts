import { describe, expect, it } from 'vitest';
import type { TFunction } from 'i18next';
import { generateInsights, type InsightContext } from '../insights';
import type { AggregatedReadingStats, AggregatedQuizStats, AggregatedVocabularyStats, StudyPatternStats } from '../aggregator';

// Minimal TFunction double: returns the defaultValue template with params
// interpolated, mirroring i18next fallback behaviour.
const t = ((key: string, options?: Record<string, unknown>) => {
  const template = String(options?.defaultValue ?? key);
  return template.replace(/\{\{(\w+)\}\}/g, (_, name: string) => String(options?.[name] ?? ''));
}) as unknown as TFunction;

const patterns = (overrides: Partial<StudyPatternStats> = {}): StudyPatternStats => ({
  totalDays: 20,
  currentStreak: 10,
  longestStreak: 15,
  averageDaysPerWeek: 5,
  consistency: 80,
  weekdayDistribution: [0, 0, 0, 0, 0, 0, 0],
  weekendDistribution: [10, 10],
  ...overrides,
});

const reading = (overrides: Partial<AggregatedReadingStats> = {}): AggregatedReadingStats => ({
  totalArticles: 20,
  completedArticles: 5,
  totalMinutes: 300,
  averageMinutesPerArticle: 15,
  completionRate: 30,
  dailyStats: {},
  weeklyStats: {},
  ...overrides,
});

const quiz = (overrides: Partial<AggregatedQuizStats> = {}): AggregatedQuizStats => ({
  totalQuizzes: 10,
  averageAccuracy: 90,
  improvement: 25,
  weakWords: ['alpha', 'beta'],
  ...overrides,
} as AggregatedQuizStats);

const vocabulary = (overrides: Partial<AggregatedVocabularyStats> = {}): AggregatedVocabularyStats => ({
  totalWords: 100,
  masteredWords: 80,
  masteryRate: 80,
  retentionRate: 45,
  reviewDue: 12,
  ...overrides,
} as AggregatedVocabularyStats);

const base = (overrides: Partial<InsightContext> = {}): InsightContext => ({
  reading: reading(),
  quiz: quiz(),
  vocabulary: vocabulary(),
  patterns: patterns(),
  weeklyRead: 8,
  previousWeeklyRead: 4,
  weeklyWords: 6,
  previousWeeklyWords: 10,
  ...overrides,
});

describe('generateInsights', () => {
  it('uses the real retention and mastery values instead of hard-coded ones', () => {
    const out = generateInsights(base(), t);
    expect(out.some((s) => s.includes('45'))).toBe(true); // retentionRate
    expect(out.some((s) => s.includes('80'))).toBe(true); // masteryRate
    expect(out.some((s) => s.includes('12'))).toBe(true); // reviewDue
  });

  it('uses the real streak and weekly average for study patterns', () => {
    const out = generateInsights(base(), t);
    expect(out.some((s) => s.includes('10 天'))).toBe(true); // currentStreak
    expect(out.some((s) => s.includes('每周学习 5 天'))).toBe(true); // averageDaysPerWeek
  });

  it('reports the peak weekday from weekdayDistribution, not an hour-of-day bucket', () => {
    const out = generateInsights(base({ patterns: patterns({ weekdayDistribution: [1, 2, 0, 0, 0, 9, 3] }) }), t);
    expect(out.some((s) => s.includes('周五'))).toBe(true);
    expect(out.some((s) => /早晨|下午|傍晚|晚上/.test(s))).toBe(false);
  });

  it('emits no peak insight when there is no weekday data', () => {
    const out = generateInsights(base({ patterns: patterns({ weekdayDistribution: [0, 0, 0, 0, 0, 0, 0] }) }), t);
    expect(out.some((s) => s.includes('学习最多'))).toBe(false);
  });

  it('keeps Chinese default copy when translations are unavailable', () => {
    const out = generateInsights(base({ weeklyRead: 2, previousWeeklyRead: 4 }), t);
    expect(out.some((s) => s.includes('本周阅读活动有所减少'))).toBe(true);
    expect(out.some((s) => /keep it up|dipped/.test(s))).toBe(false);
  });
});
