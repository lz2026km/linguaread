/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, expect, it } from 'vitest';
import { megaQuizQuestions6 } from '../mega-quiz-6';
import { quizQuestions } from '../quiz';

const BANNED = [
  'relates to the idea of',
  'the only option that fits the meaning and the context given here',
  'The teacher explained the word',
  'a concept that people commonly meet',
  '指在具体情境中出现的相关概念或行为',
];

type QuizRecord = {
  id?: string;
  word?: string;
  cefr?: string;
  correctAnswer?: string;
  options?: string[];
  type?: string;
  explanation?: string;
  explanationZh?: string;
};

const aggregate = quizQuestions as unknown as QuizRecord[];
const existing = aggregate.filter((q) => !String(q.id).startsWith('mq6-'));

describe('v7.1.42 C2 quiz expansion', () => {
  it('adds 240 C2 items with unique ids and unique word/term entries', () => {
    expect(megaQuizQuestions6).toHaveLength(240);
    expect(new Set(megaQuizQuestions6.map((q) => q.id)).size).toBe(240);
    expect(new Set(megaQuizQuestions6.map((q) => q.word.trim().toLowerCase())).size).toBe(240);
    expect(megaQuizQuestions6.every((q) => q.cefr === 'C2')).toBe(true);
    expect(megaQuizQuestions6.every((q) => q.level === 'university')).toBe(true);
    expect(new Set(megaQuizQuestions6.map((q) => q.type))).toEqual(
      new Set(['mcq', 'cloze', 'matching', 'translation']),
    );

    const existingWords = new Set(existing.map((q) => String(q.word).trim().toLowerCase()));
    for (const q of megaQuizQuestions6) {
      expect(existingWords.has(q.word.trim().toLowerCase())).toBe(false);
    }
  });

  it('raises the aggregate C2 band by exactly 240', () => {
    const before = existing.filter((q) => q.cefr === 'C2').length;
    const after = aggregate.filter((q) => q.cefr === 'C2').length;
    // 196 is the verified v7.1.40 runtime C2 baseline of the quiz aggregate.
    expect(before).toBe(196);
    expect(after - before).toBe(240);
    expect(after).toBe(436);
    expect(aggregate.length).toBeGreaterThanOrEqual(2800);
    expect(aggregate.some((q) => String(q.id).startsWith('mq6-'))).toBe(true);
  });

  it('balances the correct-answer index at roughly 25% per slot', () => {
    const counts = [0, 0, 0, 0];
    for (const q of megaQuizQuestions6) counts[q.options.indexOf(q.correctAnswer)] += 1;
    expect(counts.reduce((a, b) => a + b, 0)).toBe(240);
    for (const count of counts) {
      expect(count).toBeGreaterThanOrEqual(55);
      expect(count).toBeLessThanOrEqual(65);
    }
  });

  it('keeps every option set answerable and every explanation substantial', () => {
    const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
    for (const q of megaQuizQuestions6) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.options).toContain(q.correctAnswer);
      expect(q.phonetic.trim()).toBeTruthy();
      expect(q.definition.trim().length).toBeGreaterThan(10);
      expect(q.definitionZh.trim()).toBeTruthy();
      expect(q.example.trim()).toBeTruthy();
      expect(q.exampleZh.trim()).toBeTruthy();
      expect(q.prompt.trim()).toBeTruthy();
      expect(wordCount(q.explanation)).toBeGreaterThanOrEqual(20);
      expect(q.explanation).toContain(q.correctAnswer);
      expect(q.explanationZh.trim().length).toBeGreaterThan(30);
    }
  });

  it('keeps the new bank free of retired template phrases', () => {
    const text = JSON.stringify(megaQuizQuestions6);
    for (const phrase of BANNED) expect(text).not.toContain(phrase);
  });
});
