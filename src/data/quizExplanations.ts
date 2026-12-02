// Runtime enrichment for quiz questions.
// The legacy bank contains questions with no explanation and no type. This
// helper derives a meaningful, question-specific explanation from the word,
// the correct answer and the distractors, and assigns a default type.

export type QuestionType = 'mcq' | 'cloze' | 'matching' | 'translation';

export interface QuizQuestionMeta {
  id: string;
  word: string;
  phonetic?: string;
  correctAnswer: string;
  options: string[];
  level: string;
  type?: QuestionType;
  cefr?: string;
  appLevel?: string;
  definition?: string;
  definitionZh?: string;
  example?: string;
  exampleZh?: string;
  explanation?: string;
  explanationZh?: string;
  [key: string]: unknown;
}

const joinList = (items: string[]): string => {
  if (items.length === 0) return 'the remaining choices';
  if (items.length === 1) return items[0];
  return items.slice(0, -1).join(', ') + ' and ' + items[items.length - 1];
};

/** Build a concrete explanation that refers to this question's own content. */
export function generateExplanation(q: QuizQuestionMeta): { explanation: string; explanationZh: string } {
  const correct = String(q.correctAnswer ?? '').trim();
  const options = Array.isArray(q.options) ? q.options.map((o) => String(o)) : [];
  const others = options.filter((o) => o !== correct);
  const word = String(q.word ?? '').trim();
  const isCloze = word.includes('____') || word.includes('_____');

  let explanation: string;
  if (isCloze) {
    explanation =
      `In this sentence the blank should be filled with "${correct}" because it is the only choice that makes the sentence read naturally and keep its intended meaning. ` +
      `The alternatives, ${joinList(others)}, would either be grammatically wrong or would change what the sentence is trying to say, so they are not suitable here.`;
  } else {
    explanation =
      `The correct answer is "${correct}" because it matches the meaning of "${word}" in this question. ` +
      `The other options, ${joinList(others)}, refer to different ideas and therefore do not describe the same word or complete the same meaning. ` +
      `Choosing one of them would give a different answer from the one the question asks for.`;
  }
  if (q.definition) explanation += ` More precisely, "${word}" means ${q.definition.replace(/\.$/, '')}.`;
  if (q.example) explanation += ` The example "${q.example}" shows the word used in context.`;

  const explanationZh = isCloze
    ? `句子中的空格应填“${correct}”，因为只有它能使句子通顺并保持原意；其他选项（${others.join('、')}）在语法或意义上都不合适。`
    : `“${word}”的正确答案是“${correct}”；其他选项（${others.join('、')}）表示不同的含义，与题干不相符，因此不选。`;

  return { explanation, explanationZh };
}

const words = (s: unknown): number => String(s || '').trim().split(/\s+/).filter(Boolean).length;

/** Fill missing, empty or stub explanations, leaving genuinely detailed ones intact. */
export function withQuizMetadata<T extends QuizQuestionMeta>(questions: T[]): T[] {
  return questions.map((q) => {
    const generated = generateExplanation(q);
    const keepEn = q.explanation && q.explanation.trim() && words(q.explanation) >= 15;
    const keepZh = q.explanationZh && q.explanationZh.trim();
    return {
      ...q,
      type: q.type || 'mcq',
      explanation: keepEn ? q.explanation : generated.explanation,
      explanationZh: keepZh ? q.explanationZh : generated.explanationZh,
    };
  });
}
