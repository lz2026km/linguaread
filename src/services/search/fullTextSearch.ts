import type { CorpusEntry } from './corpus';

export interface SearchOptions {
  query: string;
  types?: string[];
  levels?: string[];
  limit?: number;
  offset?: number;
  sort?: 'relevance' | 'date' | 'title';
}

export interface SearchResult {
  entry: CorpusEntry;
  score: number;
  highlights: string[];
  snippet: string;
}

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'it', 'in', 'on', 'at', 'to', 'for', 'of', 'with',
  'by', 'from', 'as', 'or', 'and', 'not', 'but', 'be', 'are', 'was', 'were',
  'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
  'could', 'should', 'may', 'might', 'can', 'shall', 'this', 'that', 'these',
  'those', 'i', 'you', 'he', 'she', 'we', 'they', 'me', 'him', 'her', 'us',
  'them', 'my', 'your', 'his', 'its', 'our', 'their', 'what', 'which', 'who',
  'whom', 'where', 'when', 'why', 'how', 'all', 'each', 'every', 'both', 'few',
  'more', 'most', 'other', 'some', 'such', 'no', 'nor', 'only', 'own', 'same',
  'so', 'than', 'too', 'very', 'just', 'about', 'above', 'after', 'again',
  'also', 'any', 'because', 'before', 'between', 'come', 'here', 'into',
  'know', 'like', 'make', 'much', 'new', 'now', 'old', 'see', 'take', 'use',
]);

export function tokenize(text: string): string[] {
  if (!text) return [];
  return text
    .toLowerCase()
    .replace(/[^\w\s\u4e00-\u9fff]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 1 && !STOP_WORDS.has(t));
}

interface EntryTokens {
  title: string[];
  titleZh: string[];
  content: string[];
  combined: string[];
}

/**
 * Tokenisation cache keyed by corpus entry. BM25 scoring used to re-tokenise
 * every document for every term and again for the average length; the corpus
 * entries are immutable, so their tokens can be reused for the whole session.
 */
const entryTokenCache = new WeakMap<CorpusEntry, EntryTokens>();

function getEntryTokens(entry: CorpusEntry): EntryTokens {
  let cached = entryTokenCache.get(entry);
  if (!cached) {
    const title = tokenize(entry.title);
    const titleZh = tokenize(entry.titleZh);
    const content = tokenize(entry.content);
    cached = {
      title,
      titleZh,
      content,
      combined: [...title, ...titleZh, ...content],
    };
    entryTokenCache.set(entry, cached);
  }
  return cached;
}

export function computeTF(term: string, document: string): number {
  if (!document) return 0;
  const tokens = tokenize(document);
  if (tokens.length === 0) return 0;
  const count = tokens.filter(t => t === term.toLowerCase()).length;
  return count / tokens.length;
}

export function computeIDF(term: string, corpus: CorpusEntry[]): number {
  if (!corpus || corpus.length === 0) return 0;
  const n = corpus.length;
  const termLower = term.toLowerCase();
  const docFreq = corpus.filter(e => {
    const tokens = getEntryTokens(e);
    return tokens.content.includes(termLower) || tokens.title.includes(termLower);
  }).length;
  return Math.log((n - docFreq + 0.5) / (docFreq + 0.5) + 1);
}

export function bm25Score(
  queryTerms: string[],
  document: string,
  docIdf: Map<string, number>,
  avgDocLength: number,
  k1 = 1.5,
  b = 0.75,
  precomputedTokens?: string[]
): number {
  if (queryTerms.length === 0) return 0;
  const docTokens = precomputedTokens ?? tokenize(document);
  const docLength = docTokens.length;
  if (docLength === 0) return 0;

  let score = 0;
  const termFreqs = new Map<string, number>();
  for (const t of docTokens) {
    termFreqs.set(t, (termFreqs.get(t) || 0) + 1);
  }

  for (const term of queryTerms) {
    const tf = termFreqs.get(term.toLowerCase()) || 0;
    const idf = docIdf.get(term) || 0;
    const numerator = tf * (k1 + 1);
    const denominator = tf + k1 * (1 - b + b * (docLength / (avgDocLength || 1)));
    score += idf * (numerator / denominator);
  }

  return score;
}

export function highlightTerms(text: string, terms: string[]): string {
  if (!text || !terms.length) return text;
  const escaped = terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  return text.replace(regex, '<<MARK>>$1<</MARK>>');
}

export function generateSnippet(content: string, terms: string[], maxLength = 200): string {
  if (!content) return '';
  if (content.length <= maxLength) return content;

  const lower = content.toLowerCase();
  let bestPos = 0;
  let bestScore = 0;

  const termLower = terms.map(t => t.toLowerCase());
  const step = Math.max(1, Math.floor(maxLength / 4));
  for (let i = 0; i < lower.length; i += step) {
    const window = lower.substring(i, i + maxLength);
    let score = 0;
    for (const term of termLower) {
      if (window.includes(term)) {
        score++;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestPos = i;
    }
  }

  const start = Math.max(0, bestPos - Math.floor(maxLength / 4));
  const end = Math.min(content.length, start + maxLength);

  const snippet = content.slice(start, end);
  const prefix = start > 0 ? '...' : '';
  const suffix = end < content.length ? '...' : '';

  return `${prefix}${snippet}${suffix}`;
}

function matchesFilters(entry: CorpusEntry, options: SearchOptions): boolean {
  if (options.types && options.types.length > 0) {
    if (!options.types.includes(entry.type)) return false;
  }
  if (options.levels && options.levels.length > 0) {
    if (!options.levels.includes(entry.level) && entry.level !== 'all') return false;
  }
  return true;
}

const searchResultCache = new WeakMap<CorpusEntry[], Map<string, SearchResult[]>>();
const SEARCH_CACHE_LIMIT = 30;

export function searchCorpus(corpus: CorpusEntry[], options: SearchOptions): SearchResult[] {
  const { query, limit = 20, offset = 0, sort = 'relevance' } = options;
  if (!query || !query.trim()) return [];

  const queryTerms = tokenize(query);
  if (queryTerms.length === 0) return [];

  const cacheKey = JSON.stringify({ query, types: options.types, levels: options.levels, sort });
  let cache = searchResultCache.get(corpus);
  if (!cache) {
    cache = new Map();
    searchResultCache.set(corpus, cache);
  }
  const cached = cache.get(cacheKey);
  if (cached) return cached.slice(offset, offset + limit);

  const filtered = corpus.filter(e => matchesFilters(e, options));
  if (filtered.length === 0) return [];

  const idfMap = new Map<string, number>();
  for (const term of queryTerms) {
    idfMap.set(term, computeIDF(term, filtered));
  }

  let totalLength = 0;
  for (const entry of filtered) {
    totalLength += getEntryTokens(entry).combined.length;
  }
  const avgDocLength = totalLength / filtered.length || 1;

  const results: SearchResult[] = [];

  for (const entry of filtered) {
    const tokens = getEntryTokens(entry);
    const score = bm25Score(queryTerms, '', idfMap, avgDocLength, 1.5, 0.75, tokens.combined);

    if (score <= 0) continue;

    const titleLower = entry.title.toLowerCase();
    const titleZhLower = entry.titleZh.toLowerCase();
    let titleBoost = 0;
    for (const term of queryTerms) {
      if (titleLower.includes(term)) titleBoost += 0.5;
      if (titleZhLower.includes(term)) titleBoost += 0.3;
    }

    const highlights: string[] = [];
    for (const term of queryTerms) {
      const regex = new RegExp(`\\b${term}\\b`, 'gi');
      if (regex.test(entry.title)) highlights.push(term);
      if (regex.test(entry.titleZh)) highlights.push(term);
    }

    const contentSlice = entry.type === 'article'
      ? entry.content.slice(0, 500)
      : entry.content.slice(0, 300);
    const snippet = generateSnippet(contentSlice, queryTerms);

    results.push({
      entry,
      score: score + titleBoost,
      highlights: Array.from(new Set(highlights)),
      snippet,
    });
  }

  results.sort((a, b) => {
    if (sort === 'title') return a.entry.title.localeCompare(b.entry.title);
    return b.score - a.score;
  });

  cache.set(cacheKey, results);
  if (cache.size > SEARCH_CACHE_LIMIT) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) cache.delete(oldest);
  }

  return results.slice(offset, offset + limit);
}
