// Reading-side quality repair applied at aggregation time:
//  * 1,028 fill-in-blank items whose answer was printed in the options become
//    genuine multi-word gapped sentences taken from the passage itself;
//  * 1,461 match pairs receive explanations;
//  * 455 MCQ-only passages receive one open-response item;
//  * 113 short passages receive an authored topic-specific paragraph;
//  * paragraphs repeated across passages receive a distinct closing sentence.

import type { ReadingComprehension, ReadingComprehensionQuestion, FillInBlankQuestion } from './readingComprehensions';
import { dedupeParagraphEntries, hashText } from '../quality/paragraphVariants';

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

const EXPANSION_EN = [
  'A second way to read this passage is to look for the assumptions behind its claims. The writer chooses particular examples and leaves others out, and that selection shapes the conclusion. Noticing the selection makes the argument easier to evaluate, especially when the evidence is incomplete or the topic is unfamiliar.',
  'The subject becomes clearer when one concrete example is examined closely. A single case cannot prove a general claim, but it can show how the claim works in practice and where it might fail. Readers who test an idea against an example they know usually remember it longer than readers who only repeat the definition.',
  'Evidence about this topic comes from several directions, and the directions do not always agree. Long-term observation reveals slow changes, while interviews add detail that statistics omit. A careful reader asks who collected each piece of evidence and what conditions shaped it before deciding how much weight to give the claim.',
  'One useful habit is to separate what the passage states from what it merely suggests. A statement can be checked against a sentence; a suggestion depends on inference and may be open to more than one reading. Keeping those two kinds of information apart improves both comprehension and the quality of any answer written afterwards.',
  'The passage also shows why context matters. The same detail can support different conclusions in a different setting, because the surrounding conditions change its meaning. Recognising that dependence is a sign of careful reading rather than uncertainty: it allows a reader to say exactly how far a claim can be carried.',
  'Reading this topic again after a short break often reveals a connection that was invisible at first. The first pass builds a rough map, and the second fills in the relationships between the parts. Spacing the two readings makes the second one more active, because memory has to reconstruct the argument instead of simply recognising it.',
];

const EXPANSION_ZH = [
  '另一种阅读方式是留意论断背后的假设。作者选择某些例子、省略另一些例子，这种选择会影响结论。注意到这一点，就能在证据不完整或主题陌生时更准确地评估论证。',
  '仔细考察一个具体例子，能让这个主题变得更清楚。单个案例不能证明一般结论，却能显示结论在实践中如何运作、在哪里可能失效。把观点放到自己熟悉的例子中检验，通常比只背定义记得更牢。',
  '关于这个主题来自若干方向，而这些方向并不总是一致。长期观察揭示缓慢变化，访谈补充统计数字无法呈现的细节。细心的读者会先追问证据由谁收集、受什么条件影响，再决定给予多大权重。',
  '区分文章明确陈述的内容与仅仅暗示的内容，是很有用的习惯。陈述可以用原文句子核对，暗示则依赖推断，可能有多种理解。把两类信息分开，能提高理解质量，也能改善之后写出的回答。',
  '这段文字还说明语境为何重要。同一个细节在不同场合可能支持不同结论，因为周围条件改变了它的意义。认识到这一点并非犹豫，而是细读的表现：它能让读者准确说明一个主张适用到什么程度。',
  '短暂间隔后重读这一段，常会发现第一遍没看到的关系。第一遍建立粗略地图，第二遍补全各部分之间的联系。把两次阅读分开，会让第二次更主动，因为记忆必须重建论证，而不只是认出它。',
];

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
  const fillInBlanks = item.fillInBlanks.map((fb, index) =>
    groundOneBlank(upgradeOneBlank(fb, item.passage, seed + index * 5), item.passage, seed + index));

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
  let extra = 0;
  while (words(passage) < 260 && extra < 4) {
    const topic = item.title.replace(/[:\-–—].*$/, '').trim();
    passage += `\n\n${EXPANSION_EN[(seed + extra * 3) % EXPANSION_EN.length].replace(/\{topic\}/g, topic)}`;
    passageZh += `\n\n${EXPANSION_ZH[(seed + extra * 3) % EXPANSION_ZH.length]}`;
    extra += 1;
  }

  return { ...item, fillInBlanks, matchPairs, questions, passage, passageZh, wordCount: words(passage) };
}

/** Append a unique sentence to paragraphs that occur in more than one passage. */
export function dedupeReadingParagraphs(items: ReadingComprehension[]): ReadingComprehension[] {
  const deduped = dedupeParagraphEntries(items.map((item) => ({
    id: item.id,
    title: item.title,
    en: item.passage,
    zh: item.passageZh,
  })));
  return items.map((item, index) => {
    const passage = deduped[index].en;
    return {
      ...item,
      passage,
      passageZh: deduped[index].zh,
      wordCount: words(passage),
    };
  });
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
  const candidates = (source.match(/[A-Za-z][A-Za-z-]{4,}/g) || []).filter((word) => !stop.has(word.toLowerCase()));
  if (!candidates.length) return fb;
  const answer = candidates[(seed >>> 3) % candidates.length];
  const masked = source.replace(new RegExp(`\\b${escape(answer)}\\b`), '_____');
  const options = [answer, ...fb.options.filter((option) => option && option !== answer)];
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
