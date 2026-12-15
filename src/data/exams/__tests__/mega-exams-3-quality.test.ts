import { describe, expect, it } from 'vitest';
import { megaExamPapers3 } from '../mega-exams-3';

const questions = megaExamPapers3.flatMap((paper) => paper.questions);
const mcq = questions.filter((q) => q.options.length === 4);

const BANNED_TEMPLATES = [
  'The teacher explained the word',
  'The original sentence is',
  'In the story, the characters decide to',
  'Her description of the event was',
  'a concept that people commonly meet',
];

describe('mega-exams-3 quality', () => {
  it('keeps the paper and question counts stable', () => {
    expect(megaExamPapers3).toHaveLength(110);
    expect(questions).toHaveLength(2200);
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
    expect(megaExamPapers3.every((paper) => paper.id.startsWith('mx3-'))).toBe(true);
  });

  it('contains no retired template phrases in any field', () => {
    for (const q of questions) {
      const text = [q.question, q.questionZh, q.explanation, q.explanationZh, ...q.options, ...(q.optionsZh || [])].join('\n');
      for (const phrase of BANNED_TEMPLATES) expect(text).not.toContain(phrase);
    }
  });

  it('keeps every four-option item well formed', () => {
    expect(mcq).toHaveLength(2000);
    for (const q of mcq) {
      expect(new Set(q.options).size).toBe(4);
      expect(q.options.every((option) => !/[\u4e00-\u9fff]/.test(option))).toBe(true);
      expect(q.correctAnswer).toBeGreaterThanOrEqual(0);
      expect(q.correctAnswer).toBeLessThan(4);
      expect(q.optionsZh).toHaveLength(4);
      expect((q.optionsZh || []).every((gloss) => !!gloss.trim())).toBe(true);
      expect(q.explanation.trim()).toBeTruthy();
      expect((q.explanationZh || '').trim()).toBeTruthy();
    }
  });

  it('balances answer positions and avoids duplicate stem+options', () => {
    const counts = [0, 0, 0, 0];
    mcq.forEach((q) => { counts[q.correctAnswer]++; });
    counts.forEach((count) => {
      expect(count / mcq.length).toBeGreaterThanOrEqual(0.2);
      expect(count / mcq.length).toBeLessThanOrEqual(0.3);
    });
    const keys = questions.map((q) => `${q.question}||${q.options.join('|')}`);
    expect(new Set(keys).size).toBe(questions.length);
  });
});
