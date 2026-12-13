/**
 * Honest, local-only learning metrics.
 *
 * Every number here is derived from this browser's own learning records via the
 * existing storage services. Nothing in this module invents a "live" user, a
 * remote message, or a week-over-week delta that cannot actually be computed.
 * Where the underlying data has no timestamp (e.g. the cumulative reading-time
 * counter) the delta is reported as `null` so callers can hide it instead of
 * printing a made-up percentage.
 */
import {
  getReadingHistory,
  getQuizHistory,
  getFavoriteWords,
  getReviewRecords,
  getCheckInRecords,
  getReadingTime,
  getUnlockedCount,
  getStreakData,
} from '../../utils/storage';

export interface WeekRange {
  start: number;
  end: number;
}

export interface WeeklyTotals {
  articlesRead: number;
  wordsLearned: number;
  quizzesTaken: number;
}

export interface LocalLearningMetrics extends WeeklyTotals {
  thisWeek: WeeklyTotals;
  lastWeek: WeeklyTotals;
  /** Cumulative reading time in seconds (the only reading-time value we really store). */
  readingSecondsTotal: number;
  articlesTotal: number;
  wordsTotal: number;
  quizzesTotal: number;
  masteredWords: number;
  /** null when there are no saved words, i.e. no honest retention figure exists. */
  retentionRate: number | null;
  currentStreak: number;
  longestStreak: number;
  totalCheckIns: number;
  achievements: number;
  /** Coarse, computed study period such as 上午; null when it cannot be determined. */
  bestStudyPeriod: string | null;
  hasData: boolean;
}

/** Monday-based range is deliberately avoided: the app already uses Sunday as week start. */
export function getWeekRange(offset = 0, now: Date = new Date()): WeekRange {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - start.getDay() + offset * 7);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  return { start: start.getTime(), end: end.getTime() };
}

export function countInRange(dates: string[], range: WeekRange): number {
  return dates.filter((date) => {
    const time = new Date(date).getTime();
    return !Number.isNaN(time) && time >= range.start && time < range.end;
  }).length;
}

/**
 * Percentage change, or null when there is no honest baseline (previous === 0).
 * A zero baseline never produces a fake +100% / +12% style delta.
 */
export function percentChange(current: number, previous: number): number | null {
  if (!Number.isFinite(previous) || previous <= 0) return null;
  if (!Number.isFinite(current)) return null;
  return Math.round(((current - previous) / previous) * 100);
}

export function formatChange(current: number, previous: number): string | null {
  const pct = percentChange(current, previous);
  if (pct === null) return null;
  if (pct === 0) return '持平';
  return `${pct > 0 ? '+' : ''}${pct}%`;
}

function computeBestStudyPeriod(dates: string[]): string | null {
  const buckets: Record<string, number> = { 凌晨: 0, 上午: 0, 下午: 0, 晚上: 0 };
  let counted = 0;
  for (const date of dates) {
    const hour = new Date(date).getHours();
    if (Number.isNaN(hour)) continue;
    if (hour >= 5 && hour < 12) buckets['上午']++;
    else if (hour >= 12 && hour < 18) buckets['下午']++;
    else if (hour >= 18 && hour < 23) buckets['晚上']++;
    else buckets['凌晨']++;
    counted++;
  }
  if (counted === 0) return null;
  const entries = Object.entries(buckets).sort((a, b) => b[1] - a[1]);
  if (entries.length > 1 && entries[0][1] === entries[1][1]) return null;
  return entries[0][0];
}

/**
 * Read every relevant local record once and return a single consistent snapshot.
 * Safe to call during render: all storage helpers are guarded and never throw.
 */
export function collectLocalLearningMetrics(now: Date = new Date()): LocalLearningMetrics {
  const readingHistory = getReadingHistory();
  const quizHistory = getQuizHistory();
  const favorites = getFavoriteWords();
  const reviewRecords = getReviewRecords();
  const checkIns = getCheckInRecords();
  const streak = getStreakData();

  const readingDates = readingHistory.map((item) => item.readAt);
  const wordDates = favorites.map((word) => word.createdAt);
  const quizDates = quizHistory.map((quiz) => quiz.date);

  const thisWeekRange = getWeekRange(0, now);
  const lastWeekRange = getWeekRange(-1, now);

  const thisWeek: WeeklyTotals = {
    articlesRead: countInRange(readingDates, thisWeekRange),
    wordsLearned: countInRange(wordDates, thisWeekRange),
    quizzesTaken: countInRange(quizDates, thisWeekRange),
  };
  const lastWeek: WeeklyTotals = {
    articlesRead: countInRange(readingDates, lastWeekRange),
    wordsLearned: countInRange(wordDates, lastWeekRange),
    quizzesTaken: countInRange(quizDates, lastWeekRange),
  };

  const masteredWords = reviewRecords.filter((record) => record.reviewStage >= 5).length;
  const readingSecondsTotal = getReadingTime();
  const totalCheckIns = checkIns.length;
  const achievements = getUnlockedCount();

  return {
    ...thisWeek,
    thisWeek,
    lastWeek,
    readingSecondsTotal,
    articlesTotal: readingHistory.length,
    wordsTotal: favorites.length,
    quizzesTotal: quizHistory.length,
    masteredWords,
    retentionRate: favorites.length > 0 ? Math.round((masteredWords / favorites.length) * 100) : null,
    currentStreak: streak.currentStreak,
    longestStreak: streak.longestStreak,
    totalCheckIns,
    achievements,
    bestStudyPeriod: computeBestStudyPeriod(readingDates),
    hasData:
      readingHistory.length > 0 ||
      quizHistory.length > 0 ||
      favorites.length > 0 ||
      reviewRecords.length > 0 ||
      totalCheckIns > 0 ||
      achievements > 0 ||
      readingSecondsTotal > 0,
  };
}
