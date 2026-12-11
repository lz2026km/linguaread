import { describe, expect, it } from 'vitest';
import { quizQuestions } from '../quiz';

type QuizRecord = { id?: string; explanation?: string; correctAnswer?: string; options?: string[]; type?: string };

describe('quiz bank size and answer integrity', () => {
  const bank = quizQuestions as unknown as QuizRecord[];

  it('keeps the full aggregated bank with unique ids', () => {
    expect(bank.length).toBeGreaterThanOrEqual(2400);
    expect(new Set(bank.map((q) => String(q.id))).size).toBe(bank.length);
  });

  it('every rewritten item has a substantial explanation', () => {
    const rewritten = bank.filter((q) => /^(mega-q-|mq2-|mq3-|mq4-)/.test(String(q.id)));
    expect(rewritten.length).toBe(1478);
    const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
    expect(rewritten.every((q) => wordCount(q.explanation || '') >= 20)).toBe(true);
  });

  it('keeps the correct answer present among four options', () => {
    const rewritten = bank.filter((q) => /^(mq2-|mq3-|mq4-)/.test(String(q.id)));
    expect(rewritten.length).toBe(1278);
    expect(rewritten.every((q) => (q.options || []).length === 4)).toBe(true);
    expect(rewritten.every((q) => (q.options || []).includes(String(q.correctAnswer)))).toBe(true);
    expect(new Set(rewritten.map((q) => q.type)).size).toBeGreaterThanOrEqual(4);
  });
});
