export interface SuggestionItem {
  text: string;
  category: 'recent' | 'popular' | 'related' | 'autocomplete' | 'ai';
  score: number;
  metadata?: Record<string, unknown>;
}

const TRENDING_KEY = 'linguaread_trending_searches';
const POPULAR_KEY = 'linguaread_popular_searches';

const SAMPLE_TRENDING = [
  'artificial intelligence', 'machine learning', 'climate change',
  'vocabulary building', 'English grammar', 'pronunciation tips',
  'IELTS preparation', 'academic writing', 'business English',
  'reading comprehension', 'medical terminology', 'legal English',
];

const VOCABULARY_CATEGORIES = [
  'SAT vocabulary', 'GRE vocabulary', 'medical terms',
  'legal terminology', 'business English', 'academic English',
];

function getTrendingSearches(): string[] {
  try {
    const raw = localStorage.getItem(TRENDING_KEY);
    return raw ? JSON.parse(raw) : SAMPLE_TRENDING;
  } catch {
    return SAMPLE_TRENDING;
  }
}

function getPopularSearches(): string[] {
  try {
    const raw = localStorage.getItem(POPULAR_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getAutocompleteSuggestions(query: string): SuggestionItem[] {
  if (!query || query.length < 2) return [];

  const lowerQuery = query.toLowerCase();
  const suggestions: SuggestionItem[] = [];

  VOCABULARY_CATEGORIES.forEach(cat => {
    if (cat.toLowerCase().includes(lowerQuery)) {
      suggestions.push({
        text: cat,
        category: 'autocomplete',
        score: 0.9,
      });
    }
  });

  getTrendingSearches().forEach(search => {
    if (search.toLowerCase().includes(lowerQuery) && search.toLowerCase() !== lowerQuery) {
      suggestions.push({
        text: search,
        category: 'popular',
        score: 0.7,
      });
    }
  });

  return suggestions.slice(0, 5);
}

export function getRelatedSuggestions(query: string): SuggestionItem[] {
  if (!query) return [];

  const lowerQuery = query.toLowerCase();
  const relatedMap: Record<string, string[]> = {
    'vocabulary': ['vocabulary list', 'vocabulary quiz', 'vocabulary builder', 'vocabulary games'],
    'grammar': ['grammar rules', 'grammar exercises', 'grammar checker', 'grammar tips'],
    'listening': ['listening practice', 'listening comprehension', 'listening exercises', 'listening test'],
    'reading': ['reading comprehension', 'reading strategies', 'reading practice', 'reading skills'],
    'speaking': ['speaking practice', 'speaking tips', 'pronunciation', 'conversation practice'],
    'writing': ['writing skills', 'essay writing', 'academic writing', 'writing tips'],
    'sat': ['SAT vocabulary', 'SAT practice', 'SAT prep', 'SAT test'],
    'gre': ['GRE vocabulary', 'GRE practice', 'GRE prep', 'GRE test'],
    'medical': ['medical terminology', 'medical vocabulary', 'medical English', 'healthcare English'],
    'legal': ['legal terminology', 'legal vocabulary', 'legal English', 'law English'],
    'business': ['business English', 'business vocabulary', 'business communication', 'business writing'],
    'academic': ['academic English', 'academic writing', 'academic vocabulary', 'research English'],
    'idiom': ['English idioms', 'common idioms', 'business idioms', 'idiom meaning'],
    'collocation': ['word collocations', 'common collocations', 'verb collocations', 'adjective collocations'],
    'pronunciation': ['pronunciation guide', 'pronunciation tips', 'pronunciation practice', 'accent reduction'],
  };

  const suggestions: SuggestionItem[] = [];

  Object.entries(relatedMap).forEach(([key, related]) => {
    if (lowerQuery.includes(key)) {
      related.forEach(item => {
        if (item.toLowerCase() !== lowerQuery) {
          suggestions.push({
            text: item,
            category: 'related',
            score: 0.6,
          });
        }
      });
    }
  });

  return suggestions.slice(0, 5);
}

export function getAISuggestions(query: string, context?: string): SuggestionItem[] {
  if (!query) return [];

  const lowerQuery = query.toLowerCase();
  const suggestions: SuggestionItem[] = [];

  if (context === 'learning') {
    if (lowerQuery.includes('vocabulary') || lowerQuery.includes('word')) {
      suggestions.push(
        { text: 'Vocabulary quiz mode', category: 'ai', score: 0.85 },
        { text: 'Flashcard review', category: 'ai', score: 0.8 },
        { text: 'Word family analysis', category: 'ai', score: 0.75 },
      );
    }
    if (lowerQuery.includes('grammar') || lowerQuery.includes('sentence')) {
      suggestions.push(
        { text: 'Grammar exercise generator', category: 'ai', score: 0.85 },
        { text: 'Sentence correction practice', category: 'ai', score: 0.8 },
        { text: 'Pattern analysis', category: 'ai', score: 0.75 },
      );
    }
    if (lowerQuery.includes('listening') || lowerQuery.includes('audio')) {
      suggestions.push(
        { text: 'Listening speed adjustment', category: 'ai', score: 0.85 },
        { text: 'Dictation practice', category: 'ai', score: 0.8 },
        { text: 'Audio transcript toggle', category: 'ai', score: 0.75 },
      );
    }
  }

  return suggestions.slice(0, 3);
}

export function getSearchSuggestions(
  query: string,
  context?: string
): SuggestionItem[] {
  if (!query || query.length < 1) return [];

  const autocomplete = getAutocompleteSuggestions(query);
  const related = getRelatedSuggestions(query);
  const ai = getAISuggestions(query, context);

  const allSuggestions = [...autocomplete, ...related, ...ai];

  const seen = new Set<string>();
  const unique = allSuggestions.filter(s => {
    const key = s.text.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return unique.sort((a, b) => b.score - a.score).slice(0, 8);
}

export function trackSuggestionClick(suggestion: string, category: string): void {
  try {
    const key = 'linguaread_suggestion_clicks';
    const raw = localStorage.getItem(key);
    const clicks: Array<{ suggestion: string; category: string; timestamp: number }> = raw ? JSON.parse(raw) : [];
    clicks.push({ suggestion, category, timestamp: Date.now() });
    if (clicks.length > 200) clicks.length = 200;
    localStorage.setItem(key, JSON.stringify(clicks));
  } catch {
    // silently fail
  }
}
