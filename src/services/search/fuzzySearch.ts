export interface FuzzyMatchResult {
  original: string;
  match: string;
  score: number;
  distance: number;
}

export interface FuzzySearchConfig {
  threshold: number;
  maxDistance: number;
  maxResults: number;
  caseSensitive: boolean;
}

const DEFAULT_CONFIG: FuzzySearchConfig = {
  threshold: 0.6,
  maxDistance: 3,
  maxResults: 10,
  caseSensitive: false,
};

export function levenshteinDistance(a: string, b: string): number {
  const lenA = a.length;
  const lenB = b.length;
  if (lenA === 0) return lenB;
  if (lenB === 0) return lenA;

  const matrix: number[][] = [];
  for (let i = 0; i <= lenA; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= lenB; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= lenA; i++) {
    for (let j = 1; j <= lenB; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[lenA][lenB];
}

export function damerauLevenshteinDistance(a: string, b: string): number {
  const lenA = a.length;
  const lenB = b.length;
  if (lenA === 0) return lenB;
  if (lenB === 0) return lenA;

  const matrix: number[][] = [];
  for (let i = 0; i <= lenA; i++) {
    matrix[i] = new Array(lenB + 1).fill(0) as number[];
    matrix[i][0] = i;
  }
  for (let j = 0; j <= lenB; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= lenA; i++) {
    for (let j = 1; j <= lenB; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        matrix[i][j] = Math.min(matrix[i][j], matrix[i - 2][j - 2] + cost);
      }
    }
  }

  return matrix[lenA][lenB];
}

export function similarityScore(a: string, b: string): number {
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  const dist = levenshteinDistance(a, b);
  return 1 - dist / maxLen;
}

export function fuzzyMatch(
  query: string,
  candidates: string[],
  config: Partial<FuzzySearchConfig> = {}
): FuzzyMatchResult[] {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  const queryLower = fullConfig.caseSensitive ? query : query.toLowerCase();

  const results: FuzzyMatchResult[] = [];

  for (const candidate of candidates) {
    const candidateLower = fullConfig.caseSensitive ? candidate : candidate.toLowerCase();

    if (candidateLower === queryLower) {
      results.push({ original: candidate, match: candidate, score: 1, distance: 0 });
      continue;
    }

    if (candidateLower.includes(queryLower)) {
      const score = 0.9 - (candidateLower.length - queryLower.length) * 0.01;
      results.push({ original: candidate, match: candidate, score: Math.max(score, 0.7), distance: 0 });
      continue;
    }

    const distance = levenshteinDistance(queryLower, candidateLower);
    if (distance <= fullConfig.maxDistance) {
      const score = similarityScore(queryLower, candidateLower);
      if (score >= fullConfig.threshold) {
        results.push({ original: candidate, match: candidate, score, distance });
      }
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, fullConfig.maxResults);
}

export function fuzzySearch(
  query: string,
  items: Array<{ id: string; text: string; [key: string]: unknown }>,
  config: Partial<FuzzySearchConfig> = {}
): Array<{ id: string; score: number; text: string }> {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  const queryLower = fullConfig.caseSensitive ? query : query.toLowerCase();
  const queryWords = queryLower.split(/\s+/).filter(w => w.length > 0);

  const scored = items.map(item => {
    const textLower = fullConfig.caseSensitive ? item.text : item.text.toLowerCase();
    let totalScore = 0;

    for (const word of queryWords) {
      if (textLower.includes(word)) {
        totalScore += 1;
        continue;
      }

      const textWords = textLower.split(/\s+/);
      let bestWordScore = 0;
      for (const tw of textWords) {
        const dist = levenshteinDistance(word, tw);
        if (dist <= fullConfig.maxDistance) {
          const wordScore = similarityScore(word, tw);
          bestWordScore = Math.max(bestWordScore, wordScore);
        }
      }
      totalScore += bestWordScore;
    }

    const avgScore = queryWords.length > 0 ? totalScore / queryWords.length : 0;
    return { id: item.id, score: avgScore, text: item.text };
  });

  return scored
    .filter(s => s.score >= fullConfig.threshold)
    .sort((a, b) => b.score - a.score)
    .slice(0, fullConfig.maxResults);
}

export function generateDidYouMean(
  query: string,
  candidates: string[],
  maxSuggestions: number = 3
): string[] {
  const results = fuzzyMatch(query, candidates, {
    threshold: 0.4,
    maxDistance: 2,
    maxResults: maxSuggestions,
  });
  return results.filter(r => r.original !== query).map(r => r.original);
}

export function phoneticDistance(a: string, b: string): number {
  const phoneticMap: Record<string, string> = {
    ph: 'f', gh: 'f', ck: 'k', c: 'k', qu: 'kw',
    x: 'ks', z: 's', ch: 'tsh', sh: 'sh', th: 'θ',
    ei: 'ay', ou: 'ow', ee: 'e', oo: 'u',
  };

  let phonA = a.toLowerCase();
  let phonB = b.toLowerCase();

  for (const [pattern, replacement] of Object.entries(phoneticMap)) {
    phonA = phonA.replace(new RegExp(pattern, 'g'), replacement);
    phonB = phonB.replace(new RegExp(pattern, 'g'), replacement);
  }

  return levenshteinDistance(phonA, phonB);
}
