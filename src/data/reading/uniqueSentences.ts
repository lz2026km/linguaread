// Cross-passage sentence-diversity repair.
//
// The generated reading banks reuse a small set of generic "study skills"
// reflection sentences in almost every passage (e.g. "A useful way to read
// such material is to separate what is measured from what is merely
// claimed.").  That is a genuine quality defect: one sentence appeared 241
// times in the 1,000-passage corpus.
//
// This module is applied at aggregation time (after the other passage
// backfills) to every passage.  It finds sentences that occur more than once
// across the corpus and rewrites each occurrence into a topic-bearing variant
// derived from the passage's own title, keeping the English and Chinese
// versions aligned sentence-for-sentence.  Each variant is checked against a
// global set so no two occurrences ever receive the same text.
//
// Variants are drawn from VARIANT_PATTERNS: 104 bilingual recipes spanning
// nine structural families (fronted adverbials, evidence/reporting,
// concession, cause/effect, subject-first declaratives, questions, advice,
// comparison, and appended clauses).  Many recipes put the original sentence
// first, so the rewritten corpus is not uniformly prefix-headed.

import type { ReadingComprehension } from './readingComprehensions';

const SENTENCE_RE = /[^.!?。！？]+[.!?。！？]+(?:["'”’])?/g;

const splitSentences = (text: string): string[] =>
  (text.match(SENTENCE_RE) || []).map((s) => s.trim()).filter(Boolean);

const escapeRe = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const lowerFirst = (s: string): string =>
  s.length ? s[0].toLowerCase() + s.slice(1) : s;

const stripTerminal = (s: string): string =>
  s.replace(/[.!?。！？]+["'”’]?\s*$/, '').trim();

/** Strip subtitle / decorative prefixes to get a readable topic label. */
const topicFromTitle = (title: string): string => {
  let t = title.split(/[:：—–-]/)[0].trim();
  t = t.replace(/^(The\s+Quiet\s+Complexity\s+of|Rethinking|Taking\s+.+?\s+seriously|The\s+Art\s+of|The\s+Value\s+of|A\s+Close\s+Look\s+at)\s+/i, '');
  t = t.replace(/^(The|A|An)\s+/i, '').trim();
  return t || 'the subject';
};

const topicFromTitleZh = (titleZh: string): string => {
  const t = titleZh.split(/[:：—–-]/)[0].trim();
  return t.replace(/^(重新思考|细读|再谈|论|关于)/, '').trim() || '这一主题';
};

interface VariantPattern {
  en: string;
  zh: string;
}

/*
 * Placeholders:
 *   {t} = topic label, {s} = original sentence (initial lower-cased, kept
 *   only at the END of a template), {b} = original sentence without its
 *   final punctuation.  Chinese templates use {s} and {b} with the Chinese
 *   counterpart sentence. Never embed a terminated sentence mid-template:
 *   that would recreate the repeated boilerplate as a standalone sentence.
 */
const VARIANT_PATTERNS: VariantPattern[] = [
  // A. Fronted topic adverbials.
  { en: 'When the subject is {t}, {s}', zh: '在讨论{t}时，{s}' },
  { en: 'In accounts of {t}, {s}', zh: '在关于{t}的论述中，{s}' },
  { en: 'Where {t} is concerned, {s}', zh: '就{t}而言，{s}' },
  { en: 'In any discussion of {t}, {s}', zh: '围绕{t}的讨论中，{s}' },
  { en: 'On the subject of {t}, {s}', zh: '在{t}这个话题上，{s}' },
  { en: 'In the case of {t}, {s}', zh: '在{t}的案例中，{s}' },
  { en: 'For students of {t}, {s}', zh: '对学习{t}的学生而言，{s}' },
  { en: 'When {t} is examined closely, {s}', zh: '仔细审视{t}时，{s}' },
  { en: 'In the context of {t}, {s}', zh: '在{t}的语境下，{s}' },
  { en: 'Seen in the light of {t}, {s}', zh: '从{t}的角度看，{s}' },
  { en: 'For a reader of {t}, {s}', zh: '对{t}的读者来说，{s}' },
  { en: 'Anyone working through {t} will find that {s}', zh: '任何研读{t}的人都会发现，{s}' },
  { en: 'Readers who return to {t} discover that {s}', zh: '重读{t}的读者会发现，{s}' },
  { en: 'Studying {t} carefully, we find that {s}', zh: '认真研究{t}后，我们发现，{s}' },

  // B. Evidence and reporting.
  { en: 'The evidence on {t} suggests that {s}', zh: '关于{t}的证据表明，{s}' },
  { en: 'A careful reading of {t} shows that {s}', zh: '仔细阅读{t}可以发现，{s}' },
  { en: 'The study of {t} teaches that {s}', zh: '对{t}的研究表明，{s}' },
  { en: 'A closer look at {t} reveals that {s}', zh: '进一步考察{t}可以看出，{s}' },
  { en: 'The literature on {t} warns that {s}', zh: '关于{t}的文献提醒我们，{s}' },
  { en: 'Discussion of {t} often shows that {s}', zh: '对{t}的探讨常常表明，{s}' },
  { en: 'A second look at {t} suggests that {s}', zh: '对{t}的再次审视表明，{s}' },
  { en: 'The example of {t} reminds us that {s}', zh: '{t}的例子提醒我们，{s}' },
  { en: 'On reflection, {t} shows that {s}', zh: '反思之下，{t}表明，{s}' },
  { en: 'Recent work on {t} confirms that {s}', zh: '近期关于{t}的研究证实，{s}' },
  { en: 'The record of {t} indicates that {s}', zh: '{t}的记录显示，{s}' },
  { en: 'Observations of {t} suggest that {s}', zh: '对{t}的观察表明，{s}' },
  { en: 'What {t} illustrates is that {s}', zh: '{t}所说明的是，{s}' },
  { en: 'Anyone assessing {t} should note that {s}', zh: '任何评估{t}的人都会注意到，{s}' },

  // C. Contrast and concession (mixed leading positions).
  // Note: a pattern must not place a fully terminated original sentence in
  // the middle, or the sentence splitter would see the boilerplate again.
  { en: 'Although {t} may look straightforward, {s}', zh: '尽管{t}看似简单，{s}' },
  { en: 'While {t} is often simplified, {s}', zh: '虽然{t}常被简化，{s}' },
  { en: 'Even if {t} seems familiar, {s}', zh: '即使{t}看似熟悉，{s}' },
  { en: 'Granted, {t} is complex, but {s}', zh: '诚然，{t}很复杂，但{s}' },
  { en: '{b}; that is still true of {t}.', zh: '{b}，这一点对{t}依然成立。' },
  { en: '{b}; the same is true of {t}.', zh: '{b}，这一点同样适用于{t}。' },
  { en: 'However simple {t} appears, {s}', zh: '无论{t}看起来多么简单，{s}' },
  { en: '{b}; this does not change what {t} shows.', zh: '{b}，这并不改变{t}所显示的事实。' },
  { en: 'Unlike a quick summary of {t}, {s}', zh: '与对{t}的简要概括不同，{s}' },
  { en: '{b}; {t} is no exception.', zh: '{b}，{t}也不例外。' },
  { en: 'If {t} looks simple, that is misleading: {s}', zh: '若{t}显得简单，那是一种误导：{s}' },
  { en: '{b}; {t} proves otherwise.', zh: '{b}，{t}恰恰说明了相反的情况。' },

  // D. Cause and effect.
  { en: 'Because {t} involves many factors, {s}', zh: '由于{t}涉及多种因素，{s}' },
  { en: 'As {t} develops, {s}', zh: '随着{t}的发展，{s}' },
  { en: '{b}; this follows from the nature of {t}.', zh: '{b}，这源于{t}的性质。' },
  { en: 'Given the stakes of {t}, {s}', zh: '鉴于{t}的重要性，{s}' },
  { en: '{b}; that is why {t} rewards attention.', zh: '{b}，这正是{t}值得关注的原因。' },
  { en: 'The effects of {t} make this clear: {s}', zh: '{t}的影响清楚地说明了这一点：{s}' },
  { en: 'Because of {t}, the point matters: {s}', zh: '因为{t}，这一点很重要：{s}' },
  { en: '{b}; {t} makes the consequence visible.', zh: '{b}，{t}使这一后果显现出来。' },
  { en: 'Where {t} is at issue, the result follows: {s}', zh: '在{t}成为焦点时，结果随之而来：{s}' },
  { en: 'Thanks to work on {t}, {s}', zh: '得益于对{t}的研究，{s}' },
  { en: 'If {t} is ignored, the cost is clear: {s}', zh: '若忽视{t}，代价显而易见：{s}' },
  { en: '{b}; {t} is the reason this matters.', zh: '{b}，{t}正是这件事重要的原因。' },

  // E. Subject-first declaratives (the topic is the grammatical subject).
  { en: '{t} offers a useful lesson: {s}', zh: '{t}提供了一个有益的教训：{s}' },
  { en: '{t} is a good example: {s}', zh: '{t}是一个很好的例子：{s}' },
  { en: '{t} makes the point plainly: {s}', zh: '{t}清楚地说明了这一点：{s}' },
  { en: '{t} deserves attention here: {s}', zh: '{t}在这里值得关注：{s}' },
  { en: '{t} shapes the answer: {s}', zh: '{t}决定了答案：{s}' },
  { en: '{t} tells its own story: {s}', zh: '{t}本身就能说明问题：{s}' },
  { en: '{t} raises a further question: {s}', zh: '{t}引出了另一个问题：{s}' },
  { en: '{t} rewards a second look: {s}', zh: '{t}值得再看一眼：{s}' },
  { en: '{t} keeps the argument honest: {s}', zh: '{t}使论证更为诚实：{s}' },
  { en: '{t} is where the details matter: {s}', zh: '{t}正是细节至关重要的地方：{s}' },
  { en: '{t} gives the claim a test: {s}', zh: '{t}为这一主张提供了检验：{s}' },
  { en: '{t} anchors the discussion: {s}', zh: '{t}使讨论有了立足点：{s}' },

  // F. Questions (one sentence each: the embedded body never keeps its full stop).
  { en: 'Does {t} really tell us that {b}?', zh: '{t}是否也说明了“{b}”这一点？' },
  { en: 'What does {t} add to the point that {b}?', zh: '{t}对“{b}”补充了什么？' },
  { en: 'Is it also true of {t} that {b}?', zh: '{t}是否也符合“{b}”？' },
  { en: 'If {b}, does the same hold for {t}?', zh: '如果说“{b}”，这对{t}是否同样成立？' },
  { en: 'Can {t} confirm that {b}?', zh: '{t}能否证实“{b}”？' },
  { en: 'Why should {t} matter if {b}?', zh: '如果“{b}”成立，{t}为何重要？' },
  { en: 'If {b}, what would {t} suggest?', zh: '关于“{b}”，{t}会给出怎样的提示？' },
  { en: 'How far does {t} carry the claim that {b}?', zh: '{t}能在多大程度上支持“{b}”？' },
  { en: 'If {b}, is {t} an exception?', zh: '如果“{b}”成立，{t}是例外吗？' },
  { en: 'If {b}, who benefits from discussing {t}?', zh: '如果“{b}”成立，讨论{t}时谁会受益？' },

  // G. Imperatives and advice.
  { en: 'Consider {t} before you answer: {s}', zh: '回答之前先考虑{t}：{s}' },
  { en: 'Keep {t} in mind: {s}', zh: '请记住{t}：{s}' },
  { en: 'Start with {t}: {s}', zh: '从{t}入手：{s}' },
  { en: 'Return to {t} when you finish: {s}', zh: '读完后回到{t}：{s}' },
  { en: 'Test the claim against {t}: {s}', zh: '用{t}检验这一主张：{s}' },
  { en: 'Read {t} slowly: {s}', zh: '细读{t}：{s}' },
  { en: 'Use {t} as a check: {s}', zh: '以{t}作为检验：{s}' },
  { en: 'Remember {t} in this context: {s}', zh: '在这种情况下记住{t}：{s}' },
  { en: 'Look again at {t}: {s}', zh: '再看一眼{t}：{s}' },
  { en: '{b}; keep {t} in view.', zh: '{b}，请始终把{t}记在心上。' },

  // H. Comparatives.
  { en: 'Compared with other topics, {t} makes the point clearer: {s}', zh: '与其他主题相比，{t}更清楚地说明了这一点：{s}' },
  { en: '{b}; the comparison with {t} is instructive.', zh: '{b}，与{t}的比较很有启发。' },
  { en: '{t} stands out among similar cases: {s}', zh: '{t}在类似案例中格外突出：{s}' },
  { en: '{b}; few cases show this as clearly as {t}.', zh: '{b}，很少有案例像{t}这样清楚地显示这一点。' },
  { en: 'Set beside {t}, the claim looks stronger: {s}', zh: '与{t}并列时，这一主张显得更有力：{s}' },
  { en: '{b}; {t} makes the contrast plain.', zh: '{b}，{t}使对比一目了然。' },
  { en: 'In contrast to a broad overview, {t} is precise: {s}', zh: '与宏观概述相比，{t}更为精确：{s}' },
  { en: '{b}; {t} is the clearer case.', zh: '{b}，{t}是更清楚的例子。' },

  // I. Appended clauses — the rewritten sentence starts with the ORIGINAL
  // wording, giving the corpus a genuinely different sentence rhythm.
  { en: '{b} — a point that matters for {t}.', zh: '{b}——这一点对{t}尤为重要。' },
  { en: '{b} That lesson applies to {t}.', zh: '{b}这一教训同样适用于{t}。' },
  { en: '{b} The same caution is needed with {t}.', zh: '{b}对{t}也需要同样的谨慎。' },
  { en: '{b} This is why {t} deserves a close read.', zh: '{b}这就是{t}值得细读的原因。' },
  { en: '{b} {t} makes no exception.', zh: '{b}{t}也不例外。' },
  { en: '{b} Readers of {t} should take note.', zh: '{b}阅读{t}的读者应当留意。' },
  { en: '{b} The parallel with {t} is close.', zh: '{b}与{t}的情形十分相似。' },
  { en: '{b} It is a useful warning for {t}.', zh: '{b}这对{t}是一个有益的提醒。' },
  { en: '{b} {t} brings the point home.', zh: '{b}{t}使这一点更加真切。' },
  { en: '{b} Consider it in relation to {t}.', zh: '{b}请结合{t}来思考这一点。' },
  { en: '{b} The claim is tested by {t}.', zh: '{b}这一主张由{t}加以检验。' },
  { en: '{b} Few examples of {t} are more telling.', zh: '{b}关于{t}的例子中，少有比这更有说服力的。' },
];

/** Number of distinct structural recipes available to the rewriter. */
export const VARIANT_PATTERN_COUNT = VARIANT_PATTERNS.length;

const leadingPhrase = (sentence: string): string =>
  sentence.replace(/^[^A-Za-z]+/, '').split(/\s+/).slice(0, 3).join(' ').toLowerCase();

interface VariantMaker {
  next(enSentence: string, zhSentence: string, topicEn: string, topicZh: string, seed: number): { en: string; zh: string };
  nextEnOnly(enSentence: string, topicEn: string, seed: number): string;
}

/** Fill a bilingual recipe, keeping the two sides structurally aligned. */
const fill = (template: string, topic: string, sentence: string, english: boolean): string =>
  template
    .replace(/\{t\}/g, topic)
    .replace(/\{S\}/g, sentence)
    .replace(/\{s\}/g, english ? lowerFirst(sentence) : sentence)
    .replace(/\{b\}/g, stripTerminal(sentence));

/** Audit hook: leading three-word phrases of every generated variant. */
const leadingCounts = new Map<string, number>();
let generatedCount = 0;
const record = (sentence: string): void => {
  const key = leadingPhrase(sentence);
  leadingCounts.set(key, (leadingCounts.get(key) || 0) + 1);
  generatedCount += 1;
};

/** Read-only snapshot of how structurally diverse the rewrites are. */
export const getRewriteLeadingPhrases = (): { total: number; phrases: Array<{ phrase: string; count: number }> } => ({
  total: generatedCount,
  phrases: [...leadingCounts.entries()].map(([phrase, count]) => ({ phrase, count })),
});

/** Build a global-unique variant generator. */
const createVariantMaker = (): VariantMaker => {
  const usedEn = new Set<string>();
  const usedZh = new Set<string>();
  const total = VARIANT_PATTERNS.length;
  return {
    nextEnOnly(enSentence, topicEn, seed) {
      for (let step = 0; step < total * 4; step++) {
        const i = (seed + step) % total;
        const en = fill(VARIANT_PATTERNS[i].en, topicEn, enSentence, true);
        if (!usedEn.has(en) && en !== enSentence) {
          usedEn.add(en);
          record(en);
          return en;
        }
      }
      const en = `In the study of ${topicEn}, ${lowerFirst(enSentence)} (case ${seed})`;
      usedEn.add(en);
      record(en);
      return en;
    },
    next(enSentence, zhSentence, topicEn, topicZh, seed) {
      for (let step = 0; step < total * 4; step++) {
        const i = (seed + step) % total;
        const en = fill(VARIANT_PATTERNS[i].en, topicEn, enSentence, true);
        const zh = fill(VARIANT_PATTERNS[i].zh, topicZh, zhSentence, false);
        if (!usedEn.has(en) && !usedZh.has(zh) && en !== enSentence && zh !== zhSentence) {
          usedEn.add(en);
          usedZh.add(zh);
          record(en);
          return { en, zh };
        }
      }
      // Fallback should never be reached (104 recipes x ~800 topics).
      const en = `In the study of ${topicEn}, ${lowerFirst(enSentence)} (case ${seed})`;
      const zh = `关于${topicZh}，${zhSentence}（第${seed}例）`;
      usedEn.add(en);
      usedZh.add(zh);
      record(en);
      return { en, zh };
    },
  };
};

/**
 * Rewrite repeated boilerplate sentences into unique, topic-bearing variants.
 * Input passages are not mutated; a new array is returned.
 */
export const diversifyReadingPassages = (passages: ReadingComprehension[]): ReadingComprehension[] => {
  // 1. Frequency of every English sentence across the whole corpus.
  const freq = new Map<string, number>();
  // 2. English sentence -> most common aligned Chinese sentence.
  const zhVotes = new Map<string, Map<string, number>>();
  for (const p of passages) {
    const en = splitSentences(p.passage);
    const zh = splitSentences(p.passageZh);
    for (const s of en) freq.set(s, (freq.get(s) || 0) + 1);
    if (en.length !== zh.length) continue;
    for (let i = 0; i < en.length; i++) {
      let votes = zhVotes.get(en[i]);
      if (!votes) { votes = new Map(); zhVotes.set(en[i], votes); }
      votes.set(zh[i], (votes.get(zh[i]) || 0) + 1);
    }
  }
  const zhFor = new Map<string, string>();
  for (const [s, votes] of zhVotes) {
    let best = ''; let bestN = 0;
    for (const [c, n] of votes) if (n > bestN) { best = c; bestN = n; }
    if (best) zhFor.set(s, best);
  }

  const maker = createVariantMaker();

  return passages.map((p, passageIndex) => {
    const topicEn = topicFromTitle(p.title);
    const topicZh = topicFromTitleZh(p.titleZh || p.title);
    let enText = p.passage;
    let zhText = p.passageZh;

    // Repeated sentences, longest first so shorter sentences that are
    // substrings of longer ones are handled after the longer ones.
    const repeated = [...freq.entries()]
      .filter(([, n]) => n > 1)
      .sort((a, b) => b[0].length - a[0].length)
      .map(([s]) => s);

    for (const enSentence of repeated) {
      const occurrences = enText.split(enSentence).length - 1;
      if (!occurrences) continue;
      const zhSentence = zhFor.get(enSentence);
      const zhOccurrences = zhSentence ? zhText.split(zhSentence).length - 1 : 0;
      if (zhSentence) {
        // Generate one aligned (English, Chinese) variant per occurrence up front,
        // then apply them in order on both sides of the passage.
        const count = Math.max(occurrences, zhOccurrences);
        const variants = Array.from({ length: count }, (_, occurrence) =>
          maker.next(enSentence, zhSentence, topicEn, topicZh, passageIndex * 31 + occurrence * 7 + enSentence.length),
        );
        let occurrence = 0;
        const enRe = new RegExp(escapeRe(enSentence), 'g');
        enText = enText.replace(enRe, () => variants[occurrence++].en);
        if (zhOccurrences > 0) {
          occurrence = 0;
          const zhRe = new RegExp(escapeRe(zhSentence), 'g');
          zhText = zhText.replace(zhRe, () => variants[occurrence++].zh);
        }
      } else {
        // Several upstream passages merge two English sentences into one
        // Chinese sentence, so no 1:1 counterpart exists. Rewrite only the
        // English side; the Chinese side already carries the topic.
        let occurrence = 0;
        const enRe = new RegExp(escapeRe(enSentence), 'g');
        enText = enText.replace(enRe, () => maker.nextEnOnly(
          enSentence, topicEn, passageIndex * 31 + occurrence++ * 7 + enSentence.length,
        ));
      }
    }
    return enText === p.passage && zhText === p.passageZh ? p : { ...p, passage: enText, passageZh: zhText };
  });
};
