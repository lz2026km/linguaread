import { describe, expect, it } from 'vitest';
import { megaUniqueExamPapers3 } from '../mega-unique-3';
import { exams } from '../../exams';

const questions = megaUniqueExamPapers3.flatMap((paper) => paper.questions);

const wordCount = (text: string) => (String(text || '').match(/[A-Za-z][A-Za-z'’-]*/g) || []).length;
const normalized = (text: string) => String(text || '').replace(/\s+/g, ' ').trim().toLowerCase();

const BANNED_TEMPLATES = [
  'The teacher explained the word',
  'The original sentence is',
  'In the story, the characters decide to',
  'Her description of the event was',
  'a concept that people commonly meet',
];

describe('mega-unique-3 quality', () => {
  it('keeps the paper and question counts stable', () => {
    expect(megaUniqueExamPapers3).toHaveLength(20);
    expect(questions).toHaveLength(1000);
    expect(megaUniqueExamPapers3.every((paper) => paper.questions.length === 50)).toBe(true);
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
    expect(megaUniqueExamPapers3.every((paper) => paper.id.startsWith('mx3-'))).toBe(true);
  });

  it('contains no template residue in any field', () => {
    for (const q of questions) {
      const text = [q.question, q.questionZh, q.explanation, q.explanationZh, ...q.options, ...(q.optionsZh || [])].join('\n');
      for (const phrase of BANNED_TEMPLATES) expect(text).not.toContain(phrase);
    }
  });

  it('keeps every item well formed', () => {
    for (const q of questions) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.options.every((option) => !/[\u4e00-\u9fff]/.test(option))).toBe(true);
      expect(q.correctAnswer).toBeGreaterThanOrEqual(0);
      expect(q.correctAnswer).toBeLessThan(q.options.length);
      expect(q.optionsZh).toHaveLength(4);
      expect((q.optionsZh || []).every((gloss) => !!gloss.trim())).toBe(true);
      expect(wordCount(q.explanation)).toBeGreaterThanOrEqual(20);
      expect(q.explanation.toLowerCase()).toContain(q.options[q.correctAnswer].toLowerCase());
      expect((q.explanationZh || '').trim()).toBeTruthy();
    }
  });

  it('balances answer positions and avoids duplicate stems', () => {
    const counts = [0, 0, 0, 0];
    questions.forEach((q) => { counts[q.correctAnswer]++; });
    counts.forEach((count) => {
      expect(count / questions.length).toBeGreaterThanOrEqual(0.2);
      expect(count / questions.length).toBeLessThanOrEqual(0.3);
    });
    const stemOptionKeys = questions.map((q) => `${normalized(q.question)}||${q.options.map(normalized).join('|')}`);
    expect(new Set(stemOptionKeys).size).toBe(questions.length);
    expect(new Set(questions.map((q) => normalized(q.question))).size).toBe(questions.length);
  });

  it('keeps every item in the exam aggregate exactly once', () => {
    const occurrences = new Map<string, number>();
    for (const paper of exams) {
      for (const q of paper.questions) occurrences.set(q.id, (occurrences.get(q.id) || 0) + 1);
    }
    for (const q of questions) expect(occurrences.get(q.id)).toBe(1);
  });

  it('keeps the aggregated exam bank free of retired templates', () => {
    const text = exams
      .flatMap((paper) => paper.questions)
      .map((q) => [q.question, q.questionZh, q.explanation, q.explanationZh, ...q.options, ...(q.optionsZh || [])].join('\n'))
      .join('\n');
    for (const phrase of BANNED_TEMPLATES) expect(text).not.toContain(phrase);
  });
});
