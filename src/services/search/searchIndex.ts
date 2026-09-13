import type { CorpusEntry } from './corpus';

export interface InvertedIndex {
  terms: Map<string, Map<string, number>>;
  documentLengths: Map<string, number>;
  totalDocuments: number;
  avgDocLength: number;
}

const INDEX_KEY = 'linguaread_search_index';
const INDEX_TTL = 10 * 60 * 1000;

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s\u4e00-\u9fff]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 1);
}

export function buildIndex(corpus: CorpusEntry[]): InvertedIndex {
  const terms = new Map<string, Map<string, number>>();
  const documentLengths = new Map<string, number>();
  let totalLength = 0;

  for (const entry of corpus) {
    const docText = `${entry.title} ${entry.titleZh} ${entry.content}`;
    const tokens = tokenize(docText);
    documentLengths.set(entry.id, tokens.length);
    totalLength += tokens.length;

    const termFreq = new Map<string, number>();
    for (const token of tokens) {
      termFreq.set(token, (termFreq.get(token) || 0) + 1);
    }

    for (const [term, freq] of Array.from(termFreq.entries())) {
      if (!terms.has(term)) {
        terms.set(term, new Map());
      }
      terms.get(term)!.set(entry.id, freq);
    }
  }

  return {
    terms,
    documentLengths,
    totalDocuments: corpus.length,
    avgDocLength: totalLength / (corpus.length || 1),
  };
}

export function searchIndex(
  index: InvertedIndex,
  query: string,
  corpus: CorpusEntry[]
): Array<{ entry: CorpusEntry; score: number }> {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return [];

  const scores = new Map<string, number>();
  const k1 = 1.5;
  const b = 0.75;

  for (const token of queryTokens) {
    const postings = index.terms.get(token);
    if (!postings) continue;

    const docFreq = postings.size;
    const idf = Math.log((index.totalDocuments - docFreq + 0.5) / (docFreq + 0.5) + 1);

    for (const [docId, tf] of Array.from(postings.entries())) {
      const docLen = index.documentLengths.get(docId) || 0;
      const numerator = tf * (k1 + 1);
      const denominator = tf + k1 * (1 - b + b * (docLen / index.avgDocLength));
      const score = idf * (numerator / denominator);
      scores.set(docId, (scores.get(docId) || 0) + score);
    }
  }

  const corpusMap = new Map(corpus.map(e => [e.id, e]));

  return Array.from(scores.entries())
    .map(([docId, score]) => ({
      entry: corpusMap.get(docId)!,
      score,
    }))
    .filter(r => r.entry)
    .sort((a, b) => b.score - a.score);
}

export function persistIndex(index: InvertedIndex): void {
  try {
    const serializable = {
      terms: Array.from(index.terms.entries()).map(([term, postings]) => [
        term,
        Array.from(postings.entries()),
      ]),
      documentLengths: Array.from(index.documentLengths.entries()),
      totalDocuments: index.totalDocuments,
      avgDocLength: index.avgDocLength,
      timestamp: Date.now(),
    };
    localStorage.setItem(INDEX_KEY, JSON.stringify(serializable));
  } catch { /* ignore */ }
}

export function loadIndex(): InvertedIndex | null {
  try {
    const raw = localStorage.getItem(INDEX_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (Date.now() - data.timestamp > INDEX_TTL) return null;

    const terms = new Map<string, Map<string, number>>(
      data.terms.map(([term, postings]: [string, [string, number][]]) => [
        term,
        new Map(postings),
      ])
    );
    const documentLengths = new Map<string, number>(data.documentLengths);

    return {
      terms,
      documentLengths,
      totalDocuments: data.totalDocuments,
      avgDocLength: data.avgDocLength,
    };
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
  for (const len of Array.from(index.documentLengths.values())) {
    totalLength += len;
  }
  index.avgDocLength = totalLength / index.totalDocuments;

  const termFreq = new Map<string, number>();
  for (const token of tokens) {
    termFreq.set(token, (termFreq.get(token) || 0) + 1);
  }

  for (const [term, freq] of Array.from(termFreq.entries())) {
    if (!index.terms.has(term)) {
      index.terms.set(term, new Map());
    }
    index.terms.get(term)!.set(newEntry.id, freq);
  }

  return index;
}

export function removeDocument(index: InvertedIndex, docId: string): InvertedIndex {
  index.documentLengths.delete(docId);
  index.totalDocuments = Math.max(0, index.totalDocuments - 1);

  for (const postings of Array.from(index.terms.values())) {
    postings.delete(docId);
  }

  let totalLength = 0;
  for (const len of Array.from(index.documentLengths.values())) {
    totalLength += len;
  }
  index.avgDocLength = index.totalDocuments > 0 ? totalLength / index.totalDocuments : 0;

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
