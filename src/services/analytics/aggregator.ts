import type { QuizHistory, FavoriteWord, ReviewRecord } from '../../types';
import { getCheckInRecords } from '../../utils/storage/checkin';

export interface ReadingDataEntry {
  articleId: string;
  date: string;
  durationMinutes: number;
  completed: boolean;
}

export interface AggregatedReadingStats {
  totalArticles: number;
  completedArticles: number;
  totalMinutes: number;
  averageMinutesPerArticle: number;
  completionRate: number;
  dailyStats: Record<string, { articles: number; minutes: number }>;
  weeklyStats: Record<string, { articles: number; minutes: number }>;
}

export interface AggregatedQuizStats {
  totalQuizzes: number;
  averageAccuracy: number;
  bestAccuracy: number;
  worstAccuracy: number;
  totalQuestions: number;
  totalCorrect: number;
  weakWords: string[];
  improvement: number;
  accuracyByDate: Array<{ date: string; accuracy: number }>;
}

export interface AggregatedVocabularyStats {
  totalWords: number;
  masteredWords: number;
  reviewDue: number;
  averageEaseFactor: number;
  retentionRate: number;
  masteryRate: number;
  wordsByStage: Record<number, number>;
}

export interface StudyPatternStats {
  totalDays: number;
  currentStreak: number;
  longestStreak: number;
  averageDaysPerWeek: number;
  consistency: number;
  weekdayDistribution: number[];
  weekendDistribution: number[];
}

export interface WeeklySummary {
  articlesRead: number;
  minutesStudied: number;
  wordsLearned: number;
  quizzesTaken: number;
  averageAccuracy: number;
  streak: number;
}

export interface MonthlySummary {
  articlesRead: number;
  minutesStudied: number;
  wordsLearned: number;
  quizzesTaken: number;
  averageAccuracy: number;
  bestStreak: number;
  daysActive: number;
}

function getWeekKey(date: Date): string {
  const d = new Date(date);
  d.setDate(d.getDate() - d.getDay());
  return d.toISOString().slice(0, 10);
}

function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function daysBetween(a: string, b: string): number {
  const da = new Date(a);
  const db = new Date(b);
  return Math.round(Math.abs(db.getTime() - da.getTime()) / (1000 * 60 * 60 * 24));
}

export function aggregateReadingData(
  readingHistory: ReadingDataEntry[],
  readingTime: Record<string, number> = {}
): AggregatedReadingStats {
  const dailyStats: Record<string, { articles: number; minutes: number }> = {};
  let totalMinutes = 0;

  for (const entry of readingHistory) {
    const day = entry.date.slice(0, 10);
    if (!dailyStats[day]) dailyStats[day] = { articles: 0, minutes: 0 };
    dailyStats[day].articles++;
    dailyStats[day].minutes += entry.durationMinutes;
    totalMinutes += entry.durationMinutes;
  }

  for (const [date, minutes] of Object.entries(readingTime)) {
    const day = date.slice(0, 10);
    if (!dailyStats[day]) dailyStats[day] = { articles: 0, minutes: 0 };
    dailyStats[day].minutes += minutes;
    totalMinutes += minutes;
  }

  const weeklyStats: Record<string, { articles: number; minutes: number }> = {};
  for (const [day, stats] of Object.entries(dailyStats)) {
    const weekKey = getWeekKey(new Date(day));
    if (!weeklyStats[weekKey]) weeklyStats[weekKey] = { articles: 0, minutes: 0 };
    weeklyStats[weekKey].articles += stats.articles;
    weeklyStats[weekKey].minutes += stats.minutes;
  }

  const completedArticles = readingHistory.filter((e) => e.completed).length;

  return {
    totalArticles: readingHistory.length,
    completedArticles,
    totalMinutes,
    averageMinutesPerArticle: readingHistory.length > 0 ? Math.round(totalMinutes / readingHistory.length) : 0,
    completionRate: readingHistory.length > 0 ? Math.round((completedArticles / readingHistory.length) * 100) : 0,
    dailyStats,
    weeklyStats,
  };
}

export function aggregateQuizData(quizHistory: QuizHistory[]): AggregatedQuizStats {
  if (quizHistory.length === 0) {
    return {
      totalQuizzes: 0,
      averageAccuracy: 0,
      bestAccuracy: 0,
      worstAccuracy: 0,
      totalQuestions: 0,
      totalCorrect: 0,
      weakWords: [],
      improvement: 0,
      accuracyByDate: [],
    };
  }

  let totalQuestions = 0;
  let totalCorrect = 0;
  const weakWordsCount = new Map<string, number>();
  const accuracyByDate: Array<{ date: string; accuracy: number }> = [];

  for (const quiz of quizHistory) {
    // Stored records can be older or partially corrupt; clamp to numbers.
    const asked = Number(quiz.totalQuestions) || 0;
    const correct = Number(quiz.correctAnswers) || 0;
    totalQuestions += asked;
    totalCorrect += correct;
    // Older stored records may predate `wrongWords`; never assume it exists.
    const wrongWords = Array.isArray(quiz.wrongWords) ? quiz.wrongWords : [];
    for (const word of wrongWords) {
      if (typeof word !== 'string' || !word) continue;
      weakWordsCount.set(word, (weakWordsCount.get(word) ?? 0) + 1);
    }
    const accuracy = asked > 0 ? Math.round((correct / asked) * 100) : 0;
    accuracyByDate.push({ date: String(quiz.date || ''), accuracy });
  }

  const accuracies = quizHistory.map((q) => {
    const asked = Number(q.totalQuestions) || 0;
    return asked > 0 ? Math.round(((Number(q.correctAnswers) || 0) / asked) * 100) : 0;
  });

  const sortedWeak = [...weakWordsCount.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word]) => word);

  let improvement = 0;
  if (quizHistory.length >= 4) {
    const midpoint = Math.floor(quizHistory.length / 2);
    const firstHalf = accuracies.slice(0, midpoint);
    const secondHalf = accuracies.slice(midpoint);
    const firstAvg = firstHalf.reduce((s, a) => s + a, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((s, a) => s + a, 0) / secondHalf.length;
    improvement = Math.round(secondAvg - firstAvg);
  }

  return {
    totalQuizzes: quizHistory.length,
    averageAccuracy: Math.round(totalCorrect / Math.max(totalQuestions, 1) * 100),
    bestAccuracy: Math.max(...accuracies),
    worstAccuracy: Math.min(...accuracies),
    totalQuestions,
    totalCorrect,
    weakWords: sortedWeak,
    improvement,
    accuracyByDate,
  };
}

export function aggregateVocabularyData(
  favorites: FavoriteWord[],
  reviewRecords: ReviewRecord[]
): AggregatedVocabularyStats {
  const reviewByWord = new Map<string, ReviewRecord>();
  for (const record of reviewRecords) {
    reviewByWord.set(record.word, record);
  }

  let masteredWords = 0;
  let totalEase = 0;
  let easeCount = 0;
  const wordsByStage: Record<number, number> = {};
  const today = formatDate(new Date());
  let reviewDue = 0;

  for (const record of reviewRecords) {
    const stage = record.reviewStage;
    wordsByStage[stage] = (wordsByStage[stage] ?? 0) + 1;
    totalEase += record.easeFactor;
    easeCount++;

    if (record.reviewStage >= 5) {
      masteredWords++;
    }
    if (record.nextReviewDate <= today) {
      reviewDue++;
    }
  }

  const totalWords = favorites.length;
  return {
    totalWords,
    masteredWords,
    reviewDue,
    averageEaseFactor: easeCount > 0 ? Math.round((totalEase / easeCount) * 100) / 100 : 2.5,
    retentionRate: totalWords > 0 ? Math.round((masteredWords / totalWords) * 100) : 0,
    masteryRate: totalWords > 0 ? Math.round((masteredWords / totalWords) * 100) : 0,
    wordsByStage,
  };
}

export function aggregateStudyPatterns(checkInDates: string[]): StudyPatternStats {
  if (checkInDates.length === 0) {
    return {
      totalDays: 0,
      currentStreak: 0,
      longestStreak: 0,
      averageDaysPerWeek: 0,
      consistency: 0,
      weekdayDistribution: [0, 0, 0, 0, 0, 0, 0],
      weekendDistribution: [0, 0],
    };
  }

  const sortedDates = [...new Set(checkInDates.map((d) => d.slice(0, 10)))].sort();
  const weekdayDistribution = [0, 0, 0, 0, 0, 0, 0];
  let weekendTotal = 0;
  let weekdayTotal = 0;

  for (const dateStr of sortedDates) {
    const d = new Date(dateStr);
    const dow = d.getDay();
    weekdayDistribution[dow]++;
    if (dow === 0 || dow === 6) weekendTotal++;
    else weekdayTotal++;
  }

  let currentStreak = 1;
  let longestStreak = 1;
  let streak = 1;
  for (let i = 1; i < sortedDates.length; i++) {
    const diff = daysBetween(sortedDates[i - 1], sortedDates[i]);
    if (diff === 1) {
      streak++;
    } else {
      longestStreak = Math.max(longestStreak, streak);
      streak = 1;
    }
  }
  longestStreak = Math.max(longestStreak, streak);

  const lastDate = sortedDates[sortedDates.length - 1];
  const today = formatDate(new Date());
  const daysSinceLast = daysBetween(lastDate, today);
  currentStreak = daysSinceLast <= 1 ? streak : 1;

  const spanDays = Math.max(daysBetween(sortedDates[0], sortedDates[sortedDates.length - 1]), 1);
  const weeksSpan = Math.max(spanDays / 7, 1);
  const averageDaysPerWeek = Math.round((sortedDates.length / weeksSpan) * 10) / 10;

  const consistency = Math.round(Math.min(100, (sortedDates.length / Math.min(spanDays, 365)) * 100));

  return {
    totalDays: sortedDates.length,
    currentStreak,
    longestStreak,
    averageDaysPerWeek,
    consistency,
    weekdayDistribution,
    weekendDistribution: [weekdayTotal, weekendTotal],
  };
}

export function getWeeklySummary(date: string = formatDate(new Date())): WeeklySummary {
  try {
    const readingHistory: ReadingDataEntry[] = JSON.parse(localStorage.getItem('linguaread_reading_history') ?? '[]');
    const quizHistory: QuizHistory[] = JSON.parse(localStorage.getItem('linguaread_quiz_history') ?? '[]');
    const favorites: FavoriteWord[] = JSON.parse(localStorage.getItem('linguaread_favorites') ?? '[]');
    // Check-in records are stored as objects under `linguaread_checkin_records`;
    // the old `linguaread_checkins` string array was never written by the app.
    const checkInDates: string[] = getCheckInRecords().map((record) => record.date);

    const targetDate = new Date(date);
    const weekStart = new Date(targetDate);
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);

    const weekStartStr = formatDate(weekStart);
    const weekEndStr = formatDate(weekEnd);

    const weekReading = readingHistory.filter((r) => {
      const d = r.date.slice(0, 10);
      return d >= weekStartStr && d <= weekEndStr;
    });

    const weekQuizzes = quizHistory.filter((q) => {
      const d = q.date.slice(0, 10);
      return d >= weekStartStr && d <= weekEndStr;
    });

    const weekFavorites = favorites.filter((f) => {
      const d = f.createdAt.slice(0, 10);
      return d >= weekStartStr && d <= weekEndStr;
    });

    const minutesStudied = weekReading.reduce((s, r) => s + r.durationMinutes, 0);
    const avgAccuracy = weekQuizzes.length > 0
      ? Math.round(weekQuizzes.reduce((s, q) => s + (q.totalQuestions > 0 ? (q.correctAnswers / q.totalQuestions) * 100 : 0), 0) / weekQuizzes.length)
      : 0;

    const recentCheckins = checkInDates.filter((d) => {
      const dd = d.slice(0, 10);
      return dd >= weekStartStr && dd <= weekEndStr;
    });

    return {
      articlesRead: weekReading.length,
      minutesStudied,
      wordsLearned: weekFavorites.length,
      quizzesTaken: weekQuizzes.length,
      averageAccuracy: avgAccuracy,
      streak: recentCheckins.length,
    };
  } catch {
    return { articlesRead: 0, minutesStudied: 0, wordsLearned: 0, quizzesTaken: 0, averageAccuracy: 0, streak: 0 };
  }
}

export function getMonthlySummary(year: number, month: number): MonthlySummary {
  try {
    const readingHistory: ReadingDataEntry[] = JSON.parse(localStorage.getItem('linguaread_reading_history') ?? '[]');
    const quizHistory: QuizHistory[] = JSON.parse(localStorage.getItem('linguaread_quiz_history') ?? '[]');
    const favorites: FavoriteWord[] = JSON.parse(localStorage.getItem('linguaread_favorites') ?? '[]');
    // Check-in records are stored as objects under `linguaread_checkin_records`;
    // the old `linguaread_checkins` string array was never written by the app.
    const checkInDates: string[] = getCheckInRecords().map((record) => record.date);

    const monthPrefix = `${year}-${String(month).padStart(2, '0')}`;

    const monthReading = readingHistory.filter((r) => r.date.startsWith(monthPrefix));
    const monthQuizzes = quizHistory.filter((q) => q.date.startsWith(monthPrefix));
    const monthFavorites = favorites.filter((f) => f.createdAt.startsWith(monthPrefix));
    const monthCheckins = [...new Set(checkInDates.filter((d) => d.startsWith(monthPrefix)).map((d) => d.slice(0, 10)))];

    const minutesStudied = monthReading.reduce((s, r) => s + r.durationMinutes, 0);
    const avgAccuracy = monthQuizzes.length > 0
      ? Math.round(monthQuizzes.reduce((s, q) => s + (q.totalQuestions > 0 ? (q.correctAnswers / q.totalQuestions) * 100 : 0), 0) / monthQuizzes.length)
      : 0;

    let bestStreak = 0;
    let streak = 0;
    const sortedCheckins = monthCheckins.sort();
    for (let i = 0; i < sortedCheckins.length; i++) {
      if (i === 0) {
        streak = 1;
      } else if (daysBetween(sortedCheckins[i - 1], sortedCheckins[i]) === 1) {
        streak++;
      } else {
        bestStreak = Math.max(bestStreak, streak);
        streak = 1;
      }
    }
    bestStreak = Math.max(bestStreak, streak);

    return {
      articlesRead: monthReading.length,
      minutesStudied,
      wordsLearned: monthFavorites.length,
      quizzesTaken: monthQuizzes.length,
      averageAccuracy: avgAccuracy,
      bestStreak,
      daysActive: monthCheckins.length,
    };
  } catch {
    return { articlesRead: 0, minutesStudied: 0, wordsLearned: 0, quizzesTaken: 0, averageAccuracy: 0, bestStreak: 0, daysActive: 0 };
  }
}

export function computeTrend(current: number, previous: number): 'up' | 'down' | 'stable' {
  if (previous === 0) return current > 0 ? 'up' : 'stable';
  const change = (current - previous) / previous;
  if (change > 0.05) return 'up';
  if (change < -0.05) return 'down';
  return 'stable';
}
