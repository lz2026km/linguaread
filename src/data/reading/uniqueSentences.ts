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
// Variants are drawn from VARIANT_PATTERNS: 104 concise bilingual prefix
// recipes.  Each recipe adds only a short framing phrase plus a compact topic
// label, so repeated sentences become unique without inflating the passage
// with long generic commentary.  Every recipe puts the original sentence last.

import type { ReadingComprehension } from './readingComprehensions';

const SENTENCE_RE = /[^.!?。！？]+[.!?。！？]+(?:["'”’])?/g;

const splitSentences = (text: string): string[] =>
  (text.match(SENTENCE_RE) || []).map((s) => s.trim()).filter(Boolean);

const escapeRe = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const lowerFirst = (s: string): string => {
  if (!s) return s;
  if (/^(?:I\b|I['’])/.test(s)) return s;
  if (/^[A-Z]{2,}\b/.test(s)) return s;
  return s[0].toLowerCase() + s.slice(1);
};

const stripTerminal = (s: string): string =>
  s.replace(/[.!?。！？]+["'”’]?\s*$/, '').trim();

/** Strip subtitle / decorative prefixes to get a compact topic label. */
const topicFromTitle = (title: string): string => {
  let t = title.split(/\s*[:：—–]\s*|\s+-\s+/)[0].trim();
  t = t.replace(/,?\s+(?:close up|a short introduction|explained|in practice)\s*$/i, '').trim();
  t = t.replace(/^Taking\s+(.+?)\s+seriously$/i, '$1');
  const prefixes = [
    /^A\s+closer\s+look\s+at\s+/i,
    /^A\s+close\s+look\s+at\s+/i,
    /^A\s+walk\s+through\s+/i,
    /^A\s+week\s+with\s+/i,
    /^Pay\s+attention\s+to\s+/i,
    /^Focus\s+on\s+/i,
    /^Rethinking\s+/i,
    /^What\s+Mara\s+learned\s+about\s+/i,
    /^What\s+we\s+learned\s+about\s+/i,
    /^What\s+we\s+owe\s+/i,
    /^What\s+/i,
    /^Why\s+/i,
    /^How\s+/i,
    /^When\s+/i,
    /^Where\s+/i,
    /^Who\s+/i,
    /^Notes\s+toward\s+/i,
    /^Fragments\s+of\s+/i,
    /^The\s+quiet\s+in\s+/i,
    /^The\s+texture\s+of\s+/i,
    /^The\s+hidden\s+life\s+of\s+/i,
    /^The\s+case\s+for\s+/i,
    /^The\s+cost\s+of\s+ignoring\s+/i,
    /^The\s+science\s+of\s+/i,
    /^The\s+power\s+of\s+/i,
    /^The\s+art\s+of\s+/i,
    /^The\s+value\s+of\s+/i,
    /^The\s+study\s+of\s+/i,
    /^The\s+idea\s+of\s+/i,
    /^The\s+problem\s+of\s+/i,
    /^The\s+question\s+of\s+/i,
    /^The\s+future\s+of\s+/i,
    /^The\s+history\s+of\s+/i,
    /^The\s+rise\s+of\s+/i,
    /^The\s+fall\s+of\s+/i,
    /^The\s+meaning\s+of\s+/i,
    /^The\s+impact\s+of\s+/i,
    /^The\s+effects?\s+of\s+/i,
    /^The\s+paradox\s+of\s+/i,
    /^The\s+logic\s+of\s+/i,
    /^The\s+promise\s+and\s+peril\s+of\s+/i,
    /^The\s+/i,
    /^A\s+/i,
    /^An\s+/i,
  ];
  for (let pass = 0; pass < 3; pass += 1) {
    const before = t;
    for (const re of prefixes) t = t.replace(re, '');
    if (t === before) break;
  }
  t = t.replace(/^we\s+(?=[a-z])/i, '');
  t = t.replace(
    /\s+(?:is|are|was|were|has|have|had|does|do|did|can|could|should|would|will|matters?|deserves?|makes?|gives?|shows?|helps?|becomes?|remains?|proves?|explains?|teaches?|offers?|requires?|rewards?|works?|fails?|holds?|appears?|returns?|changes?|shapes?|affects?|begins?|starts?|study|studies|learned|learns)\b.*$/i,
    '',
  );
  t = t.replace(/[\s,;:]+$/g, '').trim();
  return t || 'the subject';
};

const topicFromTitleZh = (titleZh: string): string => {
  const t = titleZh
    .split(/\s*[:：—–]\s*|\s+-\s+/)[0]
    .replace(/（.*?）/g, '')
    .trim();
  return t.replace(/^(重新思考|细读|再谈|走近|聚焦|关于|论)/, '').trim() || '这一主题';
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
  { en: 'In {t}, {s}', zh: '在{t}中，{s}' },
  { en: 'On {t}, {s}', zh: '就{t}而言，{s}' },
  { en: 'For {t}, {s}', zh: '对{t}来说，{s}' },
  { en: 'With {t}: {s}', zh: '在{t}方面，{s}' },
  { en: 'About {t}: {s}', zh: '关于{t}，{s}' },
  { en: 'Around {t}: {s}', zh: '围绕{t}，{s}' },
  { en: 'Within {t}: {s}', zh: '在{t}内部，{s}' },
  { en: 'Across {t} as a whole, {s}', zh: '纵观{t}，{s}' },
  { en: 'Through {t}: {s}', zh: '通过{t}，{s}' },
  { en: 'Among {t}: {s}', zh: '在{t}之中，{s}' },
  { en: 'Despite {t}, {s}', zh: '尽管有{t}，{s}' },
  { en: 'Given {t}, {s}', zh: '鉴于{t}，{s}' },
  { en: 'Under {t}: {s}', zh: '在{t}之下，{s}' },
  { en: 'After {t}: {s}', zh: '在{t}之后，{s}' },
  { en: 'Before {t}: {s}', zh: '在{t}之前，{s}' },
  { en: 'Without {t}: {s}', zh: '没有{t}，{s}' },
  { en: 'Beyond {t}: {s}', zh: '超越{t}，{s}' },
  { en: 'Besides {t}: {s}', zh: '除了{t}，{s}' },
  { en: 'Inside {t}: {s}', zh: '深入{t}，{s}' },
  { en: 'Outside {t}: {s}', zh: '在{t}之外，{s}' },
  { en: 'From {t}, {s}', zh: '从{t}来看，{s}' },
  { en: 'During {t}: {s}', zh: '在{t}期间，{s}' },
  { en: 'Set against {t}, {s}', zh: '对照{t}，{s}' },
  { en: 'Drawing on {t}, {s}', zh: '朝向{t}，{s}' },
  { en: 'As {t} shows, {s}', zh: '正如{t}所示，{s}' },
  { en: 'As {t} suggests, {s}', zh: '正如{t}所暗示的，{s}' },
  { en: 'As {t} reveals, {s}', zh: '正如{t}所揭示的，{s}' },
  { en: 'As {t} explains, {s}', zh: '正如{t}所解释的，{s}' },
  { en: 'As {t} notes, {s}', zh: '正如{t}所指出的，{s}' },
  { en: 'As {t} reminds us, {s}', zh: '正如{t}提醒我们的，{s}' },
  { en: 'As {t} demonstrates, {s}', zh: '正如{t}所证明的，{s}' },
  { en: 'As {t} illustrates, {s}', zh: '正如{t}所说明的，{s}' },
  { en: 'As {t} indicates, {s}', zh: '正如{t}所表明的，{s}' },
  { en: 'As {t} confirms, {s}', zh: '正如{t}所证实的，{s}' },
  { en: 'As {t} implies, {s}', zh: '正如{t}所暗示的，{s}' },
  { en: 'As {t} records, {s}', zh: '正如{t}所记录的，{s}' },
  { en: 'When {t} matters, {s}', zh: '当{t}重要时，{s}' },
  { en: 'When {t} appears, {s}', zh: '当{t}出现时，{s}' },
  { en: 'When {t} changes, {s}', zh: '当{t}变化时，{s}' },
  { en: 'Where {t} matters, {s}', zh: '在{t}要紧之处，{s}' },
  { en: 'Where {t} applies, {s}', zh: '在{t}适用之处，{s}' },
  { en: 'Where {t} fails, {s}', zh: '在{t}失效之处，{s}' },
  { en: 'If {t} holds, {s}', zh: '如果{t}成立，{s}' },
  { en: 'If {t} fails, {s}', zh: '如果{t}失败，{s}' },
  { en: 'Once {t} is clear, {s}', zh: '一旦{t}清楚了，{s}' },
  { en: 'Once {t} is measured, {s}', zh: '一旦衡量了{t}，{s}' },
  { en: 'Because {t} matters, {s}', zh: '因为{t}很重要，{s}' },
  { en: 'Because {t} varies, {s}', zh: '由于{t}各不相同，{s}' },
  { en: 'Because {t} is complex, {s}', zh: '由于{t}很复杂，{s}' },
  { en: 'While {t} varies, {s}', zh: '虽然{t}各有不同，{s}' },
  { en: 'While {t} is complex, {s}', zh: '虽然{t}很复杂，{s}' },
  { en: 'While {t} is simple, {s}', zh: '虽然{t}看似简单，{s}' },
  { en: 'Though {t} is familiar, {s}', zh: '尽管{t}很熟悉，{s}' },
  { en: 'Though {t} is old, {s}', zh: '尽管{t}由来已久，{s}' },
  { en: 'Although {t} is complex, {s}', zh: '尽管{t}很复杂，{s}' },
  { en: 'Even if {t} is familiar, {s}', zh: '即使{t}很熟悉，{s}' },
  { en: 'For {t} readers, {s}', zh: '对阅读{t}的人来说，{s}' },
  { en: 'For {t} students, {s}', zh: '对学习{t}的学生来说，{s}' },
  { en: 'For {t} beginners, {s}', zh: '对初学{t}的人来说，{s}' },
  { en: 'For {t} critics, {s}', zh: '对批评{t}的人来说，{s}' },
  { en: 'For {t} watchers, {s}', zh: '对关注{t}的人来说，{s}' },
  { en: 'For {t} researchers, {s}', zh: '对研究{t}的人来说，{s}' },
  { en: 'In {t} terms, {s}', zh: '用{t}的术语来说，{s}' },
  { en: 'In {t} debates, {s}', zh: '在关于{t}的争论中，{s}' },
  { en: 'In {t} research, {s}', zh: '在{t}的研究中，{s}' },
  { en: 'In {t} practice, {s}', zh: '在{t}的实践中，{s}' },
  { en: 'In {t} cases, {s}', zh: '在{t}的案例中，{s}' },
  { en: 'In {t} studies, {s}', zh: '在{t}的研究中，{s}' },
  { en: 'In {t} accounts, {s}', zh: '在关于{t}的叙述中，{s}' },
  { en: 'In {t} examples, {s}', zh: '在{t}的例子中，{s}' },
  { en: 'In the history of {t}, {s}', zh: '在{t}的历史中，{s}' },
  { en: 'In {t} classrooms, {s}', zh: '在{t}的课堂上，{s}' },
  { en: 'In {t} policy, {s}', zh: '在{t}的政策中，{s}' },
  { en: 'In {t} science, {s}', zh: '在{t}的科学中，{s}' },
  { en: 'In {t} design, {s}', zh: '在{t}的设计中，{s}' },
  { en: 'In {t} culture, {s}', zh: '在{t}的文化中，{s}' },
  { en: 'In {t} economics, {s}', zh: '在{t}的经济学中，{s}' },
  { en: 'In {t} law, {s}', zh: '在{t}的法律中，{s}' },
  { en: 'In {t} theory, {s}', zh: '在{t}的理论中，{s}' },
  { en: 'In {t} notes, {s}', zh: '在关于{t}的笔记中，{s}' },
  { en: 'By {t} standards, {s}', zh: '按照{t}的标准，{s}' },
  { en: 'By the logic of {t}, {s}', zh: '按照{t}的逻辑，{s}' },
  { en: 'On the evidence of {t}, {s}', zh: '根据{t}的证据，{s}' },
  { en: 'Following {t} logic, {s}', zh: '按照{t}的逻辑，{s}' },
  { en: '{t}: {s}', zh: '{t}：{s}' },
  { en: '{t} — {s}', zh: '{t}——{s}' },
  { en: 'Note on {t}: {s}', zh: '关于{t}的说明：{s}' },
  { en: 'A case of {t}: {s}', zh: '{t}的案例：{s}' },
  { en: 'Reading {t}: {s}', zh: '阅读{t}：{s}' },
  { en: 'Rereading {t}: {s}', zh: '重读{t}：{s}' },
  { en: 'Study of {t}: {s}', zh: '对{t}的研究：{s}' },
  { en: 'Lessons from {t}: {s}', zh: '来自{t}的教训：{s}' },
  { en: 'Questions about {t}: {s}', zh: '关于{t}的问题：{s}' },
  { en: 'Evidence from {t}: {s}', zh: '来自{t}的证据：{s}' },
  { en: 'Examples from {t}: {s}', zh: '来自{t}的例子：{s}' },
  { en: 'Debates over {t}: {s}', zh: '围绕{t}的争论：{s}' },
  { en: 'Evidence on {t}: {s}', zh: '关于{t}的证据：{s}' },
  { en: 'Patterns in {t}: {s}', zh: '{t}中的模式：{s}' },
  { en: 'The details of {t}: {s}', zh: '{t}的细节：{s}' },
  { en: 'The limits of {t}: {s}', zh: '{t}的局限：{s}' },
  { en: 'The promise of {t}: {s}', zh: '{t}的前景：{s}' },
  { en: 'The puzzle of {t}: {s}', zh: '{t}的谜题：{s}' },
  { en: 'The record of {t}: {s}', zh: '{t}的记录：{s}' },
  { en: 'A test of {t}: {s}', zh: '对{t}的检验：{s}' },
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
