// Reading bank explanation enrichment (v7.1.46 data-quality workstream).
//
// Upgrades thin MCQ and fill-in-the-blank explanations with references to the
// passage, the keyed option (with its Chinese gloss) and the strongest
// distractor. Runs at aggregation time; ids, options, answer keys, passages
// and counts stay untouched.

import type {
  FillInBlankQuestion,
  ReadingComprehension,
  ReadingComprehensionQuestion,
} from './readingComprehensions';
import { upgradeExplanationFields } from '../exams/explanationEnrichment';

const eligible = (options: string[] | undefined, index: number): boolean =>
  Array.isArray(options) && options.length >= 2 && Number.isInteger(index) && index >= 0 && index < options.length;

export function enrichReadingQuestion(
  passage: ReadingComprehension,
  question: ReadingComprehensionQuestion,
): ReadingComprehensionQuestion {
  if (!eligible(question.options, question.correctAnswer)) return question;
  return upgradeExplanationFields(question, {
    id: String(question.id),
    kind: 'reading',
    stem: question.question,
    stemZh: question.questionZh,
    options: question.options,
    optionsZh: question.optionsZh,
    correctIndex: question.correctAnswer,
    sourceText: passage.passage,
    existingEn: question.explanation,
    existingZh: question.explanationZh,
  });
}

export function enrichFillInBlank(
  passage: ReadingComprehension,
  item: FillInBlankQuestion,
): FillInBlankQuestion {
  const options = Array.isArray(item.options) ? item.options : [];
  const correctIndex = options.map((option) => String(option).trim()).indexOf(String(item.correctAnswer ?? '').trim());
  if (options.length < 2 || correctIndex < 0) return item;
  return upgradeExplanationFields(item, {
    id: String(item.id),
    kind: 'cloze',
    stem: item.sentence,
    stemZh: item.sentenceZh,
    options,
    optionsZh: item.optionsZh,
    correctIndex,
    sourceText: passage.passage,
    existingEn: item.explanation,
    existingZh: item.explanationZh,
  });
}

export function applyReadingExplanationEnrichment(
  passages: ReadingComprehension[],
): ReadingComprehension[] {
  return passages.map((passage) => {
    let changed = false;
    const questions = passage.questions.map((question) => {
      const next = enrichReadingQuestion(passage, question);
      if (next !== question) changed = true;
      return next;
    });
    const fillInBlanks = passage.fillInBlanks.map((item) => {
      const next = enrichFillInBlank(passage, item);
      if (next !== item) changed = true;
      return next;
    });
    return changed ? { ...passage, questions, fillInBlanks } : passage;
  });
}
