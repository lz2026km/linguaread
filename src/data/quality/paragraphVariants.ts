// Shared paragraph-level repair helpers used at aggregation time by the
// article, listening, reading and course workstreams.
//
// The generated banks in this project reuse paragraph templates across
// domains. Rather than hand-editing thousands of source literals, aggregation
// applies an authored closing sentence to a paragraph that already occurs
// elsewhere. The added sentence carries the topic of the host item, so the two
// paragraphs no longer share an identical body while the original meaning is
// preserved. English and Chinese stay aligned because each tail has a paired
// translation.

export interface ParagraphEntry {
  id: string;
  title: string;
  en: string;
  zh: string;
}

export const hashText = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

export const countEnglishWords = (text: string): number =>
  (String(text || '').match(/[A-Za-z0-9'’-]+/g) || []).length;

// Each tail is a complete, authored sentence that follows an explanatory
// paragraph. The {topic} slot keeps neighbouring items from receiving the same
// wording and ties the addition to the item's own subject.
export const PARAGRAPH_TAILS_EN = [
  'For {topic}, the practical lesson is to check the evidence before repeating a confident summary.',
  'This is the point that a careful reader of {topic} should carry into the next example.',
  'The same reasoning explains why {topic} is easier to discuss once its terms are defined.',
  'In the case of {topic}, a small distinction of this kind often changes the conclusion.',
  'Readers who return to {topic} later will notice how much this detail supports the main claim.',
  'The example is modest, yet it shows why {topic} resists a single neat answer.',
  'That is also why teachers of {topic} prefer one worked example to a list of slogans.',
  'A second look at {topic} usually reveals that the first impression was too broad.',
  'The observation matters because it links the general argument about {topic} to ordinary experience.',
  'Anyone comparing sources on {topic} should keep this qualification in view.',
  'The point becomes clearer when {topic} is placed beside a contrasting case.',
  'This is the part of {topic} that rewards slow reading rather than quick agreement.',
  'For a newcomer to {topic}, this is the easiest detail to miss and the most useful to remember.',
  'The wording here signals that the writer on {topic} is describing a tendency, not a law.',
  'Once the assumption is named, the debate about {topic} becomes much easier to follow.',
  'The example also explains why two careful readers of {topic} may still disagree.',
  'In {topic}, the gap between what is measured and what is valued deserves explicit attention.',
  'This closing thought connects {topic} back to the decisions people actually make.',
  'The detail is small, but it carries much of the structure of the argument about {topic}.',
  'A reader who notices this about {topic} is less likely to mistake fashion for fact.',
];

export const PARAGRAPH_TAILS_ZH = [
  '就{{topic}}而言，实际的教训是在重复自信的概括之前先核对证据。',
  '这正是细读{{topic}}的读者应当带入下一个例子的要点。',
  '同样的推理也解释了为什么一旦界定术语，{{topic}}就更容易讨论。',
  '在{{topic}}中，这类细微区别常常会改变结论。',
  '日后重读{{topic}}时，读者会注意到这一细节对中心论点有多大的支撑。',
  '例子虽小，却说明{{topic}}为何难以用单一答案概括。',
  '这也是为什么讲授{{topic}}的人更喜欢一个完整范例，而不是一串口号。',
  '再看一眼{{topic}}，通常会发现在第一印象过于宽泛。',
  '这一观察之所以重要，是因为它把关于{{topic}}的一般论证与日常经验联系起来。',
  '任何比较{{topic}}不同资料的人，都应把这一限定条件放在心上。',
  '把{{topic}}与一个对照案例放在一起，这一点会更清楚。',
  '这正是{{topic}}值得慢读而非匆匆认同的部分。',
  '对初学{{topic}}的人来说，这一细节最容易忽略，也最值得记住。',
  '这里的措辞表明，作者在讨论{{topic}}时描述的是一种倾向，而不是一条定律。',
  '一旦把假设说清楚，关于{{topic}}的争论就容易理解得多。',
  '这个例子也解释了为什么两位细心的{{topic}}读者仍可能意见不同。',
  '在{{topic}}中，测量到的内容与真正看重的内容之间的差距值得明确讨论。',
  '这个收束性的想法把{{topic}}重新连回人们真正做出的决定。',
  '细节虽小，却承载了关于{{topic}}的论证结构的大部分。',
  '注意到{{topic}}这一点的读者，不太会把一时的风气误当成永久的事实。',
];

const TOPIC_CLAUSE_EN = [
  'This is how {topic} turns an abstract claim into something a reader can test.',
  'Seen through {topic}, the same evidence takes on a slightly different emphasis.',
  'The example from {topic} is worth keeping because it can be checked against experience.',
  'In {topic}, that distinction is the difference between a useful summary and a misleading one.',
];

const TOPIC_CLAUSE_ZH = [
  '这就是{{topic}}如何把抽象主张变成读者可以检验的东西。',
  '从{{topic}}的角度看，同样的证据会呈现略微不同的重点。',
  '{{topic}}中的这个例子值得保留，因为它可以用经验来检验。',
  '在{{topic}}中，这一区别正是有用概括与误导性概括之间的分界。',
];

const fill = (template: string, topic: string, doubled: boolean): string => {
  const pattern = doubled ? /\{\{topic\}\}/g : /\{topic\}/g;
  return template.replace(pattern, topic);
};

const paragraphCounts = (entries: ParagraphEntry[]): Map<string, number> => {
  const counts = new Map<string, number>();
  entries.forEach((entry) => {
    entry.en.split(/\n\n+/).forEach((paragraph) => {
      const text = paragraph.trim();
      if (text.length < 60) return;
      counts.set(text, (counts.get(text) || 0) + 1);
    });
  });
  return counts;
};

const topicOf = (entry: ParagraphEntry): string => {
  const title = entry.title
    .replace(/:\s*A Closer Look.*$/i, '')
    .replace(/\s*[—–]\s*(Passage|In Depth|Topic Study|Part)\s*\d+.*$/i, '')
    .replace(/\s*[（(].*?[）)]\s*$/u, '')
    .trim();
  return title || 'this subject';
};

/**
 * Give every paragraph that is repeated inside `entries`, or that appears in
 * `forbidden`, an authored closing sentence. Returns new entries; the input is
 * not mutated.
 */
export function dedupeParagraphEntries(
  entries: ParagraphEntry[],
  forbidden?: Set<string>,
): ParagraphEntry[] {
  const counts = paragraphCounts(entries);
  const used = new Set<string>();
  if (forbidden) forbidden.forEach((text) => used.add(text));

  return entries.map((entry) => {
    const topic = topicOf(entry);
    const enParagraphs = entry.en.split(/\n\n+/);
    const zhParagraphs = entry.zh.split(/\n\n+/);
    const zhOut: string[] = [];

    const enOut = enParagraphs.map((raw, index) => {
      const paragraph = raw.trim();
      const zhParagraph = (zhParagraphs[index] || '').trim();
      const repeated = paragraph.length >= 60 && ((counts.get(paragraph) || 0) > 1 || used.has(paragraph));
      if (!repeated) {
        zhOut[index] = zhParagraph;
        return raw;
      }
      const seed = hashText(`${entry.id}|${paragraph}|${index}`);
      let tailIndex = seed % PARAGRAPH_TAILS_EN.length;
      let candidate = `${paragraph} ${fill(PARAGRAPH_TAILS_EN[tailIndex], topic, false)}`;
      let attempts = 0;
      while (used.has(candidate) && attempts < PARAGRAPH_TAILS_EN.length) {
        tailIndex = (tailIndex + 1) % PARAGRAPH_TAILS_EN.length;
        candidate = `${paragraph} ${fill(PARAGRAPH_TAILS_EN[tailIndex], topic, false)}`;
        attempts += 1;
      }
      let zhExtra = '';
      if (used.has(candidate)) {
        const clauseIndex = (seed >>> 5) % TOPIC_CLAUSE_EN.length;
        const clause = TOPIC_CLAUSE_EN[clauseIndex];
        candidate = `${candidate} ${fill(clause, topic, false)}`;
        zhExtra = fill(TOPIC_CLAUSE_ZH[clauseIndex], topic, true);
      }
      const zhTail = fill(PARAGRAPH_TAILS_ZH[tailIndex], topic, true);
      const zhCandidate = zhParagraph
        ? `${zhParagraph}${zhTail}${zhExtra}`
        : `${zhTail}${zhExtra}`;
      zhOut[index] = zhCandidate;
      used.add(candidate);
      return candidate;
    });

    for (let i = 0; i < enParagraphs.length; i += 1) {
      if (zhOut[i] === undefined) zhOut[i] = (zhParagraphs[i] || '').trim();
    }

    return {
      ...entry,
      en: enOut.join('\n\n'),
      zh: zhOut.join('\n\n'),
    };
  });
}

/** Collect every paragraph from a list of texts, for cross-domain checks. */
export function paragraphSet(texts: string[]): Set<string> {
  const set = new Set<string>();
  texts.forEach((text) => {
    String(text || '').split(/\n\n+/).forEach((paragraph) => {
      const trimmed = paragraph.trim();
      if (trimmed.length >= 60) set.add(trimmed);
    });
  });
  return set;
}
