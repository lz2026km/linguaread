import type { CorpusEntry } from './corpus';

interface UserSearchRecord {
  query: string;
  timestamp: number;
  resultCount: number;
}

interface InteractionRecord {
  entryId: string;
  type: 'click' | 'dwell' | 'bookmark' | 'favorite' | 'complete';
  dwellTime: number;
  timestamp: number;
}

interface UserPreferenceProfile {
  interests: Record<string, number>;
  typeWeights: Record<string, number>;
  levelWeights: Record<string, number>;
  lastUpdated: number;
}

const SEARCH_HISTORY_KEY = 'linguaread_user_search_history';
const INTERACTION_KEY = 'linguaread_user_interactions';
const PREFERENCE_KEY = 'linguaread_user_preferences';
const MAX_SEARCH_HISTORY = 200;
const MAX_INTERACTIONS = 500;
const DECAY_FACTOR = 0.95;

function loadSearchHistory(): UserSearchRecord[] {
  try {
    const raw = localStorage.getItem(SEARCH_HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveSearchHistory(records: UserSearchRecord[]): void {
  try {
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(records.slice(-MAX_SEARCH_HISTORY)));
  } catch { /* ignore */ }
}

function loadInteractions(): InteractionRecord[] {
  try {
    const raw = localStorage.getItem(INTERACTION_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveInteractions(records: InteractionRecord[]): void {
  try {
    localStorage.setItem(INTERACTION_KEY, JSON.stringify(records.slice(-MAX_INTERACTIONS)));
  } catch { /* ignore */ }
}

function loadPreferences(): UserPreferenceProfile {
  try {
    const raw = localStorage.getItem(PREFERENCE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return {
    interests: {},
    typeWeights: {},
    levelWeights: {},
    lastUpdated: Date.now(),
  };
}

function savePreferences(profile: UserPreferenceProfile): void {
  try {
    localStorage.setItem(PREFERENCE_KEY, JSON.stringify(profile));
  } catch { /* ignore */ }
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s\u4e00-\u9fff]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 1);
}

export function getUserSearchHistory(_userId?: string): string[] {
  const records = loadSearchHistory();
  const queries = new Set<string>();
  for (const r of records) {
    queries.add(r.query);
  }
  return Array.from(queries).reverse();
}

export function getUserInteractionScores(entryId: string): number {
  const interactions = loadInteractions();
  let score = 0;
  const now = Date.now();

  for (const interaction of interactions) {
    if (interaction.entryId !== entryId) continue;

    const age = now - interaction.timestamp;
    const recency = Math.pow(DECAY_FACTOR, age / (24 * 60 * 60 * 1000));

    switch (interaction.type) {
      case 'click':
        score += 1 * recency;
        break;
      case 'dwell':
        score += Math.min(interaction.dwellTime / 30000, 3) * recency;
        break;
      case 'bookmark':
        score += 2 * recency;
        break;
      case 'favorite':
        score += 3 * recency;
        break;
      case 'complete':
        score += 4 * recency;
        break;
    }
  }

  return Math.min(score, 10);
}

export function computePersonalizedScore(
  baseScore: number,
  _userId: string,
  entryId: string,
  entry?: CorpusEntry
): number {
  const interactionScore = getUserInteractionScores(entryId);
  const preferences = loadPreferences();

  let preferenceBoost = 0;
  if (entry) {
    const typeWeight = preferences.typeWeights[entry.type] || 0;
    const levelWeight = preferences.levelWeights[entry.level] || 0;
    preferenceBoost = (typeWeight + levelWeight) / 2;

    const entryTokens = tokenize(`${entry.title} ${entry.titleZh} ${entry.category}`);
    for (const token of entryTokens) {
      const interestScore = preferences.interests[token] || 0;
      preferenceBoost += interestScore * 0.1;
    }
  }

  const personalizedBoost = (interactionScore * 0.3 + preferenceBoost * 0.7);
  return baseScore * (1 + Math.min(personalizedBoost * 0.2, 0.5));
}

export function getPersonalizedSuggestions(query: string, _userId?: string): string[] {
  const preferences = loadPreferences();
  const history = getUserSearchHistory();
  const queryTokens = tokenize(query);

  const suggestions: string[] = [];

  for (const pastQuery of history) {
    const pastTokens = tokenize(pastQuery);
    let similarity = 0;
    for (const qt of queryTokens) {
      for (const pt of pastTokens) {
        if (qt === pt || pt.includes(qt) || qt.includes(pt)) {
          similarity++;
        }
      }
    }
    if (similarity > 0 && pastQuery !== query.toLowerCase().trim()) {
      suggestions.push(pastQuery);
    }
  }

  const interestEntries = Object.entries(preferences.interests)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 20);

  for (const [term, score] of interestEntries) {
    if (score > 0.5 && queryTokens.some(qt => term.includes(qt) || qt.includes(term))) {
      suggestions.push(term);
    }
  }

  return Array.from(new Set(suggestions)).slice(0, 10);
}

export function trackSearch(query: string, resultCount: number): void {
  const records = loadSearchHistory();
  records.push({
    query: query.toLowerCase().trim(),
    timestamp: Date.now(),
    resultCount,
  });
  saveSearchHistory(records);
  updatePreferencesFromQuery(query);
}

export function trackInteraction(
  entryId: string,
  type: InteractionRecord['type'],
  dwellTime = 0
): void {
  const interactions = loadInteractions();
  interactions.push({
    entryId,
    type,
    dwellTime,
    timestamp: Date.now(),
  });
  saveInteractions(interactions);
}

function updatePreferencesFromQuery(query: string): void {
  const preferences = loadPreferences();
  const tokens = tokenize(query);

  for (const token of tokens) {
    preferences.interests[token] = (preferences.interests[token] || 0) + 1;
  }

  const interestKeys = Object.keys(preferences.interests);
  for (const key of interestKeys) {
    preferences.interests[key] *= DECAY_FACTOR;
    if (preferences.interests[key] < 0.01) {
      delete preferences.interests[key];
    }
  }

  preferences.lastUpdated = Date.now();
  savePreferences(preferences);
}

export function updateTypePreference(type: string, positive: boolean): void {
  const preferences = loadPreferences();
  const delta = positive ? 0.1 : -0.05;
  preferences.typeWeights[type] = Math.max(0, Math.min(1, (preferences.typeWeights[type] || 0.5) + delta));
  savePreferences(preferences);
}

export function updateLevelPreference(level: string, positive: boolean): void {
  const preferences = loadPreferences();
  const delta = positive ? 0.1 : -0.05;
  preferences.levelWeights[level] = Math.max(0, Math.min(1, (preferences.levelWeights[level] || 0.5) + delta));
  savePreferences(preferences);
}

export function getTopInterests(limit = 10): Array<{ term: string; score: number }> {
  const preferences = loadPreferences();
  return Object.entries(preferences.interests)
    .map(([term, score]) => ({ term, score }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function clearPersonalizationData(): void {
  localStorage.removeItem(SEARCH_HISTORY_KEY);
  localStorage.removeItem(INTERACTION_KEY);
  localStorage.removeItem(PREFERENCE_KEY);
}
