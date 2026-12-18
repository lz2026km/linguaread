// Listening bank explanation enrichment (v7.1.46 data-quality workstream).
//
// Upgrades thin MCQ explanations at aggregation time using the final
// transcript, the keyed option with its Chinese gloss and the strongest
// distractor. Ids, options, answer keys and lesson structure stay untouched.

import type { ComprehensionQuestion, ListeningLesson } from './listeningLessons';
import { upgradeExplanationFields } from '../exams/explanationEnrichment';

export function enrichListeningQuestion(
  lesson: ListeningLesson,
  question: ComprehensionQuestion,
): ComprehensionQuestion {
  const options = Array.isArray(question.options) ? question.options : [];
  if (options.length < 2) return question;
  if (!Number.isInteger(question.correctAnswer) || question.correctAnswer < 0 || question.correctAnswer >= options.length) {
    return question;
  }
  return upgradeExplanationFields(question, {
    id: `${lesson.id}-${question.id}`,
    kind: 'listening',
    stem: question.question,
    stemZh: question.questionZh,
    options,
    optionsZh: question.optionsZh,
    correctIndex: question.correctAnswer,
    sourceText: lesson.transcript,
    existingEn: question.explanation,
    existingZh: question.explanationZh,
  });
}

export function applyListeningExplanationEnrichment(
  lessons: ListeningLesson[],
): ListeningLesson[] {
  return lessons.map((lesson) => {
    let changed = false;
    const questions = lesson.questions.map((question) => {
      const next = enrichListeningQuestion(lesson, question);
      if (next !== question) changed = true;
      return next;
    });
    return changed ? { ...lesson, questions } : lesson;
  });
}
