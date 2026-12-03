export interface UserLearningContext {
  userId: string;
  currentLevel: 'beginner' | 'intermediate' | 'advanced';
  focusAreas: string[];
  recentActivity: ActivityEntry[];
  skillScores: Record<string, number>;
  completedModules: string[];
  streakDays: number;
  totalHoursLogged: number;
  preferredDifficulty: number;
}

export interface ActivityEntry {
  id: string;
  type: 'reading' | 'listening' | 'grammar' | 'vocabulary' | 'writing' | 'speaking';
  topic: string;
  score: number;
  duration: number;
  timestamp: number;
  difficulty: number;
}

export interface ContextualResult {
  id: string;
  text: string;
  textZh: string;
  type: string;
  level: string;
  relevanceScore: number;
  contextScore: number;
  combinedScore: number;
  reason: string;
}

const CONTEXT_KEY = 'linguaread_learning_context';
const ACTIVITY_KEY = 'linguaread_recent_activity';

const DEFAULT_CONTEXT: UserLearningContext = {
  userId: 'default',
  currentLevel: 'intermediate',
  focusAreas: ['grammar', 'vocabulary'],
  recentActivity: [],
  skillScores: {
    reading: 0.6,
    listening: 0.5,
    grammar: 0.55,
    vocabulary: 0.5,
    writing: 0.45,
    speaking: 0.4,
  },
  completedModules: [],
  streakDays: 0,
  totalHoursLogged: 0,
  preferredDifficulty: 0.5,
};

function getStoredContext(): UserLearningContext {
  try {
    const raw = localStorage.getItem(CONTEXT_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_CONTEXT;
  } catch {
    return DEFAULT_CONTEXT;
  }
}

function storeContext(context: UserLearningContext): void {
  try {
    localStorage.setItem(CONTEXT_KEY, JSON.stringify(context));
  } catch (error) {
   console.warn('[contextualSearch.ts] Ignored error:', error);
 }
}

function getRecentActivity(): ActivityEntry[] {
  try {
    const raw = localStorage.getItem(ACTIVITY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function storeActivity(activity: ActivityEntry[]): void {
  try {
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activity.slice(0, 100)));
  } catch (error) {
   console.warn('[contextualSearch.ts] Ignored error:', error);
 }
}

export function getUserContext(): UserLearningContext {
  return getStoredContext();
}

export function updateUserContext(updates: Partial<UserLearningContext>): void {
  const context = getStoredContext();
  const newContext = { ...context, ...updates };
  storeContext(newContext);
}

export function recordActivity(
  activity: Omit<ActivityEntry, 'id' | 'timestamp'>
): void {
  const stored = getRecentActivity();
  const newActivity: ActivityEntry = {
    ...activity,
    id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    timestamp: Date.now(),
  };

  const updated = [newActivity, ...stored].slice(0, 100);
  storeActivity(updated);

  const context = getStoredContext();
  context.recentActivity = updated.slice(0, 20);
  storeContext(context);
}

export function getWeakestSkills(): string[] {
  const context = getStoredContext();
  const sorted = Object.entries(context.skillScores)
    .sort(([, a], [, b]) => a - b);
  return sorted.slice(0, 3).map(([skill]) => skill);
}

export function getStrongestSkills(): string[] {
  const context = getStoredContext();
  const sorted = Object.entries(context.skillScores)
    .sort(([, a], [, b]) => b - a);
  return sorted.slice(0, 3).map(([skill]) => skill);
}

export function computeContextualRelevance(
  itemLevel: string,
  itemType: string,
  itemDifficulty: number,
  context?: UserLearningContext
): { contextScore: number; reason: string } {
  const ctx = context || getStoredContext();

  let contextScore = 0;
  const reasons: string[] = [];

  const levelOrder = ['beginner', 'intermediate', 'advanced'];
  const ctxLevelIndex = levelOrder.indexOf(ctx.currentLevel);
  const itemLevelIndex = levelOrder.indexOf(itemLevel);

  const levelDiff = Math.abs(ctxLevelIndex - itemLevelIndex);
  if (levelDiff === 0) {
    contextScore += 0.3;
    reasons.push('matches your level');
  } else if (levelDiff === 1) {
    contextScore += 0.15;
    reasons.push('slightly different level');
  }

  const skillScore = ctx.skillScores[itemType] || 0.5;
  const needScore = 1 - skillScore;
  contextScore += needScore * 0.3;
  if (needScore > 0.5) {
    reasons.push(`needs practice in ${itemType}`);
  }

  const difficultyDiff = Math.abs(itemDifficulty - ctx.preferredDifficulty);
  contextScore += (1 - difficultyDiff) * 0.2;
  if (difficultyDiff < 0.2) {
    reasons.push('good difficulty match');
  }

  if (ctx.focusAreas.includes(itemType)) {
    contextScore += 0.2;
    reasons.push('matches focus area');
  }

  return {
    contextScore: Math.min(1, contextScore),
    reason: reasons.join('; ') || 'general relevance',
  };
}

export function rankByProgress(
  results: ContextualResult[],
  maxResults: number = 20
): ContextualResult[] {
  return results
    .sort((a, b) => b.combinedScore - a.combinedScore)
    .slice(0, maxResults);
}

export function getRecommendedDifficulty(): number {
  const context = getStoredContext();
  const recentScores = context.recentActivity.slice(0, 10).map(a => a.score);

  if (recentScores.length === 0) return 0.5;

  const avgScore = recentScores.reduce((sum, s) => sum + s, 0) / recentScores.length;

  if (avgScore > 0.8) return Math.min(1, context.preferredDifficulty + 0.1);
  if (avgScore < 0.5) return Math.max(0, context.preferredDifficulty - 0.1);
  return context.preferredDifficulty;
}

export function suggestFocusAreas(): string[] {
  const context = getStoredContext();
  const suggestions: string[] = [];

  const weakest = getWeakestSkills();
  for (const skill of weakest) {
    if (context.skillScores[skill] < 0.6) {
      suggestions.push(skill);
    }
  }

  const recentTypes = context.recentActivity.slice(0, 20).map(a => a.type);
  const typeFrequency = new Map<string, number>();
  for (const type of recentTypes) {
    typeFrequency.set(type, (typeFrequency.get(type) || 0) + 1);
  }

  const allTypes = ['reading', 'listening', 'grammar', 'vocabulary', 'writing', 'speaking'];
  for (const type of allTypes) {
    const freq = typeFrequency.get(type) || 0;
    if (freq < 3 && context.skillScores[type] < 0.7) {
      if (!suggestions.includes(type)) {
        suggestions.push(type);
      }
    }
  }

  return suggestions.slice(0, 4);
}

export function computeLearningVelocity(): number {
  const activity = getRecentActivity();
  if (activity.length < 2) return 0;

  const recent = activity.slice(0, 20);
  const firstHalf = recent.slice(0, Math.floor(recent.length / 2));
  const secondHalf = recent.slice(Math.floor(recent.length / 2));

  const avgFirst = firstHalf.reduce((sum, a) => sum + a.score, 0) / firstHalf.length;
  const avgSecond = secondHalf.reduce((sum, a) => sum + a.score, 0) / secondHalf.length;

  return avgSecond - avgFirst;
}

export function getStreakDays(): number {
  const context = getStoredContext();
  return context.streakDays;
}

export function updateStreak(): void {
  const context = getStoredContext();
  const activity = getRecentActivity();

  if (activity.length === 0) return;

  const lastActivity = activity[0];
  const now = Date.now();
  const daysSinceLast = Math.floor((now - lastActivity.timestamp) / (1000 * 60 * 60 * 24));

  if (daysSinceLast <= 1) {
    context.streakDays += daysSinceLast === 1 ? 1 : 0;
  } else {
    context.streakDays = 1;
  }

  storeContext(context);
}

export function getProgressSummary(): {
  level: string;
  overallProgress: number;
  skillBreakdown: Record<string, number>;
  streak: number;
  hoursLogged: number;
  weakestArea: string;
  strongestArea: string;
} {
  const context = getStoredContext();
  const scores = Object.values(context.skillScores);
  const overallProgress = scores.reduce((sum, s) => sum + s, 0) / scores.length;

  const sortedSkills = Object.entries(context.skillScores)
    .sort(([, a], [, b]) => a - b);

  return {
    level: context.currentLevel,
    overallProgress,
    skillBreakdown: { ...context.skillScores },
    streak: context.streakDays,
    hoursLogged: context.totalHoursLogged,
    weakestArea: sortedSkills[0][0],
    strongestArea: sortedSkills[sortedSkills.length - 1][0],
  };
}

export function filterByContext<T extends { level?: string; type?: string; difficulty?: number }>(
  items: T[],
  maxResults: number = 20
): T[] {
  const context = getStoredContext();

  const scored = items.map(item => {
    const levelMatch = item.level === context.currentLevel ? 0.3 : 0.1;
    const typeScore = item.type && context.focusAreas.includes(item.type) ? 0.3 : 0.1;
    const diffScore = item.difficulty !== undefined
      ? (1 - Math.abs(item.difficulty - context.preferredDifficulty)) * 0.2
      : 0.1;

    return {
      item,
      score: levelMatch + typeScore + diffScore,
    };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, maxResults).map(s => s.item);
}
