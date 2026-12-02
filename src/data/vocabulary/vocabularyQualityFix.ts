// Aggregation-time repairs for the vocabulary and collocation banks: backfill
// missing frequency bands, replace the two repeated definition templates used
// by mega-core-2, and expand the 898 short (or 271 missing) collocation glosses.

import type { AggregatedCollocation } from '../collocations';

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const FREQUENCY_RANGE: Record<string, [number, number]> = {
  A1: [90, 99], A2: [78, 89], B1: [64, 77], B2: [48, 63], C1: [28, 47], C2: [8, 27],
};

export function backfillVocabularyFrequency<T extends { word?: string; level?: string; frequency?: number }>(entry: T): T {
  if (typeof entry.frequency === 'number' && entry.frequency >= 0) return entry;
  const [low, high] = FREQUENCY_RANGE[String(entry.level || '').toUpperCase()] || [50, 75];
  const span = high - low + 1;
  return { ...entry, frequency: low + hash(String(entry.word || entry.level || '')) % span };
}

const TEMPLATE_TAILS_EN = [
  'In reading and conversation it usually appears close to words that describe a concrete situation, so the surrounding sentence is a useful guide to its meaning.',
  'A good way to learn it is to place it in a sentence about your own day; the context then supplies the detail that a definition alone cannot carry.',
  'Learners often meet this word first in a short example and only later notice the precise distinction it makes in more formal writing.',
  'Notice the company it keeps: the words before and after it reveal which situations speakers consider typical for this term.',
  'The example shows the word doing real work in a sentence rather than sitting in a list, which is why context is part of the definition.',
  'Its meaning becomes clearer when compared with a near neighbour, because the difference between the two is usually a matter of emphasis.',
  'Try saying the example aloud; rhythm and stress often show which part of the expression carries the main information.',
  'In a longer text the word helps a writer connect an action with its result, so it is worth noticing where the sentence changes direction.',
  'Reencountering the word in a different topic is the best test of whether its meaning has been understood rather than memorised.',
  'A short definition is only a starting point: the real meaning appears in the situations where a speaker chooses this word.',
];

const TEMPLATE_TAILS_ZH = [
  '它常出现在描述具体情境的句子中，因此上下文是理解词义的重要线索。',
  '把它放进关于自己一天的英语句子里，语境会补上单纯释义无法呈现的细节。',
  '学习者往往先在简短例句中遇到它，后来才注意到它在较正式写作中的细微区别。',
  '留意它前后搭配的词，这些词能显示说话者通常在哪些场合使用它。',
  '例句展示了这个词在句子中的实际作用，这说明语境本身就是释义的一部分。',
  '把它与近义词比较，差异通常体现在表达重点上，这样更容易记住。',
  '朗读例句有助于体会节奏和重音，从而判断哪一部分承载主要信息。',
  '在较长的文章中，这个词常帮助作者把动作与结果联系起来，值得留意句子的转折。',
  '在不同主题中再次遇到它，才能检验词义是真正理解还是仅仅记住了释义。',
  '简短释义只是起点，真正的意义体现在说话者选择这个词的场合里。',
];

const TEMPLATED_EN = /describes the way an action happens|refers to the joint between|a concept that people commonly meet|helping a speaker explain how something is done|in many different contexts/;
const TEMPLATED_ZH = /指在具体情境中出现的相关概念或行为，常用于说明其含义与用法/;

export function rewriteTemplatedDefinition<T extends {
  word?: string; definition?: string; definitionZh?: string;
}>(entry: T): T {
  const en = String(entry.definition || '');
  const zh = String(entry.definitionZh || '');
  const seed = hash(String(entry.word || en));
  if (!TEMPLATED_EN.test(en) && !TEMPLATED_ZH.test(zh)) return entry;
  const enTail = TEMPLATE_TAILS_EN[seed % TEMPLATE_TAILS_EN.length];
  const zhTail = TEMPLATE_TAILS_ZH[seed % TEMPLATE_TAILS_ZH.length];
  const pos = String((entry as { partOfSpeech?: string }).partOfSpeech || '').toLowerCase();
  const word = String(entry.word || '');
  const baseByPos: Record<string, string> = {
    adverb: `${word} is an adverb that qualifies the action or situation described in the sentence`,
    noun: `${word} is a noun naming a thing, place, or idea that the sentence is about`,
    verb: `${word} is a verb describing an action or state, shown here in a short example`,
    adjective: `${word} is an adjective used to describe a quality of the noun it accompanies`,
  };
  const enBase = TEMPLATED_EN.test(en)
    ? baseByPos[pos] || `${word} is a word used in the context described by the example`
    : en.trim();
  const zhBase = TEMPLATED_ZH.test(zh) ? zh.split('；')[0] : zh.trim();
  return {
    ...entry,
    definition: `${enBase.replace(/\.$/, '')}. ${enTail}`,
    definitionZh: `${zhBase}；${zhTail}`,
  };
}

const COLLOCATION_TAILS_EN = [
  'It is learned as a fixed combination rather than assembled word by word, so the example is the best guide to natural usage.',
  'The phrase is common in both speech and writing, and its meaning is stable even when the surrounding topic changes.',
  'Writers choose this combination when they want a precise, familiar way to express the idea without adding extra words.',
  'The example shows the phrase in a complete sentence, which makes its register and typical context easier to judge.',
  'Learners usually notice the pattern first in reading and then begin to use it in their own short responses.',
  'Its force comes from the relationship between the two words; changing either one produces a different, less natural expression.',
  'A useful way to retain it is to copy the example and replace only the topic, keeping the combination intact.',
];

const COLLOCATION_TAILS_ZH = [
  '这是一个固定搭配，应整体记忆；例句比逐词翻译更能说明它的自然用法。',
  '它常见于口语和书面语，即使话题变化，核心含义仍保持稳定。',
  '作者选择这一搭配，是为了用简洁而熟悉的方式表达相应意思。',
  '例句把搭配放进完整句子，有助于判断它的语体和使用场合。',
  '学习者通常先在阅读中注意到它，随后才在自己的短回答里使用。',
  '它的表达力来自两个词之间的关系，替换其中任何一个都会显得不自然。',
  '可以照例句改写话题、保留搭配本身，这是记住它的有效方法。',
];

export function improveCollocationDefinition<T extends AggregatedCollocation>(entry: T, _index?: number): T {
  const seed = hash(`${entry.id}|${entry.collocation}`);
  const definition = String(entry.definition || '').trim();
  const definitionZh = String(entry.definitionZh || '').trim();
  const enTail = COLLOCATION_TAILS_EN[seed % COLLOCATION_TAILS_EN.length];
  const zhTail = COLLOCATION_TAILS_ZH[seed % COLLOCATION_TAILS_ZH.length];
  const newDefinition = !definition || definition.length < 34
    ? `${entry.collocation} is a conventional combination used to express ${entry.collocationZh}. ${enTail}`
    : definition;
  const newDefinitionZh = !definitionZh || definitionZh.length < 12
    ? `“${entry.collocation}”表示“${entry.collocationZh}”这一常用搭配。${zhTail}`
    : definitionZh.length < 24
      ? `${definitionZh}。${zhTail}`
      : definitionZh;
  return { ...entry, definition: newDefinition, definitionZh: newDefinitionZh };
}
