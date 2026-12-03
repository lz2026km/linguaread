import type { CorpusEntry } from './corpus';

interface InterestProfile {
  terms: Record<string, number>;
  types: Record<string, number>;
  categories: Record<string, number>;
  levels: Record<string, number>;
  lastUpdated: number;
}

const PROFILE_KEY = 'linguaread_search_personalization';
const MAX_INTERESTS = 500;
const DECAY_RATE = 0.9;
const DECAY_INTERVAL = 24 * 60 * 60 * 1000;

function loadProfile(): InterestProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return {
    terms: {},
    types: {},
    categories: {},
    levels: {},
    lastUpdated: Date.now(),
  };
}

function saveProfile(profile: InterestProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch { /* ignore */ }
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s\u4e00-\u9fff]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 1);
}

function applyDecay(profile: InterestProfile): InterestProfile {
  const now = Date.now();
  const elapsed = now - profile.lastUpdated;
  const decayCycles = Math.floor(elapsed / DECAY_INTERVAL);

  if (decayCycles <= 0) return profile;

  const factor = Math.pow(DECAY_RATE, decayCycles);

  const decayedTerms: Record<string, number> = {};
  for (const [term, score] of Object.entries(profile.terms)) {
    const newScore = score * factor;
    if (newScore >= 0.01) {
      decayedTerms[term] = newScore;
    }
  }

  const decayedTypes: Record<string, number> = {};
  for (const [type, score] of Object.entries(profile.types)) {
    const newScore = score * factor;
    if (newScore >= 0.01) {
      decayedTypes[type] = newScore;
    }
  }

  const decayedCategories: Record<string, number> = {};
  for (const [cat, score] of Object.entries(profile.categories)) {
    const newScore = score * factor;
    if (newScore >= 0.01) {
      decayedCategories[cat] = newScore;
    }
  }

  const decayedLevels: Record<string, number> = {};
  for (const [level, score] of Object.entries(profile.levels)) {
    const newScore = score * factor;
    if (newScore >= 0.01) {
      decayedLevels[level] = newScore;
    }
  }

  return {
    terms: decayedTerms,
    types: decayedTypes,
    categories: decayedCategories,
    levels: decayedLevels,
    lastUpdated: now,
  };
}

function trimProfile(profile: InterestProfile): InterestProfile {
  const trimRecord = (record: Record<string, number>, max: number) => {
    const entries = Object.entries(record)
      .sort(([, a], [, b]) => b - a)
      .slice(0, max);
    return Object.fromEntries(entries);
  };

  return {
    ...profile,
    terms: trimRecord(profile.terms, MAX_INTERESTS),
    types: trimRecord(profile.types, 20),
    categories: trimRecord(profile.categories, 30),
    levels: trimRecord(profile.levels, 10),
  };
}

export function getPersonalizedSuggestions(query: string, _userId?: string): string[] {
  const profile = loadProfile();
  const queryTokens = tokenize(query);
  const suggestions: string[] = [];

  const topTerms = Object.entries(profile.terms)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 30);

  for (const [term, score] of topTerms) {
    if (score < 0.1) continue;
    if (queryTokens.some(qt => term.includes(qt) || qt.includes(term))) {
      suggestions.push(term);
    }
  }

  const topCategories = Object.entries(profile.categories)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  for (const [cat, score] of topCategories) {
    if (score < 0.2) continue;
    if (queryTokens.some(qt => cat.includes(qt) || qt.includes(cat))) {
      suggestions.push(cat);
    }
  }

  return Array.from(new Set(suggestions)).slice(0, 8);
}

export function getUserInterests(_userId?: string): string[] {
  const profile = loadProfile();
  return Object.entries(profile.terms)
    .sort(([, a], [, b]) => b - a)
    .map(([term]) => term)
    .slice(0, 20);
}

export function getSuggestedTopics(_userId?: string): string[] {
  const profile = loadProfile();
  const topics: string[] = [];

  const topTypes = Object.entries(profile.types)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([type]) => type);
  topics.push(...topTypes);

  const topCategories = Object.entries(profile.categories)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([cat]) => cat);
  topics.push(...topCategories);

  const topLevels = Object.entries(profile.levels)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 2)
    .map(([level]) => level);
  topics.push(...topLevels);

  return Array.from(new Set(topics)).slice(0, 10);
}

export function trackReadingPattern(entry: CorpusEntry, dwellTime: number): void {
  let profile = loadProfile();
  profile = applyDecay(profile);

  const tokens = tokenize(`${entry.title} ${entry.titleZh} ${entry.content}`);
  const weight = Math.min(dwellTime / 60000, 3);

  for (const token of tokens) {
    profile.terms[token] = (profile.terms[token] || 0) + weight * 0.1;
  }

  profile.types[entry.type] = (profile.types[entry.type] || 0) + weight * 0.3;
  profile.categories[entry.category] = (profile.categories[entry.category] || 0) + weight * 0.2;

  if (entry.level && entry.level !== 'all') {
    profile.levels[entry.level] = (profile.levels[entry.level] || 0) + weight * 0.15;
  }

  profile.lastUpdated = Date.now();
  profile = trimProfile(profile);
  saveProfile(profile);
}

export function trackSearchInterest(query: string): void {
  let profile = loadProfile();
  profile = applyDecay(profile);

  const tokens = tokenize(query);
  for (const token of tokens) {
    profile.terms[token] = (profile.terms[token] || 0) + 0.5;
  }

  profile.lastUpdated = Date.now();
  profile = trimProfile(profile);
  saveProfile(profile);
}

export function getInterestScore(term: string): number {
  const profile = loadProfile();
  return profile.terms[term.toLowerCase()] || 0;
}

export function getTypePreferenceScore(type: string): number {
  const profile = loadProfile();
  return profile.types[type] || 0;
}

export function getCategoryPreferenceScore(category: string): number {
  const profile = loadProfile();
  return profile.categories[category] || 0;
}

export function getLevelPreferenceScore(level: string): number {
  const profile = loadProfile();
  return profile.levels[level] || 0;
}

export function computePersonalizationBoost(
  entry: CorpusEntry,
  query: string
): number {
  const queryTokens = tokenize(query);
  let boost = 0;

  for (const token of queryTokens) {
    boost += getInterestScore(token) * 0.05;
  }

  boost += getTypePreferenceScore(entry.type) * 0.15;
  boost += getCategoryPreferenceScore(entry.category) * 0.10;
  boost += getLevelPreferenceScore(entry.level) * 0.08;

  return Math.min(boost, 0.5);
}

export function getPersonalizationStats(): {
  totalInterests: number;
  topTypes: Array<{ type: string; score: number }>;
  topCategories: Array<{ category: string; score: number }>;
  profileAge: number;
} {
  const profile = loadProfile();
  return {
    totalInterests: Object.keys(profile.terms).length,
    topTypes: Object.entries(profile.types)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([type, score]) => ({ type, score })),
    topCategories: Object.entries(profile.categories)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([category, score]) => ({ category, score })),
    profileAge: Date.now() - profile.lastUpdated,
  };
}

export function clearPersonalization(): void {
  localStorage.removeItem(PROFILE_KEY);
}
