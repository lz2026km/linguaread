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

/** Sunday-first weekday i18n keys, matching `getDay()` indexes 0-6. */
const WEEKDAY_KEYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] as const;

function percentChange(current?: number, previous?: number): number | null {
  if (current === undefined || previous === undefined) return null;
  if (previous <= 0) return current > 0 ? 100 : null;
  return Math.round(((current - previous) / previous) * 100);
}

export function generateInsights(ctx: InsightContext, t: TFunction): string[] {
  const insights: string[] = [];

  if (ctx.reading) {
    const readingTrend = ctx.weeklyRead !== undefined && ctx.previousWeeklyRead !== undefined
      ? computeTrend(ctx.weeklyRead, ctx.previousWeeklyRead)
      : null;
    const readingDelta = percentChange(ctx.weeklyRead, ctx.previousWeeklyRead);

    if (readingTrend === 'up') {
      insights.push(t('insight_reading_up', {
        defaultValue: '本周阅读量有所提升，继续保持！',
        percent: readingDelta ?? 0,
      }));
    } else if (readingTrend === 'down') {
      insights.push(t('insight_reading_down', {
        defaultValue: '本周阅读活动有所减少，试着每天读一点吧！',
        percent: readingDelta ?? 0,
      }));
    } else if (readingTrend === 'stable') {
      insights.push(t('insight_reading_stable', { defaultValue: '你的阅读节奏很稳定，做得好！' }));
    }

    if (ctx.reading.completionRate < 50) {
      insights.push(t('insight_completion_low', {
        defaultValue: '已开始的文章中仅完成 {{rate}}%，试着读完手上正在读的文章！',
        rate: ctx.reading.completionRate,
      }));
    }
  }

  if (ctx.quiz) {
    if (ctx.quiz.improvement > 10) {
      insights.push(t('insight_quiz_improve', {
        defaultValue: '测验正确率提升了 {{percent}}%！你正在稳步进步。',
        percent: ctx.quiz.improvement,
      }));
    }

    if (ctx.quiz.weakWords.length > 0) {
      const wordList = ctx.quiz.weakWords.slice(0, 3).join(', ');
      insights.push(t('insight_quiz_weak', {
        defaultValue: '需要重点复习的单词：{{words}}，集中攻克这些薄弱环节。',
        words: wordList,
      }));
    }

    if (ctx.quiz.averageAccuracy >= 80) {
      insights.push(t('insight_quiz_high', {
        defaultValue: '测验正确率为 {{rate}}%，表现非常出色！',
        rate: ctx.quiz.averageAccuracy,
      }));
    } else if (ctx.quiz.averageAccuracy < 60) {
      insights.push(t('insight_quiz_low', {
        defaultValue: '测验正确率为 {{rate}}%，多加练习会更好！',
        rate: ctx.quiz.averageAccuracy,
      }));
    }
  }

  if (ctx.vocabulary) {
    const wordsTrend = ctx.weeklyWords !== undefined && ctx.previousWeeklyWords !== undefined
      ? computeTrend(ctx.weeklyWords, ctx.previousWeeklyWords)
      : null;

    if (wordsTrend === 'up') {
      insights.push(t('insight_words_up', { defaultValue: '本周学到了更多新单词，太棒了！' }));
    } else if (wordsTrend === 'down') {
      insights.push(t('insight_words_down', { defaultValue: '本周新学单词较少，试着再多添加一些吧！' }));
    }

    if (ctx.vocabulary.retentionRate < 60) {
      insights.push(t('insight_retention_low', {
        defaultValue: '记忆保持率为 {{rate}}%，提高复习频率有助于巩固记忆。',
        rate: ctx.vocabulary.retentionRate,
      }));
    } else if (ctx.vocabulary.retentionRate >= 80) {
      insights.push(t('insight_retention_high', {
        defaultValue: '记忆保持率为 {{rate}}%，你的记忆方法很有效！',
        rate: ctx.vocabulary.retentionRate,
      }));
    }

    if (ctx.vocabulary.masteryRate >= 70) {
      insights.push(t('insight_mastery_high', {
        defaultValue: '你已掌握超过 {{rate}}% 的词汇，非常优秀！',
        rate: ctx.vocabulary.masteryRate,
      }));
    } else if (ctx.vocabulary.masteryRate < 40) {
      insights.push(t('insight_mastery_low', {
        defaultValue: '掌握率为 {{rate}}%，坚持复习即可掌握更多单词。',
        rate: ctx.vocabulary.masteryRate,
      }));
    }

    if (ctx.vocabulary.reviewDue >= 10) {
      insights.push(t('insight_review_due', {
        defaultValue: '有 {{count}} 个单词待复习，别让它们溜走！',
        count: ctx.vocabulary.reviewDue,
      }));
    }
  }

  if (ctx.patterns) {
    if (ctx.patterns.currentStreak >= 7) {
      insights.push(t('insight_streak_long', {
        defaultValue: '连续学习 {{days}} 天！你正在养成稳固的好习惯。',
        days: ctx.patterns.currentStreak,
      }));
    } else if (ctx.patterns.currentStreak < 3) {
      insights.push(t('insight_streak_short', {
        defaultValue: '已连续学习 {{days}} 天，今天学习一下继续保持！',
        days: ctx.patterns.currentStreak,
      }));
    }

    if (ctx.patterns.consistency >= 70) {
      insights.push(t('insight_consistency_good', {
        defaultValue: '你每周学习 {{days}} 天以上，坚持得很棒！',
        days: ctx.patterns.averageDaysPerWeek,
      }));
    } else if (ctx.patterns.consistency < 40) {
      insights.push(t('insight_consistency_low', {
        defaultValue: '你每周学习 {{days}} 天或更少，试着更有规律地学习。',
        days: ctx.patterns.averageDaysPerWeek,
      }));
    }

    // `weekdayDistribution` is indexed by weekday (0 = Sunday), not by hour.
    // The old code read it as time-of-day buckets and counted index 5 twice.
    const { weekdayDistribution } = ctx.patterns;
    const totalWeekday = weekdayDistribution.reduce((s, v) => s + v, 0);
    if (totalWeekday > 0) {
      let peak = 0;
      for (let i = 1; i < weekdayDistribution.length; i++) {
        if (weekdayDistribution[i] > weekdayDistribution[peak]) peak = i;
      }
      const day = t(`calendar.${WEEKDAY_KEYS[peak]}`, {
        defaultValue: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][peak],
      });
      insights.push(t('insight_peak_weekday', {
        defaultValue: '你在{{day}}学习最多。',
        day,
      }));
    }
  }

  return insights;
}
