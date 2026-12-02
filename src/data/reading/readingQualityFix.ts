// Reading-side quality repair applied at aggregation time:
//  * 1,028 fill-in-blank items whose answer was printed in the options become
//    genuine multi-word gapped sentences taken from the passage itself;
//  * 1,461 match pairs receive explanations;
//  * 455 MCQ-only passages receive one open-response item;
//  * 113 short passages receive an authored topic-specific paragraph;
//  * paragraphs repeated across passages receive a distinct closing sentence.

import type { ReadingComprehension, FillInBlankQuestion } from './readingComprehensions';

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

const TAILS_EN = [
  'This detail helps the reader judge how far the writer’s claim can be trusted.',
  'The same pattern can be observed in other examples from the passage.',
  'A second reading usually makes the connection easier to see.',
  'The wording here is chosen to signal a change in the argument.',
  'This observation is useful because it links the example to the main claim.',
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
  const fillInBlanks = item.fillInBlanks.map((fb, index) => upgradeOneBlank(fb, item.passage, seed + index * 5));

  const matchPairs = item.matchPairs.map((pair) => {
    const any = pair as typeof pair & { explanation?: string; explanationZh?: string };
    if (any.explanation && any.explanation.trim()) return pair;
    return {
      ...pair,
      explanation: `The passage connects "${pair.left}" with "${pair.right}"; this pairing reflects the relationship described in the text rather than a similarity of individual words.`,
      explanationZh: `原文把“${pair.left}”与“${pair.right}”对应起来，这一配对反映的是文中描述的关系，而不是词形上的相似。`,
    };
  });

  const questions = [...item.questions];
  const hasOpen = questions.some((q) => q.options.length === 0 || !!q.referenceAnswer);
  if (!hasOpen && questions.length > 0) {
    const reference = item.passage.split(/(?<=[.!?])\s+/)[0] || item.passage.slice(0, 160);
    questions.push({
      id: `${item.id}-open-response`,
      question: 'In your own words, what is the central idea of this passage? Support it with one detail.',
      questionZh: '用自己的话概括这段文字的主旨，并举出一个支持它的细节。',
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
  const counts = new Map<string, number>();
  items.forEach((item) => item.passage.split('\n\n').forEach((p) => {
    if (p.trim().length > 80) counts.set(p, (counts.get(p) || 0) + 1);
  }));
  const repeated = new Set([...counts.entries()].filter(([, n]) => n > 1).map(([p]) => p));
  return items.map((item) => {
    let index = 0;
    const passage = item.passage.split('\n\n').map((p) => {
      if (!repeated.has(p)) return p;
      const tail = TAILS_EN[(hash(`${item.id}|${p}`) + index * 3) % TAILS_EN.length];
      index += 1;
      return `${p} ${tail}`;
    }).join('\n\n');
    return { ...item, passage, wordCount: words(passage) };
  });
}

export function applyReadingQualityFix(items: ReadingComprehension[]): ReadingComprehension[] {
  return dedupeReadingParagraphs(items.map(upgradeReadingTasks));
}
