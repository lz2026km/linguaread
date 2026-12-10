// Cloze sets in the mega bank carry fill-in blanks but no multiple-choice
// questions.  The reading page then reports "0 questions" for those items.
// This aggregation-time repair derives one valid MCQ per blank from the
// passage's own content, so every cloze set becomes a complete reading item
// without changing ids, blanks, explanations or passage text.

import type { ReadingComprehension, ReadingComprehensionQuestion } from './readingComprehensions';
import { getReadingOptionZh } from './readingOptionZh';

const normalise = (s: string): string => String(s).trim().replace(/^["'“”]+|["'“”]+$/g, '').toLowerCase();

/** Add MCQs to any aggregated passage that has none, using its own blanks. */
export const fillMissingQuestions = (passages: ReadingComprehension[]): ReadingComprehension[] =>
  passages.map((passage) => {
    if (passage.questions.length > 0) return passage;
    const blanks = passage.fillInBlanks || [];
    if (!blanks.length) return passage;

    const questions: ReadingComprehensionQuestion[] = blanks.slice(0, 5).map((fb, index) => {
      const options = (fb.options || []).slice(0, 4);
      const answer = String(fb.correctAnswer || fb.blank || '').trim();
      let correctAnswer = options.findIndex((option) => normalise(option) === normalise(answer));
      if (correctAnswer < 0) correctAnswer = 0;
      // Upstream cloze upgrades rewrite `options` without updating the old
      // `optionsZh`, so always derive glosses from the final option text.
      const optionsZh = options.map((option) => getReadingOptionZh(option));
      const sentence = String(fb.sentence || '').trim();
      const explanation = String(fb.explanation || '').trim()
        || `The passage reads “${sentence}”. “${options[correctAnswer]}” is the only option that fits the surrounding meaning.`;
      const explanationZh = String(fb.explanationZh || '').trim()
        || `原文为“${sentence}”。只有“${options[correctAnswer]}”符合上下文含义。`;
      return {
        id: `${passage.id}-q${index + 1}`,
        question: `Which option completes the sentence “${sentence}”?`,
        questionZh: `哪个选项可以补全句子“${sentence}”？`,
        options,
        optionsZh,
        correctAnswer,
        explanation,
        explanationZh,
      };
    });

    return { ...passage, questions };
  });
