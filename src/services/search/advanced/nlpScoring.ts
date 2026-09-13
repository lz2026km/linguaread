export interface ScoredResult {
  id: string;
  content: string;
  score: number;
  tfidfScore: number;
  bm25Score: number;
  semanticScore: number;
  pagerankScore: number;
  combinedScore: number;
}

export interface TermFrequency {
  term: string;
  frequency: number;
  documentFrequency: number;
  tfidf: number;
}

const DEFAULT_K1 = 1.5;
const DEFAULT_B = 0.75;
const IDF_BASE = 10;

export function computeTF(term: string, document: string): number {
  const words = document.toLowerCase().split(/\s+/);
  const termCount = words.filter(w => w === term.toLowerCase()).length;
  return termCount / words.length;
}

export function computeIDF(term: string, documents: string[]): number {
  const docCount = documents.filter(doc =>
    doc.toLowerCase().split(/\s+/).includes(term.toLowerCase())
  ).length;
  if (docCount === 0) return 0;
  return Math.log((documents.length - docCount + 0.5) / (docCount + 0.5) + 1);
}

export function computeTFIDF(term: string, document: string, documents: string[]): number {
  const tf = computeTF(term, document);
  const idf = computeIDF(term, documents);
  return tf * idf;
}

export function computeBM25(
  query: string,
  document: string,
  documents: string[],
  k1: number = DEFAULT_K1,
  b: number = DEFAULT_B
): number {
  const queryTerms = query.toLowerCase().split(/\s+/);
  const docWords = document.toLowerCase().split(/\s+/);
  const avgDocLength = documents.reduce((sum, d) => sum + d.split(/\s+/).length, 0) / documents.length;
  let score = 0;

  for (const term of queryTerms) {
    const termFreq = docWords.filter(w => w === term).length;
    const docLength = docWords.length;
    const idf = computeIDF(term, documents);

    const numerator = termFreq * (k1 + 1);
    const denominator = termFreq + k1 * (1 - b + b * (docLength / avgDocLength));
    score += idf * (numerator / denominator);
  }

  return score;
}

export function computeSemanticSimilarity(query: string, document: string): number {
  const queryTerms = new Set(query.toLowerCase().split(/\s+/));
  const docTerms = new Set(document.toLowerCase().split(/\s+/));

  const intersection = new Set([...queryTerms].filter(t => docTerms.has(t)));
  const union = new Set([...queryTerms, ...docTerms]);

  if (union.size === 0) return 0;
  return intersection.size / union.size;
}

export function computePageRank(
  links: Map<string, string[]>,
  dampingFactor: number = 0.85,
  iterations: number = 100
): Map<string, number> {
  const pages = Array.from(links.keys());
  const n = pages.length;
  if (n === 0) return new Map();

  const rank = new Map<string, number>();
  pages.forEach(p => rank.set(p, 1 / n));

  for (let i = 0; i < iterations; i++) {
    const newRank = new Map<string, number>();
    pages.forEach(page => {
      let sum = 0;
      pages.forEach(otherPage => {
        const outLinks = links.get(otherPage) || [];
        if (outLinks.includes(page)) {
          sum += (rank.get(otherPage) || 0) / outLinks.length;
        }
      });
      newRank.set(page, (1 - dampingFactor) / n + dampingFactor * sum);
    });
    pages.forEach(p => rank.set(p, newRank.get(p) || 0));
  }

  return rank;
}

export function combineScores(
  tfidfScore: number,
  bm25Score: number,
  semanticScore: number,
  pagerankScore: number,
  weights: { tfidf: number; bm25: number; semantic: number; pagerank: number } = {
    tfidf: 0.2,
    bm25: 0.3,
    semantic: 0.35,
    pagerank: 0.15,
  }
): number {
  const maxBM25 = 10;
  const normalizedBM25 = Math.min(bm25Score / maxBM25, 1);

  return (
    weights.tfidf * tfidfScore +
    weights.bm25 * normalizedBM25 +
    weights.semantic * semanticScore +
    weights.pagerank * pagerankScore
  );
}

export function nlpScore(
  query: string,
  documents: string[],
  documentIds: string[],
  links?: Map<string, string[]>
): ScoredResult[] {
  let pagerankScores = new Map<string, number>();
  if (links) {
    pagerankScores = computePageRank(links);
  }

  return documents.map((doc, idx) => {
    const queryTerms = query.toLowerCase().split(/\s+/);

    let tfidfScore = 0;
    queryTerms.forEach(term => {
      tfidfScore += computeTFIDF(term, doc, documents);
    });

    const bm25Score = computeBM25(query, doc, documents);
    const semanticScore = computeSemanticSimilarity(query, doc);
    const pagerankScore = pagerankScores.get(documentIds[idx]) || 0;

    const combinedScore = combineScores(tfidfScore, bm25Score, semanticScore, pagerankScore);

    return {
      id: documentIds[idx],
      content: doc,
      score: combinedScore,
      tfidfScore,
      bm25Score,
      semanticScore,
      pagerankScore,
      combinedScore,
    };
  }).sort((a, b) => b.combinedScore - a.combinedScore);
}
