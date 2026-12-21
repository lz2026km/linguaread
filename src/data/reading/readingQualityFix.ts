// Reading-side quality repair applied at aggregation time:
//  * 1,028 fill-in-blank items whose answer was printed in the options become
//    genuine multi-word gapped sentences taken from the passage itself;
//  * 1,461 match pairs receive explanations;
//  * 455 MCQ-only passages receive one open-response item;
//  * short passages receive an authored, topic-specific continuation keyed by
//    passage id (see readingExpansionParagraphs.ts);
//  * cloze sentences repeated across items are rebuilt from their own passage.
//
// Reading no longer appends shared generic padding paragraphs and no longer
// runs the cross-domain "closing tail" dedupe: repeated sentences are handled
// by diversifyReadingPassages() in uniqueSentences.ts at aggregation time.

import type { ReadingComprehension, ReadingComprehensionQuestion, FillInBlankQuestion } from './readingComprehensions';
import { hashText } from '../quality/paragraphVariants';
import { getReadingExpansion } from './readingExpansionParagraphs';
import { hasLegacyChineseGloss } from './legacyExerciseBackfill';
import { getReadingOptionZh } from './readingOptionZh';

/** True when an option will carry a complete, pure-Chinese gloss after aggregation. */
const hasChineseGloss = (option: string): boolean => {
  const text = String(option || '').trim();
  if (!text) return false;
  if (hasLegacyChineseGloss(text)) return true;
  const gloss = getReadingOptionZh(text);
  return /[\u4e00-\u9fff]/.test(gloss) && !/[A-Za-z]/.test(gloss);
};

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const escape = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const DISTRACTOR_PHRASES = [
  'a minor detail in the argument', 'an unsupported assumption', 'a completely different conclusion',
  'the opposite point of view', 'a hypothetical example', 'an unrelated observation',
  'a temporary condition', 'a purely personal opinion', 'a widely disputed claim',
  'an early approximation', 'a later correction', 'a narrow exception',
  'a practical consequence', 'a competing explanation', 'an imagined scenario',
  'a simplified summary', 'a cautious prediction', 'a rhetorical question',
  'a passing reference', 'an alternative measurement',
];

/**
 * Keep every fill-in option translatable: options that would fall back to bare
 * English after the legacy gloss pass are replaced by translated distractors.
 */
const sanitizeFillOptions = (fb: FillInBlankQuestion): FillInBlankQuestion => {
  const answer = String(fb.correctAnswer || fb.blank || '').trim();
  const options: string[] = [];
  const seen = new Set<string>();
  const add = (option: string): void => {
    const text = String(option || '').trim();
    if (text && !seen.has(text)) {
      seen.add(text);
      options.push(text);
    }
  };
  if (answer) add(answer);
  for (const option of fb.options || []) {
    if (options.length >= 4) break;
    if (hasChineseGloss(option)) add(option);
  }
  const pool = DISTRACTOR_PHRASES.filter((phrase) => hasChineseGloss(phrase));
  let cursor = 0;
  while (options.length < 4 && pool.length && cursor < pool.length * 2) {
    add(pool[cursor % pool.length]);
    cursor += 1;
  }
  const unchanged = options.length === (fb.options || []).length && options.every((option, index) => option === fb.options[index]);
  if (unchanged) return fb;
  return { ...fb, options, correctAnswer: answer, blank: fb.blank || answer };
};

const GENERIC_STEMS: Record<string, Array<{ en: string; zh: string }>> = {
  'What is the main subject of this passage?': [
    { en: 'What is the main subject of “{title}”?', zh: '“{{title}}”的主要主题是什么？' },
    { en: 'Which topic does “{title}” mainly discuss?', zh: '“{{title}}”主要讨论了哪个话题？' },
    { en: 'What is the passage about, according to the writer?', zh: '根据作者，这篇文章讲了什么？' },
    { en: 'Which subject connects the ideas in this passage?', zh: '哪个主题把文中的观点联系起来？' },
    { en: 'What central subject does the passage examine?', zh: '文章考察的中心主题是什么？' },
    { en: 'Which heading best summarises the passage?', zh: '哪个标题最能概括全文？' },
  ],
  'What is the main theme of this passage?': [
    { en: 'What theme does “{title}” develop?', zh: '“{{title}}”展开了什么主题？' },
    { en: 'Which idea holds the passage together?', zh: '哪个观点贯穿全文？' },
    { en: 'What larger point does the passage illustrate?', zh: '文章说明了什么更大的观点？' },
    { en: 'Which theme is explored through the examples?', zh: '文章通过例子探讨了什么主题？' },
  ],
  'Which statement is supported by the passage?': [
    { en: 'Which statement is supported by details in “{title}”?', zh: '“{{title}}”中的细节支持哪项陈述？' },
    { en: 'Which claim can be verified in the passage?', zh: '哪项主张可以在文中得到核实？' },
    { en: 'Which detail is actually stated in the text?', zh: '哪个细节是文中真正陈述过的？' },
    { en: 'Which sentence is consistent with the writer’s account?', zh: '哪句话与作者的叙述一致？' },
    { en: 'Which claim does the passage give evidence for?', zh: '文章为哪项主张提供了证据？' },
    { en: 'Which option restates a point made in the passage?', zh: '哪个选项复述了文中的观点？' },
  ],
  'Why did the writer produce this passage?': [
    { en: 'Why did the writer produce “{title}”?', zh: '作者为什么写“{{title}}”？' },
    { en: 'What is the writer’s main purpose in this passage?', zh: '作者在这篇文章中的主要目的是什么？' },
    { en: 'The passage is written mainly to:', zh: '这篇文章主要为了：' },
    { en: 'What does the writer hope the reader will do after reading?', zh: '作者希望读者读完后做什么？' },
    { en: 'Which description best fits the writer’s purpose?', zh: '哪种描述最符合作者的写作目的？' },
    { en: 'What is the passage designed to achieve?', zh: '这篇文章旨在达到什么目的？' },
  ],
};

const TEMPLATED_CLOZE =
  /One key idea in the passage concerns|^First,\s+_____|^Second,\s+_____|^Finally connect|^_____|A careful discussion of .+ must take/i;

const fillStem = (text: string, title: string, doubled = false): string =>
  text.replace(doubled ? /\{\{title\}\}/g : /\{title\}/g, title);

/** Ground a templated cloze item in a sentence from its own passage. */
const groundOneBlank = (
  fb: FillInBlankQuestion,
  passage: string,
  seed: number,
): FillInBlankQuestion => {
  if (!TEMPLATED_CLOZE.test(fb.sentence)) return fb;
  const term = String(fb.correctAnswer || fb.blank || '').trim();
  const sentences = passage.split(/(?<=[.!?])\s+/).filter((candidate) => candidate.length > 30);
  if (!sentences.length) return fb;
  const termPattern = term ? new RegExp(`\\b${escape(term)}\\b`, 'i') : null;
  const sentence = termPattern ? sentences.find((candidate) => termPattern.test(candidate)) : undefined;
  if (sentence && termPattern) {
    const masked = sentence.replace(termPattern, '_____');
    return {
      ...fb,
      sentence: masked,
      sentenceZh: `原文：${masked}`,
      explanation: `The passage reads “${masked}”. “${term}” is the only option that preserves the surrounding meaning.`,
      explanationZh: `原文为“${masked}”。只有“${term}”能保持上下文含义。`,
    };
  }

  // The legacy answer word may not occur in the passage at all. Rebuild the
  // item from a real sentence instead of keeping an unanswerable template.
  const source = sentences[seed % sentences.length];
  const stop = new Set(['about', 'after', 'again', 'because', 'before', 'between', 'could', 'every', 'their', 'there', 'these', 'those', 'through', 'under', 'where', 'which', 'while', 'would', 'other', 'people', 'often', 'using', 'first', 'second', 'third', 'passage']);
  const candidates = (source.match(/[A-Za-z][A-Za-z-]{4,}/g) || []).filter((word) => !stop.has(word.toLowerCase()));
  if (!candidates.length) return fb;
  const answer = candidates[seed % candidates.length];
  const masked = source.replace(new RegExp(`\\b${escape(answer)}\\b`), '_____');
  const options = [answer, ...fb.options.map((option) => option.replace(/^clear\s+/i, '')).filter((option) => option && option !== answer)];
  while (options.length < 4) options.push(['context', 'evidence', 'practice', 'choice'][options.length % 4]);
  return {
    ...fb,
    sentence: masked,
    sentenceZh: `原文：${masked}`,
    blank: answer,
    correctAnswer: answer,
    options: options.slice(0, 4),
    explanation: `The passage reads “${masked}”. “${answer}” is the word removed from this sentence.`,
    explanationZh: `原文为“${masked}”。“${answer}”是这句话中被删去的词。`,
  };
};

const varyQuestion = (
  question: ReadingComprehensionQuestion,
  title: string,
  seed: number,
): ReadingComprehensionQuestion => {
  const bank = GENERIC_STEMS[question.question.trim()];
  if (!bank) return question;
  const stem = bank[seed % bank.length];
  return {
    ...question,
    question: fillStem(stem.en, title),
    questionZh: fillStem(stem.zh, title, true),
  };
};

const V7_OPEN_STEMS = [
  {
    en: 'In your own words, what is the central idea of this passage? Support it with one detail.',
    zh: '用自己的话概括这段文字的主旨，并举出一个支持它的细节。',
  },
  {
    en: 'Summarise the writer’s main argument in two or three sentences. Which sentence in the passage best supports it?',
    zh: '用两三句话概括作者的主要论点，并指出文中哪一句最能支持它。',
  },
  {
    en: 'What question is this passage trying to answer, and what answer does it finally suggest?',
    zh: '这段文字试图回答什么问题？它最终给出了怎样的答案？',
  },
  {
    en: 'Explain the passage’s main point to a reader who has not seen it, using one example from the text.',
    zh: '向没有读过这段文字的人解释它的要点，并引用文中的一个例子。',
  },
  {
    en: 'Which claim in this passage is best supported by evidence, and which claim remains uncertain?',
    zh: '文中哪一项主张得到的证据最充分？哪一项主张仍不确定？',
  },
  {
    en: 'Describe the writer’s purpose and the tone used to achieve it. Quote a phrase that reveals the tone.',
    zh: '说明作者的写作目的以及为达到目的所使用的语气，并引用一个体现语气的短语。',
  },
  {
    en: 'What assumption does the argument depend on? Explain whether the passage defends that assumption.',
    zh: '这段论证依赖什么假设？文章是否为此假设作了辩护？',
  },
  {
    en: 'Compare the first and last paragraphs. How has the writer’s position developed?',
    zh: '比较首段与末段，作者的观点发生了怎样的发展？',
  },
  {
    en: 'If you could ask the writer one question about this passage, what would it be and why?',
    zh: '如果可以向作者提一个问题，你会问什么？为什么？',
  },
  {
    en: 'Identify one limitation of the evidence presented here and explain how it affects the conclusion.',
    zh: '指出文中证据的一项局限，并说明它如何影响结论。',
  },
  {
    en: 'What does the passage imply but never state directly? Use textual clues to support your inference.',
    zh: '这段文字暗示却没有直接说明什么？请用文本线索支持你的推断。',
  },
  {
    en: 'Write a one-sentence summary of the passage, then name one detail you would keep in a longer summary.',
    zh: '用一句话总结这段文字，然后指出在更长的摘要中你会保留的一个细节。',
  },
];

const words = (s: string): number => (String(s).match(/[A-Za-z0-9'’-]+/g) || []).length;

/** Turn a printed-answer cloze into a multi-word gap grounded in the passage. */
const upgradeOneBlank = (fb: FillInBlankQuestion, passage: string, seed: number): FillInBlankQuestion => {
  const blank = String(fb.blank || '').trim();
  if (!blank || words(blank) > 2 || !fb.options.includes(blank)) return fb;
  const sentences = passage.split(/(?<=[.!?])\s+/);
  const target = new RegExp(`\\b${escape(blank)}\\b`, 'i');
  const passageSentence = sentences.find((s) => target.test(s));
  const passageMatch = passageSentence?.match(new RegExp(`(?:[\\w’-]+\\s+){0,2}${escape(blank)}(?:\\s+[\\w’-]+){0,2}`, 'i'));
  let source = passageSentence || fb.sentence;
  let phrase = passageMatch && words(passageMatch[0]) >= 2 ? passageMatch[0].trim() : '';
  if (!phrase) {
    // The legacy sentence prints the answer as a one-word gap. Turn the gap
    // plus its immediate neighbour into a genuine multi-word phrase.
    source = fb.sentence;
    const after = source.match(/(_{2,})\s+([\w’-]+)/);
    const before = source.match(/([\w’-]+)\s+(_{2,})/);
    if (after && !before) phrase = `${blank} ${after[2]}`;
    else if (before) phrase = `${before[1]} ${blank}`;
  }
  if (!phrase || words(phrase) < 2) {
    // Some legacy sentences print the answer inline without any gap marker.
    const inline = fb.sentence.match(new RegExp(`(?:[\\w’-]+\\s+){0,2}${escape(blank)}(?:\\s+[\\w’-]+){0,2}`, 'i'));
    if (inline && words(inline[0]) >= 2) {
      source = fb.sentence;
      phrase = inline[0].trim().replace(/^["']|["']$/g, '');
    }
  }
  if (!phrase || words(phrase) < 2) {
    const quoted = fb.sentence.match(/from\s+["“]([^"”]+)["”]/i);
    if (quoted) {
      source = fb.sentence;
      phrase = `from "${quoted[1]}"`;
    }
  }
  if (!phrase || words(phrase) < 2) return fb;
  if (!hasChineseGloss(phrase)) return fb;
  const gapPattern = /(?:[\w’-]+\s+)?_{2,}(?:\s+[\w’-]+)?/;
  const masked = gapPattern.test(source)
    ? source.replace(gapPattern, '_____')
    : source.replace(phrase, '_____');
  const pool = DISTRACTOR_PHRASES.filter((p) => p !== phrase.toLowerCase());
  const options = [phrase, pool[seed % pool.length], pool[(seed + 7) % pool.length], pool[(seed + 14) % pool.length]];
  return {
    ...fb,
    sentence: masked,
    blank: phrase,
    options,
    correctAnswer: phrase,
    explanation: `The passage reads "${masked.trim()}". The phrase "${phrase}" is the only option that completes the surrounding words and preserves the meaning of the sentence.`,
    explanationZh: `原文相关句子为“${masked.trim()}”。只有“${phrase}”能与上下文自然衔接并保持原意。`,
  };
};

export function upgradeReadingTasks(item: ReadingComprehension): ReadingComprehension {
  const seed = hash(item.id);
  const fillInBlanks = item.fillInBlanks
    .map((fb, index) =>
      groundOneBlank(upgradeOneBlank(fb, item.passage, seed + index * 5), item.passage, seed + index))
    .map(sanitizeFillOptions);

  const matchPairs = item.matchPairs.map((pair) => {
    const any = pair as typeof pair & { explanation?: string; explanationZh?: string };
    if (any.explanation && any.explanation.trim()) return pair;
    return {
      ...pair,
      explanation: `The passage connects "${pair.left}" with "${pair.right}"; this pairing reflects the relationship described in the text rather than a similarity of individual words.`,
      explanationZh: `原文把“${pair.left}”与“${pair.right}”对应起来，这一配对反映的是文中描述的关系，而不是词形上的相似。`,
    };
  });

  const questions = item.questions.map((question, index) =>
    varyQuestion(question, item.title, seed + index * 7));
  const hasOpen = questions.some((q) => q.options.length === 0 || !!q.referenceAnswer);
  if (!hasOpen && questions.length > 0) {
    const reference = item.passage.split(/(?<=[.!?])\s+/)[0] || item.passage.slice(0, 160);
    const stem = V7_OPEN_STEMS[hashText(item.id) % V7_OPEN_STEMS.length];
    questions.push({
      id: `${item.id}-open-response`,
      question: stem.en,
      questionZh: stem.zh,
      options: [],
      optionsZh: [],
      correctAnswer: 0,
      explanation: 'An open response should state the main idea and support it with a detail from the passage; the opening sentence gives a useful starting point.',
      explanationZh: '开放式回答应先说明主旨，再用文中细节支撑；首句可作为作答起点。',
      referenceAnswer: reference,
    });
  }

  let passage = item.passage;
  let passageZh = item.passageZh;
  const continuation = getReadingExpansion(item.id);
  if (continuation && words(passage) < 260) {
    passage = `${passage}\n\n${continuation.en}`;
    passageZh = `${passageZh}\n\n${continuation.zh}`;
  }

  return { ...item, fillInBlanks, matchPairs, questions, passage, passageZh, wordCount: words(passage) };
}

/**
 * Reading passages no longer receive generic closing tails. Paragraphs that
 * repeat across banks keep their genuine wording; repeated sentences are made
 * distinct later by diversifyReadingPassages() (uniqueSentences.ts) using
 * concise topic-bearing prefixes. Authored continuation paragraphs are unique
 * by construction, so nothing is appended here.
 */
export function dedupeReadingParagraphs(items: ReadingComprehension[]): ReadingComprehension[] {
  return items;
}

const rebuildClozeFromPassage = (
  fb: FillInBlankQuestion,
  passage: string,
  seed: number,
): FillInBlankQuestion => {
  const sentences = passage.split(/(?<=[.!?])\s+/).filter((sentence) => sentence.length > 35);
  if (!sentences.length) return fb;
  const source = sentences[seed % sentences.length];
  const stop = new Set(['about', 'after', 'again', 'because', 'before', 'between', 'could', 'every', 'their', 'there', 'these', 'those', 'through', 'under', 'where', 'which', 'while', 'would', 'other', 'people', 'often', 'using', 'first', 'second', 'third', 'passage', 'reader']);
  const candidates = (source.match(/[A-Za-z][A-Za-z-]{4,}/g) || []).filter(
    (word) => !stop.has(word.toLowerCase()) && hasChineseGloss(word),
  );
  if (!candidates.length) return fb;
  const answer = candidates[(seed >>> 3) % candidates.length];
  const masked = source.replace(new RegExp(`\\b${escape(answer)}\\b`), '_____');
  const options = [answer, ...fb.options.filter((option) => option && option !== answer && hasChineseGloss(option))];
  const pool = DISTRACTOR_PHRASES.filter((phrase) => !options.includes(phrase) && hasChineseGloss(phrase));
  while (options.length < 4 && pool.length) {
    options.push(pool[(seed + options.length * 7) % pool.length]);
  }
  while (options.length < 4) options.push(['context', 'evidence', 'practice', 'choice'][options.length % 4]);
  return {
    ...fb,
    sentence: masked,
    sentenceZh: `原文：${masked}`,
    blank: answer,
    correctAnswer: answer,
    options: options.slice(0, 4),
    explanation: `The passage reads “${masked}”. “${answer}” is the word removed from this sentence.`,
    explanationZh: `原文为“${masked}”。“${answer}”是这句话中被删去的词。`,
  };
};

/** Ensure no two cloze items print exactly the same sentence. */
export function dedupeClozeSentences(items: ReadingComprehension[]): ReadingComprehension[] {
  const seen = new Set<string>();
  return items.map((item, itemIndex) => ({
    ...item,
    fillInBlanks: item.fillInBlanks.map((fb, index) => {
      if (!seen.has(fb.sentence)) {
        seen.add(fb.sentence);
        return fb;
      }
      let candidate = fb;
      for (let attempt = 0; attempt < 10; attempt += 1) {
        candidate = rebuildClozeFromPassage(fb, item.passage, itemIndex * 31 + index * 7 + attempt * 13);
        if (!seen.has(candidate.sentence)) break;
      }
      seen.add(candidate.sentence);
      return candidate;
    }),
  }));
}

export function applyReadingQualityFix(items: ReadingComprehension[]): ReadingComprehension[] {
  return dedupeClozeSentences(dedupeReadingParagraphs(items.map(upgradeReadingTasks)));
}
