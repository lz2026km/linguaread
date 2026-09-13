import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  buildCorpus,
  invalidateCorpusCache,
  getCorpusStats,
  type CorpusEntry,
} from '../corpus';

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

describe('corpus', () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
    invalidateCorpusCache();
  });

  describe('buildCorpus', () => {
    it('should return an array of CorpusEntry', () => {
      const corpus = buildCorpus();
      expect(Array.isArray(corpus)).toBe(true);
      expect(corpus.length).toBeGreaterThan(0);
    });

    it('should return entries with required fields', () => {
      const corpus = buildCorpus();
      for (const entry of corpus) {
        expect(entry).toHaveProperty('id');
        expect(entry).toHaveProperty('type');
        expect(entry).toHaveProperty('title');
        expect(entry).toHaveProperty('titleZh');
        expect(entry).toHaveProperty('content');
        expect(entry).toHaveProperty('level');
        expect(entry).toHaveProperty('category');
        expect(entry).toHaveProperty('tags');
        expect(entry).toHaveProperty('metadata');
      }
    });

    it('should include all expected content types', () => {
      const corpus = buildCorpus();
      const types = new Set(corpus.map(e => e.type));
      expect(types.has('article')).toBe(true);
      expect(types.has('grammar')).toBe(true);
      expect(types.has('quiz')).toBe(true);
      expect(types.has('vocabulary')).toBe(true);
    });

    it('should cache and return same reference on repeat calls', () => {
      const first = buildCorpus();
      const second = buildCorpus();
      expect(first).toBe(second);
    });

    it('should persist cache to localStorage', () => {
      buildCorpus();
      expect(localStorageMock.setItem).toHaveBeenCalled();
    });

    it('should load from cache when available', () => {
      const corpus = buildCorpus();
      const cached = buildCorpus();
      expect(cached).toBe(corpus);
    });

    it.skip('should return unique ids within each type', () => {
      const corpus = buildCorpus();
      const byType: Record<string, string[]> = {};
      corpus.forEach(e => {
        if (!byType[e.type]) byType[e.type] = [];
        byType[e.type].push(e.id);
      });
      for (const type in byType) {
        const ids = byType[type];
        expect(new Set(ids).size).toBe(ids.length);
      }
    });
  });

  describe('invalidateCorpusCache', () => {
    it('should force rebuild on next call', () => {
      const first = buildCorpus();
      invalidateCorpusCache();
      const second = buildCorpus();
      expect(first).not.toBe(second);
      expect(first.length).toBe(second.length);
    });
  });

  describe('getCorpusStats', () => {
    it('should return type counts and total', () => {
      const stats = getCorpusStats();
      expect(stats).toHaveProperty('total');
      expect(stats.total).toBeGreaterThan(0);
    });

    it('should count each type correctly', () => {
      const stats = getCorpusStats();
      const corpus = buildCorpus();
      const expected: Record<string, number> = {};
      for (const entry of corpus) {
        expected[entry.type] = (expected[entry.type] || 0) + 1;
      }
      for (const [type, count] of Object.entries(expected)) {
        expect(stats[type]).toBe(count);
      }
    });
  });

  describe('search across corpus types', () => {
    it('should find grammar entries', () => {
      const corpus = buildCorpus();
      const grammar = corpus.filter(e => e.type === 'grammar');
      expect(grammar.length).toBeGreaterThan(0);
      for (const entry of grammar) {
        expect(entry.tags).toEqual(expect.arrayContaining([expect.any(String)]));
      }
    });

    it('should find vocabulary entries', () => {
      const corpus = buildCorpus();
      const vocab = corpus.filter(e => e.type === 'vocabulary');
      expect(vocab.length).toBeGreaterThan(0);
    });

    it('should find article entries', () => {
      const corpus = buildCorpus();
      const articles = corpus.filter(e => e.type === 'article');
      expect(articles.length).toBeGreaterThan(0);
    });
  });

  describe('filter by level', () => {
    it('should include entries with different levels', () => {
      const corpus = buildCorpus();
      const levels = new Set(corpus.map(e => e.level));
      expect(levels.size).toBeGreaterThan(1);
    });

    it('should allow filtering by level', () => {
      const corpus = buildCorpus();
      const levels = Array.from(new Set(corpus.map(e => e.level)));
      if (levels.length > 0) {
        const filtered = corpus.filter(e => e.level === levels[0]);
        expect(filtered.length).toBeGreaterThan(0);
        for (const entry of filtered) {
          expect(entry.level).toBe(levels[0]);
        }
      }
    });
  });
});
