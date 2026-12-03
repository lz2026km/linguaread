import type { XpAction, XpState, XpProgress } from '../../types';

export const XP_ACTIONS: Record<string, number> = {
  readArticle: 10,
  completeQuiz: 20,
  addWord: 5,
  checkIn: 15,
  perfectQuiz: 50,
  streakBonus: 25,
  studyMinute: 1,
};

export const XP_STORAGE_KEY = 'linguaread_xp';

export const LEVEL_XP_TABLE: number[] = Array.from({ length: 100 }, (_, i) => {
  const level = i + 1;
  return level * 100 + (level - 1) * 50;
});

function getXpState(): XpState {
  try {
    const stored = localStorage.getItem(XP_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
   console.warn('[xp.ts] Ignored error:', error);
 }
  return {
    totalXp: 0,
    level: 1,
    xpInLevel: 0,
    history: [],
  };
}

function saveXpState(state: XpState): void {
  localStorage.setItem(XP_STORAGE_KEY, JSON.stringify(state));
}

export function getLevelForXp(xp: number): number {
  let level = 1;
  let cumulativeXp = 0;
  for (let i = 0; i < LEVEL_XP_TABLE.length; i++) {
    cumulativeXp += LEVEL_XP_TABLE[i];
    if (xp < cumulativeXp) {
      return level;
    }
    level++;
  }
  return LEVEL_XP_TABLE.length;
}

export function getXpForLevel(level: number): number {
  if (level < 1) return 0;
  if (level > LEVEL_XP_TABLE.length) {
    return LEVEL_XP_TABLE[LEVEL_XP_TABLE.length - 1];
  }
  return LEVEL_XP_TABLE[level - 1];
}

export function getXpProgress(xp: number): XpProgress {
  const level = getLevelForXp(xp);
  let cumulativeXpBeforeLevel = 0;
  for (let i = 1; i < level; i++) {
    cumulativeXpBeforeLevel += LEVEL_XP_TABLE[i - 1];
  }
  const xpInLevel = xp - cumulativeXpBeforeLevel;
  const xpToNext = getXpForLevel(level);
  const percentage = Math.min(100, Math.floor((xpInLevel / xpToNext) * 100));

  return {
    level,
    xpInLevel,
    xpToNext,
    percentage,
  };
}

export function addXp(type: string, amount?: number): {
  gained: number;
  levelUp: boolean;
  newLevel: number;
} {
  const state = getXpState();
  const xpGain = amount ?? XP_ACTIONS[type] ?? 0;
  if (xpGain <= 0) {
    return { gained: 0, levelUp: false, newLevel: state.level };
  }

  const oldLevel = state.level;
  const newTotalXp = state.totalXp + xpGain;
  const newLevel = getLevelForXp(newTotalXp);
  const levelUp = newLevel > oldLevel;

  let xpInLevel = newTotalXp;
  let cumulativeXpBeforeLevel = 0;
  for (let i = 1; i < newLevel; i++) {
    cumulativeXpBeforeLevel += LEVEL_XP_TABLE[i - 1];
  }
  xpInLevel = newTotalXp - cumulativeXpBeforeLevel;

  const action: XpAction = {
    type,
    amount: xpGain,
    timestamp: new Date().toISOString(),
  };

  const newState: XpState = {
    totalXp: newTotalXp,
    level: newLevel,
    xpInLevel,
    history: [...state.history, action],
  };

  saveXpState(newState);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('xp-change', {
        detail: { totalXp: newTotalXp, level: newLevel, levelUp, gained: xpGain, type },
      })
    );
  }
  return { gained: xpGain, levelUp, newLevel };
}

export function getTotalXp(): number {
  return getXpState().totalXp;
}

export function getCurrentLevel(): number {
  return getXpState().level;
}

export function getXpHistory(): XpAction[] {
  return getXpState().history;
}

export function getXpHistoryByType(type: string): XpAction[] {
  return getXpState().history.filter((a) => a.type === type);
}

export function getXpHistoryByDateRange(start: string, end: string): XpAction[] {
  const startDate = new Date(start);
  const endDate = new Date(end);
  return getXpState().history.filter((a) => {
    const date = new Date(a.timestamp);
    return date >= startDate && date <= endDate;
  });
}

export function getTodayXp(): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return getXpHistoryByDateRange(
    today.toISOString(),
    tomorrow.toISOString()
  ).reduce((sum, a) => sum + a.amount, 0);
}

export function getWeeklyXp(): number {
  const now = new Date();
  const weekAgo = new Date(now);
  weekAgo.setDate(weekAgo.getDate() - 7);
  return getXpHistoryByDateRange(
    weekAgo.toISOString(),
    now.toISOString()
  ).reduce((sum, a) => sum + a.amount, 0);
}

export function resetXp(): void {
  localStorage.removeItem(XP_STORAGE_KEY);
}

export function getXpBetweenLevels(fromLevel: number, toLevel: number): number {
  let total = 0;
  for (let i = fromLevel; i < toLevel; i++) {
    total += getXpForLevel(i);
  }
  return total;
}

export function getEstimateXpToLevel(targetLevel: number): number {
  const currentXp = getTotalXp();
  const currentLevel = getCurrentLevel();
  if (targetLevel <= currentLevel) return 0;
  const needed = getXpBetweenLevels(currentLevel, targetLevel);
  const progress = getXpProgress(currentXp);
  return needed - progress.xpInLevel;
}
