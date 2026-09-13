export interface FuzzyMatchResult {
  original: string;
  match: string;
  score: number;
  distance: number;
}

export function computeEditDistance(s1: string, s2: string): number {
  const m = s1.length;
  const n = s2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }

  return dp[m][n];
}

export function computeDamerauLevenshtein(s1: string, s2: string): number {
  const m = s1.length;
  const n = s2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );

      if (i > 1 && j > 1 && s1[i - 1] === s2[j - 2] && s1[i - 2] === s2[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + cost);
      }
    }
  }

  return dp[m][n];
}

export function fuzzyMatch(
  query: string,
  candidates: string[],
  maxDistance: number = 2
): FuzzyMatchResult[] {
  const lowerQuery = query.toLowerCase();

  return candidates
    .map(candidate => {
      const lowerCandidate = candidate.toLowerCase();
      const distance = computeDamerauLevenshtein(lowerQuery, lowerCandidate);
      const maxLen = Math.max(lowerQuery.length, lowerCandidate.length);
      const score = maxLen > 0 ? 1 - distance / maxLen : 1;

      return {
        original: candidate,
        match: candidate,
        score,
        distance,
      };
    })
    .filter(result => result.distance <= maxDistance)
    .sort((a, b) => b.score - a.score);
}

export function fuzzySearch(
  query: string,
  items: Array<{ id: string; title: string; content?: string }>,
  maxDistance: number = 2
): Array<{ id: string; title: string; score: number; matchType: 'title' | 'content' }> {
  const results: Array<{ id: string; title: string; score: number; matchType: 'title' | 'content' }> = [];
  const lowerQuery = query.toLowerCase();

  items.forEach(item => {
    const titleMatch = fuzzyMatch(lowerQuery, [item.title], maxDistance);
    if (titleMatch.length > 0) {
      results.push({
        id: item.id,
        title: item.title,
        score: titleMatch[0].score * 1.2,
        matchType: 'title',
      });
      return;
    }

    if (item.content) {
      const contentWords = item.content.toLowerCase().split(/\s+/);
      const contentMatch = fuzzyMatch(lowerQuery, contentWords, maxDistance);
      if (contentMatch.length > 0) {
        results.push({
          id: item.id,
          title: item.title,
          score: contentMatch[0].score * 0.8,
          matchType: 'content',
        });
      }
    }
  });

  return results.sort((a, b) => b.score - a.score);
}

export function soundex(word: string): string {
  const a = word.toLowerCase().split('');
  const codes: Record<string, string> = {
    b: '1', f: '1', p: '1', v: '1',
    c: '2', g: '2', j: '2', k: '2', q: '2', s: '2', x: '2', z: '2',
    d: '3', t: '3',
    l: '4',
    m: '5', n: '5',
    r: '6',
  };

  const firstLetter = a[0];
  const coded = a
    .map(c => codes[c] || '0')
    .filter((c, i) => i === 0 || c !== '0')
    .filter((c, i) => i === 0 || c !== a[i - 1])
    .slice(0, 4)
    .join('');

  return (firstLetter + coded + '000').slice(0, 4).toUpperCase();
}

export function metaphone(word: string): string {
  const lower = word.toLowerCase();
  const result = lower
    .replace(/([^aeiou])h\1/g, '$1')
    .replace(/^[aeiou]/, '')
    .replace(/[^aeiouw]/g, '');

  return result.slice(0, 6);
}
