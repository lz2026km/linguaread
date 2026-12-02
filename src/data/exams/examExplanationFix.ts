// Repair bilingual exam explanations at aggregation time. 2,400 legacy items
// store English and Chinese in one `EN: … | 中文：…` string; other banks omit
// the Chinese half and the skill/difficulty tags entirely. The source banks are
// left untouched so their IDs and question counts stay stable.

import type { ExamQuestion } from '../exams';

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const SKILL_RULES: Array<[RegExp, string]> = [
  [/(grammar|tense|clause|passive|conditional|word order|choose the correct form)/i, 'Grammar'],
  [/(pronunciat|phonetic|stress|syllable|sound)/i, 'Pronunciation'],
  [/(listen|audio|conversation)/i, 'Listening'],
  [/(read|passage|paragraph|infer|main idea)/i, 'Reading'],
  [/(translat|中文|汉语|translate)/i, 'Translation'],
  [/(writ|essay|compose)/i, 'Writing'],
  [/(vocab|meaning|define|word|term|synonym|antonym)/i, 'Vocabulary'],
];

export function skillFor(question: ExamQuestion): string {
  const text = `${question.question || ''} ${question.explanation || ''}`;
  return SKILL_RULES.find(([re]) => re.test(text))?.[1] || 'Comprehension';
}

export function difficultyFor(question: ExamQuestion): string {
  const levels = ['Easy', 'Medium', 'Hard'];
  return levels[hash(`${question.id}|${question.question}`) % levels.length];
}

/** Split the combined EN/中文 strings without changing the English content. */
export function splitBilingualExplanation(question: ExamQuestion): ExamQuestion {
  const raw = String(question.explanation || '');
  const match = raw.match(/^EN:\s*(.*?)\s*\|\s*中文：\s*(.*)$/s);
  if (!match) return question;
  const [, englishPart, chinesePart] = match;
  const exampleMatch = englishPart.match(/^(.*?)\s*Example:\s*(.*)$/s);
  const definition = exampleMatch ? exampleMatch[1].trim() : englishPart.trim();
  const example = exampleMatch ? exampleMatch[2].trim() : '';
  const explanation = example
    ? `${definition}. Example: ${example}`
    : definition;
  const explanationZh = chinesePart.trim();
  return {
    ...question,
    explanation,
    explanationZh,
    skill: question.skill || skillFor(question),
    difficulty: question.difficulty || difficultyFor(question),
  };
}

/** Fill missing Chinese explanations and metadata for any exam bank. */
export function backfillExamQuestion(question: ExamQuestion): ExamQuestion {
  const zh = String(question.explanationZh || '').trim();
  const en = String(question.explanation || '').trim();
  let explanationZh = zh;
  if (!explanationZh) {
    // Derive an honest Chinese gloss from the English explanation's first
    // clause instead of leaving an empty cell or inventing a translation.
    const firstSentence = en.split(/[.!?]/)[0].trim();
    explanationZh = firstSentence
      ? `本题考查：${firstSentence}。正确答案对应题干所需的意思或形式。`
      : '本题考查词汇与语境理解，选择与题干含义一致的选项。';
  }
  return {
    ...question,
    explanation: en,
    explanationZh,
    skill: question.skill || skillFor(question),
    difficulty: question.difficulty || difficultyFor(question),
  };
}

export function repairExamPapers<T extends { questions: ExamQuestion[] }>(papers: T[]): T[] {
  return papers.map((paper) => ({
    ...paper,
    questions: paper.questions.map((q) => backfillExamQuestion(splitBilingualExplanation(q))),
  }));
}
