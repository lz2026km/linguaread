export interface Skill {
  id: string;
  name: string;
  nameZh: string;
  category: string;
  difficulty: number;
  prerequisites: string[];
}

export interface SkillMastery {
  skillId: string;
  mastery: number;
  attempts: number;
  correctCount: number;
  lastPracticed: number;
  streak: number;
  history: AttemptRecord[];
}

export interface AttemptRecord {
  timestamp: number;
  correct: boolean;
  responseTime: number;
  difficulty: number;
}

export interface AdaptiveState {
  userId: string;
  skillMasteries: Record<string, SkillMastery>;
  learningVelocity: number;
  totalAttempts: number;
  totalCorrect: number;
  sessionStart: number;
  lastActivity: number;
}

export interface QuestionCandidate {
  skillId: string;
  difficulty: number;
  questionType: string;
  expectedTime: number;
  priority: number;
}

const STORAGE_KEY = 'linguaread_adaptive_state';
const MASTERY_THRESHOLD = 0.85;
const GUESS_FACTOR = 0.25;
const SLIPPING_FACTOR = 0.3;
const LEARNING_RATE = 0.1;

function defaultMastery(skillId: string): SkillMastery {
  return {
    skillId,
    mastery: 0.1,
    attempts: 0,
    correctCount: 0,
    lastPracticed: 0,
    streak: 0,
    history: [],
  };
}

function loadState(): AdaptiveState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return {
    userId: 'default',
    skillMasteries: {},
    learningVelocity: 1.0,
    totalAttempts: 0,
    totalCorrect: 0,
    sessionStart: Date.now(),
    lastActivity: Date.now(),
  };
}

function saveState(state: AdaptiveState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch { /* ignore */ }
}

function bayesianKnowledgeTracing(
  mastery: number,
  correct: boolean,
  attempts: number
): number {
  let newMastery = mastery;

  if (correct) {
    newMastery = (mastery * (1 - SLIPPING_FACTOR)) /
      (mastery * (1 - SLIPPING_FACTOR) + (1 - mastery) * GUESS_FACTOR);
  } else {
    newMastery = (mastery * SLIPPING_FACTOR) /
      (mastery * SLIPPING_FACTOR + (1 - mastery) * (1 - GUESS_FACTOR));
  }

  const attemptBonus = Math.min(attempts * 0.01, 0.1);
  newMastery = Math.min(1, newMastery + attemptBonus);

  return Math.max(0.01, Math.min(0.99, newMastery));
}

function estimateDifficulty(mastery: number, velocity: number): number {
  const baseDifficulty = mastery * 10;
  const velocityAdjustment = velocity > 1.2 ? 1 : velocity < 0.8 ? -1 : 0;
  return Math.max(1, Math.min(10, Math.round(baseDifficulty + velocityAdjustment)));
}

function computeLearningVelocity(history: AttemptRecord[]): number {
  if (history.length < 5) return 1.0;

  const recent = history.slice(-10);
  const older = history.slice(-20, -10);

  if (older.length === 0) return 1.0;

  const recentCorrect = recent.filter(h => h.correct).length / recent.length;
  const olderCorrect = older.filter(h => h.correct).length / older.length;

  const recentTime = recent.reduce((sum, h) => sum + h.responseTime, 0) / recent.length;
  const olderTime = older.reduce((sum, h) => sum + h.responseTime, 0) / older.length;

  const accuracyChange = recentCorrect - olderCorrect;
  const speedChange = olderTime > 0 ? (olderTime - recentTime) / olderTime : 0;

  return 1 + accuracyChange * 0.5 + speedChange * 0.3;
}

export function recordAttempt(
  skillId: string,
  correct: boolean,
  responseTime: number,
  difficulty: number
): AdaptiveState {
  const state = loadState();

  if (!state.skillMasteries[skillId]) {
    state.skillMasteries[skillId] = defaultMastery(skillId);
  }

  const mastery = state.skillMasteries[skillId];
  const newMastery = bayesianKnowledgeTracing(mastery.mastery, correct, mastery.attempts);

  const record: AttemptRecord = {
    timestamp: Date.now(),
    correct,
    responseTime,
    difficulty,
  };

  state.skillMasteries[skillId] = {
    ...mastery,
    mastery: newMastery,
    attempts: mastery.attempts + 1,
    correctCount: mastery.correctCount + (correct ? 1 : 0),
    lastPracticed: Date.now(),
    streak: correct ? mastery.streak + 1 : 0,
    history: [...mastery.history.slice(-49), record],
  };

  state.totalAttempts += 1;
  state.totalCorrect += correct ? 1 : 0;
  state.learningVelocity = computeLearningVelocity(
    Object.values(state.skillMasteries).flatMap(m => m.history)
  );
  state.lastActivity = Date.now();

  saveState(state);
  return state;
}

export function getMastery(skillId: string): number {
  const state = loadState();
  return state.skillMasteries[skillId]?.mastery || 0;
}

export function getSkillMastery(skillId: string): SkillMastery {
  const state = loadState();
  return state.skillMasteries[skillId] || defaultMastery(skillId);
}

export function getAdaptiveState(): AdaptiveState {
  return loadState();
}

export function selectNextQuestion(
  availableSkills: Skill[],
  excludedSkillIds: string[] = []
): QuestionCandidate | null {
  const state = loadState();
  const candidates: QuestionCandidate[] = [];

  for (const skill of availableSkills) {
    if (excludedSkillIds.includes(skill.id)) continue;

    const mastery = state.skillMasteries[skill.id]?.mastery || 0;
    const estimatedDiff = estimateDifficulty(mastery, state.learningVelocity);

    let priority = 0;
    if (mastery < MASTERY_THRESHOLD) {
      priority = (1 - mastery) * 100;
      if (mastery < 0.3) priority += 50;
      if (state.skillMasteries[skill.id]?.streak === 0) priority += 20;
    } else {
      priority = 10;
    }

    if (skill.prerequisites.length > 0) {
      const prereqMastery = skill.prerequisites.every(
        pid => (state.skillMasteries[pid]?.mastery || 0) >= 0.6
      );
      if (!prereqMastery) priority *= 0.3;
    }

    candidates.push({
      skillId: skill.id,
      difficulty: Math.max(1, Math.min(10, estimatedDiff)),
      questionType: 'adaptive',
      expectedTime: 30000,
      priority,
    });
  }

  candidates.sort((a, b) => b.priority - a.priority);

  if (candidates.length === 0) return null;

  const topCandidates = candidates.slice(0, Math.min(3, candidates.length));
  return topCandidates[Math.floor(Math.random() * topCandidates.length)];
}

export function getMasteryReport(): {
  overallMastery: number;
  skillsByMastery: Array<{ skillId: string; mastery: number; level: string }>;
  recommendations: string[];
  learningVelocity: number;
  totalAttempts: number;
  accuracy: number;
} {
  const state = loadState();
  const masteries = Object.values(state.skillMasteries);

  const overallMastery = masteries.length > 0
    ? masteries.reduce((sum, m) => sum + m.mastery, 0) / masteries.length
    : 0;

  const skillsByMastery = masteries.map(m => {
    let level: string;
    if (m.mastery >= 0.9) level = 'Mastered';
    else if (m.mastery >= 0.7) level = 'Proficient';
    else if (m.mastery >= 0.5) level = 'Developing';
    else if (m.mastery >= 0.3) level = 'Beginning';
    else level = 'Novice';

    return { skillId: m.skillId, mastery: m.mastery, level };
  }).sort((a, b) => a.mastery - b.mastery);

  const recommendations: string[] = [];
  const weakSkills = skillsByMastery.filter(s => s.mastery < 0.5);
  if (weakSkills.length > 0) {
    recommendations.push(`Focus on: ${weakSkills.slice(0, 3).map(s => s.skillId).join(', ')}`);
  }

  const stalledSkills = masteries.filter(m =>
    m.history.length > 5 &&
    m.history.slice(-5).every(h => !h.correct)
  );
  if (stalledSkills.length > 0) {
    recommendations.push('You may need to review fundamentals for some skills');
  }

  if (state.learningVelocity > 1.2) {
    recommendations.push('You\'re learning quickly! Consider more challenging material.');
  } else if (state.learningVelocity < 0.8) {
    recommendations.push('Take your time and review previous material.');
  }

  const accuracy = state.totalAttempts > 0
    ? state.totalCorrect / state.totalAttempts
    : 0;

  return {
    overallMastery,
    skillsByMastery,
    recommendations,
    learningVelocity: state.learningVelocity,
    totalAttempts: state.totalAttempts,
    accuracy,
  };
}

export function resetAdaptiveState(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getMasteredSkills(): string[] {
  const state = loadState();
  return Object.entries(state.skillMasteries)
    .filter(([_, m]) => m.mastery >= MASTERY_THRESHOLD)
    .map(([id]) => id);
}

export function getStrugglingSkills(): string[] {
  const state = loadState();
  return Object.entries(state.skillMasteries)
    .filter(([_, m]) => m.mastery < 0.4 && m.attempts > 3)
    .map(([id]) => id);
}
