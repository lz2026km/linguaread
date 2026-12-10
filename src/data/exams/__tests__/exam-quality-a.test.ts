import { describe, expect, it } from 'vitest';
import { megaExamPapers2 } from '../../mega-exams-2';
import { megaOrphanExamPapers } from '../mega-orphans';

const megaQuestions = megaExamPapers2.flatMap((paper) => paper.questions);
const orphanQuestions = megaOrphanExamPapers.flatMap((paper) => paper.questions);
const allQuestions = [...megaQuestions, ...orphanQuestions];

const distribution = (questions: typeof allQuestions) => {
  const counts = [0, 0, 0, 0];
  questions.forEach((q) => { counts[q.correctAnswer]++; });
  return counts.map((n) => n / questions.length);
};

const keyOf = (q: (typeof allQuestions)[number]) => `${q.question}||${q.options.join('|')}`;

describe('exam quality workstream A', () => {
  it('keeps the paper counts and the ten-question shape', () => {
    expect(megaExamPapers2).toHaveLength(315);
    expect(megaQuestions).toHaveLength(3150);
    expect(megaExamPapers2.every((paper) => paper.questions.length === 10)).toBe(true);
    expect(megaOrphanExamPapers).toHaveLength(954);
    expect(orphanQuestions.every((q) => q.options.length === 4)).toBe(true);
    expect(new Set(megaQuestions.map((q) => q.id)).size).toBe(3150);
  });

  it('removes filler wording, Chinese options and template explanations', () => {
    const template = /means [\u4e00-\u9fa5]|take .* into account|only option that makes the statement accurate/;
    expect(allQuestions.some((q) => /choose the best word/i.test(q.question))).toBe(false);
    expect(allQuestions.some((q) => q.options.some((o) => /[\u4e00-\u9fa5]/.test(o)))).toBe(false);
    expect(allQuestions.some((q) => template.test(q.explanation + q.explanationZh))).toBe(false);
    expect(megaQuestions.every((q) => {
      const english = q.explanation.split(' | 中文：')[0];
      return (english.match(/[A-Za-z]+/g) || []).length >= 20 && q.explanation.includes('中文：') && !!q.explanationZh && !!q.skill && !!q.difficulty;
    })).toBe(true);
  });

  it('balances answer positions and removes duplicate options', () => {
    for (const questions of [megaQuestions, orphanQuestions, allQuestions]) {
      distribution(questions).forEach((share) => {
        expect(share).toBeGreaterThanOrEqual(0.22);
        expect(share).toBeLessThanOrEqual(0.28);
      });
      expect(questions.every((q) => new Set(q.options).size === q.options.length)).toBe(true);
      expect(new Set(questions.map(keyOf)).size).toBe(questions.length);
    }
  });
});
