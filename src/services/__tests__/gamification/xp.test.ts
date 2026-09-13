import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  getLevelForXp,
  getXpForLevel,
  getXpProgress,
  addXp,
  getTotalXp,
  getCurrentLevel,
  getXpHistory,
  resetXp,
  getXpBetweenLevels,
  getEstimateXpToLevel,
  XP_ACTIONS,
} from '../../gamification/xp';

const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => { store[key] = value; }),
    removeItem: vi.fn((key: string) => { delete store[key]; }),
    clear: vi.fn(() => { store = {}; }),
  };
})();

Object.defineProperty(globalThis, 'localStorage', { value: localStorageMock });

describe('xp', () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
    resetXp();
  });

  describe('getLevelForXp', () => {
    it('should return level 1 for 0 xp', () => {
      expect(getLevelForXp(0)).toBe(1);
    });

    it('should return level 1 for low xp', () => {
      expect(getLevelForXp(50)).toBe(1);
    });

    it('should return higher levels for more xp', () => {
      expect(getLevelForXp(200)).toBeGreaterThan(1);
    });
  });

  describe('getXpForLevel', () => {
    it('should return xp needed for level 1', () => {
      expect(getXpForLevel(1)).toBeGreaterThan(0);
    });

    it('should return 0 for level 0', () => {
      expect(getXpForLevel(0)).toBe(0);
    });

    it('should increase for higher levels', () => {
      const level1 = getXpForLevel(1);
      const level5 = getXpForLevel(5);
      expect(level5).toBeGreaterThanOrEqual(level1);
    });
  });

  describe('getXpProgress', () => {
    it('should return progress for 0 xp', () => {
      const progress = getXpProgress(0);
      expect(progress.level).toBe(1);
      expect(progress.xpInLevel).toBe(0);
    });

    it('should calculate correct percentage', () => {
      const progress = getXpProgress(0);
      expect(progress.percentage).toBe(0);
    });

    it('should return xpToNext', () => {
      const progress = getXpProgress(0);
      expect(progress.xpToNext).toBeGreaterThan(0);
    });
  });

  describe('addXp', () => {
    it('should add xp and return gained amount', () => {
      const result = addXp('readArticle');
      expect(result.gained).toBe(XP_ACTIONS.readArticle);
    });

    it('should update total xp', () => {
      addXp('readArticle');
      expect(getTotalXp()).toBe(XP_ACTIONS.readArticle);
    });

    it('should detect level up', () => {
      const result = addXp('perfectQuiz', 5000);
      expect(result.levelUp).toBe(true);
    });

    it('should record in history', () => {
      addXp('readArticle');
      const history = getXpHistory();
      expect(history).toHaveLength(1);
      expect(history[0].type).toBe('readArticle');
    });

    it('should return 0 for unknown action', () => {
      const result = addXp('unknownAction');
      expect(result.gained).toBe(0);
    });
  });

  describe('getTotalXp', () => {
    it('should return 0 initially', () => {
      expect(getTotalXp()).toBe(0);
    });
  });

  describe('getCurrentLevel', () => {
    it('should return 1 initially', () => {
      expect(getCurrentLevel()).toBe(1);
    });
  });

  describe('resetXp', () => {
    it('should reset all xp', () => {
      addXp('readArticle');
      resetXp();
      expect(getTotalXp()).toBe(0);
    });
  });

  describe('getXpBetweenLevels', () => {
    it('should return 0 for same level', () => {
      expect(getXpBetweenLevels(1, 1)).toBe(0);
    });

    it('should return positive for level gap', () => {
      expect(getXpBetweenLevels(1, 5)).toBeGreaterThan(0);
    });
  });

  describe('getEstimateXpToLevel', () => {
    it('should return 0 for current level', () => {
      expect(getEstimateXpToLevel(1)).toBe(0);
    });

    it('should return positive for higher level', () => {
      expect(getEstimateXpToLevel(10)).toBeGreaterThan(0);
    });
  });
});
