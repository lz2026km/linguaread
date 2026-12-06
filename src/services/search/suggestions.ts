import type { CorpusEntry } from './corpus';
const CACHE_TTL = 3 * 60 * 1000;

interface SuggestionCache {
  query: string;
  suggestions: string[];
  timestamp: number;
}

const suggestionCache: Map<string, SuggestionCache> = new Map();

function getCachedSuggestions(query: string): string[] | null {
  const cached = suggestionCache.get(query.toLowerCase());
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.suggestions;
  }
  return null;
}

function setCachedSuggestions(query: string, suggestions: string[]): void {
  suggestionCache.set(query.toLowerCase(), {
    query,
    suggestions,
    timestamp: Date.now(),
  });
  if (suggestionCache.size > 100) {
    const oldest = Array.from(suggestionCache.entries())
      .sort((a, b) => a[1].timestamp - b[1].timestamp)[0];
    suggestionCache.delete(oldest[0]);
  }
}

function tokenize(text: string): string[] {
  return text.toLowerCase().split(/\s+/).filter(t => t.length > 0);
}

/**
 * One pass over the corpus collecting title prefix matches, substring matches
 * and category counts. Previously this scanned the whole corpus three times
 * per keystroke-driven suggestion request.
 */
function collectCorpusSuggestions(
  query: string,
  entries: CorpusEntry[]
): { startsWith: string[]; matches: string[]; categories: string[] } {
  const lower = query.toLowerCase();
  const startsWith: string[] = [];
  const matches: string[] = [];
  const categories = new Map<string, number>();

  for (const entry of entries) {
    const title = entry.title.toLowerCase();
    if (startsWith.length < 3 && (title.startsWith(lower) || entry.titleZh.includes(lower))) {
      startsWith.push(entry.title);
    }
    if (
      matches.length < 5 &&
      (title.includes(lower) ||
        entry.titleZh.includes(lower) ||
        entry.tags.some(t => t.toLowerCase().includes(lower)))
    ) {
      matches.push(entry.title);
    }
    if (entry.category.toLowerCase().includes(lower) || entry.type.toLowerCase().includes(lower)) {
      categories.set(entry.category, (categories.get(entry.category) || 0) + 1);
    }
  }

  const topCategories = Array.from(categories.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([cat]) => cat);

  return { startsWith, matches, categories: topCategories };
}

export function getPopularSearches(): string[] {
  try {
    const raw = localStorage.getItem('linguaread_popular_searches');
    return raw ? JSON.parse(raw) : [
      'present perfect', 'grammar', 'vocabulary', 'pronunciation',
      '现在完成时', '语法', '词汇', '口语',
    ];
  } catch {
    return ['present perfect', 'grammar', 'vocabulary', 'pronunciation'];
  }
}

export function getRelatedTerms(word: string): string[] {
  const relatedMap: Record<string, string[]> = {
    'happy': ['joyful', 'cheerful', 'glad', 'pleased', 'delighted'],
    'sad': ['unhappy', 'melancholy', 'gloomy', 'miserable', 'sorrowful'],
    'big': ['large', 'huge', 'enormous', 'vast', 'giant'],
    'small': ['tiny', 'little', 'miniature', 'petite', 'compact'],
    'fast': ['quick', 'rapid', 'speedy', 'swift', 'brisk'],
    'slow': ['sluggish', 'leisurely', 'gradual', 'unhurried', 'tardy'],
    'good': ['excellent', 'great', 'wonderful', 'fine', 'superb'],
    'bad': ['poor', 'terrible', 'awful', 'horrible', 'dreadful'],
    'easy': ['simple', 'effortless', 'straightforward', 'uncomplicated', 'basic'],
    'difficult': ['hard', 'challenging', 'tough', 'complex', 'demanding'],
    'important': ['significant', 'crucial', 'vital', 'essential', 'key'],
    'beautiful': ['pretty', 'gorgeous', 'lovely', 'stunning', 'attractive'],
    'strong': ['powerful', 'mighty', 'robust', 'sturdy', 'vigorous'],
    'weak': ['feeble', 'frail', 'fragile', 'powerless', 'faint'],
    'grammar': ['tense', 'clause', 'sentence', 'voice', 'syntax'],
    'vocabulary': ['words', 'phrases', 'idioms', 'terminology', 'lexicon'],
    'reading': ['comprehension', 'passage', 'article', 'text', 'literature'],
    'writing': ['essay', 'composition', 'paragraph', 'letter', 'email'],
    'listening': ['audio', 'dialogue', 'podcast', 'speech', 'conversation'],
    'speaking': ['pronunciation', 'fluency', 'accent', 'oral', 'dialogue'],
  };

  const lower = word.toLowerCase();
  if (relatedMap[lower]) return relatedMap[lower];

  const matches: string[] = [];
  for (const [key, values] of Object.entries(relatedMap)) {
    if (key.includes(lower) || lower.includes(key)) {
      matches.push(...values.slice(0, 2));
    }
    if (values.some(v => v.includes(lower) || lower.includes(v))) {
      matches.push(key, ...values.filter(v => v !== lower).slice(0, 1));
    }
  }
  return Array.from(new Set(matches)).slice(0, 5);
}

export function getSuggestions(query: string, limit = 8, corpus?: CorpusEntry[]): string[] {
  if (!query || !query.trim()) return getPopularSearches().slice(0, limit);

  const cached = getCachedSuggestions(query);
  if (cached) return cached.slice(0, limit);

  const lower = query.toLowerCase().trim();
  const suggestions: string[] = [];

  if (corpus && corpus.length > 0) {
    const collected = collectCorpusSuggestions(lower, corpus);
    suggestions.push(...collected.startsWith);
    suggestions.push(...collected.matches);
    suggestions.push(...collected.categories);
  }

  if (lower.length >= 2) {
    const tokens = tokenize(query);
    for (const token of tokens) {
      const related = getRelatedTerms(token);
      for (const r of related) {
        if (r !== token && !suggestions.includes(r)) {
          suggestions.push(r);
        }
      }
    }
  }

  const recent = getRecentSearchSuggestions(lower);
  for (const r of recent) {
    if (!suggestions.includes(r)) {
      suggestions.unshift(r);
    }
  }

  const unique = Array.from(new Set(suggestions)).filter(s =>
    s.toLowerCase() !== lower
  ).slice(0, limit);

  setCachedSuggestions(query, unique);
  return unique;
}

function getRecentSearchSuggestions(query: string): string[] {
  try {
    const raw = localStorage.getItem('linguaread_recent_searches');
    const recent: string[] = raw ? JSON.parse(raw) : [];
    return recent.filter(r => r.toLowerCase().includes(query)).slice(0, 3);
  } catch {
    return [];
  }
}

export function combineSuggestions(
  query: string,
  corpus: CorpusEntry[],
  limit = 8
): string[] {
  return getSuggestions(query, limit, corpus);
}

export function clearSuggestionCache(): void {
  suggestionCache.clear();
}
