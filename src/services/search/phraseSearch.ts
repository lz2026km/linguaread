export interface PhraseMatchResult {
  id: string;
  score: number;
  matchedPhrase: string;
  position: number;
  metadata: Record<string, unknown>;
}

export interface PhraseSearchConfig {
  maxResults: number;
  proximityWindow: number;
  caseSensitive: boolean;
  enableWildcards: boolean;
}

const DEFAULT_CONFIG: PhraseSearchConfig = {
  maxResults: 20,
  proximityWindow: 5,
  caseSensitive: false,
  enableWildcards: true,
};

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function wildcardToRegex(pattern: string): string {
  const escaped = escapeRegex(pattern);
  return escaped.replace(/\\\*/g, '.*').replace(/\\\?/g, '.');
}

export function exactPhraseMatch(
  text: string,
  phrase: string,
  caseSensitive: boolean = false
): Array<{ position: number; context: string }> {
  const matches: Array<{ position: number; context: string }> = [];
  const searchText = caseSensitive ? text : text.toLowerCase();
  const searchPhrase = caseSensitive ? phrase : phrase.toLowerCase();
  let startPos = 0;

  while (true) {
    const idx = searchText.indexOf(searchPhrase, startPos);
    if (idx === -1) break;

    const contextStart = Math.max(0, idx - 30);
    const contextEnd = Math.min(text.length, idx + phrase.length + 30);
    const context = text.slice(contextStart, contextEnd);

    matches.push({ position: idx, context });
    startPos = idx + 1;
  }

  return matches;
}

export function proximitySearch(
  text: string,
  terms: string[],
  windowSize: number = 5,
  caseSensitive: boolean = false
): Array<{ position: number; score: number; context: string }> {
  const results: Array<{ position: number; score: number; context: string }> = [];
  const searchText = caseSensitive ? text : text.toLowerCase();
  const searchTerms = caseSensitive ? terms : terms.map(t => t.toLowerCase());

  const termPositions: number[][] = searchTerms.map(term => {
    const positions: number[] = [];
    let startPos = 0;
    while (true) {
      const idx = searchText.indexOf(term, startPos);
      if (idx === -1) break;
      positions.push(idx);
      startPos = idx + 1;
    }
    return positions;
  });

  if (termPositions.some(p => p.length === 0)) return [];

  for (const pos0 of termPositions[0]) {
    let totalDistance = 0;
    let allFound = true;
    const positions = [pos0];

    for (let t = 1; t < termPositions.length; t++) {
      let bestDist = Infinity;
      let bestPos = -1;
      for (const pos of termPositions[t]) {
        const dist = Math.abs(pos - pos0);
        if (dist < bestDist) {
          bestDist = dist;
          bestPos = pos;
        }
      }
      if (bestPos === -1 || bestDist > windowSize * 20) {
        allFound = false;
        break;
      }
      totalDistance += bestDist;
      positions.push(bestPos);
    }

    if (allFound) {
      const avgDist = totalDistance / (terms.length - 1 || 1);
      const score = Math.max(0, 1 - avgDist / (windowSize * 20));
      const minPos = Math.min(...positions);
      const maxPos = Math.max(...positions);
      const contextStart = Math.max(0, minPos - 30);
      const contextEnd = Math.min(text.length, maxPos + 50);
      const context = text.slice(contextStart, contextEnd);

      results.push({ position: minPos, score, context });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results;
}

export function booleanSearch(
  text: string,
  query: string,
  caseSensitive: boolean = false
): boolean {
  const searchText = caseSensitive ? text : text.toLowerCase();
  const queryLower = caseSensitive ? query : query.toLowerCase();

  const orParts = queryLower.split(/\s+OR\s+/);
  for (const orPart of orParts) {
    const andTerms = orPart.split(/\s+AND\s+/).map(t => t.trim()).filter(Boolean);
    let andResult = true;

    for (const term of andTerms) {
      if (term.startsWith('NOT ')) {
        const notTerm = term.slice(4).trim();
        if (notTerm) {
          const pattern = /\*/.test(notTerm) ? wildcardToRegex(notTerm) : escapeRegex(notTerm);
          if (new RegExp(pattern, caseSensitive ? '' : 'i').test(searchText)) {
            andResult = false;
            break;
          }
        }
      } else {
        const pattern = /\*/.test(term) ? wildcardToRegex(term) : escapeRegex(term);
        if (!new RegExp(pattern, caseSensitive ? '' : 'i').test(searchText)) {
          andResult = false;
          break;
        }
      }
    }

    if (andResult) return true;
  }

  return false;
}

export function wildcardMatch(text: string, pattern: string, caseSensitive: boolean = false): boolean {
  const regexPattern = wildcardToRegex(pattern);
  const flags = caseSensitive ? '' : 'i';
  return new RegExp(`^${regexPattern}$`, flags).test(text);
}

export function searchPhrases(
  query: string,
  corpus: Array<{ id: string; text: string; metadata?: Record<string, unknown> }>,
  config: Partial<PhraseSearchConfig> = {}
): PhraseMatchResult[] {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  const results: PhraseMatchResult[] = [];

  const quotedPhrases = query.match(/"([^"]+)"/g);
  const remainingQuery = query.replace(/"[^"]+"/g, '').trim();
  const terms = remainingQuery.split(/\s+/).filter(t => t.length > 0);

  for (const entry of corpus) {
    let score = 0;
    let matchedPhrase = '';

    if (quotedPhrases) {
      for (const quoted of quotedPhrases) {
        const phrase = quoted.slice(1, -1);
        const matches = exactPhraseMatch(entry.text, phrase, fullConfig.caseSensitive);
        if (matches.length > 0) {
          score += matches.length * 2;
          matchedPhrase = matches[0].context;
        } else {
          score = 0;
          break;
        }
      }
    }

    if (terms.length > 0 && score > 0) {
      const proximityMatches = proximitySearch(
        entry.text,
        terms,
        fullConfig.proximityWindow,
        fullConfig.caseSensitive
      );
      if (proximityMatches.length > 0) {
        score += proximityMatches[0].score;
        if (!matchedPhrase) matchedPhrase = proximityMatches[0].context;
      }
    }

    if (!quotedPhrases && terms.length > 0) {
      const allMatch = terms.every(term => {
        if (fullConfig.enableWildcards && /\*/.test(term)) {
          return wildcardMatch(entry.text.toLowerCase(), term.toLowerCase());
        }
        return entry.text.toLowerCase().includes(term.toLowerCase());
      });
      if (allMatch) {
        score += terms.length;
        const idx = entry.text.toLowerCase().indexOf(terms[0].toLowerCase());
        const start = Math.max(0, idx - 30);
        matchedPhrase = entry.text.slice(start, start + 100);
      }
    }

    if (score > 0) {
      results.push({
        id: entry.id,
        score: score / Math.max(terms.length + (quotedPhrases?.length || 0), 1),
        matchedPhrase,
        position: 0,
        metadata: entry.metadata || {},
      });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, fullConfig.maxResults);
}
