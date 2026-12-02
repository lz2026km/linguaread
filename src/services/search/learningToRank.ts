import type { CorpusEntry } from './corpus';

export interface LTRModel {
  featureWeights: Record<string, number>;
  version: number;
  trainedAt: number;
}

export interface SearchFeatures {
  queryTermOverlap: number;
  titleMatch: number;
  contentMatch: number;
  levelMatch: number;
  recencyScore: number;
  popularityScore: number;
}

interface ClickData {
  query: string;
  clickedEntryId: string;
  dwellTime: number;
  position: number;
  timestamp: number;
}

interface UserProfile {
  preferredLevels: string[];
  preferredTypes: string[];
  searchHistory: string[];
  interactionCounts: Record<string, number>;
}

const MODEL_KEY = 'linguaread_ltr_model';
const CLICK_DATA_KEY = 'linguaread_click_data';
const PROFILE_KEY = 'linguaread_user_profile';
const MAX_CLICK_DATA = 500;
const DECAY_HALF_LIFE = 7 * 24 * 60 * 60 * 1000;

const DEFAULT_WEIGHTS: Record<string, number> = {
  queryTermOverlap: 0.30,
  titleMatch: 0.25,
  contentMatch: 0.20,
  levelMatch: 0.10,
  recencyScore: 0.05,
  popularityScore: 0.10,
};

function loadClickData(): ClickData[] {
  try {
    const raw = localStorage.getItem(CLICK_DATA_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveClickData(data: ClickData[]): void {
  try {
    const trimmed = data.slice(-MAX_CLICK_DATA);
    localStorage.setItem(CLICK_DATA_KEY, JSON.stringify(trimmed));
  } catch { /* ignore */ }
}

function loadProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return {
    preferredLevels: [],
    preferredTypes: [],
    searchHistory: [],
    interactionCounts: {},
  };
}

function saveProfile(profile: UserProfile): void {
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

function cosineSimilarity(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const setB = new Set(b);
  const intersection = a.filter(x => setB.has(x));
  return intersection.length / Math.sqrt(a.length * b.length);
}

function jaccardSimilarity(a: string[], b: string[]): number {
  if (a.length === 0 && b.length === 0) return 0;
  const setA = new Set(a);
  const setB = new Set(b);
  let intersection = 0;
  Array.from(setA).forEach(x => {
    if (setB.has(x)) intersection++;
  });
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

export function extractFeatures(
  query: string,
  entry: CorpusEntry,
  userProfile?: UserProfile
): SearchFeatures {
  const queryTokens = tokenize(query);
  const titleTokens = tokenize(entry.title);
  const titleZhTokens = entry.titleZh ? tokenize(entry.titleZh) : [];
  const contentTokens = tokenize(entry.content);

  const queryTermOverlap = cosineSimilarity(queryTokens, titleTokens);

  let titleMatch = 0;
  for (const qt of queryTokens) {
    for (const tt of titleTokens) {
      if (tt.includes(qt) || qt.includes(tt)) {
        titleMatch += 1;
        break;
      }
    }
    for (const zt of titleZhTokens) {
      if (zt.includes(qt) || qt.includes(zt)) {
        titleMatch += 0.7;
        break;
      }
    }
  }
  titleMatch = queryTokens.length > 0 ? Math.min(titleMatch / queryTokens.length, 1) : 0;

  const contentMatch = jaccardSimilarity(queryTokens, contentTokens.slice(0, 100));

  let levelMatch = 0.5;
  if (userProfile && userProfile.preferredLevels.length > 0) {
    if (userProfile.preferredLevels.includes(entry.level)) {
      levelMatch = 1;
    } else if (entry.level === 'all') {
      levelMatch = 0.7;
    } else {
      levelMatch = 0.2;
    }
  } else if (entry.level !== 'all') {
    levelMatch = 0.6;
  }

  const recencyScore = computeRecencyScore(entry);
  const popularityScore = computePopularityScore(entry.id, userProfile);

  return {
    queryTermOverlap,
    titleMatch,
    contentMatch,
    levelMatch,
    recencyScore,
    popularityScore,
  };
}

function computeRecencyScore(entry: CorpusEntry): number {
  const metadata = entry.metadata as Record<string, unknown>;
  const createdAt = metadata.createdAt as string | undefined;
  if (!createdAt) return 0.5;

  try {
    const entryTime = new Date(createdAt).getTime();
    const now = Date.now();
    const age = now - entryTime;
    return Math.exp(-0.693 * age / DECAY_HALF_LIFE);
  } catch {
    return 0.5;
  }
}

function computePopularityScore(entryId: string, profile?: UserProfile): number {
  if (!profile) return 0.5;
  const count = profile.interactionCounts[entryId] || 0;
  return Math.min(count / 10, 1);
}

export function computeLTRScore(features: SearchFeatures, model: LTRModel): number {
  let score = 0;
  for (const [feature, value] of Object.entries(features)) {
    const weight = model.featureWeights[feature] || 0;
    score += weight * value;
  }
  return score;
}

export function trainModel(clickData: ClickData[]): LTRModel {
  if (clickData.length < 5) {
    return getDefaultModel();
  }

  const featureSums: Record<string, number> = {};
  const featureCounts: Record<string, number> = {};
  const totalWeight = clickData.reduce((sum, d) => sum + 1 + d.dwellTime / 10000, 0);

  for (const [feature] of Object.entries(DEFAULT_WEIGHTS)) {
    featureSums[feature] = 0;
    featureCounts[feature] = 0;
  }

  for (const click of clickData) {
    const weight = 1 + click.dwellTime / 10000;
    for (const [feature] of Object.entries(DEFAULT_WEIGHTS)) {
      const val = (click as unknown as Record<string, number>)[feature] || 0;
      featureSums[feature] += val * weight;
      featureCounts[feature] += weight;
    }
  }

  const learnedWeights: Record<string, number> = {};
  let totalLearned = 0;
  for (const [feature] of Object.entries(DEFAULT_WEIGHTS)) {
    const avg = featureCounts[feature] > 0 ? featureSums[feature] / featureCounts[feature] : 0.5;
    learnedWeights[feature] = avg;
    totalLearned += avg;
  }

  const normalizedWeights: Record<string, number> = {};
  for (const [feature, weight] of Object.entries(learnedWeights)) {
    normalizedWeights[feature] = totalLearned > 0 ? weight / totalLearned : DEFAULT_WEIGHTS[feature];
  }

  for (const feature of Object.keys(DEFAULT_WEIGHTS)) {
    if (!(feature in normalizedWeights)) {
      normalizedWeights[feature] = DEFAULT_WEIGHTS[feature];
    }
  }

  const model: LTRModel = {
    featureWeights: normalizedWeights,
    version: 1,
    trainedAt: Date.now(),
  };

  saveModel(model);
  return model;
}

function getDefaultModel(): LTRModel {
  return {
    featureWeights: { ...DEFAULT_WEIGHTS },
    version: 0,
    trainedAt: 0,
  };
}

function saveModel(model: LTRModel): void {
  try {
    localStorage.setItem(MODEL_KEY, JSON.stringify(model));
  } catch { /* ignore */ }
}

function loadModel(): LTRModel | null {
  try {
    const raw = localStorage.getItem(MODEL_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getPersonalizedModel(userId: string): LTRModel {
  const baseModel = loadModel() || getDefaultModel();
  const profile = loadProfile();

  if (profile.preferredTypes.length === 0 && profile.preferredLevels.length === 0) {
    return baseModel;
  }

  const personalizedWeights = { ...baseModel.featureWeights };

  if (profile.preferredTypes.length > 0) {
    personalizedWeights.contentMatch *= 1.15;
  }

  if (profile.preferredLevels.length > 0) {
    personalizedWeights.levelMatch *= 1.25;
  }

  if (profile.searchHistory.length > 20) {
    personalizedWeights.popularityScore *= 1.10;
  }

  let total = 0;
  for (const w of Object.values(personalizedWeights)) {
    total += w;
  }
  if (total > 0) {
    for (const key of Object.keys(personalizedWeights)) {
      personalizedWeights[key] /= total;
    }
  }

  return {
    featureWeights: personalizedWeights,
    version: baseModel.version,
    trainedAt: baseModel.trainedAt,
  };
}

export function recordClick(
  query: string,
  entryId: string,
  dwellTime: number,
  position: number
): void {
  const data = loadClickData();
  data.push({
    query,
    clickedEntryId: entryId,
    dwellTime,
    position,
    timestamp: Date.now(),
  });
  saveClickData(data);

  const profile = loadProfile();
  profile.interactionCounts[entryId] = (profile.interactionCounts[entryId] || 0) + 1;
  if (!profile.searchHistory.includes(query.toLowerCase().trim())) {
    profile.searchHistory.push(query.toLowerCase().trim());
    if (profile.searchHistory.length > 100) {
      profile.searchHistory = profile.searchHistory.slice(-100);
    }
  }
  saveProfile(profile);

  if (data.length % 50 === 0) {
    trainModel(data);
  }
}

export function updateUserPreferences(
  userId: string,
  updates: Partial<UserProfile>
): void {
  const profile = loadProfile();
  Object.assign(profile, updates);
  saveProfile(profile);
}

export function getUserProfile(): UserProfile {
  return loadProfile();
}

/** 使用已收集的点击反馈重新训练排序模型，供设置/诊断界面显式触发。 */
export function retrainLTRModel(): LTRModel {
  const model = trainModel(loadClickData());
  saveModel(model);
  return model;
}

export function getFeatureImportance(model: LTRModel): Array<{ feature: string; weight: number }> {
  return Object.entries(model.featureWeights)
    .map(([feature, weight]) => ({ feature, weight }))
    .sort((a, b) => b.weight - a.weight);
}

export function resetModel(): void {
  localStorage.removeItem(MODEL_KEY);
  localStorage.removeItem(CLICK_DATA_KEY);
  localStorage.removeItem(PROFILE_KEY);
}
