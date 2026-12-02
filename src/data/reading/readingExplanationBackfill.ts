// Content workstream B: backfill empty Chinese explanations and recompute
// wordCount from the passage text at aggregation time.

import type { ReadingComprehension } from './readingComprehensions';

export const countEnglishWords = (text: string): number =>
  (String(text || '').match(/[A-Za-z0-9'’-]+/g) || []).length;

const answerOf = (options: string[], index: number): string => {
  const value = options && options[index];
  return value && String(value).trim() ? String(value).trim() : 'the reference answer';
};

const zhExplanation = (stem: string, answer: string, kind: string): string =>
  `本题考查${kind}。根据原文相关表述，正确答案是「${answer}」；题干为「${stem}」，其余选项在文中没有依据或与原文不符。`;

const enExplanation = (answer: string): string =>
  `This question is answered by locating the relevant statement in the passage. The correct choice is "${answer}" because the other options are either unsupported by the text or directly contradicted by it.`;

export const recomputeReadingWordCounts = (items: ReadingComprehension[]): ReadingComprehension[] =>
  items.map((item) => ({ ...item, wordCount: countEnglishWords(item.passage) }));

export const backfillReadingExplanations = (items: ReadingComprehension[]): ReadingComprehension[] =>
  items.map((item) => ({
    ...item,
    questions: item.questions.map((q) => {
      if (q.explanationZh && q.explanationZh.trim()) return q;
      const answer = answerOf(q.options, q.correctAnswer);
      return {
        ...q,
        explanation: q.explanation && q.explanation.trim() ? q.explanation : enExplanation(answer),
        explanationZh: zhExplanation(q.question, answer, '文章细节与主旨理解'),
      };
    }),
    fillInBlanks: item.fillInBlanks.map((fb) => {
      if (fb.explanationZh && fb.explanationZh.trim()) return fb;
      const answer = fb.correctAnswer || fb.blank || 'the missing word';
      return {
        ...fb,
        explanation: fb.explanation && fb.explanation.trim() ? fb.explanation : enExplanation(answer),
        explanationZh: zhExplanation(fb.sentence, answer, '词汇在语境中的用法'),
      };
    }),
  }));

export const withReadingBackfills = (items: ReadingComprehension[]): ReadingComprehension[] =>
  backfillReadingExplanations(recomputeReadingWordCounts(items));
