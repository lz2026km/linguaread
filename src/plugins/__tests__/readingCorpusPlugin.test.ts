import { describe, expect, it } from 'vitest';
import { toReadingIndex } from '../readingCorpusPlugin';
import type { ReadingComprehension } from '../../data/reading/readingComprehensions';

const fixture = (id: string, questions: number): ReadingComprehension =>
  ({
    id,
    title: `Title ${id}`,
    titleZh: `标题 ${id}`,
    level: 'elementary',
    category: 'daily',
    categoryZh: '日常',
    passage: 'A long passage body that must never leak into the list index. '.repeat(40),
    passageZh: '不应进入索引的正文。',
    wordCount: 320,
    estimatedMinutes: 6,
    questions: Array.from({ length: questions }, (_, i) => ({ id: `q${i}` })),
    fillInBlanks: [{ id: 'fb1', sentence: 'hidden' }],
    matchPairs: [{ id: 'm1', left: 'a', right: 'b' }],
    vocabulary: [{ word: 'hidden', meaning: '隐藏', meaningZh: '隐藏' }],
  }) as unknown as ReadingComprehension;

describe('reading corpus index', () => {
  it('projects only list metadata for every passage', () => {
    const passages = [fixture('rc-e001', 3), fixture('rc-e002', 4)];
    const index = toReadingIndex(passages);
    expect(index).toHaveLength(2);
    expect(index[0]).toEqual({
      id: 'rc-e001',
      title: 'Title rc-e001',
      titleZh: '标题 rc-e001',
      level: 'elementary',
      category: 'daily',
      categoryZh: '日常',
      wordCount: 320,
      estimatedMinutes: 6,
      questionCount: 3,
    });
    expect(index[1].questionCount).toBe(4);
    for (const entry of index) {
      const serialized = JSON.stringify(entry);
      expect(serialized).not.toContain('long passage body');
      expect(serialized).not.toContain('fillInBlanks');
      expect(serialized).not.toContain('matchPairs');
      expect(serialized).not.toContain('vocabulary');
      expect(Object.keys(entry).sort()).toEqual(
        ['category', 'categoryZh', 'estimatedMinutes', 'id', 'level', 'questionCount', 'title', 'titleZh', 'wordCount'].sort()
      );
    }
  });

  it('keeps ids unique and stable in source order', () => {
    const passages = [fixture('a-1', 1), fixture('a-2', 2), fixture('a-3', 0)];
    const index = toReadingIndex(passages);
    expect(index.map((entry) => entry.id)).toEqual(['a-1', 'a-2', 'a-3']);
    expect(new Set(index.map((entry) => entry.id)).size).toBe(3);
    expect(index[2].questionCount).toBe(0);
  });
});
