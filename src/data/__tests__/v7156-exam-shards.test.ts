import { describe, expect, it } from 'vitest';
import {
  EXAM_SHARD_COUNT,
  buildExamShards,
  toExamIndex,
} from '../../plugins/shardedCorpusPlugin';
import { createShardCorpus } from '../shardCorpus';
import type { ExamPaper } from '../exams';

function exam(id: string, questionCount = 2, duration?: number): ExamPaper {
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

describe('v7.1.56 exam shard plan', () => {
  it('defaults to 64 shards with every paper mapped exactly once', () => {
    expect(EXAM_SHARD_COUNT).toBe(64);
    const exams = Array.from({ length: 200 }, (_, index) =>
      exam(`p-${String(index).padStart(3, '0')}`, (index % 5) + 1),
    );
    const plan = buildExamShards(exams);

    expect(plan.shards).toHaveLength(64);
    const seen = new Set<string>();
    for (const shard of plan.shards) {
      for (const paper of shard) {
        expect(seen.has(paper.id)).toBe(false);
        seen.add(paper.id);
      }
    }
    expect(seen.size).toBe(exams.length);
    expect(Object.keys(plan.manifest)).toHaveLength(exams.length);
  });

  it('balances shard bytes within the largest single paper', () => {
    const exams = Array.from({ length: 200 }, (_, index) =>
      exam(`p-${String(index).padStart(3, '0')}`, (index % 5) + 1),
    );
    const plan = buildExamShards(exams);
    const shardBytes = plan.shards.map((shard) =>
      shard.reduce((sum, paper) => sum + JSON.stringify(paper).length, 0),
    );
    const largestPaper = Math.max(...exams.map((paper) => JSON.stringify(paper).length));

    expect(Math.max(...shardBytes) - Math.min(...shardBytes)).toBeLessThanOrEqual(largestPaper);
  });
});

describe('v7.1.56 exam index', () => {
  it('carries list metadata only, never question bodies', () => {
    const index = toExamIndex([exam('e-1', 3, 40), exam('e-2', 1)]);

    expect(index.map((row) => row.id)).toEqual(['e-1', 'e-2']);
    expect(index.map((row) => row.questionCount)).toEqual([3, 1]);
    expect(index[0].duration).toBe(40);
    expect(index[1].duration).toBeUndefined();

    for (const row of index) {
      expect(Object.keys(row).sort()).toEqual(
        ['duration', 'id', 'level', 'levelName', 'questionCount', 'title', 'titleZh'].sort(),
      );
      const serialized = JSON.stringify(row);
      expect(serialized).not.toContain('questions');
      expect(serialized).not.toContain('options');
      expect(serialized).not.toContain('explanation');
      expect(serialized).not.toContain('Question body');
    }
  });
});

describe('v7.1.56 exam shard loading', () => {
  it('resolves a paper by id and loads each shard exactly once', async () => {
    const exams = Array.from({ length: 20 }, (_, index) =>
      exam(`s-${String(index).padStart(2, '0')}`, (index % 4) + 1),
    );
    const plan = buildExamShards(exams, 4);
    const calls = new Map<number, number>();
    const loaders: Record<number, () => Promise<readonly ExamPaper[]>> = {};
    plan.shards.forEach((shardItems, shard) => {
      loaders[shard] = () => {
        calls.set(shard, (calls.get(shard) ?? 0) + 1);
        return Promise.resolve(shardItems);
      };
    });
    const corpus = createShardCorpus<string, ExamPaper>(
      plan.manifest,
      loaders,
      (paper) => paper.id,
    );

    const target = exams[7];
    const shard = plan.manifest[target.id];
    await expect(corpus.load(target.id)).resolves.toEqual(target);
    expect(calls.get(shard)).toBe(1);

    // Another paper in the same shard reuses the memoised shard promise.
    const sibling = plan.shards[shard].find((paper) => paper.id !== target.id);
    expect(sibling).toBeDefined();
    if (sibling) await corpus.load(sibling.id);
    expect(calls.get(shard)).toBe(1);

    // Unknown ids never touch a loader.
    await expect(corpus.load('not-a-paper')).resolves.toBeUndefined();
    expect(calls.size).toBe(1);

    await expect(corpus.loadShard(999)).rejects.toThrow(/no loader registered/);
  });

  it('retries a failed shard instead of caching the rejection', async () => {
    let attempts = 0;
    const paper = exam('r-1');
    const corpus = createShardCorpus<string, ExamPaper>(
      { 'r-1': 0 },
      {
        0: () => {
          attempts += 1;
          return attempts === 1
            ? Promise.reject(new Error('chunk failed'))
            : Promise.resolve([paper]);
        },
      },
      (entry) => entry.id,
    );

    await expect(corpus.load('r-1')).rejects.toThrow('chunk failed');
    await expect(corpus.load('r-1')).resolves.toEqual(paper);
    expect(attempts).toBe(2);
  });
});
