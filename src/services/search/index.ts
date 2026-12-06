import { buildCorpus, type CorpusEntry } from './corpus';
import { searchCorpus, type SearchOptions, type SearchResult } from './fullTextSearch';
import { buildIndex, searchIndex, persistIndex, loadIndex, loadIndexAsync, type InvertedIndex } from './searchIndex';
import {
  trackSearch as trackSearchAnalytics,
  trackSearchDuration,
  getSearchAnalyticsSummary,
  type SearchAnalyticsSummary,
} from './searchAnalytics';
import { getSuggestions as getSuggestionsImpl } from './suggestions';
import { extractFeatures, computeLTRScore, getPersonalizedModel, getUserProfile } from './learningToRank';
import { trackSearch as trackPersonalizedSearch } from './personalizedRanking';
import { computeFacets, applyFacets, type Facet, type FacetFilter } from './facetedSearch';
import { getPersonalizedSuggestions as getPersonalizedSuggestionsImpl } from './searchPersonalization';
import { recordSearch } from './trendingSearches';
import { federateSearch, type FederatedResult } from './federatedIndex';
import { isFeatureEnabled } from '../featureFlags/featureFlags';
import { logger } from '../../utils/logger';

const RECENT_SEARCHES_KEY = 'linguaread_recent_searches';
const MAX_RECENT = 10;

let searchIndexInstance: InvertedIndex | null = null;
let corpusInstance: CorpusEntry[] | null = null;

function ensureInitialized(): { index: InvertedIndex; corpus: CorpusEntry[] } {
  if (!corpusInstance) {
    corpusInstance = buildCorpus();
  }
  if (!searchIndexInstance) {
    const loaded = loadIndex();
    if (loaded && loaded.totalDocuments === corpusInstance.length) {
      searchIndexInstance = loaded;
    } else {
      searchIndexInstance = buildIndex(corpusInstance);
      persistIndex(searchIndexInstance);
    }
  }
  return { index: searchIndexInstance, corpus: corpusInstance };
}

async function ensureInitializedAsync(): Promise<{ index: InvertedIndex; corpus: CorpusEntry[] }> {
  if (!corpusInstance) {
    corpusInstance = buildCorpus();
  }
  if (!searchIndexInstance) {
    const loaded = (await loadIndexAsync()) ?? loadIndex();
    if (loaded && loaded.totalDocuments === corpusInstance.length) {
      searchIndexInstance = loaded;
    } else {
      searchIndexInstance = buildIndex(corpusInstance);
      persistIndex(searchIndexInstance);
    }
  }
  return { index: searchIndexInstance, corpus: corpusInstance };
}

export function initializeSearch(): void {
  ensureInitialized();
}

export interface AdvancedSearchOptions extends SearchOptions {
  facets?: FacetFilter[];
}

export interface FacetedSearchResponse {
  results: SearchResult[];
  facets: Facet[];
}

export async function search(
  query: string,
  options: AdvancedSearchOptions = { query: '' }
): Promise<SearchResult[]> {
  const startTime = Date.now();
  const { index, corpus } = await ensureInitializedAsync();
  const advancedEnabled = isFeatureEnabled('search.advancedPipeline', true);

  const mergedOptions: SearchOptions = { ...options, query };
  // Inverted index is the primary path: it only visits documents containing
  // the query terms. The linear BM25 scan remains a fallback for queries the
  // index cannot serve (e.g. tokenisation mismatch) instead of always running.
  let results: SearchResult[] = searchIndex(index, query, corpus)
    .slice(0, mergedOptions.limit || 20)
    .map(r => ({
      entry: r.entry,
      score: r.score,
      highlights: [],
      snippet: r.entry.content.slice(0, 200),
    }));

  if (results.length === 0) {
    results = searchCorpus(corpus, mergedOptions);
  }

  if (advancedEnabled) {
    // 联邦检索：基础检索仍为空时，跨数据源兜底
    if (results.length === 0) {
      try {
        const federated = federateSearch(query, undefined, mergedOptions.limit || 20);
        results = federated.map((r: FederatedResult) => ({
          entry: r.entry,
          score: r.score,
          highlights: r.highlights,
          snippet: r.snippet,
        }));
      } catch (error) {
   logger.warn('[index.ts] Ignored error:', error);
 }
    }

    // 学习排序：基于用户画像对结果重排
    try {
      const model = getPersonalizedModel('local');
      if (model) {
        const profile = getUserProfile();
        results = results
          .map(r => {
            const features = extractFeatures(query, r.entry, profile);
            const ltrScore = computeLTRScore(features, model);
            return { ...r, score: r.score * 0.5 + ltrScore };
          })
          .sort((a, b) => b.score - a.score);
      }
    } catch (error) {
   logger.warn('[index.ts] Ignored error:', error);
 }

    // 分面过滤：调用方显式传入选中分面时生效
    const selectedFacets = options.facets;
    if (selectedFacets && selectedFacets.length > 0) {
      try {
        const filtered = applyFacets(results.map(r => r.entry), selectedFacets);
        const allowedIds = new Set(filtered.map(e => e.id));
        results = results.filter(r => allowedIds.has(r.entry.id));
      } catch (error) {
   logger.warn('[index.ts] Ignored error:', error);
 }
    }
  }

  const duration = Date.now() - startTime;
  trackSearchAnalytics(query, results.length);
  trackSearchDuration(query, duration);
  trackPersonalizedSearch(query, results.length);
  recordSearch(query);
  addRecentSearch(query);

  return results;
}

export async function searchWithFacets(
  query: string,
  options: AdvancedSearchOptions = { query: '' }
): Promise<FacetedSearchResponse> {
  const results = await search(query, options);
  let facets: Facet[] = [];
  try {
    facets = computeFacets(results.map(r => r.entry));
  } catch {
    facets = [];
  }
  return { results, facets };
}

export function getSuggestions(query: string): string[] {
  const { corpus } = ensureInitialized();
  const base = getSuggestionsImpl(query, 8, corpus);
  if (!isFeatureEnabled('search.personalizedSuggestions', true)) return base;
  try {
    const personalized = getPersonalizedSuggestionsImpl(query);
    return Array.from(new Set([...personalized, ...base])).slice(0, 8);
  } catch {
    return base;
  }
}

export function getRecentSearches(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addRecentSearch(query: string): void {
  if (!query.trim()) return;
  const recent = getRecentSearches().filter(r => r !== query);
  recent.unshift(query);
  if (recent.length > MAX_RECENT) recent.pop();
  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(recent));
}

export function clearRecentSearches(): void {
  localStorage.removeItem(RECENT_SEARCHES_KEY);
}

export function getSearchAnalytics(): SearchAnalyticsSummary {
  return getSearchAnalyticsSummary();
}

export function refreshIndex(): void {
  corpusInstance = buildCorpus();
  searchIndexInstance = buildIndex(corpusInstance);
  persistIndex(searchIndexInstance);
}

export {
  extractFeatures,
  computeLTRScore,
  getPersonalizedModel,
  recordClick as recordLTRClick,
} from './learningToRank';

export {
  computeFacets,
  applyFacets,
  type Facet,
  type FacetFilter,
} from './facetedSearch';

export {
  getTrendingSearches,
  getPopularSearches,
  getSeasonalTrends,
} from './trendingSearches';

export {
  federateSearch,
  getDefaultSources,
  type SearchSource,
  type FederatedResult,
} from './federatedIndex';

export {
  trackInteraction,
} from './personalizedRanking';

export {
  getPersonalizedSuggestions as getPersonalizedSuggestionsFromService,
} from './searchPersonalization';

export { buildCorpusAsync } from './corpus';

export type {
  SearchOptions,
  SearchResult,
  SearchAnalyticsSummary,
  CorpusEntry,
};
