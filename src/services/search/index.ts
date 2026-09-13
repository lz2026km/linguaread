import { buildCorpus, type CorpusEntry } from './corpus';
import { searchCorpus, type SearchOptions, type SearchResult } from './fullTextSearch';
import { buildIndex, searchIndex, persistIndex, loadIndex, type InvertedIndex } from './searchIndex';
import {
  trackSearch as trackSearchAnalytics,
  trackSearchDuration,
  getSearchAnalyticsSummary,
  type SearchAnalyticsSummary,
} from './searchAnalytics';
import { getSuggestions as getSuggestionsImpl } from './suggestions';
import { extractFeatures, computeLTRScore, getPersonalizedModel, recordClick } from './learningToRank';
import { trackSearch as trackPersonalizedSearch, trackInteraction } from './personalizedRanking';
import { computeFacets, applyFacets, type Facet, type FacetFilter } from './facetedSearch';
import { getPersonalizedSuggestions as getPersonalizedSuggestionsImpl } from './searchPersonalization';
import { recordSearch, getTrendingSearches, getPopularSearches, getSeasonalTrends } from './trendingSearches';
import { federateSearch, getDefaultSources, type SearchSource, type FederatedResult } from './federatedIndex';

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

export function initializeSearch(): void {
  ensureInitialized();
}

export async function search(
  query: string,
  options: SearchOptions = { query: '' }
): Promise<SearchResult[]> {
  const startTime = Date.now();
  const { index, corpus } = ensureInitialized();

  const mergedOptions: SearchOptions = { ...options, query };
  let results = searchCorpus(corpus, mergedOptions);

  if (results.length === 0) {
    const indexResults = searchIndex(index, query, corpus);
    results = indexResults.slice(0, mergedOptions.limit || 20).map(r => ({
      entry: r.entry,
      score: r.score,
      highlights: [],
      snippet: r.entry.content.slice(0, 200),
    }));
  }

  const duration = Date.now() - startTime;
  trackSearchAnalytics(query, results.length);
  trackSearchDuration(query, duration);
  trackPersonalizedSearch(query, results.length);
  recordSearch(query);
  addRecentSearch(query);

  return results;
}

export function getSuggestions(query: string): string[] {
  const { corpus } = ensureInitialized();
  return getSuggestionsImpl(query, 8, corpus);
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

export type {
  SearchOptions,
  SearchResult,
  SearchAnalyticsSummary,
  CorpusEntry,
};
