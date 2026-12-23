import { describe, expect, it } from 'vitest';
import {
  buildArticleShards,
  buildCourseShards,
  buildExamShards,
  planShards,
  toCourseIndex,
  toExamIndex,
} from '../shardedCorpusPlugin';
import type { Article, Course, CourseUnit } from '../../types';
import type { ExamPaper } from '../../data/exams';

function article(id: string, padding = 10): Article {
  return {
    id,
    title: `Title ${id}`,
    titleZh: `标题 ${id}`,
    contentEn: 'x'.repeat(padding),
    contentZh: '中文正文',
    level: 'elementary',
    category: 'essay',
    author: 'tester',
    wordCount: padding,
    difficulty: 1,
    createdAt: '2024-01-01',
  };
}

function unit(id: string, titleZh: string, content: string, wordCount: number): CourseUnit {
  return { id, title: `Unit ${id}`, titleZh, contentEn: content, contentZh: `译文 ${id}`, wordCount };
}

function course(id: string, units: CourseUnit[]): Course {
  return {
    id,
    title: `Course ${id}`,
    titleZh: `课程 ${id}`,
    level: 'elementary',
    grade: 'Grade 1',
    publisher: 'Test Press',
    coverColor: 'from-x to-y',
    description: `desc ${id}`,
    units,
  };
}

function examPaper(id: string, questionCount = 2, duration?: number): ExamPaper {
  return {
    id,
    title: `Paper ${id}`,
    titleZh: `试卷 ${id}`,
    level: 'elementary',
    levelName: '小学',
    duration,
    questions: Array.from({ length: questionCount }, (_, index) => ({
      id: `${id}-q${index}`,
      question: `Question body ${id} ${index}?`,
      questionZh: `题目正文 ${id} ${index}`,
      options: ['A', 'B', 'C', 'D'],
      correctAnswer: 0,
      explanation: `Because ${id} ${index}`,
    })),
  };
}

describe('planShards', () => {
  const entries = Array.from({ length: 20 }, (_, index) => ({
    key: `k${String(index).padStart(2, '0')}`,
    size: 10 + index,
  }));

  it('maps every key exactly once to an in-range shard', () => {
    const { manifest, shardCount } = planShards(entries, 5);
    expect(shardCount).toBe(5);
    expect(Object.keys(manifest)).toHaveLength(entries.length);
    expect(new Set(Object.keys(manifest))).toEqual(new Set(entries.map((entry) => entry.key)));
    for (const shard of Object.values(manifest)) {
      expect(Number.isInteger(shard)).toBe(true);
      expect(shard).toBeGreaterThanOrEqual(0);
      expect(shard).toBeLessThan(shardCount);
    }
  });

  it('is stable regardless of input order and lists keys sorted', () => {
    const forward = planShards(entries, 5);
    const backward = planShards([...entries].reverse(), 5);
    expect(backward.manifest).toEqual(forward.manifest);
    expect(Object.keys(backward.manifest)).toEqual(entries.map((entry) => entry.key).sort());
  });

  it('balances equal-size entries within one item per shard', () => {
    const equal = Array.from({ length: 20 }, (_, index) => ({ key: `e${index}`, size: 1 }));
    const { manifest } = planShards(equal, 5);
    const counts = new Array(5).fill(0);
    for (const shard of Object.values(manifest)) counts[shard] += 1;
    expect(counts).toEqual([4, 4, 4, 4, 4]);
  });

  it('balances mixed sizes within the largest single entry', () => {
    const mixed = [
      { key: 'k0', size: 100 },
      { key: 'k1', size: 80 },
      { key: 'k2', size: 60 },
      { key: 'k3', size: 40 },
      { key: 'k4', size: 20 },
      { key: 'k5', size: 10 },
    ];
    const { manifest } = planShards(mixed, 2);
    const totals = [0, 0];
    for (const entry of mixed) totals[manifest[entry.key]] += entry.size;
    expect(Math.max(...totals) - Math.min(...totals)).toBeLessThanOrEqual(100);
  });

  it('never creates more shards than entries', () => {
    const { manifest, shardCount } = planShards(
      [
        { key: 'a', size: 1 },
        { key: 'b', size: 1 },
        { key: 'c', size: 1 },
      ],
      64,
    );
    expect(shardCount).toBe(3);
    expect(Object.values(manifest).sort()).toEqual([0, 1, 2]);
  });

  it('handles an empty corpus', () => {
    expect(planShards([], 8)).toEqual({ manifest: {}, shardCount: 0 });
  });

  it('rejects duplicate keys', () => {
    expect(() =>
      planShards(
        [
          { key: 'a', size: 1 },
          { key: 'a', size: 2 },
        ],
        2,
      ),
    ).toThrow(/duplicate shard key/);
  });
});

describe('buildArticleShards', () => {
  it('places every article exactly once and keeps shard order stable by id', () => {
    const articles = [article('a-3', 30), article('a-1', 10), article('a-2', 20), article('a-4', 40)];
    const plan = buildArticleShards(articles, 2);

    expect(plan.shards).toHaveLength(2);
    expect(plan.shards.flat().map((entry) => entry.id).sort()).toEqual(['a-1', 'a-2', 'a-3', 'a-4']);
    plan.shards.forEach((shard, shardIndex) => {
      const ids = shard.map((entry) => entry.id);
      expect(ids).toEqual([...ids].sort());
      for (const entry of shard) expect(plan.manifest[entry.id]).toBe(shardIndex);
    });
  });

  it('caps the default 64 shards at the article count', () => {
    const plan = buildArticleShards([article('a'), article('b')]);
    expect(plan.shards).toHaveLength(2);
  });
});

describe('buildCourseShards', () => {
  it('gives every course its own shard', () => {
    const courses = [course('c-b', []), course('c-a', []), course('c-c', [])];
    const plan = buildCourseShards(courses);
    expect(plan.shards).toHaveLength(3);
    expect(plan.shards.map((shard) => shard.length)).toEqual([1, 1, 1]);
    expect(plan.shards.flat().map((entry) => entry.id).sort()).toEqual(['c-a', 'c-b', 'c-c']);
    expect(Object.values(plan.manifest).sort()).toEqual([0, 1, 2]);
  });
});

describe('toCourseIndex', () => {
  const units = [
    unit('u1', '第一课', 'A long English body that must never leak into the index. '.repeat(40), 100),
    unit('u2', '第二课', 'Another long English body. '.repeat(40), 50),
  ];

  it('keeps exactly the list-page metadata and no unit bodies', () => {
    const [entry] = toCourseIndex([course('c-1', units)]);
    expect(entry).toEqual({
      id: 'c-1',
      title: 'Course c-1',
      titleZh: '课程 c-1',
      level: 'elementary',
      grade: 'Grade 1',
      publisher: 'Test Press',
      coverColor: 'from-x to-y',
      description: 'desc c-1',
      unitCount: 2,
      totalWordCount: 150,
      unitTitles: { u1: '第一课', u2: '第二课' },
    });
    expect(Object.keys(entry).sort()).toEqual(
      [
        'id',
        'title',
        'titleZh',
        'level',
        'grade',
        'publisher',
        'coverColor',
        'description',
        'unitCount',
        'totalWordCount',
        'unitTitles',
      ].sort(),
    );
    const serialized = JSON.stringify(entry);
    expect(serialized).not.toContain('long English body');
    expect(serialized).not.toContain('contentEn');
    expect(serialized).not.toContain('contentZh');
  });

  it('preserves source order and handles empty courses', () => {
    const index = toCourseIndex([course('c-b', []), course('c-a', [])]);
    expect(index.map((entry) => entry.id)).toEqual(['c-b', 'c-a']);
    expect(index[0]).toMatchObject({ unitCount: 0, totalWordCount: 0, unitTitles: {} });
  });
});

describe('buildExamShards', () => {
  it('places every paper exactly once and keeps shard order stable by id', () => {
    const exams = [examPaper('x-3', 3), examPaper('x-1', 1), examPaper('x-2', 2), examPaper('x-4', 4)];
    const plan = buildExamShards(exams, 2);

    expect(plan.shards).toHaveLength(2);
    expect(plan.shards.flat().map((entry) => entry.id).sort()).toEqual(['x-1', 'x-2', 'x-3', 'x-4']);
    plan.shards.forEach((shard, shardIndex) => {
      const ids = shard.map((entry) => entry.id);
      expect(ids).toEqual([...ids].sort());
      for (const entry of shard) expect(plan.manifest[entry.id]).toBe(shardIndex);
    });
  });

  it('caps the default 64 shards at the paper count', () => {
    const plan = buildExamShards([examPaper('a'), examPaper('b')]);
    expect(plan.shards).toHaveLength(2);
  });

  it('maps each id once across the full 64-shard plan', () => {
    const exams = Array.from({ length: 130 }, (_, index) => examPaper(`p-${String(index).padStart(3, '0')}`));
    const plan = buildExamShards(exams);
    expect(plan.shards).toHaveLength(64);
    const mapped = Object.keys(plan.manifest);
    expect(mapped).toHaveLength(exams.length);
    expect(new Set(mapped)).toEqual(new Set(exams.map((entry) => entry.id)));
    expect(plan.shards.flat()).toHaveLength(exams.length);
  });
});

describe('toExamIndex', () => {
  it('keeps exactly the list metadata and no question bodies', () => {
    const [entry] = toExamIndex([examPaper('p-1', 3, 45)]);
    expect(entry).toEqual({
      id: 'p-1',
      title: 'Paper p-1',
      titleZh: '试卷 p-1',
      level: 'elementary',
      levelName: '小学',
      duration: 45,
      questionCount: 3,
    });
    expect(Object.keys(entry).sort()).toEqual(
      ['duration', 'id', 'level', 'levelName', 'questionCount', 'title', 'titleZh'].sort(),
    );
    const serialized = JSON.stringify(entry);
    expect(serialized).not.toContain('Question body');
    expect(serialized).not.toContain('questions');
    expect(serialized).not.toContain('options');
    expect(serialized).not.toContain('explanation');
  });

  it('preserves source order and omits a missing duration from the serialized row', () => {
    const index = toExamIndex([examPaper('b', 1), examPaper('a', 2)]);
    expect(index.map((entry) => entry.id)).toEqual(['b', 'a']);
    expect(index[0].duration).toBeUndefined();
    expect(JSON.parse(JSON.stringify(index[0]))).not.toHaveProperty('duration');
    expect(index.map((entry) => entry.questionCount)).toEqual([1, 2]);
  });
});
