import { getTextEmbedding, cosineSimilarity, type EmbeddingVector } from './bertEmbeddings';
import {
  extractEntities,
  getRelatedConcepts,
  findShortestPath,
  type KnowledgeEntity,
} from './knowledgeGraph';
import {
  getQueryCompletions,
  getTopicClusters,
  getSmartRankings,
  updateTrends,
  type AISuggestion,
} from './aiSuggestions';
import {
  computeContextualRelevance,
  getUserContext,
  filterByContext,
  type UserLearningContext,
} from './contextualSearch';
import { correctSpelling, type SpellCorrection } from './advancedSpellCorrector';
import {
  generateLearningPath,
  getAdaptiveRecommendations,
  type LearningPath,
  type AdaptiveRecommendation,
} from './personalizedPath';

export interface SearchQuery {
  text: string;
  textZh?: string;
  language?: 'zh' | 'en' | 'mixed';
  filters?: SearchFilters;
  options?: SearchOptions;
}

export interface SearchFilters {
  level?: string[];
  category?: string[];
  type?: string[];
  difficulty?: { min: number; max: number };
  dateRange?: { start: number; end: number };
}

export interface SearchOptions {
  maxResults?: number;
  includeAI?: boolean;
  includeContext?: boolean;
  includeKnowledgeGraph?: boolean;
  boostRecent?: boolean;
  deduplicate?: boolean;
  timeout?: number;
}

export interface SearchResult {
  id: string;
  title: string;
  titleZh: string;
  content: string;
  contentZh: string;
  type: string;
  level: string;
  category: string;
  score: number;
  scores: {
    textRelevance: number;
    semanticSimilarity: number;
    knowledgeGraphScore: number;
    contextualScore: number;
    personalizationScore: number;
  };
  highlights: string[];
  explanation: string;
}

export interface SearchResponse {
  results: SearchResult[];
  suggestions: AISuggestion[];
  corrections: SpellCorrection[];
  knowledgeEntities: KnowledgeEntity[];
  learningPath?: LearningPath;
  recommendations: AdaptiveRecommendation[];
  queryTime: number;
  totalResults: number;
  page: number;
  pageSize: number;
}

const DEFAULT_OPTIONS: SearchOptions = {
  maxResults: 20,
  includeAI: true,
  includeContext: true,
  includeKnowledgeGraph: true,
  boostRecent: true,
  deduplicate: true,
  timeout: 5000,
};

const searchCache: Map<string, { results: SearchResponse; timestamp: number }> = new Map();
const CACHE_TTL = 5 * 60 * 1000;
let corpus: Array<{
  id: string;
  title: string;
  titleZh: string;
  content: string;
  contentZh: string;
  type: string;
  level: string;
  category: string;
  embedding?: EmbeddingVector;
}> = [];

export function initializeSearchOrchestrator(
  corpusData: Array<{
    id: string;
    title: string;
    titleZh: string;
    content: string;
    contentZh: string;
    type: string;
    level: string;
    category: string;
  }>
): void {
  corpus = corpusData.map(item => ({
    ...item,
    embedding: getTextEmbedding(`${item.title} ${item.content}`),
  }));
}

function getCacheKey(query: SearchQuery): string {
  return JSON.stringify({ text: query.text, filters: query.filters, options: query.options });
}

function getCachedResult(query: SearchQuery): SearchResponse | null {
  const key = getCacheKey(query);
  const cached = searchCache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.results;
  }
  return null;
}

function cacheResult(query: SearchQuery, results: SearchResponse): void {
  const key = getCacheKey(query);
  searchCache.set(key, { results, timestamp: Date.now() });

  if (searchCache.size > 200) {
    const entries = Array.from(searchCache.entries());
    entries.sort((a, b) => a[1].timestamp - b[1].timestamp);
    for (let i = 0; i < 50; i++) {
      searchCache.delete(entries[i][0]);
    }
  }
}

function computeTextRelevance(query: string, item: typeof corpus[0]): number {
  const lowerQuery = query.toLowerCase();
  const lowerTitle = item.title.toLowerCase();
  const lowerContent = item.content.toLowerCase();

  let score = 0;

  if (lowerTitle.includes(lowerQuery)) score += 0.5;
  else if (lowerContent.includes(lowerQuery)) score += 0.3;

  const queryWords = lowerQuery.split(/\s+/);
  for (const word of queryWords) {
    if (lowerTitle.includes(word)) score += 0.1;
    if (lowerContent.includes(word)) score += 0.05;
  }

  return Math.min(1, score);
}

function computeSemanticScore(
  queryEmbedding: EmbeddingVector,
  itemEmbedding: EmbeddingVector
): number {
  return cosineSimilarity(queryEmbedding, itemEmbedding);
}

function computeKnowledgeGraphScore(
  query: string,
  item: typeof corpus[0]
): number {
  const entities = extractEntities(query);
  if (entities.length === 0) return 0;

  let score = 0;
  const itemText = `${item.title} ${item.content}`.toLowerCase();

  for (const entity of entities) {
    if (itemText.includes(entity.name.toLowerCase()) || itemText.includes(entity.nameZh)) {
      score += entity.weight * 0.5;
    }

    const related = getRelatedConcepts(entity.id, 1);
    for (const rel of related) {
      if (itemText.includes(rel.name.toLowerCase()) || itemText.includes(rel.nameZh)) {
        score += rel.weight * 0.2;
      }
    }
  }

  return Math.min(1, score);
}

function computeContextualScore(
  item: typeof corpus[0],
  context: UserLearningContext
): number {
  const { contextScore } = computeContextualRelevance(
    item.level,
    item.type,
    0.5,
    context
  );
  return contextScore;
}

function generateExplanation(scores: SearchResult['scores']): string {
  const parts: string[] = [];

  if (scores.textRelevance > 0.6) parts.push('strong text match');
  if (scores.semanticSimilarity > 0.6) parts.push('semantically similar');
  if (scores.knowledgeGraphScore > 0.3) parts.push('related knowledge');
  if (scores.contextualScore > 0.6) parts.push('matches your learning context');
  if (scores.personalizationScore > 0.5) parts.push('personalized for you');

  return parts.join('; ') || 'general relevance';
}

export async function orchestrateSearch(
  query: SearchQuery
): Promise<SearchResponse> {
  const startTime = Date.now();
  const options = { ...DEFAULT_OPTIONS, ...query.options };
  const context = getUserContext();

  const cached = getCachedResult(query);
  if (cached) return cached;

  const corrections: SpellCorrection[] = [];
  let effectiveQuery = query.text;

  const words = query.text.split(/\s+/);
  for (const word of words) {
    if (word.length > 2) {
      const correction = correctSpelling(word, query.text);
      if (correction && correction.corrected !== correction.original) {
        corrections.push(correction);
        effectiveQuery = effectiveQuery.replace(word, correction.corrected);
      }
    }
  }

  const queryEmbedding = getTextEmbedding(effectiveQuery);
  let results: SearchResult[] = [];

  for (const item of corpus) {
    const textRelevance = computeTextRelevance(effectiveQuery, item);
    const semanticSimilarity = options.includeKnowledgeGraph
      ? computeSemanticScore(queryEmbedding, item.embedding || getTextEmbedding(item.title))
      : 0;
    const knowledgeGraphScore = options.includeKnowledgeGraph
      ? computeKnowledgeGraphScore(effectiveQuery, item)
      : 0;
    const contextualScore = options.includeContext
      ? computeContextualScore(item, context)
      : 0;

    const combinedScore =
      textRelevance * 0.35 +
      semanticSimilarity * 0.25 +
      knowledgeGraphScore * 0.2 +
      contextualScore * 0.2;

    if (combinedScore > 0.05) {
      const scores = {
        textRelevance,
        semanticSimilarity,
        knowledgeGraphScore,
        contextualScore,
        personalizationScore: 0,
      };

      results.push({
        id: item.id,
        title: item.title,
        titleZh: item.titleZh,
        content: item.content.slice(0, 200),
        contentZh: item.contentZh.slice(0, 200),
        type: item.type,
        level: item.level,
        category: item.category,
        score: combinedScore,
        scores,
        highlights: [],
        explanation: generateExplanation(scores),
      });
    }
  }

  if (query.filters) {
    results = applyFilters(results, query.filters);
  }

  if (options.deduplicate) {
    results = deduplicateResults(results);
  }

  results.sort((a, b) => b.score - a.score);
  results = results.slice(0, options.maxResults || 20);

  let suggestions: AISuggestion[] = [];
  if (options.includeAI) {
    const completions = getQueryCompletions(query.text);
    const topics = getTopicClusters(query.text);
    suggestions = [
      ...completions,
      ...topics.map(t => ({
        id: t.id,
        text: t.name,
        textZh: t.nameZh,
        type: 'topic' as const,
        score: t.score,
      })),
    ];
  }

  const entities = options.includeKnowledgeGraph ? extractEntities(effectiveQuery) : [];

  let recommendations: AdaptiveRecommendation[] = [];
  if (results.length > 0 && options.includeAI) {
    const topType = results[0].type;
    recommendations = getAdaptiveRecommendations(topType, 3);
  }

  updateTrends(effectiveQuery);

  const response: SearchResponse = {
    results,
    suggestions,
    corrections,
    knowledgeEntities: entities,
    recommendations,
    queryTime: Date.now() - startTime,
    totalResults: results.length,
    page: 1,
    pageSize: options.maxResults || 20,
  };

  cacheResult(query, response);
  return response;
}

function applyFilters(
  results: SearchResult[],
  filters: SearchFilters
): SearchResult[] {
  let filtered = results;

  if (filters.level && filters.level.length > 0) {
    filtered = filtered.filter(r => filters.level!.includes(r.level));
  }

  if (filters.category && filters.category.length > 0) {
    filtered = filtered.filter(r => filters.category!.includes(r.category));
  }

  if (filters.type && filters.type.length > 0) {
    filtered = filtered.filter(r => filters.type!.includes(r.type));
  }

  return filtered;
}

function deduplicateResults(results: SearchResult[]): SearchResult[] {
  const seen = new Set<string>();
  return results.filter(r => {
    const key = `${r.title}_${r.level}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function clearSearchCache(): void {
  searchCache.clear();
}

export function getSearchCacheSize(): number {
  return searchCache.size;
}
