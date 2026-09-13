export interface RankedResult {
  id: string;
  bm25Score: number;
  semanticScore: number;
  ltrScore: number;
  finalScore: number;
  metadata: Record<string, unknown>;
}

export interface RankingWeights {
  bm25: number;
  semantic: number;
  ltr: number;
}

export interface RankingConfig {
  weights: RankingWeights;
  diversityFactor: number;
  maxResults: number;
  normalizeScores: boolean;
}

const DEFAULT_CONFIG: RankingConfig = {
  weights: { bm25: 0.45, semantic: 0.30, ltr: 0.25 },
  diversityFactor: 0.15,
  maxResults: 50,
  normalizeScores: true,
};

function minMaxNormalize(scores: number[]): number[] {
  if (scores.length === 0) return [];
  const min = Math.min(...scores);
  const max = Math.max(...scores);
  const range = max - min;
  if (range === 0) return scores.map(() => 1);
  return scores.map(s => (s - min) / range);
}

function logNormalize(scores: number[]): number[] {
  return scores.map(s => Math.log1p(Math.max(0, s)));
}

function computeDiversityPenalty(
  result: RankedResult,
  selectedResults: RankedResult[],
  factor: number
): number {
  let penalty = 0;
  const resultMeta = result.metadata;
  for (const selected of selectedResults) {
    const selectedMeta = selected.metadata;
    if (resultMeta.category === selectedMeta.category && resultMeta.category) {
      penalty += factor * 0.5;
    }
    if (resultMeta.level === selectedMeta.level && resultMeta.level) {
      penalty += factor * 0.3;
    }
    if (resultMeta.type === selectedMeta.type && resultMeta.type) {
      penalty += factor * 0.2;
    }
  }
  return penalty;
}

export function normalizeScores(
  results: RankedResult[],
  method: 'minmax' | 'log' = 'minmax'
): RankedResult[] {
  if (results.length === 0) return [];

  const bm25Scores = results.map(r => r.bm25Score);
  const semanticScores = results.map(r => r.semanticScore);
  const ltrScores = results.map(r => r.ltrScore);

  const normalizer = method === 'minmax' ? minMaxNormalize : logNormalize;
  const normBM25 = normalizer(bm25Scores);
  const normSemantic = normalizer(semanticScores);
  const normLTR = normalizer(ltrScores);

  return results.map((r, i) => ({
    ...r,
    bm25Score: normBM25[i],
    semanticScore: normSemantic[i],
    ltrScore: normLTR[i],
  }));
}

export function hybridRank(
  bm25Results: Array<{ id: string; score: number; metadata?: Record<string, unknown> }>,
  semanticResults: Array<{ id: string; score: number; metadata?: Record<string, unknown> }>,
  ltrResults: Array<{ id: string; score: number; metadata?: Record<string, unknown> }>,
  config: Partial<RankingConfig> = {}
): RankedResult[] {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  const weights = { ...DEFAULT_CONFIG.weights, ...fullConfig.weights };

  const allIds = new Set<string>();
  const bm25Map = new Map<string, number>();
  const semanticMap = new Map<string, number>();
  const ltrMap = new Map<string, number>();
  const metadataMap = new Map<string, Record<string, unknown>>();

  for (const r of bm25Results) {
    allIds.add(r.id);
    bm25Map.set(r.id, r.score);
    if (r.metadata) metadataMap.set(r.id, r.metadata);
  }
  for (const r of semanticResults) {
    allIds.add(r.id);
    semanticMap.set(r.id, r.score);
    if (r.metadata) metadataMap.set(r.id, r.metadata);
  }
  for (const r of ltrResults) {
    allIds.add(r.id);
    ltrMap.set(r.id, r.score);
    if (r.metadata) metadataMap.set(r.id, r.metadata);
  }

  let results: RankedResult[] = Array.from(allIds).map(id => ({
    id,
    bm25Score: bm25Map.get(id) || 0,
    semanticScore: semanticMap.get(id) || 0,
    ltrScore: ltrMap.get(id) || 0,
    finalScore: 0,
    metadata: metadataMap.get(id) || {},
  }));

  if (fullConfig.normalizeScores) {
    results = normalizeScores(results);
  }

  for (const result of results) {
    result.finalScore =
      weights.bm25 * result.bm25Score +
      weights.semantic * result.semanticScore +
      weights.ltr * result.ltrScore;
  }

  results.sort((a, b) => b.finalScore - a.finalScore);

  if (fullConfig.diversityFactor > 0) {
    const diversified: RankedResult[] = [];
    const remaining = [...results];

    while (remaining.length > 0 && diversified.length < fullConfig.maxResults) {
      let bestIdx = 0;
      let bestAdjustedScore = -Infinity;

      for (let i = 0; i < remaining.length; i++) {
        const penalty = computeDiversityPenalty(remaining[i], diversified, fullConfig.diversityFactor);
        const adjusted = remaining[i].finalScore - penalty;
        if (adjusted > bestAdjustedScore) {
          bestAdjustedScore = adjusted;
          bestIdx = i;
        }
      }

      diversified.push(remaining[bestIdx]);
      remaining.splice(bestIdx, 1);
    }

    return diversified;
  }

  return results.slice(0, fullConfig.maxResults);
}

export function recalculateWithWeights(
  results: RankedResult[],
  weights: RankingWeights
): RankedResult[] {
  return results.map(r => ({
    ...r,
    finalScore:
      weights.bm25 * r.bm25Score +
      weights.semantic * r.semanticScore +
      weights.ltr * r.ltrScore,
  })).sort((a, b) => b.finalScore - a.finalScore);
}

export function computeScoreDistribution(results: RankedResult[]): {
  mean: number;
  median: number;
  stddev: number;
  min: number;
  max: number;
} {
  const scores = results.map(r => r.finalScore).sort((a, b) => a - b);
  if (scores.length === 0) return { mean: 0, median: 0, stddev: 0, min: 0, max: 0 };

  const mean = scores.reduce((s, v) => s + v, 0) / scores.length;
  const median = scores.length % 2 === 0
    ? (scores[scores.length / 2 - 1] + scores[scores.length / 2]) / 2
    : scores[Math.floor(scores.length / 2)];
  const variance = scores.reduce((s, v) => s + (v - mean) ** 2, 0) / scores.length;
  const stddev = Math.sqrt(variance);

  return { mean, median, stddev, min: scores[0], max: scores[scores.length - 1] };
}

export function mergeRankLists(
  ...lists: Array<Array<{ id: string; score: number }>>
): Array<{ id: string; score: number }> {
  const scoreMap = new Map<string, number>();
  for (const list of lists) {
    for (const item of list) {
      const existing = scoreMap.get(item.id) || 0;
      scoreMap.set(item.id, existing + item.score);
    }
  }
  return Array.from(scoreMap.entries())
    .map(([id, score]) => ({ id, score }))
    .sort((a, b) => b.score - a.score);
}
