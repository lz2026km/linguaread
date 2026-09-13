import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  trackSearch,
  trackSearchDuration,
  getTopQueries,
  getNoResultQueries,
  getSearchTrends,
  getAverageClickPosition,
  getCTR,
  getSearchVolume,
  getAverageResultsPerQuery,
  getPeakSearchHour,
  getSearchAnalyticsSummary,
  clearAnalytics,
} from '../searchAnalytics';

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

describe('searchAnalytics', () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
    clearAnalytics();
  });

  describe('trackSearch', () => {
    it('should record a search event', () => {
      trackSearch('grammar', 5);
      expect(getSearchVolume()).toBe(1);
    });

    it('should record clicked result', () => {
      trackSearch('grammar', 5, { id: 'doc-1', position: 2 });
      expect(getSearchVolume()).toBe(1);
    });

    it('should normalize query to lowercase', () => {
      trackSearch('Grammar', 3);
      trackSearch('grammar', 2);
      const top = getTopQueries(5);
      expect(top[0].query).toBe('grammar');
      expect(top[0].count).toBe(2);
    });

    it('should trim whitespace from query', () => {
      trackSearch('  hello  ', 1);
      const top = getTopQueries(5);
      expect(top[0].query).toBe('hello');
    });
  });

  describe('trackSearchDuration', () => {
    it('should update duration on last event', () => {
      trackSearch('grammar', 5);
      trackSearchDuration('grammar', 250);
      expect(getSearchVolume()).toBe(1);
    });
  });

  describe('getTopQueries', () => {
    it('should return top queries sorted by count', () => {
      trackSearch('grammar', 5);
      trackSearch('grammar', 3);
      trackSearch('vocabulary', 2);
      const top = getTopQueries(5);
      expect(top[0].query).toBe('grammar');
      expect(top[0].count).toBe(2);
    });

    it('should respect limit', () => {
      trackSearch('a', 1);
      trackSearch('b', 1);
      trackSearch('c', 1);
      const top = getTopQueries(2);
      expect(top.length).toBe(2);
    });

    it('should return empty for no data', () => {
      expect(getTopQueries()).toEqual([]);
    });
  });

  describe('getNoResultQueries', () => {
    it('should return queries with zero results', () => {
      trackSearch('nonexistent', 0);
      trackSearch('grammar', 5);
      const noResults = getNoResultQueries();
      expect(noResults).toContain('nonexistent');
      expect(noResults).not.toContain('grammar');
    });
  });

  describe('getSearchTrends', () => {
    it('should return daily trends', () => {
      trackSearch('grammar', 3);
      const trends = getSearchTrends(7);
      expect(trends.length).toBe(7);
      expect(trends[0]).toHaveProperty('date');
      expect(trends[0]).toHaveProperty('count');
    });
  });

  describe('getAverageClickPosition', () => {
    it('should calculate average click position', () => {
      trackSearch('test', 5, { id: 'a', position: 1 });
      trackSearch('test', 5, { id: 'b', position: 3 });
      const avg = getAverageClickPosition();
      expect(avg).toBe(2);
    });

    it('should return 0 for no clicks', () => {
      expect(getAverageClickPosition()).toBe(0);
    });
  });

  describe('getCTR', () => {
    it('should calculate click-through rate', () => {
      trackSearch('a', 5, { id: 'a', position: 1 });
      trackSearch('b', 3);
      const ctr = getCTR();
      expect(ctr).toBe(0.5);
    });

    it('should return 0 for no events', () => {
      expect(getCTR()).toBe(0);
    });
  });

  describe('getSearchVolume', () => {
    it('should return total search count', () => {
      trackSearch('a', 1);
      trackSearch('b', 2);
      trackSearch('c', 3);
      expect(getSearchVolume()).toBe(3);
    });
  });

  describe('getAverageResultsPerQuery', () => {
    it('should calculate average results', () => {
      trackSearch('a', 4);
      trackSearch('b', 6);
      expect(getAverageResultsPerQuery()).toBe(5);
    });

    it('should return 0 for no events', () => {
      expect(getAverageResultsPerQuery()).toBe(0);
    });
  });

  describe('getPeakSearchHour', () => {
    it('should return a valid hour', () => {
      trackSearch('test', 1);
      const hour = getPeakSearchHour();
      expect(hour).toBeGreaterThanOrEqual(0);
      expect(hour).toBeLessThanOrEqual(23);
    });
  });

  describe('getSearchAnalyticsSummary', () => {
    it('should return complete summary', () => {
      trackSearch('grammar', 5, { id: 'a', position: 1 });
      const summary = getSearchAnalyticsSummary();
      expect(summary).toHaveProperty('totalSearches');
      expect(summary).toHaveProperty('uniqueQueries');
      expect(summary).toHaveProperty('topQueries');
      expect(summary).toHaveProperty('noResultQueries');
      expect(summary).toHaveProperty('averageClickPosition');
      expect(summary).toHaveProperty('ctr');
      expect(summary).toHaveProperty('trends');
      expect(summary.totalSearches).toBe(1);
    });
  });

  describe('clearAnalytics', () => {
    it('should remove all events', () => {
      trackSearch('test', 1);
      expect(getSearchVolume()).toBe(1);
      clearAnalytics();
      expect(getSearchVolume()).toBe(0);
    });
  });
});
