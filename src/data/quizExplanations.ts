// Authored, question-specific quiz enrichment. The legacy helper produced one
// of two runtime strings for every item; this module keeps ten ID families,
// each with its own bank of explanations in English and Chinese, and selects a
// variant from the question's own id, word, answer and distractors.

import { QUIZ_PHONETICS } from './quizPhonetics';
import { countEnglishWords } from './exams/explanationEnrichment';
import { enrichQuizQuestion } from './quiz/explanationEnrichment';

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

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

// Ten source families, each with independently authored explanation patterns.
interface ExplanationFamily {
  test: RegExp;
  en: string[];
  zh: string[];
}

const FAMILIES: ExplanationFamily[] = [
  {
    test: /^e-q/i,
    en: [
      'The English word "{word}" means {correct}, so that is the only choice that matches it.',
      'Here "{word}" refers to {correct}; the other options name different everyday objects or ideas.',
      'For this elementary item, "{word}" translates as {correct}. The alternatives belong to other meanings.',
      '"{word}" is the prompt and {correct} is its meaning. None of the other choices describes the same thing.',
      'Match the English prompt "{word}" with its Chinese meaning, {correct}; the rest are distractors.',
      'The correct choice is {correct} because it is the Chinese equivalent of "{word}" in this basic vocabulary set.',
      'A learner meeting "{word}" for the first time should connect it directly with {correct}, not with {others}.',
      'This item tests recognition: "{word}" and {correct} refer to the same object or action.',
      'Among the choices, only {correct} gives the meaning of "{word}"; {others} do not.',
      'The pairing "{word}" – {correct} is the one taught in this elementary word family.',
    ],
    zh: [
      '“{word}”的意思是“{correct}”，其他选项表示不同的事物。',
      '本题考查基础词汇：“{word}”对应“{correct}”，其余为干扰项。',
      '把英文单词“{word}”与中文释义“{correct}”配对即可。',
      '“{word}”指“{correct}”，所以正确答案是它而不是“{others}”。',
    ],
  },
  {
    test: /^j-q/i,
    en: [
      'In this junior-level item, "{word}" corresponds to {correct}; the remaining choices come from nearby word groups.',
      'The prompt "{word}" asks for {correct}. The alternatives are plausible, but each names a different concept.',
      'Choose {correct} because it is the Chinese meaning of "{word}" in the context of this exercise.',
      'Recognising "{word}" as {correct} depends on its everyday use, not on a word-for-word guess.',
      'The answer {correct} fits "{word}" while {others} would change the meaning of the question.',
      '"{word}" is paired with {correct} in this set; the other options test whether you noticed the difference.',
      'This item checks vocabulary you are likely to meet in short reading texts: "{word}" means {correct}.',
      'The correct response to "{word}" is {correct}; the distractors are common words with other meanings.',
      'Learn "{word}" together with {correct}, then compare it with {others} to keep the meanings separate.',
      'The phrase "{word}" maps to {correct}; the remaining options are not equivalent in meaning.',
    ],
    zh: [
      '“{word}”对应“{correct}”，其他选项属于相近但不同的词义。',
      '该题考查“{word}”的常用含义，正确答案是“{correct}”。',
      '在本题语境中，“{word}”应选“{correct}”，不能与“{others}”混淆。',
      '把“{word}”与“{correct}”对应起来，其余选项是干扰项。',
    ],
  },
  {
    test: /^s-q/i,
    en: [
      'At senior level, "{word}" is best matched with {correct}; the other options test subtle differences in meaning.',
      'The correct answer, {correct}, captures the sense of "{word}" in the sentence rather than a literal translation.',
      '"{word}" has the meaning {correct} here. Notice that {others} would each produce a different sentence.',
      'This item asks you to distinguish {correct} from {others} when reading "{word}".',
      'The prompt "{word}" points to {correct}; a careful reader checks the context before choosing.',
      'Choosing {correct} shows that you understand how "{word}" is used, not merely that you recognise the letters.',
      'Among the four options, {correct} is the only one that preserves the meaning of "{word}".',
      'The answer to this senior item is {correct} because it matches the register and sense of "{word}".',
      '"{word}" and {correct} form the intended pair; the alternatives belong to related but different ideas.',
      'Read the sentence, identify the role of "{word}", and you will see why {correct} is required.',
    ],
    zh: [
      '“{word}”在此意为“{correct}”，其他选项在语义或语气上不同。',
      '高中层级的本题考查“{word}”的准确含义，答案是“{correct}”。',
      '结合语境，“{word}”应选“{correct}”，而非“{others}”。',
      '正确答案是“{correct}”，因为它与“{word}”的意义相符。',
    ],
  },
  {
    test: /^u-q/i,
    en: [
      'For this university-level item, "{word}" aligns with {correct}; the alternatives are near-synonyms with different scopes.',
      'The answer {correct} is more precise than {others} when explaining the academic use of "{word}".',
      '"{word}" carries the sense of {correct}. The remaining choices would shift the technical meaning.',
      'A university reader should connect "{word}" with {correct} and notice how the distractors narrow or broaden the idea.',
      'The intended meaning of "{word}" here is {correct}; the other options are tempting but inaccurate.',
      'This item tests depth of vocabulary: "{word}" means {correct}, not simply something similar like {others}.',
      'Choose {correct} because it preserves both the denotation and the register of "{word}".',
      'The wording of "{word}" signals {correct}; the alternatives fail to capture that specific sense.',
      'Correctly matching "{word}" with {correct} requires attention to academic context rather than frequency alone.',
      '{correct} is the answer because it is the exact counterpart of "{word}" in this advanced set.',
    ],
    zh: [
      '“{word}”在学术语境中对应“{correct}”，其他选项含义相近但范围不同。',
      '大学层级的本题应选“{correct}”，它更准确地表达“{word}”。',
      '“{word}”的精确释义是“{correct}”，而非“{others}”。',
      '正确答案是“{correct}”，因为它在语域和含义上与“{word}”一致。',
    ],
  },
  {
    test: /^syn-/i,
    en: [
      'The sentence needs {correct} because it is the word that fits both the grammar and the intended meaning of "{word}".',
      'In this gap-filling item, {correct} completes the collocation; {others} would sound unnatural or change the sense.',
      'Read the whole sentence before choosing: only {correct} makes the meaning of "{word}" coherent.',
      'The blank requires {correct}; the alternatives are related words but do not fit this precise context.',
      'This item is about word choice, not recognition: "{word}" needs {correct} to read naturally.',
      'The correct completion is {correct}, which matches the register and the structure of the sentence.',
      'While {others} are real words, only {correct} preserves the meaning the writer intended in "{word}".',
      'Choosing {correct} shows that you can use the word in context rather than only define it.',
      'The sentence around the blank gives a strong clue: {correct} is the only option that satisfies it.',
      'Fill the gap with {correct} and reread the sentence; the result should be both grammatical and logical.',
    ],
    zh: [
      '空格应填“{correct}”，它既符合语法，也符合“{word}”的语义。',
      '本题为选词填空：只有“{correct}”能与原句自然搭配。',
      '通读全句后可知，正确答案是“{correct}”，其他选项不合适。',
      '“{word}”一句需要“{correct}”才能表达完整、自然的意思。',
    ],
  },
  {
    test: /^qex/i,
    en: [
      'This expansion item focuses on "{word}"; {correct} is the choice that matches its meaning in the sentence.',
      'The answer is {correct}. The other options, {others}, represent different ideas and would misread "{word}".',
      '"{word}" is used here in the sense of {correct}, so the remaining choices do not apply.',
      'Choose {correct} because it completes the idea expressed by "{word}" without changing the topic.',
      'The expansion set tests precise meanings: {correct} is the option that belongs with "{word}".',
      'For "{word}", {correct} is correct; the distractors are drawn from neighbouring vocabulary topics.',
      'Read the prompt and the options together: only {correct} gives a consistent interpretation of "{word}".',
      'The correct answer is {correct}, which reflects the everyday use of "{word}" in this item.',
      'A useful strategy here is to replace "{word}" with {correct} and check that the sentence still makes sense.',
      'The item pairs "{word}" with {correct}; {others} would each shift the meaning in a different direction.',
    ],
    zh: [
      '本题答案为“{correct}”，它与“{word}”在句中的意思一致。',
      '“{word}”应对应“{correct}”，其他选项表达不同概念。',
      '把“{correct}”代入句子后语义通顺，因此它是正确答案。',
      '该扩展题考查“{word}”的准确含义，答案是“{correct}”。',
    ],
  },
  {
    test: /^btq/i,
    en: [
      'In business vocabulary, "{word}" means {correct}; the other options describe different professional activities.',
      'The correct choice is {correct} because it is the term used for "{word}" in workplace communication.',
      '"{word}" refers to {correct}, a common business concept; the remaining options belong to other fields.',
      'For this business term, {correct} is the accurate equivalent, not the more general {others}.',
      'Knowing "{word}" as {correct} helps you read emails and reports where precision matters.',
      'The answer {correct} matches the specialized meaning of "{word}" rather than its everyday association.',
      'Business English often uses exact terms: here "{word}" corresponds to {correct}.',
      'Choose {correct}; the alternatives would give a different impression in a professional context.',
      'The prompt "{word}" tests a workplace expression, and {correct} is the option that fits that register.',
      'Match "{word}" with {correct} to avoid confusing it with the unrelated choices.',
    ],
    zh: [
      '在商务语境中，“{word}”意为“{correct}”，其他选项指不同事务。',
      '本题答案为“{correct}”，它是“{word}”在职场中的准确表达。',
      '“{word}”对应的商务术语是“{correct}”，而非“{others}”。',
      '正确答案是“{correct}”，符合商务英语中的专业含义。',
    ],
  },
  {
    test: /^atq/i,
    en: [
      'The academic term "{word}" is defined by {correct}; the alternatives are less precise in a scholarly context.',
      'In this item, "{word}" aligns with {correct}, the term used in research and essay writing.',
      'The answer {correct} captures the technical sense of "{word}"; the other options are everyday approximations.',
      'Academic English rewards precision: "{word}" means {correct} in this question.',
      'Choose {correct} because it is the established counterpart of "{word}" in academic reading.',
      'The remaining options, {others}, do not express the specific concept named by "{word}".',
      '"{word}" appears in formal texts with the meaning {correct}; the distractors lack that scope.',
      'This item tests recognition of a scholarly term: {correct} is the matching definition.',
      'Substituting {correct} for "{word}" preserves the argument being made in the sentence.',
      'The correct response is {correct}, which keeps the level of formality appropriate to "{word}".',
    ],
    zh: [
      '学术术语“{word}”对应“{correct}”，其他选项不够精确。',
      '本题应选“{correct}”，它是“{word}”在学术语境中的含义。',
      '“{word}”的准确释义是“{correct}”，而非“{others}”。',
      '正确答案是“{correct}”，符合学术写作中的专业用法。',
    ],
  },
  {
    test: /^avq/i,
    en: [
      'This advanced vocabulary item pairs "{word}" with {correct}; the alternatives differ in nuance rather than in basic meaning.',
      '"{word}" carries the particular sense of {correct}, which is why the other options are not exact.',
      'At this level, the distinction is fine: {correct} is the only choice that fully matches "{word}".',
      'The answer is {correct}; {others} are near neighbours that would weaken the intended meaning.',
      'Choosing {correct} demonstrates control of register, not just recognition of a familiar word.',
      'The context around "{word}" demands {correct}, because the alternatives change the emphasis.',
      'Advanced learners should note that "{word}" means {correct} here, even though other senses exist.',
      'The correct option, {correct}, preserves both meaning and tone in this sentence.',
      'Read the sentence slowly: the structure supports {correct} and rules out the other choices.',
      'The pairing of "{word}" with {correct} is what makes the sentence precise and natural.',
    ],
    zh: [
      '高级词汇题：“{word}”在此意为“{correct}”，其他选项只是近义。',
      '“{word}”的细微含义是“{correct}”，因此其余选项不够准确。',
      '本题应选“{correct}”，它在语义和语气上都与“{word}”吻合。',
      '正确答案是“{correct}”，其他选项会改变句子的表达重点。',
    ],
  },
  {
    test: /^mega-q|^mega/i,
    en: [
      'The mega-quiz item asks for the meaning of "{word}"; {correct} is the option that satisfies the sentence.',
      'Here "{word}" is used with the sense of {correct}; the remaining options belong to other semantic fields.',
      'The correct answer is {correct}. Checking it against the sentence around "{word}" confirms the choice.',
      'This item checks both recognition and use: {correct} is the only choice that fits "{word}" naturally.',
      'The alternatives, {others}, are valid English but do not express what "{word}" means in this context.',
      'Use the whole question as evidence: "{word}" points to {correct}, not to a loosely related idea.',
      'Selecting {correct} shows that the meaning of "{word}" has been understood rather than guessed.',
      'The answer {correct} matches the register, level and precise sense of "{word}".',
      '"{word}" and {correct} belong together in this vocabulary set; the distractors test careful reading.',
      'The sentence is complete and coherent only when "{word}" is understood as {correct}.',
    ],
    zh: [
      '本题答案为“{correct}”，它准确对应“{word}”的含义。',
      '“{word}”在此指“{correct}”，其他选项与题意不符。',
      '根据句子语境，“{word}”应选择“{correct}”。',
      '正确答案是“{correct}”，代入后句意完整、自然。',
    ],
  },
];

const DEFAULT_FAMILY: ExplanationFamily = FAMILIES[0];
const familyOf = (id: string): ExplanationFamily =>
  FAMILIES.find((family) => family.test.test(id)) || DEFAULT_FAMILY;

export function generateExplanation(q: QuizQuestionMeta): { explanation: string; explanationZh: string } {
  const correct = String(q.correctAnswer ?? '').trim();
  const options = Array.isArray(q.options) ? q.options.map((o) => String(o)) : [];
  const others = options.filter((o) => o !== correct);
  const word = String(q.word ?? '').trim();
  const family = familyOf(String(q.id || ''));
  const seed = hash(`${q.id}|${word}|${correct}`);
  const values = { word, correct, others: joinList(others) };
  const fill = (pattern: string) => pattern.replace(/\{(word|correct|others)\}/g, (_, key: string) => values[key as keyof typeof values] || '');

  let explanation = fill(family.en[seed % family.en.length]);
  if (q.definition) explanation += ` ${word} means ${q.definition.replace(/\s*\.$/, '')}.`;
  if (q.example) explanation += ` The example "${q.example}" shows this meaning in use.`;
  const explanationZh = fill(family.zh[seed % family.zh.length]) +
    (q.definitionZh ? ` ${q.definitionZh}` : '') +
    (q.exampleZh ? ` 例句：${q.exampleZh}` : '');

  return { explanation, explanationZh };
}

const CEFR_BY_LEVEL: Record<string, string[]> = {
  elementary: ['A1', 'A2'],
  junior: ['A2', 'B1'],
  senior: ['B1', 'B2'],
  university: ['B2', 'C1'],
};

const typeFor = (q: QuizQuestionMeta): QuestionType => {
  const prompt = String(q.word || '');
  if (prompt.includes('____') || prompt.includes('_____')) return 'cloze';
  if (/翻译|translate|translation/i.test(prompt)) return 'translation';
  if (q.options.length === 2 && /match|配对|同义/i.test(prompt)) return 'matching';
  return 'mcq';
};

/** Fill missing explanations, types, CEFR bands and recoverable phonetics. */
export function withQuizMetadata<T extends QuizQuestionMeta>(questions: T[]): T[] {
  // Some banks omitted IPA even though the same word appears with IPA in a
  // sibling bank. Reuse that published transcription rather than inventing one.
  const phoneticByWord = new Map<string, string>(
    Object.entries(QUIZ_PHONETICS).map(([word, ipa]) => [word.toLowerCase(), ipa]),
  );
  questions.forEach((q) => {
    const key = String(q.word || '').trim().toLowerCase();
    if (q.phonetic && key && !phoneticByWord.has(key)) phoneticByWord.set(key, q.phonetic);
  });

  return questions.map((q) => {
    const keepEn = !!q.explanation && countEnglishWords(q.explanation) >= 20;
    const keepZh = !!q.explanationZh && !!String(q.explanationZh).trim();
    const band = CEFR_BY_LEVEL[String(q.level).toLowerCase()] || ['A2', 'B1'];
    let explanation: string;
    let explanationZh: string;
    if (keepEn) {
      explanation = q.explanation as string;
      explanationZh = keepZh ? (q.explanationZh as string) : enrichQuizQuestion(q).explanationZh;
    } else {
      const enriched = enrichQuizQuestion(q);
      explanation = enriched.explanation;
      explanationZh = enriched.explanationZh;
    }
    return {
      ...q,
      phonetic: q.phonetic || phoneticByWord.get(String(q.word || '').trim().toLowerCase()),
      type: q.type || typeFor(q),
      cefr: q.cefr || band[hash(q.id) % band.length],
      explanation,
      explanationZh,
    };
  });
}
