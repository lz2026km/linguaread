// Content workstream A (v7.1.30): final quality pass over the aggregated exam
// banks. It removes exact duplicate questions (same stem + options), merges the
// best available bilingual fields into the surviving copy, and annotates every
// question with optionsZh, an inferred type and the B/C metadata fields.
//
// The source banks are left untouched so their ids and counts stay stable; the
// UI-facing `exams` array is the deduped, fully annotated view.

import type { ExamPaper, ExamQuestion } from '../exams';
import { getOptionZh } from './optionZh';

export type ExamQuestionType = 'mcq' | 'open' | 'writing' | 'cloze' | 'listening' | 'translation';

const normalize = (value: unknown): string =>
  String(value ?? '')
    .replace(/\u00a0/g, ' ')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

/** Stable identity of a question: normalised stem + normalised options. */
export const examQuestionKey = (question: ExamQuestion): string =>
  `${normalize(question.question)}||${(question.options || []).map(normalize).join('|')}`;

const longer = (a?: string, b?: string): string | undefined => {
  const left = String(a || '').trim();
  const right = String(b || '').trim();
  if (!left) return right || undefined;
  if (!right) return left;
  return right.length > left.length ? right : left;
};

const mergeQuestion = (target: ExamQuestion, source: ExamQuestion): void => {
  target.questionZh = longer(target.questionZh, source.questionZh) || target.questionZh;
  target.explanation = longer(target.explanation, source.explanation) || target.explanation;
  target.explanationZh = longer(target.explanationZh, source.explanationZh) || target.explanationZh;
  target.skill = target.skill || source.skill;
  target.difficulty = target.difficulty || source.difficulty;
  target.type = target.type || source.type;
  if ((!target.optionsZh || target.optionsZh.length !== (target.options || []).length) && source.optionsZh) {
    target.optionsZh = source.optionsZh;
  }
};

/** Infer the question type from its shape and wording. */
export const inferQuestionType = (question: ExamQuestion): ExamQuestionType => {
  const options = question.options || [];
  const stem = String(question.question || '');
  const context = `${stem} ${question.explanation || ''} ${question.questionZh || ''}`;

  if (/\b(listening|audio|transcript|hear|heard|speaker|dialogue)\b/i.test(context) && !/\breading passage\b/i.test(context)) {
    return 'listening';
  }
  if (options.length >= 2) return 'mcq';
  if (/\b(write|writing|essay|compose|composition|response)\b/i.test(stem) || normalize(options[0]) === 'write your response') {
    return 'writing';
  }
  if (/_{2,}|（\s*）|\(\s*\)/.test(stem)) return 'cloze';
  if (/\btranslat/i.test(stem)) return 'translation';
  return 'open';
};

// Legacy banks used a few type names outside the current union.
const TYPE_ALIASES: Record<string, ExamQuestionType> = {
  read: 'mcq',
  reading: 'mcq',
  listen: 'listening',
  write: 'writing',
  fill: 'cloze',
  translate: 'translation',
};

/** Fill optionsZh, type and metadata without overwriting authored values. */
export const enrichExamQuestion = (question: ExamQuestion): ExamQuestion => {
  const options = question.options || [];
  const zh = question.optionsZh || [];
  const optionsZh = options.map((option, index) => {
    const authored = String(zh[index] || '').trim();
    return authored || getOptionZh(String(option));
  });
  const legacyType = String(question.type || '');
  const type = TYPE_ALIASES[legacyType] || (question.type as ExamQuestionType) || inferQuestionType(question);
  const explanation = String(question.explanation || '').trim()
    || `The correct option is "${options[question.correctAnswer] ?? options[0] ?? ''}".`;
  return {
    ...question,
    explanation,
    optionsZh,
    type,
    skill: question.skill || 'Comprehension',
    difficulty: question.difficulty || 'Medium',
  };
};

/**
 * Dedupe questions across every paper (first occurrence wins and absorbs the
 * best fields of later copies), annotate the survivors, and drop papers that
 * are left without questions.
 */
export const applyExamContentV8 = (papers: ExamPaper[]): ExamPaper[] => {
  const seen = new Map<string, ExamQuestion>();
  const result: ExamPaper[] = [];
  for (const paper of papers) {
    const questions: ExamQuestion[] = [];
    for (const question of paper.questions || []) {
      const key = examQuestionKey(question);
      const existing = seen.get(key);
      if (existing) {
        mergeQuestion(existing, question);
        continue;
      }
      const enriched = enrichExamQuestion({ ...question });
      seen.set(key, enriched);
      questions.push(enriched);
    }
    if (questions.length > 0) result.push({ ...paper, questions });
  }
  return result;
};

/** Runtime report used by tests and the content dashboard. */
export const examContentV8Stats = (papers: ExamPaper[]) => {
  const questions = papers.flatMap((paper) => paper.questions);
  const unique = new Set(questions.map(examQuestionKey));
  const missing = {
    optionsZh: questions.filter((q) => (q.options || []).some((_, i) => !String((q.optionsZh || [])[i] || '').trim())).length,
    type: questions.filter((q) => !q.type).length,
    skill: questions.filter((q) => !q.skill).length,
    difficulty: questions.filter((q) => !q.difficulty).length,
  };
  return { papers: papers.length, questions: questions.length, unique: unique.size, missing };
};
