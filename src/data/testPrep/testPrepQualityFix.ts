import type { TestPrep, TestQuestion } from './toefl';

// Legacy generated banks (notably mega-testprep-3) left two template tails in
// otherwise authored questions, and "situation.." lost a period to the same
// generator. Clean them without touching the answer text the explanations cite.
const TEMPLATED_TAILS = [
  /,?\s*especially when someone makes a deliberate choice in a particular situation/gi,
  /,?\s*a concept that people commonly meet in many different contexts/gi,
];

function cleanText(text: string): string {
  let result = String(text || '');
  for (const tail of TEMPLATED_TAILS) result = result.replace(tail, '');
  return result.replace(/\.\s*\./g, '.').replace(/[ \t]+/g, ' ').trim();
}

function cleanQuestion(q: TestQuestion): TestQuestion {
  const question = cleanText(q.question);
  const questionZh = cleanText(q.questionZh);
  const explanation = cleanText(q.explanation);
  const explanationZh = cleanText(q.explanationZh);
  if (question === q.question && questionZh === q.questionZh &&
      explanation === q.explanation && explanationZh === q.explanationZh) return q;
  return { ...q, question, questionZh, explanation, explanationZh };
}

/**
 * Balance the multiple-choice key across A–D. The generated banks over-use
 * option A (≈34% vs ≈12% for D), which teaches answer-position guessing.
 * Only 4-option numeric questions are rotated; open-ended items (0 options)
 * and non-standard option counts are left untouched. Explanations refer to
 * the answer by its text, never by option letter, so a swap is safe, and the
 * Chinese option glosses are permuted in lockstep with the English options.
 */
export function applyTestPrepQuality(preps: TestPrep[]): TestPrep[] {
  let mcqIndex = 0;
  return preps.map(prep => ({
    ...prep,
    sections: prep.sections.map(section => ({
      ...section,
      questions: section.questions.map(raw => {
        const q = cleanQuestion(raw);
        if (!Array.isArray(q.options) || q.options.length !== 4 ||
            typeof q.correctAnswer !== 'number') return q;
        const target = mcqIndex++ % 4;
        if (q.correctAnswer === target) return q;
        const options = [...q.options];
        const optionsZh = Array.isArray(q.optionsZh) ? [...q.optionsZh] : undefined;
        const swap = (arr: string[]) => {
          [arr[q.correctAnswer], arr[target]] = [arr[target], arr[q.correctAnswer]];
        };
        swap(options);
        if (optionsZh && optionsZh.length === 4) swap(optionsZh);
        return { ...q, options, ...(optionsZh ? { optionsZh } : {}), correctAnswer: target };
      }),
    })),
  }));
}
