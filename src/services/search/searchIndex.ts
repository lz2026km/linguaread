import type { CorpusEntry } from './corpus';
import { readSearchCache, writeSearchCache, deleteSearchCache } from './idbCache';

export interface InvertedIndex {
  terms: Map<string, Map<string, number>>;
  documentLengths: Map<string, number>;
  totalDocuments: number;
  avgDocLength: number;
  /** Pre-computed BM25 inverse document frequency per term (optional for old serialized indexes). */
  termIdf?: Map<string, number>;
}

const INDEX_KEY = 'linguaread_search_index';
const INDEX_TTL = 10 * 60 * 1000;
const CURRENT_VERSION = '2.0.0';
const IDB_KEY = 'index';
/** Below this serialized size localStorage is fine (and keeps sync callers working). */
const LOCAL_INDEX_LIMIT = 256 * 1024;

interface IndexPointer {
  storage: 'idb';
  version: string;
  totalDocuments: number;
  timestamp: number;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s\u4e00-\u9fff]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 1);
}

function computeIdf(totalDocuments: number, docFreq: number): number {
  return Math.log((totalDocuments - docFreq + 0.5) / (docFreq + 0.5) + 1);
}

export function buildIndex(
  corpus: CorpusEntry[],
  onProgress?: (done: number, total: number) => void
): InvertedIndex {
  const terms = new Map<string, Map<string, number>>();
  const documentLengths = new Map<string, number>();
  let totalLength = 0;
  const total = corpus.length;
  const progressStep = Math.max(1, Math.floor(total / 50));

  for (let i = 0; i < total; i += 1) {
    const entry = corpus[i];
    const docText = `${entry.title} ${entry.titleZh} ${entry.content}`;
    const tokens = tokenize(docText);
    documentLengths.set(entry.id, tokens.length);
    totalLength += tokens.length;

    const termFreq = new Map<string, number>();
    for (const token of tokens) {
      termFreq.set(token, (termFreq.get(token) || 0) + 1);
    }

    for (const [term, freq] of termFreq) {
      let postings = terms.get(term);
      if (!postings) {
        postings = new Map();
        terms.set(term, postings);
      }
      postings.set(entry.id, freq);
    }

    if (onProgress && (i === total - 1 || (i + 1) % progressStep === 0)) {
      onProgress(i + 1, total);
    }
  }

  // Cache IDF once per term at build time instead of recomputing it per query.
  const termIdf = new Map<string, number>();
  for (const [term, postings] of terms) {
    termIdf.set(term, computeIdf(corpus.length, postings.size));
  }

  return {
    terms,
    documentLengths,
    totalDocuments: corpus.length,
    avgDocLength: totalLength / (corpus.length || 1),
    termIdf,
  };
}

const corpusMapCache = new WeakMap<CorpusEntry[], Map<string, CorpusEntry>>();
function getCorpusMap(corpus: CorpusEntry[]): Map<string, CorpusEntry> {
  let map = corpusMapCache.get(corpus);
  if (!map) {
    map = new Map(corpus.map(e => [e.id, e]));
    corpusMapCache.set(corpus, map);
  }
  return map;
}

interface CachedQueryResult {
  entries: Array<{ entry: CorpusEntry; score: number }>;
  timestamp: number;
}

const QUERY_CACHE_TTL = 60 * 1000;
const QUERY_CACHE_LIMIT = 50;
const queryCache = new WeakMap<InvertedIndex, Map<string, CachedQueryResult>>();

export function searchIndex(
  index: InvertedIndex,
  query: string,
  corpus: CorpusEntry[]
): Array<{ entry: CorpusEntry; score: number }> {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return [];

  const cacheKey = `${query.toLowerCase()}|${corpus.length}`;
  let cache = queryCache.get(index);
  if (!cache) {
    cache = new Map();
    queryCache.set(index, cache);
  }
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < QUERY_CACHE_TTL) {
    return cached.entries;
  }

  const scores = new Map<string, number>();
  const k1 = 1.5;
  const b = 0.75;

  for (const token of queryTokens) {
    const postings = index.terms.get(token);
    if (!postings) continue;

    const idf = index.termIdf?.get(token) ?? computeIdf(index.totalDocuments, postings.size);

    for (const [docId, tf] of postings) {
      const docLen = index.documentLengths.get(docId) || 0;
      const numerator = tf * (k1 + 1);
      const denominator = tf + k1 * (1 - b + b * (docLen / (index.avgDocLength || 1)));
      const score = idf * (numerator / denominator);
      scores.set(docId, (scores.get(docId) || 0) + score);
    }
  }

  const corpusMap = getCorpusMap(corpus);
  const entries = Array.from(scores.entries())
    .map(([docId, score]) => ({
      entry: corpusMap.get(docId)!,
      score,
    }))
    .filter(r => r.entry)
    .sort((a, b) => b.score - a.score);

  cache.set(cacheKey, { entries, timestamp: Date.now() });
  if (cache.size > QUERY_CACHE_LIMIT) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) cache.delete(oldest);
  }
  return entries;
}

function serializeIndex(index: InvertedIndex): string {
  return JSON.stringify({
    terms: Array.from(index.terms.entries()).map(([term, postings]) => [
      term,
      Array.from(postings.entries()),
    ]),
    documentLengths: Array.from(index.documentLengths.entries()),
    totalDocuments: index.totalDocuments,
    avgDocLength: index.avgDocLength,
    timestamp: Date.now(),
  });
}

export function persistIndex(index: InvertedIndex): void {
  try {
    const serialized = serializeIndex(index);
    if (serialized.length <= LOCAL_INDEX_LIMIT) {
      localStorage.setItem(INDEX_KEY, serialized);
      void deleteSearchCache('index', IDB_KEY);
      return;
    }

    const pointer: IndexPointer = {
      storage: 'idb',
      version: CURRENT_VERSION,
      totalDocuments: index.totalDocuments,
      timestamp: Date.now(),
    };
    localStorage.setItem(INDEX_KEY, JSON.stringify(pointer));
    void writeSearchCache('index', {
      key: IDB_KEY,
      version: CURRENT_VERSION,
      totalDocuments: index.totalDocuments,
      timestamp: Date.now(),
      data: serialized,
    });
  } catch {
    // Quota errors must not break search.
  }
}

function hydrateIndex(data: {
  terms: Array<[string, Array<[string, number]>]>;
  documentLengths: Array<[string, number]>;
  totalDocuments: number;
  avgDocLength: number;
}): InvertedIndex {
  const terms = new Map<string, Map<string, number>>(
    data.terms.map(([term, postings]) => [term, new Map(postings)])
  );
  const termIdf = new Map<string, number>();
  for (const [term, postings] of terms) {
    termIdf.set(term, computeIdf(data.totalDocuments, postings.size));
  }
  return {
    terms,
    documentLengths: new Map(data.documentLengths),
    totalDocuments: data.totalDocuments,
    avgDocLength: data.avgDocLength,
    termIdf,
  };
}

export function loadIndex(): InvertedIndex | null {
  try {
    const raw = localStorage.getItem(INDEX_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (data.storage === 'idb') return null; // full payload lives in IndexedDB
    if (Date.now() - data.timestamp > INDEX_TTL) return null;
    if (!Array.isArray(data.terms) || !Array.isArray(data.documentLengths)) return null;
    return hydrateIndex(data);
  } catch {
    return null;
  }
}

/** Async counterpart used by search initialisation for the IndexedDB payload. */
export async function loadIndexAsync(): Promise<InvertedIndex | null> {
  try {
    const raw = localStorage.getItem(INDEX_KEY);
    if (!raw) return null;
    const pointer = JSON.parse(raw) as Partial<IndexPointer>;
    if (pointer.storage !== 'idb') return loadIndex();
    if (pointer.version !== CURRENT_VERSION) return null;
    if (typeof pointer.timestamp !== 'number' || Date.now() - pointer.timestamp > INDEX_TTL) return null;
    const record = await readSearchCache<string>('index', IDB_KEY);
    if (!record || record.version !== CURRENT_VERSION) return null;
    if (record.totalDocuments !== pointer.totalDocuments || typeof record.data !== 'string') return null;
    return hydrateIndex(JSON.parse(record.data));
  } catch {
    return null;
  }
}

export function updateIndex(index: InvertedIndex, newEntry: CorpusEntry): InvertedIndex {
  const docText = `${newEntry.title} ${newEntry.titleZh} ${newEntry.content}`;
  const tokens = tokenize(docText);

  index.documentLengths.set(newEntry.id, tokens.length);
  index.totalDocuments += 1;

  let totalLength = 0;
  for (const len of index.documentLengths.values()) {
    totalLength += len;
  }
  index.avgDocLength = totalLength / index.totalDocuments;

  const termFreq = new Map<string, number>();
  for (const token of tokens) {
    termFreq.set(token, (termFreq.get(token) || 0) + 1);
  }

  for (const [term, freq] of termFreq) {
    let postings = index.terms.get(term);
    if (!postings) {
      postings = new Map();
      index.terms.set(term, postings);
    }
    postings.set(newEntry.id, freq);
  }
  // Recompute cached IDF lazily on the next query instead of trusting stale values.
  index.termIdf = undefined;

  return index;
}

export function removeDocument(index: InvertedIndex, docId: string): InvertedIndex {
  index.documentLengths.delete(docId);
  index.totalDocuments = Math.max(0, index.totalDocuments - 1);

  for (const postings of index.terms.values()) {
    postings.delete(docId);
  }

  let totalLength = 0;
  for (const len of index.documentLengths.values()) {
    totalLength += len;
  }
  index.avgDocLength = index.totalDocuments > 0 ? totalLength / index.totalDocuments : 0;
  index.termIdf = undefined;

  return index;
}

export function getIndexStats(index: InvertedIndex): {
  termsCount: number;
  documentsCount: number;
  avgDocLength: number;
} {
  return {
    termsCount: index.terms.size,
    documentsCount: index.totalDocuments,
    avgDocLength: index.avgDocLength,
  };
}
