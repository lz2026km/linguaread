import type { TFunction } from 'i18next';
import type { AggregatedReadingStats, AggregatedQuizStats, AggregatedVocabularyStats, StudyPatternStats } from './aggregator';
import { computeTrend } from './aggregator';

export interface InsightContext {
  reading?: AggregatedReadingStats;
  quiz?: AggregatedQuizStats;
  vocabulary?: AggregatedVocabularyStats;
  patterns?: StudyPatternStats;
  weeklyRead?: number;
  previousWeeklyRead?: number;
  weeklyWords?: number;
  previousWeeklyWords?: number;
}

export function generateInsights(ctx: InsightContext, t: TFunction): string[] {
  const insights: string[] = [];

  if (ctx.reading) {
    const readingTrend = ctx.weeklyRead !== undefined && ctx.previousWeeklyRead !== undefined
      ? computeTrend(ctx.weeklyRead, ctx.previousWeeklyRead)
      : null;

    if (readingTrend === 'up') {
      insights.push(t('insight_reading_up', { defaultValue: 'You\'ve read more articles this week, keep it up!', percent: 20 }));
    } else if (readingTrend === 'down') {
      insights.push(t('insight_reading_down', { defaultValue: 'Reading activity dipped this week. Try to read a little each day!', percent: 15 }));
    } else if (readingTrend === 'stable') {
      insights.push(t('insight_reading_stable', { defaultValue: 'Your reading pace is consistent. Great job!' }));
    }

    if (ctx.reading.completionRate < 50) {
      insights.push(t('insight_completion_low', { defaultValue: 'Only {{rate}}% of started articles completed. Try finishing what you start!', rate: ctx.reading.completionRate }));
    }
  }

  if (ctx.quiz) {
    if (ctx.quiz.improvement > 10) {
      insights.push(t('insight_quiz_improve', { defaultValue: 'Quiz accuracy improved by {{percent}}%! You\'re making great progress.', percent: ctx.quiz.improvement }));
    }

    if (ctx.quiz.weakWords.length > 0) {
      const wordList = ctx.quiz.weakWords.slice(0, 3).join(', ');
      insights.push(t('insight_quiz_weak', { defaultValue: 'Words to review: {{words}}. Focus on these weak areas.', words: wordList }));
    }

    if (ctx.quiz.averageAccuracy >= 80) {
      insights.push(t('insight_quiz_high', { defaultValue: 'Quiz accuracy is {{rate}}%. Excellent performance!', rate: ctx.quiz.averageAccuracy }));
    } else if (ctx.quiz.averageAccuracy < 60) {
      insights.push(t('insight_quiz_low', { defaultValue: 'Quiz accuracy is {{rate}}%. More practice will help!', rate: ctx.quiz.averageAccuracy }));
    }
  }

  if (ctx.vocabulary) {
    const wordsTrend = ctx.weeklyWords !== undefined && ctx.previousWeeklyWords !== undefined
      ? computeTrend(ctx.weeklyWords, ctx.previousWeeklyWords)
      : null;

    if (wordsTrend === 'up') {
      insights.push(t('insight_words_up', { defaultValue: 'You\'ve learned more new words this week. Fantastic!', count: 5 }));
    } else if (wordsTrend === 'down') {
      insights.push(t('insight_words_down', { defaultValue: 'Fewer new words this week. Try adding a few more!' }));
    }

    if (ctx.vocabulary.retentionRate < 60) {
      insights.push(t('insight_retention_low', { defaultValue: 'Retention rate is {{rate}}%. Review more frequently to improve memory.', rate: 60 }));
    } else if (ctx.vocabulary.retentionRate >= 80) {
      insights.push(t('insight_retention_high', { defaultValue: 'Retention rate is {{rate}}%. Your memory techniques are working!', rate: 80 }));
    }

    if (ctx.vocabulary.masteryRate >= 70) {
      insights.push(t('insight_mastery_high', { defaultValue: 'You\'ve mastered over {{rate}}% of your vocabulary. Excellent!', rate: 70 }));
    } else if (ctx.vocabulary.masteryRate < 40) {
      insights.push(t('insight_mastery_low', { defaultValue: 'Mastery rate is {{rate}}%. Keep reviewing to master more words.', rate: 40 }));
    }

    if (ctx.vocabulary.reviewDue >= 10) {
      insights.push(t('insight_review_due', { defaultValue: '{{count}} words are due for review. Don\'t let them slip!', count: 10 }));
    }
  }

  if (ctx.patterns) {
    if (ctx.patterns.currentStreak >= 7) {
      insights.push(t('insight_streak_long', { defaultValue: '{{days}}-day streak! You\'re building a strong habit.', days: 7 }));
    } else if (ctx.patterns.currentStreak < 3) {
      insights.push(t('insight_streak_short', { defaultValue: 'Streak is {{days}} days. Study today to keep it going!', days: 3 }));
    }

    if (ctx.patterns.consistency >= 70) {
      insights.push(t('insight_consistency_good', { defaultValue: 'You study {{days}}+ days a week. Great consistency!', days: 5 }));
    } else if (ctx.patterns.consistency < 40) {
      insights.push(t('insight_consistency_low', { defaultValue: 'You study {{days}} or fewer days a week. Try to study more regularly.', days: 3 }));
    }

    const { weekdayDistribution } = ctx.patterns;
    const totalWeekday = weekdayDistribution.reduce((s, v) => s + v, 0);
    if (totalWeekday > 0) {
      const morning = weekdayDistribution[1] + weekdayDistribution[2] + weekdayDistribution[3];
      const afternoon = weekdayDistribution[4] + weekdayDistribution[5];
      const evening = weekdayDistribution[5] + weekdayDistribution[6];
      const night = weekdayDistribution[0];

      const max = Math.max(morning, afternoon, evening, night);
      if (max === morning) {
        insights.push(t('insight_peak_morning', { defaultValue: 'You study most in the morning (6-9 AM).', time: '6-9 AM' }));
      } else if (max === afternoon) {
        insights.push(t('insight_peak_afternoon', { defaultValue: 'You study most in the afternoon (12-3 PM).', time: '12-3 PM' }));
      } else if (max === evening) {
        insights.push(t('insight_peak_evening', { defaultValue: 'You study most in the evening (6-9 PM).', time: '6-9 PM' }));
      } else if (max === night) {
        insights.push(t('insight_peak_night', { defaultValue: 'You study most at night (9 PM-12 AM).', time: '9 PM-12 AM' }));
      }
    }
  }

  return insights;
}
