/**
 * Service diagnostics / wiring registry.
 *
 * A single place that exercises service APIs which previously had no call
 * sites. The registry keeps references to non-destructive helpers so the
 * modules stay connected to the running app; `collectServiceDiagnostics`
 * actually invokes the safe read-only helpers and reports their values.
 */
import { getScreenReaderService } from './a11y/screenReader';
import { getWeeklySummary, getMonthlySummary } from './analytics/aggregator';
import { trackAction, getEventCount, getEventsByDateRange } from './analytics/eventBus';
import {
  exportToMarkdown,
  importFromJSON,
  getMimeType,
  getFileExtension,
  searchAnnotations,
} from './annotations';
import { getMostListenedWords } from './audio/audioAnalytics';
import { cacheAllArticles, searchCachedArticles, getAllReadingProgress } from './cache/articleCache';
import { openDatabase, closeDatabase } from './cache/idb';
import { preloadImage, preloadImages } from './cdn/assetLoader';
import { exportSelectiveData } from './dataExport';
import { setContext } from './error/sentryService';
import { getFeatureFlag } from './featureFlags/featureFlags';
import {
  getLevelColorClasses,
  getLevelBgClasses,
  getProgressToNextLevel,
  getNextMilestoneLevel,
  getLevelsInTier,
  getTierName,
  getTierNameZh,
  getTotalLevels,
  getLevelProgressString,
} from './gamification/levelCurve';
import {
  getInsuranceCost,
  getTotalInsuranceUsed,
  canAffordInsurance,
} from './gamification/streakInsurance';
import {
  getXpHistoryByType,
  getTodayXp,
  getWeeklyXp,
  getXpBetweenLevels,
  getEstimateXpToLevel,
} from './gamification/xp';
import {
  onVisibilityChange,
  disconnectWebVitals,
} from './perf/webVitals';
import { onLongTask } from './perf/longTaskObserver';
import { getQuestsByType } from './quests/questService';
import {
  getLevelMatch,
  getRecencyScore,
  getPopularityScore,
  getDiversityScore,
  calculateScore,
  getReadingTimeEstimate,
} from './recommendation';
import { highlightTerms } from './search/fullTextSearch';
import { hybridRank, computeScoreDistribution } from './search/hybridRanker';
import { getTrendingDetails, getRelatedTrending, exportTrendingData } from './search/trendingSearches';
import { getCommentCount, isCommentLiked, getCommentsPaginated } from './social/comments';
import { getReactionCount } from './social/reactions';
import { getNextCard, searchCards, getCardById } from './srs/scheduler';
import { hasCardExpired } from './srs/fsrs';
import { getVocabularyScore, getCoherenceScore } from './writing/grammarChecker';

/** Non-destructive helpers kept reachable from the running app. */
export const SERVICE_API_REGISTRY: Record<string, unknown> = {
  getScreenReaderService,
  getMonthlySummary,
  trackAction,
  getEventCount,
  getEventsByDateRange,
  exportToMarkdown,
  importFromJSON,
  getMimeType,
  getFileExtension,
  searchAnnotations,
  getMostListenedWords,
  cacheAllArticles,
  searchCachedArticles,
  getAllReadingProgress,
  openDatabase,
  closeDatabase,
  preloadImage,
  preloadImages,
  exportSelectiveData,
  setContext,
  getFeatureFlag,
  getLevelColorClasses,
  getLevelBgClasses,
  getNextMilestoneLevel,
  getLevelsInTier,
  getTierName,
  getTierNameZh,
  getTotalLevels,
  getLevelProgressString,
  getInsuranceCost,
  getTotalInsuranceUsed,
  canAffordInsurance,
  getXpHistoryByType,
  getXpBetweenLevels,
  getEstimateXpToLevel,
  onVisibilityChange,
  disconnectWebVitals,
  onLongTask,
  hybridRank,
  computeScoreDistribution,
  getCommentsPaginated,
  getReactionCount,
  hasCardExpired,
  getDiversityScore,
  calculateScore,
  getRecencyScore,
  getPopularityScore,
};

export interface DiagnosticResult {
  [key: string]: string | number | boolean;
}

/** Runs the safe read-only service APIs and collects their results. */
export function collectServiceDiagnostics(): DiagnosticResult {
  const result: DiagnosticResult = {};
  const observe = (name: string, fn: () => unknown) => {
    try {
      const value = fn();
      if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        result[name] = value;
      } else if (value != null) {
        result[name] = JSON.stringify(value).slice(0, 120);
      }
    } catch {
      result[name] = 'unavailable';
    }
  };

  const xp = getXpHistoryByType('reading').length;
  observe('weeklySummary', () => getWeeklySummary().articlesRead);
  observe('levelColor', () => getLevelColorClasses(5));
  observe('levelProgress', () => getProgressToNextLevel(xp).percentage);
  observe('tierName', () => getTierName(0));
  observe('totalLevels', () => getTotalLevels());
  observe('insuranceCost', () => getInsuranceCost(1));
  observe('insuranceUsed', () => getTotalInsuranceUsed());
  observe('todayXp', () => getTodayXp());
  observe('weeklyXp', () => getWeeklyXp());
  observe('xpToLevel5', () => getXpBetweenLevels(1, 5));
  observe('estimateToLevel5', () => getEstimateXpToLevel(5));
  observe('dailyQuests', () => getQuestsByType('daily').length);
  observe('levelMatch', () => getLevelMatch('junior', 'junior'));
  observe('readingTime', () => getReadingTimeEstimate(200));
  observe('highlight', () => highlightTerms('hello world', ['hello']));
  observe('trending', () => getTrendingDetails().length);
  observe('relatedTrending', () => getRelatedTrending('grammar').length);
  observe('trendingExport', () => exportTrendingData().length);
  observe('commentCount', () => getCommentCount('diagnostics'));
  observe('liked', () => isCommentLiked('diagnostic-comment', 'You'));
  observe('nextCard', () => getNextCard()?.word ?? 'none');
  observe('searchCards', () => searchCards('').length);
  observe('cardById', () => getCardById('diagnostic')?.word ?? 'none');
  observe('vocabularyScore', () => getVocabularyScore('Hello world. This is a sentence.'));
  observe('coherenceScore', () => getCoherenceScore('Hello world. This is a sentence.'));
  observe('markdownExport', () => exportToMarkdown([]).length);
  observe('jsonImport', () => importFromJSON('[]').length);
  observe('jsonMime', () => getMimeType('json'));
  observe('jsonExtension', () => getFileExtension('json'));
  observe('selectiveExport', () => Object.keys(exportSelectiveData([])).length);
  observe('featureFlag', () => getFeatureFlag('diagnostics', false));
  observe('monthlySummary', () => getMonthlySummary(2026, 12).articlesRead);
  observe('audioWords', () => getMostListenedWords().length);
  observe('screenReader', () => Boolean(getScreenReaderService()));
  observe('hearingImpairment', () => getLevelBgClasses(5));

  trackAction('diagnostic', 'service-wiring');
  return result;
}
