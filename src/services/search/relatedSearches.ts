export interface RelatedSearch {
  query: string;
  score: number;
  type: 'co-occurrence' | 'vocabulary' | 'trending' | 'semantic';
}

export interface RelatedSearchConfig {
  maxResults: number;
  minScore: number;
  diversityFactor: number;
}

const DEFAULT_CONFIG: RelatedSearchConfig = {
  maxResults: 6,
  minScore: 0.1,
  diversityFactor: 0.2,
};

const CO_OCCURRENCE_DATA: Record<string, string[]> = {
  'present perfect': ['have been', 'since', 'for', 'already', 'yet', 'just'],
  'past tense': ['irregular verbs', 'went', 'past participle', 'simple past'],
  'future tense': ['will', 'going to', 'future plans', 'tomorrow'],
  'conditional': ['if clauses', 'would', 'could', 'second conditional'],
  'passive voice': ['by', 'was done', 'agent', 'active voice'],
  'gerund': ['ing form', 'verb + ing', 'subject', 'preposition'],
  'infinitive': ['to + verb', 'purpose', 'intention', 'want to'],
  'vocabulary': ['flashcards', 'word list', 'definitions', 'synonyms'],
  'pronunciation': ['phonetics', 'stress', 'intonation', 'accent'],
  'reading': ['comprehension', 'passage', 'inference', 'main idea'],
  'writing': ['essay', 'paragraph', 'thesis', 'introduction'],
  'listening': ['audio', 'dialogue', 'note taking', 'summary'],
  'speaking': ['fluency', 'confidence', 'conversation', 'role play'],
  'grammar': ['rules', 'exercises', 'tenses', 'sentence structure'],
  'beginner': ['basic', 'alphabet', 'numbers', 'greetings'],
  'intermediate': ['conversational', 'reading level', 'writing skills'],
  'advanced': ['academic', 'professional', 'nuance', 'complexity'],
};

const VOCABULARY_CONNECTIONS: Record<string, string[]> = {
  'happy': ['joyful', 'cheerful', 'glad', 'pleased', 'delighted'],
  'sad': ['unhappy', 'melancholy', 'gloomy', 'depressed'],
  'fast': ['quick', 'rapid', 'speedy', 'swift'],
  'slow': ['gradual', 'unhurried', 'sluggish', 'leisurely'],
  'big': ['large', 'huge', 'enormous', 'vast'],
  'small': ['tiny', 'little', 'compact', 'miniature'],
  'good': ['excellent', 'great', 'wonderful', 'fine'],
  'bad': ['poor', 'terrible', 'awful', 'horrible'],
  'important': ['significant', 'crucial', 'vital', 'essential'],
  'difficult': ['challenging', 'tough', 'demanding', 'complex'],
  'easy': ['simple', 'straightforward', 'effortless', 'basic'],
  'beautiful': ['gorgeous', 'lovely', 'stunning', 'attractive'],
};

function getCoOccurrenceSuggestions(query: string): RelatedSearch[] {
  const lower = query.toLowerCase();
  const suggestions: RelatedSearch[] = [];

  for (const [key, related] of Object.entries(CO_OCCURRENCE_DATA)) {
    if (lower.includes(key) || key.includes(lower)) {
      for (const rel of related) {
        if (rel.toLowerCase() !== lower) {
          suggestions.push({ query: rel, score: 0.8, type: 'co-occurrence' });
        }
      }
    }
  }

  return suggestions;
}

function getVocabularySuggestions(query: string): RelatedSearch[] {
  const words = query.toLowerCase().split(/\s+/).filter(w => w.length > 2);
  const suggestions: RelatedSearch[] = [];

  for (const word of words) {
    const connections = VOCABULARY_CONNECTIONS[word];
    if (connections) {
      for (const conn of connections) {
        suggestions.push({ query: conn, score: 0.7, type: 'vocabulary' });
      }
    }
  }

  return suggestions;
}

function getTrendingSuggestions(query: string): RelatedSearch[] {
  try {
    const raw = localStorage.getItem('linguaread_trending_searches');
    const trending: string[] = raw ? JSON.parse(raw) : [];
    const lower = query.toLowerCase();

    return trending
      .filter(t => t.toLowerCase().includes(lower) || lower.includes(t.toLowerCase()))
      .map(t => ({ query: t, score: 0.5, type: 'trending' as const }));
  } catch {
    return [];
  }
}

function getSemanticSuggestions(query: string): RelatedSearch[] {
  const words = query.toLowerCase().split(/\s+/).filter(w => w.length > 2);
  const suggestions: RelatedSearch[] = [];
  const seen = new Set<string>();

  for (const word of words) {
    const related = VOCABULARY_CONNECTIONS[word] || [];
    for (const rel of related) {
      if (!seen.has(rel) && rel !== word) {
        seen.add(rel);
        suggestions.push({ query: `${rel} ${words.filter(w => w !== word).join(' ')}`.trim(), score: 0.6, type: 'semantic' });
      }
    }
  }

  return suggestions;
}

function deduplicateSuggestions(suggestions: RelatedSearch[]): RelatedSearch[] {
  const seen = new Map<string, RelatedSearch>();

  for (const suggestion of suggestions) {
    const key = suggestion.query.toLowerCase();
    const existing = seen.get(key);
    if (!existing || suggestion.score > existing.score) {
      seen.set(key, suggestion);
    }
  }

  return Array.from(seen.values());
}

function applyDiversity(
  suggestions: RelatedSearch[],
  factor: number,
  maxResults: number
): RelatedSearch[] {
  if (factor <= 0 || suggestions.length <= maxResults) {
    return suggestions.slice(0, maxResults);
  }

  const selected: RelatedSearch[] = [];
  const remaining = [...suggestions];

  while (selected.length < maxResults && remaining.length > 0) {
    let bestIdx = 0;
    let bestScore = -Infinity;

    for (let i = 0; i < remaining.length; i++) {
      let penalty = 0;
      for (const sel of selected) {
        const overlap = computeOverlap(remaining[i].query, sel.query);
        penalty += overlap * factor;
      }
      const adjusted = remaining[i].score - penalty;
      if (adjusted > bestScore) {
        bestScore = adjusted;
        bestIdx = i;
      }
    }

    selected.push(remaining[bestIdx]);
    remaining.splice(bestIdx, 1);
  }

  return selected;
}

function computeOverlap(a: string, b: string): number {
  const wordsA = new Set(a.toLowerCase().split(/\s+/));
  const wordsB = new Set(b.toLowerCase().split(/\s+/));
  let intersection = 0;
  for (const w of wordsA) {
    if (wordsB.has(w)) intersection++;
  }
  const union = wordsA.size + wordsB.size - intersection;
  return union > 0 ? intersection / union : 0;
}

export function getRelatedSearches(
  query: string,
  config: Partial<RelatedSearchConfig> = {}
): RelatedSearch[] {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };

  const allSuggestions: RelatedSearch[] = [
    ...getCoOccurrenceSuggestions(query),
    ...getVocabularySuggestions(query),
    ...getTrendingSuggestions(query),
    ...getSemanticSuggestions(query),
  ];

  const deduplicated = deduplicateSuggestions(allSuggestions);
  const filtered = deduplicated.filter(s => s.score >= fullConfig.minScore);
  filtered.sort((a, b) => b.score - a.score);

  return applyDiversity(filtered, fullConfig.diversityFactor, fullConfig.maxResults);
}

export function recordSearchForRelated(query: string): void {
  try {
    const raw = localStorage.getItem('linguaread_trending_searches');
    const trending: string[] = raw ? JSON.parse(raw) : [];
    if (!trending.includes(query.toLowerCase())) {
      trending.push(query.toLowerCase());
      if (trending.length > 50) trending.shift();
      localStorage.setItem('linguaread_trending_searches', JSON.stringify(trending));
    }
  } catch { /* ignore */ }
}

export function clearRelatedSearchData(): void {
  localStorage.removeItem('linguaread_trending_searches');
}
