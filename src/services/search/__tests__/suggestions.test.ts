import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  getSuggestions,
  getPopularSearches,
  getRelatedTerms,
  combineSuggestions,
  clearSuggestionCache,
} from '../suggestions';
import type { CorpusEntry } from '../corpus';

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

const mockCorpus: CorpusEntry[] = [
  {
    id: 's-1',
    type: 'article',
    title: 'Present Perfect Tense',
    titleZh: '现在完成时',
    content: 'The present perfect tense describes actions that started in the past.',
    level: 'elementary',
    category: 'grammar',
    tags: ['grammar', 'tense'],
    metadata: {},
  },
  {
    id: 's-2',
    type: 'vocabulary',
    title: 'Happy Words',
    titleZh: '快乐词汇',
    content: 'Words that express happiness include joyful, cheerful, glad.',
    level: 'elementary',
    category: 'vocabulary',
    tags: ['vocabulary', 'emotions'],
    metadata: {},
  },
  {
    id: 's-3',
    type: 'grammar',
    title: 'English Grammar Guide',
    titleZh: '英语语法指南',
    content: 'A comprehensive guide to English grammar rules.',
    level: 'junior',
    category: 'grammar',
    tags: ['grammar', 'guide'],
    metadata: {},
  },
];

describe('suggestions', () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
    clearSuggestionCache();
  });

  describe('getPopularSearches', () => {
    it('should return default popular searches', () => {
      const popular = getPopularSearches();
      expect(Array.isArray(popular)).toBe(true);
      expect(popular.length).toBeGreaterThan(0);
    });

    it('should return stored popular searches', () => {
      localStorageMock.setItem(
        'linguaread_popular_searches',
        JSON.stringify(['custom query', 'test'])
      );
      const popular = getPopularSearches();
      expect(popular).toContain('custom query');
    });

    it('should handle corrupt localStorage gracefully', () => {
      localStorageMock.setItem('linguaread_popular_searches', 'invalid json');
      const popular = getPopularSearches();
      expect(Array.isArray(popular)).toBe(true);
    });
  });

  describe('getRelatedTerms', () => {
    it('should return related terms for known words', () => {
      const related = getRelatedTerms('happy');
      expect(related.length).toBeGreaterThan(0);
      expect(related).toContain('joyful');
    });

    it('should return related terms for grammar', () => {
      const related = getRelatedTerms('grammar');
      expect(related.length).toBeGreaterThan(0);
    });

    it('should return empty array for unknown words', () => {
      const related = getRelatedTerms('xyzunknown');
      expect(related).toEqual([]);
    });

    it('should limit results to 5', () => {
      const related = getRelatedTerms('good');
      expect(related.length).toBeLessThanOrEqual(5);
    });
  });

  describe('getSuggestions', () => {
    it('should return popular searches for empty query', () => {
      const suggestions = getSuggestions('');
      expect(suggestions.length).toBeGreaterThan(0);
    });

    it('should return corpus-based suggestions with corpus param', () => {
      const suggestions = getSuggestions('present', 8, mockCorpus);
      expect(suggestions.length).toBeGreaterThan(0);
    });

    it('should return related term suggestions', () => {
      const suggestions = getSuggestions('happy', 8, mockCorpus);
      expect(suggestions.length).toBeGreaterThan(0);
    });

    it('should respect limit parameter', () => {
      const suggestions = getSuggestions('grammar', 3, mockCorpus);
      expect(suggestions.length).toBeLessThanOrEqual(3);
    });

    it('should not include the query itself in suggestions', () => {
      const suggestions = getSuggestions('happy', 8, mockCorpus);
      expect(suggestions).not.toContain('happy');
    });

    it('should cache results for repeated queries', () => {
      const first = getSuggestions('grammar', 8, mockCorpus);
      const second = getSuggestions('grammar', 8, mockCorpus);
      expect(first).toEqual(second);
    });
  });

  describe('combineSuggestions', () => {
    it('should return suggestions', () => {
      const suggestions = combineSuggestions('happy', mockCorpus);
      expect(Array.isArray(suggestions)).toBe(true);
    });

    it('should respect limit', () => {
      const suggestions = combineSuggestions('happy', mockCorpus, 3);
      expect(suggestions.length).toBeLessThanOrEqual(3);
    });
  });

  describe('clearSuggestionCache', () => {
    it('should clear the suggestion cache', () => {
      getSuggestions('grammar', 8, mockCorpus);
      clearSuggestionCache();
      const after = getSuggestions('grammar', 8, mockCorpus);
      expect(after).toBeDefined();
    });
  });
});
