import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  buildIndex,
  searchIndex,
  persistIndex,
  loadIndex,
  updateIndex,
  removeDocument,
  getIndexStats,
  type InvertedIndex,
} from '../searchIndex';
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
    id: 'doc-1',
    type: 'article',
    title: 'English Grammar Basics',
    titleZh: '英语语法基础',
    content: 'English grammar is the foundation of learning English well.',
    level: 'elementary',
    category: 'grammar',
    tags: ['grammar', 'english'],
    metadata: {},
  },
  {
    id: 'doc-2',
    type: 'vocabulary',
    title: 'Common Words',
    titleZh: '常用单词',
    content: 'Common English words are used every day in conversation.',
    level: 'elementary',
    category: 'vocabulary',
    tags: ['vocabulary', 'common'],
    metadata: {},
  },
  {
    id: 'doc-3',
    type: 'grammar',
    title: 'Past Tense Rules',
    titleZh: '过去时规则',
    content: 'The past tense is formed by adding ed to regular verbs.',
    level: 'junior',
    category: 'tense',
    tags: ['grammar', 'tense'],
    metadata: {},
  },
];

describe('searchIndex', () => {
  let index: InvertedIndex;

  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
    index = buildIndex(mockCorpus);
  });

  describe('buildIndex', () => {
    it('should create an index with correct document count', () => {
      expect(index.totalDocuments).toBe(mockCorpus.length);
    });

    it('should tokenize and store terms', () => {
      expect(index.terms.size).toBeGreaterThan(0);
    });

    it('should track document lengths', () => {
      expect(index.documentLengths.size).toBe(mockCorpus.length);
    });

    it('should calculate average document length', () => {
      expect(index.avgDocLength).toBeGreaterThan(0);
    });

    it('should handle empty corpus', () => {
      const emptyIndex = buildIndex([]);
      expect(emptyIndex.totalDocuments).toBe(0);
      expect(emptyIndex.avgDocLength).toBe(0);
    });
  });

  describe('searchIndex', () => {
    it('should find matching documents', () => {
      const results = searchIndex(index, 'grammar', mockCorpus);
      expect(results.length).toBeGreaterThan(0);
    });

    it('should return results sorted by score', () => {
      const results = searchIndex(index, 'english', mockCorpus);
      for (let i = 1; i < results.length; i++) {
        expect(results[i - 1].score).toBeGreaterThanOrEqual(results[i].score);
      }
    });

    it('should return empty for no-match query', () => {
      const results = searchIndex(index, 'zzznonexistent999', mockCorpus);
      expect(results).toEqual([]);
    });

    it('should return empty for empty query', () => {
      const results = searchIndex(index, '', mockCorpus);
      expect(results).toEqual([]);
    });

    it('should find vocabulary entries', () => {
      const results = searchIndex(index, 'common', mockCorpus);
      expect(results.some(r => r.entry.id === 'doc-2')).toBe(true);
    });
  });

  describe('persistIndex and loadIndex', () => {
    it('should save and restore index', () => {
      persistIndex(index);
      const loaded = loadIndex();
      expect(loaded).not.toBeNull();
      expect(loaded!.totalDocuments).toBe(index.totalDocuments);
    });

    it('should restore terms correctly', () => {
      persistIndex(index);
      const loaded = loadIndex!;
      const restored = loadIndex();
      expect(restored!.terms.size).toBe(index.terms.size);
    });

    it('should return null for expired cache', () => {
      persistIndex(index);
      const stored = JSON.parse(localStorageMock.getItem('linguaread_search_index')!);
      stored.timestamp = Date.now() - 20 * 60 * 1000;
      localStorageMock.setItem('linguaread_search_index', JSON.stringify(stored));
      expect(loadIndex()).toBeNull();
    });

    it('should return null for missing data', () => {
      expect(loadIndex()).toBeNull();
    });
  });

  describe('updateIndex', () => {
    it('should add a new document to the index', () => {
      const newEntry: CorpusEntry = {
        id: 'doc-4',
        type: 'quiz',
        title: 'Quiz Time',
        titleZh: '测验时间',
        content: 'Test your knowledge with this quiz about science.',
        level: 'senior',
        category: 'science',
        tags: ['quiz', 'science'],
        metadata: {},
      };

      updateIndex(index, newEntry);
      expect(index.totalDocuments).toBe(mockCorpus.length + 1);
      expect(index.documentLengths.has('doc-4')).toBe(true);
    });

    it('should make new document searchable', () => {
      const newEntry: CorpusEntry = {
        id: 'doc-5',
        type: 'blog',
        title: 'Learning Tips',
        titleZh: '学习技巧',
        content: 'Here are some tips for effective learning strategies.',
        level: 'all',
        category: 'tips',
        tags: ['learning', 'tips'],
        metadata: {},
      };

      updateIndex(index, newEntry);
      const results = searchIndex(index, 'learning', mockCorpus.concat(newEntry));
      expect(results.some(r => r.entry.id === 'doc-5')).toBe(true);
    });
  });

  describe('removeDocument', () => {
    it('should remove a document from the index', () => {
      removeDocument(index, 'doc-1');
      expect(index.totalDocuments).toBe(mockCorpus.length - 1);
      expect(index.documentLengths.has('doc-1')).toBe(false);
    });

    it('should recalculate average document length', () => {
      const before = index.avgDocLength;
      removeDocument(index, 'doc-1');
      expect(index.avgDocLength).not.toBe(before);
    });
  });

  describe('getIndexStats', () => {
    it('should return correct stats', () => {
      const stats = getIndexStats(index);
      expect(stats.termsCount).toBe(index.terms.size);
      expect(stats.documentsCount).toBe(index.totalDocuments);
      expect(stats.avgDocLength).toBe(index.avgDocLength);
    });
  });
});
