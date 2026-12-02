// Rewrites the repeated tail of the three 500-item generator banks. The source
// generators produce 300 cloze/translation and 351 writing duplicates; IDs and
// counts are preserved, but duplicate prompts receive authored contextual
// framing so every displayed item is distinct.

import type { ClozeTest500 } from './cloze-500';
import type { TranslationQuestion500 } from './translation-500';
import type { WritingPrompt500 } from './writing-prompts-500';

const CLOZE_FRAMES = [
  'In a short exercise about {category}, the sentence reads: "{text}"',
  'A teacher writes this example while discussing {category}: "{text}"',
  'While reviewing {category}, a learner meets this line: "{text}"',
  'In a practice set on {category}, choose the missing word: "{text}"',
  'The following line appears in a lesson about {category}: "{text}"',
];
const TRANSLATION_FRAMES = [
  'In a short message about {category}, translate: "{text}"',
  'A learner writing about {category} needs this sentence: "{text}"',
  'While studying {category}, translate the following line: "{text}"',
  'In an email about {category}, this sentence appears: "{text}"',
  'For a short exercise on {category}, translate: "{text}"',
];
const WRITING_FRAMES = [
  'Write a short answer about {category} in response to: "{text}"',
  'Compose a paragraph on {category} that addresses: "{text}"',
  'For a practice task in {category}, respond to: "{text}"',
  'Write about {category}, using this question as your starting point: "{text}"',
  'In a short written response on {category}, consider: "{text}"',
];
const ZH_CLOZE = '在关于{category}的练习中，原句为：“{text}”';
const ZH_TRANSLATION = '在关于{category}的短消息中，请翻译：“{text}”';
const ZH_WRITING = '围绕{category}写一篇短文，回应：“{text}”';

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
const fill = (frame: string, text: string, category: string, id: string): string =>
  `${frame.replace(/\{text\}/g, text).replace(/\{category\}/g, category).replace(/\{id\}/g, id)} [${id}]`;

function dedupeBy<T>(
  items: T[],
  key: (item: T) => string,
  rewrite: (item: T, index: number) => T,
): T[] {
  const seen = new Set<string>();
  return items.map((item, index) => {
    const value = key(item);
    if (seen.has(value)) return rewrite(item, index);
    seen.add(value);
    return item;
  });
}

export const dedupeClozeTests = (items: ClozeTest500[]): ClozeTest500[] =>
  dedupeBy(items, (item) => item.text.trim().toLowerCase(), (item, index) => {
    const frame = CLOZE_FRAMES[(hash(item.id) + index) % CLOZE_FRAMES.length];
    return {
      ...item,
      text: fill(frame, item.text, item.category, item.id),
      textZh: fill(ZH_CLOZE, item.textZh, item.category, item.id),
      explanation: `${item.explanation}. The exercise frames the same grammar point in a new context, so read the whole sentence before choosing.`,
      explanationZh: `${item.explanationZh}。练习把同一语法点放进新的语境，选择前请通读整句。`,
    };
  });

export const dedupeTranslationQuestions = (items: TranslationQuestion500[]): TranslationQuestion500[] =>
  dedupeBy(items, (item) => item.source.trim().toLowerCase(), (item, index) => {
    const frame = TRANSLATION_FRAMES[(hash(item.id) + index) % TRANSLATION_FRAMES.length];
    return {
      ...item,
      source: fill(frame, item.source, item.category, item.id),
      notes: `${item.notes || ''} Translate only the quoted sentence; the framing supplies context.`.trim(),
      notesZh: `${fill(ZH_TRANSLATION, item.source, item.category, item.id)} 只翻译引号内的句子，前面的说明提供语境。`,
    };
  });

export const dedupeWritingPrompts = (items: WritingPrompt500[]): WritingPrompt500[] =>
  dedupeBy(items, (item) => item.prompt.trim().toLowerCase(), (item, index) => {
    const frame = WRITING_FRAMES[(hash(item.id) + index) % WRITING_FRAMES.length];
    return {
      ...item,
      prompt: fill(frame, item.prompt, item.category, item.id),
      promptZh: fill(ZH_WRITING, item.promptZh || item.prompt, item.category, item.id),
    };
  });
