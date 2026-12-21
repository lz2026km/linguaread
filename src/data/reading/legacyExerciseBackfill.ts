// Aggregation-time completion for legacy reading passages that arrived without
// vocabulary, fill-in-the-blank or matching exercises.
//
// Everything is derived deterministically from each passage's own final text
// and a compact bilingual gloss lexicon (`legacyLexicon.ts`).  Existing
// exercises are never rewritten: entries are only appended when a passage is
// below the bank minimums (5 vocabulary items, 3 fill-ins, 3 match pairs).

import { legacyLexiconRows } from './legacyLexicon';
import type { LegacyLexiconPos } from './legacyLexicon';
import { LEGACY_SINGLE_WORD_ZH } from './legacyOptionZhWords';
import { LEGACY_MULTI_BAD_ZH } from './legacyOptionZhBadMulti';
import { LEGACY_MULTI_EXTRA_ZH } from './legacyOptionZhExtra';
import { LEGACY_MULTI_MEGA_ZH } from './legacyOptionZhMega';
import type {
  FillInBlankQuestion,
  MatchPair,
  ReadingComprehension,
} from './readingComprehensions';

interface LexEntry {
  zh: string;
  en: string;
  pos: LegacyLexiconPos;
}

const lex = new Map<string, LexEntry>();
for (const [word, zh, en, pos] of legacyLexiconRows) {
  lex.set(word, { zh, en, pos });
}

const STOP = new Set(
  ('a an the and or but if then than so because as of to in on at by for from with about into over after before between during through under above below up down out off again further once here there when where why how all any both each few more most other some such no nor not only own same too very can will just should now is am are was were be been being have has had do does did doing would could shall may might must this that these those it its they them their he him his she her we us our you your i me my who whom which what whose s t don didn isn aren wasn weren won wouldn couldn shouldn hasn haven hadn ll re ve d m o').split(' '),
);

const GENERIC = new Set(
  ('passage passages text texts writer writers reader readers reading subject subjects topic topics argument arguments claim claims evidence context contexts example examples sentence sentences conclusion conclusions suggestion suggestions inference inferences summary summaries overview literature discussion discussions observation observations exam exams vocabulary comprehension paragraph paragraphs detail details question questions answer answers meaning meanings point points idea ideas assumption assumptions statement statements view views perspective perspectives focus main central general specific particular useful careful carefully closely broad simple simply practical familiar unfamiliar incomplete uncertainty misleading straightforward reward rewards merit merits examined examining noting noticing recognizing recognising separate separates apart keeping keep holds hold tested testing tests check checks checked apply applies apply connect connects relate relates explains explain illustrate illustrates teach teaches warn warns suggest suggests show shows reveal reveals confirm confirms indicate indicates demonstrate demonstrates prove proves argue argues telling tells remind reminds evaluate evaluating assessing offers offer raises raise hide hides ignored ignore visible invisible studied studying reviewed review analysis analyses insight insights implications implication finding findings furthermore moreover however therefore thus hence nevertheless nonetheless meanwhile otherwise instead besides overall indeed arguably definitely certainly probably perhaps actually basically generally usually often sometimes always never already still yet again also too either neither nor').split(' '),
);

const HARD_META = new Set(
  ('detail details conclusion conclusions setting settings meaning meanings case cases example examples selection evidence observation observations discussion discussions literature overview summary summaries statement statements perspective perspectives insight insights implication implications uncertainty agreement disagreement judgment reasoning assumption assumptions suggestion suggestions inference inferences claim claims argument arguments topic topics subject subjects passage passages text texts writer writers reader readers paragraph paragraphs sentence sentences vocabulary comprehension exam exams habit habits useful clearer concrete comparison direction directions merely separate apart keeping view point points idea ideas assumption finding findings question questions answer answers').split(' '),
);

const BOILER_PATTERNS: RegExp[] = [
  /this passage/i,
  /the passage/i,
  /the writer/i,
  /a careful reader/i,
  /the reader/i,
  /anyone who/i,
  /in the context of/i,
  /the literature on/i,
  /discussion of/i,
  /observations? of/i,
  /the study of/i,
  /the evidence on/i,
  /a closer look at/i,
  /a second look at/i,
  /in accounts of/i,
  /for students of/i,
  /is examined closely/i,
  /is concerned/i,
  /keep .* in (mind|view)/i,
  /what follows is not a complete survey/i,
  /rewards? a (closer|second) look/i,
  /separate what is (measured|stated|claimed)/i,
  /mere(ly)? claimed/i,
  /concrete example/i,
  /two careful readers/i,
  /this is the part of/i,
  /worth (a closer look|noting)/i,
  /reading this topic again/i,
  /the same is true of/i,
  /this does not change/i,
  /closing thought/i,
  /cloze practice/i,
  /^look again at/i,
  /^return to .+ when you finish/i,
  /^consider .+ before you answer/i,
  /before you answer/i,
  /deserves a close read/i,
  /deserves attention here/i,
  /makes? no exception/i,
  /this is why/i,
  /this is the part of/i,
  /a useful way to read/i,
  /one useful habit/i,
  /^because .{2,70} involves many factors/i,
  /^what .{2,70} illustrates is that/i,
  /^thanks to work on/i,
  /^in accounts of/i,
  /^set beside/i,
  /^where .{2,70} is at issue/i,
  /^seen in the light of/i,
  /^compared with other topics/i,
  /^readers who follow the details/i,
  /^for students preparing for an exam/i,
  /^granted,/i,
  /^however simple/i,
  /^is it also true of/i,
  /^why should .{2,70} matter/i,
  /^use .{2,70} as a check/i,
  /^start with /i,
  /^read .{2,70} slowly/i,
  /^test the claim against/i,
  /^return to /i,
  /^studying .{2,80} carefully, we find that/i,
  /^recent work on/i,
  /^a careful reading of/i,
  /^the record of/i,
  /^the example of/i,
  /^on reflection,/i,
  /^anyone assessing/i,
  /^readers who return to/i,
  /^for a reader of/i,
  /^for students of/i,
  /^anyone working through/i,
  /^when .{2,80} is examined closely/i,
  /^where .{2,80} is concerned/i,
  /^in any discussion of/i,
  /^on the subject of/i,
  /^even if .{2,80} seems familiar/i,
  /^while .{2,80} is often simplified/i,
  /^although .{2,80} may look straightforward/i,
  /^if .{2,80} looks simple/i,
  /^as .{2,80} develops/i,
  /^given the stakes of/i,
  /^because of .{2,80}, the point matters/i,
  /^a closer look at/i,
  /^many common ideas about/i,
  /^rethinking the topic begins/i,
  /^the main obstacle is/i,
  /^this passage takes a closer look/i,
  /^what does .{2,70} add to the point/i,
  /^how far does .{2,70} carry the claim/i,
  /^is .{2,70} an exception/i,
  /^if .{2,70} is ignored, the cost is clear/i,
  /^where .{2,70} is at issue, the result follows/i,
  /^for .{2,70}, the practical lesson/i,
  /^each of these points comes from/i,
  /^these observations? (come|comes) from/i,
];

const POS_ZH: Record<LegacyLexiconPos, string> = {
  noun: '名词',
  verb: '动词',
  adjective: '形容词',
  adverb: '副词',
};

const POS_PENALTY: Record<LegacyLexiconPos, number> = {
  noun: 0,
  verb: 1,
  adjective: 3,
  adverb: 10,
};

const FILL_EN_TEMPLATES = [
  'In “{title}”, the blank in “{masked}” must be “{answer}” ({answerZh}); the closest distractor “{distractor}” ({distractorZh}) is a plausible {pos} but does not match the meaning carried by the sentence.',
  'The sentence “{masked}” from “{title}” points to “{answer}” ({answerZh}); although “{distractor}” ({distractorZh}) is the same part of speech, it clashes with the surrounding context.',
  'Reading “{masked}” in “{title}” shows why “{answer}” ({answerZh}) is correct: the tempting choice “{distractor}” ({distractorZh}) would change the sense of the sentence.',
  'For the gap in “{masked}” (“{title}”), the passage supports “{answer}” ({answerZh}); “{distractor}” ({distractorZh}) fails because its meaning does not fit the details around the blank.',
  'The context of “{title}” makes “{answer}” ({answerZh}) the right fit for “{masked}”; “{distractor}” ({distractorZh}) is a near rival in form but leads the sentence in a different direction.',
  'Within “{title}”, only “{answer}” ({answerZh}) completes “{masked}” with the intended sense, whereas “{distractor}” ({distractorZh}) is a plausible {pos} that breaks the logic of the sentence.',
  'The blank in “{masked}” stands for “{answer}” ({answerZh}) in “{title}”; the strongest wrong option, “{distractor}” ({distractorZh}), is ruled out by the surrounding wording.',
  'From the way “{title}” develops its point, “{masked}” requires “{answer}” ({answerZh}); the alternative “{distractor}” ({distractorZh}) is grammatically possible but semantically off.',
];

const FILL_ZH_TEMPLATES = [
  '在《{titleZh}》中，“{masked}”的空格应填“{answer}”（{answerZh}）；最强的干扰项“{distractor}”（{distractorZh}）虽同为{posZh}，但词义与句意不符。',
  '原文“{masked}”出自《{titleZh}》，只有“{answer}”（{answerZh}）能恢复原意；“{distractor}”（{distractorZh}）放入句中会使上下文逻辑不通。',
  '结合《{titleZh}》的语境，“{masked}”中的空格对应“{answer}”（{answerZh}）；干扰项“{distractor}”（{distractorZh}）看似合理，却与句子描述的内容相悖。',
  '《{titleZh}》的这句“{masked}”需要填入“{answer}”（{answerZh}）；“{distractor}”（{distractorZh}）虽然词性相近，但语义偏离了原文。',
  '从《{titleZh}》的上下文看，“{masked}”应填“{answer}”（{answerZh}）；“{distractor}”（{distractorZh}）是形式上的近义干扰，放进空格会改变句意。',
  '在《{titleZh}》中，“{masked}”的空缺由“{answer}”（{answerZh}）补全最自然；“{distractor}”（{distractorZh}）这一干扰项与空格周围的表述不匹配。',
];

const MATCH_EN_TEMPLATES = [
  'The passage “{title}” uses “{left}” in the sentence “{context}”, where it means “{right}”; this contextual sense is what makes the pairing correct.',
  'In “{title}”, the word “{left}” appears in “{context}” with the meaning “{right}”, so the term and its definition match.',
  'Reading “{context}” from “{title}” shows that “{left}” means “{right}”; the pair follows from the passage itself rather than surface similarity.',
  'The sentence “{context}” in “{title}” supplies the context for “{left}”, which here means “{right}”; therefore these two items belong together.',
  'Within “{title}”, “{left}” is used in “{context}” to express “{right}”, which is the relationship this matching pair records.',
  'The wording of “{context}” in “{title}” confirms the sense “{right}” for “{left}”, making this term-and-meaning pair the accurate match.',
];

const MATCH_ZH_TEMPLATES = [
  '《{titleZh}》中的句子“{context}”写道“{left}”在此处意为“{meaningZh}”，因此它与“{right}”构成正确配对。',
  '在《{titleZh}》里，“{left}”出现在“{context}”一句中，表示“{meaningZh}”，所以这一词义对应关系成立。',
  '结合《{titleZh}》的原文“{context}”可知，“{left}”在此语境中意为“{meaningZh}”，故与“{right}”正确配对。',
  '《{titleZh}》的“{context}”为“{left}”提供了语境，其含义是“{meaningZh}”，因此二者应当相连。',
  '从《{titleZh}》的“{context}”一句可以看出，“{left}”表达的是“{meaningZh}”，这正是它与“{right}”配对依据。',
  '《{titleZh}》使用“{left}”一词的语境是“{context}”，其中文含义为“{meaningZh}”，与“{right}”意思一致。',
];

const splitSentences = (text: string): string[] =>
  (String(text || '').match(/[^.!?。！？]+[.!?。！？]+(?:["'”’])?/g) || [])
    .map((s) => s.trim())
    .filter(Boolean);

const normTok = (token: string): string =>
  token.toLowerCase().replace(/^['’-]+|['’-]+$/g, '').replace(/['’]s$/, '');

const lowerFirst = (text: string): string =>
  text ? text[0].toLowerCase() + text.slice(1) : text;

const escapeRe = (text: string): string =>
  text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const capFirst = (text: string): string =>
  text ? text[0].toUpperCase() + text.slice(1) : text;

const metaCount = (text: string): number => {
  let n = 0;
  for (const word of text.toLowerCase().match(/[a-z]+/g) || []) {
    if (HARD_META.has(word)) n += 1;
  }
  return n;
};

const splitZhSegments = (zh: string): string[] =>
  String(zh || '')
    .split(/[：:；;]/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 6);

const zhVariants = (zh: string): string[] => {
  const out = new Set<string>();
  for (const part of String(zh || '').split(/[；;，,、/（）()]/)) {
    const x = part.trim().replace(/[。.!?]+$/, '');
    if (!x) continue;
    out.add(x);
    if (x.length > 1 && (x.endsWith('的') || x.endsWith('地'))) out.add(x.slice(0, -1));
    if (x.length > 1 && /^[的地]/.test(x)) out.add(x.slice(1));
  }
  return [...out].filter(
    (x) => x.length >= 1 && !['的', '地', '了', '着', '过'].includes(x),
  );
};

const glossInZh = (zh: string, zhSentence: string): boolean =>
  Boolean(zhSentence) && zhVariants(zh).some((variant) => zhSentence.includes(variant));

// When a one-character Chinese gloss is blanked inside a longer Chinese word
// (e.g. 海 inside 海洋, 树 inside 树木), blank the whole two-character word so
// the gapped translation still reads naturally instead of leaving a fragment.
const NON_EXTEND_CHARS = new Set(
  '的了着过到得地之其此该每各某本这那哪谁什吗呢吧啊呀哦嗯么们很更最太都也还又就才只仅再而已并将把被让给向从对与和及或而但因所以为于在是有能会要可不可以没无别莫勿上下里中前后内外时候来去说看想'.split(''),
);

const blankChineseGloss = (
  zhTarget: string,
  variant: string,
  singleCharGloss: boolean,
): string | null => {
  // Prefer the last occurrence: when a rewritten sentence carries a topical
  // prefix before its real content, the trailing occurrence is the content one.
  const idx = zhTarget.lastIndexOf(variant);
  if (idx < 0) return null;
  let end = idx + variant.length;
  if (singleCharGloss && variant.length === 1) {
    const next = zhTarget[end];
    if (next && /[\u4e00-\u9fff]/.test(next) && !NON_EXTEND_CHARS.has(next)) end += 1;
  }
  return `${zhTarget.slice(0, idx)}_____${zhTarget.slice(end)}`;
};

const lemmaForms = (word: string): string[] => {
  const w = word.toLowerCase();
  const out = [w];
  if (w.endsWith('ies') && w.length > 4) out.push(`${w.slice(0, -3)}y`);
  if (w.endsWith('es') && w.length > 4) out.push(w.slice(0, -2), w.slice(0, -1));
  if (w.endsWith('s') && !w.endsWith('ss') && w.length > 3) out.push(w.slice(0, -1));
  if (w.endsWith('ied') && w.length > 4) out.push(`${w.slice(0, -3)}y`);
  if (w.endsWith('ed') && w.length > 4) {
    out.push(w.slice(0, -2), w.slice(0, -1));
    if (/([bcdfghjklmnpqrstvwxz])\1ed$/.test(w)) out.push(w.slice(0, -3));
  }
  if (w.endsWith('ing') && w.length > 5) {
    out.push(w.slice(0, -3), `${w.slice(0, -3)}e`);
    if (/([bcdfghjklmnpqrstvwxz])\1ing$/.test(w)) out.push(w.slice(0, -4));
  }
  if (w.endsWith('ily') && w.length > 5) out.push(`${w.slice(0, -3)}y`);
  if (w.endsWith('ly') && w.length > 5) out.push(w.slice(0, -2));
  if (w.endsWith('ier') && w.length > 4) out.push(`${w.slice(0, -3)}y`);
  if (w.endsWith('er') && w.length > 4) out.push(w.slice(0, -2), w.slice(0, -1));
  if (w.endsWith('iest') && w.length > 5) out.push(`${w.slice(0, -4)}y`);
  if (w.endsWith('est') && w.length > 5) out.push(w.slice(0, -3), w.slice(0, -2));
  return [...new Set(out)];
};

interface LookupResult {
  key: string;
  entry: LexEntry;
  exact: boolean;
  derived?: boolean;
}

const lookupCache = new Map<string, LookupResult | null>();

const lookup = (token: string): LookupResult | null => {
  if (lookupCache.has(token)) return lookupCache.get(token) ?? null;
  const base = normTok(token);
  let result: LookupResult | null = null;
  if (/^[a-z]+$/.test(base)) {
    const exact = lex.get(base);
    if (exact) {
      result = { key: base, entry: exact, exact: true };
    } else {
      for (const form of lemmaForms(base).slice(1)) {
        const entry = lex.get(form);
        if (!entry) continue;
        if (base.endsWith('ed') && !['verb', 'adjective'].includes(entry.pos)) continue;
        if (base.endsWith('ing') && !['verb', 'adjective'].includes(entry.pos)) continue;
        if (base.endsWith('ly') && base.length > 5) {
          if (entry.pos === 'adjective') {
            const zh = /的$/.test(entry.zh) ? entry.zh.replace(/的$/, '地') : `${entry.zh}地`;
            result = {
              key: base,
              entry: {
                zh,
                en: `In a way that is ${lowerFirst(entry.en)}`,
                pos: 'adverb',
              },
              exact: false,
              derived: true,
            };
            break;
          }
          if (entry.pos !== 'adverb') continue;
        }
        if ((base.endsWith('er') || base.endsWith('est')) && entry.pos === 'adjective') {
          const zhBase = /的$/.test(entry.zh) ? entry.zh : `${entry.zh}的`;
          const zh = base.endsWith('est') ? `最${zhBase}` : `更${zhBase}`;
          const en = base.endsWith('est')
            ? `Superlative of “${form}”: ${lowerFirst(entry.en)}`
            : `Comparative of “${form}”: ${lowerFirst(entry.en)}`;
          result = {
            key: base,
            entry: { zh, en, pos: 'adjective' },
            exact: false,
            derived: true,
          };
          break;
        }
        result = { key: form, entry, exact: false };
        break;
      }
    }
  }
  lookupCache.set(token, result);
  return result;
};

interface OccInfo {
  surface: string;
  count: number;
  firstPos: number;
  sentIdx: number;
  rawForms: Set<string>;
  starts: number;
  nonStarts: number;
}

interface PassageInfo {
  enSents: string[];
  zhSents: string[];
  aligned: boolean;
  occ: Map<string, OccInfo>;
}

const buildPassageInfo = (p: ReadingComprehension): PassageInfo => {
  const enSents = splitSentences(p.passage);
  const zhSents = splitSentences(p.passageZh);
  const aligned = enSents.length === zhSents.length;
  const occ = new Map<string, OccInfo>();
  const tokRe = /[A-Za-z][A-Za-z'-]*/g;
  enSents.forEach((sent, sIdx) => {
    tokRe.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = tokRe.exec(sent))) {
      const rawT = m[0];
      const surface = rawT.replace(/^['’-]+|['’-]+$/g, '');
      if (/['’]/.test(surface)) continue;
      const t = surface.toLowerCase();
      if (t.length < 3 || STOP.has(t)) continue;
      let o = occ.get(t);
      if (!o) {
        o = {
          surface: t,
          count: 0,
          firstPos: sIdx * 1000 + m.index,
          sentIdx: sIdx,
          rawForms: new Set<string>(),
          starts: 0,
          nonStarts: 0,
        };
        occ.set(t, o);
      }
      o.count += 1;
      o.rawForms.add(surface);
      if (m.index === 0) o.starts += 1;
      else o.nonStarts += 1;
    }
  });
  return { enSents, zhSents, aligned, occ };
};

const isProper = (o: OccInfo): boolean =>
  [...o.rawForms].every((f) => /^[A-Z]/.test(f)) && o.nonStarts > 0;

interface Candidate {
  t: string;
  o: OccInfo;
  entry: LexEntry;
  key: string;
  df: number;
  tier: number;
}

const dfMap = new Map<string, number>();

const candidateInfo = (
  p: ReadingComprehension,
  info: PassageInfo,
  t: string,
): Candidate | null => {
  if (GENERIC.has(t)) return null;
  const o = info.occ.get(t);
  if (!o || isProper(o)) return null;
  if (o.nonStarts === 0 && [...o.rawForms].every((f) => /^[A-Z]/.test(f))) return null;
  const res = lookup(t);
  if (!res) return null;
  const { entry, key } = res;
  if (!entry || !entry.zh || !entry.en) return null;
  if (!['noun', 'verb', 'adjective', 'adverb'].includes(entry.pos)) return null;
  const dfv = dfMap.get(key) || dfMap.get(t) || 1;
  let tier = 2;
  if (info.aligned && info.zhSents[o.sentIdx]) {
    if (glossInZh(entry.zh, info.zhSents[o.sentIdx])) tier = 0;
    else if (glossInZh(entry.zh, p.passageZh)) tier = 1;
  } else if (glossInZh(entry.zh, p.passageZh)) {
    tier = 1;
  }
  return { t, o, entry, key, df: dfv, tier };
};

interface ScoredCandidate extends Candidate {
  score: number;
}

const rankCandidates = (p: ReadingComprehension, info: PassageInfo, limit: number, exclude?: Set<string>): Candidate[] => {
  const cands: ScoredCandidate[] = [];
  for (const t of info.occ.keys()) {
    if (exclude && (exclude.has(t) || exclude.has(normTok(t)))) continue;
    const c = candidateInfo(p, info, t);
    if (!c) continue;
    if (exclude && exclude.has(c.key)) continue;
    const posPen = c.entry.pos === 'adverb' ? 6 : c.entry.pos === 'adjective' ? 2 : 0;
    const score = c.df + c.tier * 15 + posPen + (c.t.length > 12 ? 4 : 0);
    cands.push({ ...c, score });
  }
  cands.sort(
    (a, b) =>
      a.score - b.score ||
      b.t.length - a.t.length ||
      a.o.firstPos - b.o.firstPos,
  );
  const picked: Candidate[] = [];
  const usedKeys = new Set<string>();
  const usedStems = new Set<string>();
  for (const c of cands) {
    if (usedKeys.has(c.key)) continue;
    const stem = c.t.replace(/(ing|ed|es|s)$/, '');
    if (usedStems.has(stem) && stem.length >= 4) continue;
    usedKeys.add(c.key);
    usedStems.add(stem);
    picked.push(c);
    if (picked.length >= limit) break;
  }
  return picked;
};

// ---------------------------------------------------------------------------
// Vocabulary
// ---------------------------------------------------------------------------

const ensureVocabulary = (
  p: ReadingComprehension,
  info: PassageInfo,
): Array<{ word: string; meaning: string; meaningZh: string }> => {
  const existing = Array.isArray(p.vocabulary) ? p.vocabulary : [];
  if (existing.length >= 5) return existing;
  const have = new Set<string>();
  for (const v of existing) {
    const w = String(v.word || '').trim().toLowerCase();
    if (w) {
      have.add(w);
      for (const form of lemmaForms(w)) have.add(form);
    }
  }
  const need = 5 - existing.length;
  const seenZh = new Set<string>();
  for (const v of existing) {
    const zh = String(v.meaningZh || '').trim().toLowerCase();
    if (zh) seenZh.add(zh);
  }
  const picks: Candidate[] = [];
  for (const c of rankCandidates(p, info, need + existing.length + 16, have)) {
    const primaryZh = c.entry.zh.split(/[；;]/)[0].trim().toLowerCase();
    if (primaryZh && seenZh.has(primaryZh)) continue;
    if (primaryZh) seenZh.add(primaryZh);
    picks.push(c);
    if (picks.length >= need) break;
  }
  return [
    ...existing,
    ...picks.map((c) => ({
      word: c.t,
      meaning: c.entry.en.trim(),
      meaningZh: c.entry.zh.trim(),
    })),
  ];
};

// ---------------------------------------------------------------------------
// Fill in the blanks
// ---------------------------------------------------------------------------

interface FillCandidate {
  unitKey: string;
  sIdx: number;
  sent: string;
  masked: string;
  answer: Candidate;
  zhTarget: string;
  sentenceZh: string;
  score: number;
  boiler: number;
  meta: number;
  contentScore: number;
  strict: boolean;
}

interface Distractor {
  t: string;
  zh: string;
  entry: LexEntry;
  from: 'passage' | 'bank';
}

const buildFillUnits = (sent: string): Array<{ text: string; kind: string }> => {
  const finish = (text: string): string =>
    /[.!?。！？]$/.test(text) ? text : `${text}.`;
  const units: Array<{ text: string; kind: string }> = [{ text: sent, kind: 'full' }];
  const colonIdx = sent.indexOf(': ');
  if (colonIdx > 0) {
    const tail = sent.slice(colonIdx + 2).trim();
    if (tail.length >= 38 && (tail.match(/[A-Za-z]+/g) || []).length >= 6) {
      units.push({ text: finish(capFirst(tail)), kind: 'colon' });
    }
  }
  if (/;\s/.test(sent)) {
    for (const part of sent.split(/;\s+/)) {
      const t = part.trim();
      if (t.length >= 38 && (t.match(/[A-Za-z]+/g) || []).length >= 6) {
        units.push({ text: finish(capFirst(t)), kind: 'semi' });
      }
    }
  }
  const commaIdx = sent.indexOf(', ');
  if (commaIdx > 12 && commaIdx < 150) {
    const prefix = sent.slice(0, commaIdx);
    const tail = sent.slice(commaIdx + 2).trim();
    const prefixIsWrapper =
      BOILER_PATTERNS.some((re) => re.test(prefix)) ||
      metaCount(prefix) >= 1 ||
      /^(when|where|although|while|because|if|as|given|seen|set|studying|thanks to|for|in|on|anyone|readers|students|however|granted|unlike|even if|recent work|observations|discussion|a careful|the study|the evidence|the record|the literature|the example|compared|is it|why should|what does|how far)\b/i.test(prefix);
    if (prefixIsWrapper && tail.length >= 38 && (tail.match(/[A-Za-z]+/g) || []).length >= 6) {
      units.push({ text: finish(capFirst(tail)), kind: 'tail' });
    }
  }
  const seen = new Set<string>();
  return units.filter((u) => {
    if (seen.has(u.text)) return false;
    seen.add(u.text);
    return true;
  });
};

const buildFillCandidates = (
  p: ReadingComprehension,
  info: PassageInfo,
  existingFillSentences: Set<string>,
): FillCandidate[] => {
  const existingPassageSentences = new Set((p.fillInBlanks || []).map((fb) => fb.sentence));
  const existingAnswers = new Set(
    (p.fillInBlanks || []).map((fb) => String(fb.correctAnswer || fb.blank || '').toLowerCase()),
  );
  const items: FillCandidate[] = [];
  for (let sIdx = 0; sIdx < info.enSents.length; sIdx += 1) {
    for (const unit of buildFillUnits(info.enSents[sIdx])) {
      const sent = unit.text;
      if (unit.kind !== 'full' && /^(and|but|or|so|yet|that|which|who|whom|whose)\b/i.test(sent)) continue;
      if (sent.length < 38 || sent.length > 260) continue;
      const words = sent.match(/[A-Za-z][A-Za-z'-]*/g) || [];
      if (words.length < 7) continue;
      if (/_{2,}/.test(sent)) continue;
      if (/\s(?:The|This|That|These|Those|It|They|We|He|She|A|An|In|On|At|For|But|And|So|If|When|While|There|Here|His|Her|Their|Our|My|Its)\s/.test(sent.slice(1))) continue;
      const meta = metaCount(sent);
      let boiler = 0;
      for (const re of BOILER_PATTERNS) if (re.test(sent)) boiler += 3;
      if (/^This passage|^Cloze Practice|^Look again at Cloze/i.test(sent)) boiler += 4;
      if (/^A closer look at |^Look again at /i.test(sent)) continue;
      const strict = boiler === 0 && meta < 2;
      const answerCands: Array<Candidate & { score: number; zhTarget: string; glossVariant: string }> = [];
      const tokRe = /[A-Za-z][A-Za-z'-]*/g;
      tokRe.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = tokRe.exec(sent))) {
        if (m.index === 0) continue;
        const rawT = m[0];
        if (/['’]/.test(rawT) || /-/.test(rawT)) continue;
        if (/^[A-Z]/.test(rawT)) continue;
        const t = rawT.toLowerCase();
        if (t.length < 3 || STOP.has(t) || GENERIC.has(t)) continue;
        if (existingAnswers.has(t)) continue;
        const c = candidateInfo(p, info, t);
        if (!c) continue;
        let zhTarget: string | null = null;
        let glossVariant: string | null = null;
        if (info.aligned && info.zhSents[sIdx]) {
          const fullZh = info.zhSents[sIdx];
          const pools: string[] = [];
          if (unit.kind === 'full') pools.push(fullZh);
          for (const seg of splitZhSegments(fullZh)) pools.push(seg);
          if (unit.kind !== 'full') pools.push(fullZh);
          for (const z of pools) {
            const vs = zhVariants(c.entry.zh)
              .filter((v) => z.includes(v))
              .sort((a, b) => b.length - a.length);
            if (vs.length) {
              zhTarget = z;
              glossVariant = vs[0];
              break;
            }
          }
          if (!zhTarget) continue;
        } else {
          const prop = Math.round(
            (sIdx * (info.zhSents.length - 1)) / Math.max(1, info.enSents.length - 1),
          );
          const found: Array<{ zi: number; z: string; v: string; dist: number }> = [];
          info.zhSents.forEach((z, zi) => {
            const vs = zhVariants(c.entry.zh)
              .filter((v) => z.includes(v))
              .sort((a, b) => b.length - a.length);
            if (vs.length) found.push({ zi, z, v: vs[0], dist: Math.abs(zi - prop) });
          });
          if (!found.length) continue;
          found.sort((a, b) => a.dist - b.dist || a.zi - b.zi);
          zhTarget = found[0].z;
          glossVariant = found[0].v;
        }
        if (!glossVariant) continue;
        const zhChars = c.entry.zh.match(/[\u4e00-\u9fff]/g) || [];
        const score =
          c.df +
          POS_PENALTY[c.entry.pos] +
          (t.length < 4 ? 3 : 0) +
          (t.length > 12 ? 2 : 0) +
          (zhChars.length <= 1 ? 6 : 0);
        answerCands.push({ ...c, score, zhTarget, glossVariant });
      }
      if (!answerCands.length) continue;
      answerCands.sort(
        (a, b) => a.score - b.score || a.t.length - b.t.length || a.t.localeCompare(b.t),
      );
      const best = answerCands[0];
      let contentScore = 0;
      const seen = new Set<string>();
      for (const w of words.map(normTok)) {
        if (seen.has(w) || STOP.has(w) || GENERIC.has(w) || w.length < 3) continue;
        seen.add(w);
        const c = candidateInfo(p, info, w);
        if (c && c.df <= 60) contentScore += 1 / (1 + Math.log(c.df + 1));
      }
      const score =
        contentScore -
        boiler -
        meta * 2.5 -
        (/\?$/.test(sent) ? 1.5 : 0) -
        (best.entry.pos === 'adverb' ? 1 : 0) +
        (unit.kind === 'full' ? 0.5 : 0);
      const reMask = new RegExp(`\\b${escapeRe(best.t)}\\b`, 'i');
      if (!reMask.test(sent)) continue;
      const masked = sent.replace(reMask, '_____');
      if (existingFillSentences.has(masked) || existingPassageSentences.has(masked)) continue;
      const singleCharGloss =
        best.entry.zh === best.glossVariant &&
        (best.entry.zh.match(/[\u4e00-\u9fff]/g) || []).length <= 1;
      const sentenceZh = blankChineseGloss(best.zhTarget, best.glossVariant, singleCharGloss);
      if (!sentenceZh) continue;
      items.push({
        unitKey: `${sIdx}:${unit.kind}:${sent.slice(0, 20)}`,
        sIdx,
        sent,
        masked,
        answer: best,
        zhTarget: best.zhTarget,
        sentenceZh,
        score,
        boiler,
        meta,
        contentScore,
        strict,
      });
    }
  }
  items.sort((a, b) => Number(b.strict) - Number(a.strict) || b.score - a.score || a.sIdx - b.sIdx);
  return items;
};

interface BankEntry {
  t: string;
  entry: LexEntry;
  df: number;
}

const buildDistractorBank = (): Record<LegacyLexiconPos, BankEntry[]> => {
  const bank: Record<LegacyLexiconPos, BankEntry[]> = {
    noun: [],
    verb: [],
    adjective: [],
    adverb: [],
  };
  for (const [w, e] of lex) {
    if (!e.zh || !e.en || e.zh.length > 12 || w.length < 4) continue;
    if (STOP.has(w)) continue;
    bank[e.pos].push({ t: w, entry: e, df: dfMap.get(w) || 999 });
  }
  for (const pos of Object.keys(bank) as LegacyLexiconPos[]) {
    bank[pos].sort((a, b) => a.df - b.df || a.t.localeCompare(b.t));
  }
  return bank;
};

const pickDistractors = (
  p: ReadingComprehension,
  info: PassageInfo,
  item: FillCandidate,
  seed: number,
  bank: Record<LegacyLexiconPos, BankEntry[]>,
): Distractor[] => {
  const ans = item.answer;
  const sentWords = new Set((item.sent.match(/[A-Za-z][A-Za-z'-]*/g) || []).map(normTok));
  const ansZh = new Set(zhVariants(ans.entry.zh));
  const chosen: Distractor[] = [];
  const seenKeys = new Set<string>([ans.key, ans.t]);
  const stemOf = (word: string): string => word.replace(/(ing|ed|es|s)$/, '');
  const usedStems = new Set<string>([stemOf(ans.t)]);
  const pool: Array<Candidate & { dscore: number }> = [];
  for (const t of info.occ.keys()) {
    if (t === ans.t || sentWords.has(t)) continue;
    const c = candidateInfo(p, info, t);
    if (!c || c.entry.pos !== ans.entry.pos) continue;
    if (seenKeys.has(c.key) || usedStems.has(stemOf(c.t))) continue;
    if (c.entry.en === ans.entry.en || c.entry.zh === ans.entry.zh) continue;
    if (zhVariants(c.entry.zh).some((v) => ansZh.has(v))) continue;
    const dscore =
      Math.abs(c.df - ans.df) * 0.4 +
      Math.abs(c.t.length - ans.t.length) * 1.2 +
      (hash(seed + c.t) % 5) * 0.4;
    pool.push({ ...c, dscore });
  }
  pool.sort((a, b) => a.dscore - b.dscore || a.t.localeCompare(b.t));
  for (const d of pool) {
    const dStem = stemOf(d.t);
    if (seenKeys.has(d.key) || usedStems.has(dStem)) continue;
    seenKeys.add(d.key);
    usedStems.add(dStem);
    chosen.push({ t: d.t, zh: d.entry.zh, entry: d.entry, from: 'passage' });
    if (chosen.length >= 3) break;
  }
  if (chosen.length < 3) {
    const b = bank[ans.entry.pos] || [];
    const cands = b.filter(
      (d) =>
        !seenKeys.has(d.t) &&
        !usedStems.has(stemOf(d.t)) &&
        !sentWords.has(d.t) &&
        d.entry.zh !== ans.entry.zh &&
        !zhVariants(d.entry.zh).some((v) => ansZh.has(v)),
    );
    cands.sort((a, b2) => Math.abs(a.df - ans.df) - Math.abs(b2.df - ans.df) || a.t.localeCompare(b2.t));
    const start = hash(String(seed)) % Math.max(1, Math.min(30, cands.length));
    for (let i = 0; i < cands.length && chosen.length < 3; i += 1) {
      const d = cands[(start + i) % cands.length];
      if (seenKeys.has(d.t) || usedStems.has(stemOf(d.t))) continue;
      seenKeys.add(d.t);
      usedStems.add(stemOf(d.t));
      chosen.push({ t: d.t, zh: d.entry.zh, entry: d.entry, from: 'bank' });
    }
  }
  return chosen.slice(0, 3);
};

const fillTemplate = (template: string, vars: Record<string, string>): string =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? '');

// ---------------------------------------------------------------------------
// Match pairs
// ---------------------------------------------------------------------------

const matchPairsFor = (
  p: ReadingComprehension,
  info: PassageInfo,
): MatchPair[] => {
  const existing = p.matchPairs || [];
  if (existing.length >= 3) return existing;
  const need = 3 - existing.length;
  const existingIds = new Set(existing.map((m) => m.id));
  const usedLeft = new Set(existing.map((m) => String(m.left || '').trim().toLowerCase()));
  const usedRight = new Set(existing.map((m) => String(m.right || '').trim().toLowerCase()));
  const exclude = new Set<string>();
  for (const left of usedLeft) {
    exclude.add(left);
    for (const form of lemmaForms(left)) exclude.add(form);
  }
  const cands = rankCandidates(p, info, 24, exclude);
  const out: MatchPair[] = [];
  const usedNewZh = new Set<string>();
  let nextId = 1;
  let ci = 0;
  const makeId = (): string => {
    while (existingIds.has(`m${nextId}`)) nextId += 1;
    const id = `m${nextId}`;
    existingIds.add(id);
    nextId += 1;
    return id;
  };
  while (out.length < need && ci < cands.length) {
    const c = cands[ci];
    ci += 1;
    const left = c.t;
    const right = c.entry.en.trim().replace(/[.]+$/, '');
    const meaningZh = c.entry.zh.trim();
    if (!right || right.toLowerCase() === left.toLowerCase()) continue;
    if (usedRight.has(right.toLowerCase())) continue;
    const primaryZh = meaningZh.split(/[；;]/)[0].trim().toLowerCase();
    if (primaryZh && usedNewZh.has(primaryZh)) continue;
    if (primaryZh) usedNewZh.add(primaryZh);
    const sentIdx = c.o.sentIdx;
    const context = info.enSents[sentIdx] || p.title;
    const contextZh = info.aligned
      ? info.zhSents[sentIdx] || ''
      : info.zhSents.find((z) => glossInZh(meaningZh, z)) || '';
    const seed = hash(`${p.id}:m:${out.length}`);
    const enVars: Record<string, string> = {
      title: p.title,
      titleZh: p.titleZh,
      left,
      right,
      meaningZh,
      context,
    };
    const zhVars: Record<string, string> = {
      ...enVars,
      context: contextZh || context,
    };
    out.push({
      id: makeId(),
      left,
      right,
      explanation: fillTemplate(MATCH_EN_TEMPLATES[seed % MATCH_EN_TEMPLATES.length], enVars),
      explanationZh: fillTemplate(MATCH_ZH_TEMPLATES[seed % MATCH_ZH_TEMPLATES.length], zhVars),
    });
    usedLeft.add(left.toLowerCase());
    usedRight.add(right.toLowerCase());
  }
  return [...existing, ...out];
};

// ---------------------------------------------------------------------------
// Aggregation entry point
// ---------------------------------------------------------------------------

const computeDocumentFrequencies = (passages: ReadingComprehension[]): void => {
  dfMap.clear();
  for (const p of passages) {
    const seen = new Set<string>();
    for (const raw of p.passage.match(/[A-Za-z][A-Za-z'-]*/g) || []) {
      const t = normTok(raw);
      if (t.length < 3 || STOP.has(t) || GENERIC.has(t)) continue;
      const res = lookup(t);
      if (!res) continue;
      if (!seen.has(res.key)) {
        seen.add(res.key);
        dfMap.set(res.key, (dfMap.get(res.key) || 0) + 1);
      }
      if (!seen.has(t)) {
        seen.add(t);
        dfMap.set(t, (dfMap.get(t) || 0) + 1);
      }
    }
  }
};

// ---------------------------------------------------------------------------
// Final polish: legacy option glosses, invalid pairs, shared explanations
// ---------------------------------------------------------------------------

const LEGACY_OPTION_ZH = new Map<string, string>([
  ...Object.entries(LEGACY_SINGLE_WORD_ZH),
  ...Object.entries(LEGACY_MULTI_BAD_ZH),
  ...Object.entries(LEGACY_MULTI_EXTRA_ZH),
  ...Object.entries(LEGACY_MULTI_MEGA_ZH),
]);

const LEGACY_SINGLE_OPTION_ZH_LOWER = new Map<string, string>();
for (const [word, zh] of Object.entries(LEGACY_SINGLE_WORD_ZH)) {
  LEGACY_SINGLE_OPTION_ZH_LOWER.set(word.toLowerCase(), zh);
}

const HAS_LATIN_RE = /[A-Za-z]/;
const HAS_CJK_RE = /[\u4e00-\u9fff]/;
const SINGLE_WORD_RE = /^[A-Za-z][A-Za-z'’-]*$/;

const sharesChineseChar = (left: string, right: string): boolean => {
  const rightChars = new Set(right.match(/[\u4e00-\u9fff]/g) || []);
  return (left.match(/[\u4e00-\u9fff]/g) || []).some((ch) => rightChars.has(ch));
};

const translateLegacyOption = (
  option: string,
  currentZh: string | undefined,
  isMegaCloze: boolean,
): string => {
  const opt = String(option || '').trim();
  const cur = String(currentZh || '').trim();
  const direct = LEGACY_OPTION_ZH.get(opt) ??
    (SINGLE_WORD_RE.test(opt) ? LEGACY_SINGLE_OPTION_ZH_LOWER.get(opt.toLowerCase()) : undefined);
  if (direct) return direct;
  if (SINGLE_WORD_RE.test(opt)) {
    const res = lookup(opt);
    if (res && res.entry.zh) {
      const lexZh = res.entry.zh.trim();
      if (!cur || HAS_LATIN_RE.test(cur) || isMegaCloze || !sharesChineseChar(cur, lexZh)) {
        return lexZh;
      }
    }
  }
  return cur;
};

/** True when the legacy translation tables can render this option in pure Chinese. */
export const hasLegacyChineseGloss = (option: string): boolean => {
  const zh = translateLegacyOption(option, '', false);
  return HAS_CJK_RE.test(zh) && !HAS_LATIN_RE.test(zh);
};

const polishFillOptions = (p: ReadingComprehension): ReadingComprehension => {
  const isMegaCloze = p.id.startsWith('mega5-cloze');
  let changed = false;
  const fillInBlanks = (p.fillInBlanks || []).map((item) => {
    const oldZh = Array.isArray(item.optionsZh) ? item.optionsZh : [];
    const optionsZh = item.options.map((option, index) =>
      translateLegacyOption(option, oldZh[index], isMegaCloze),
    );
    const nextChanged = optionsZh.length !== oldZh.length ||
      optionsZh.some((zh, index) => zh !== oldZh[index]);
    if (nextChanged) changed = true;
    return nextChanged ? { ...item, optionsZh } : item;
  });
  return changed ? { ...p, fillInBlanks } : p;
};

const findTermContext = (
  p: ReadingComprehension,
  info: PassageInfo,
  term: string,
): { context: string; contextZh: string; matched: boolean } => {
  const clean = String(term || '').trim();
  let sentIdx = -1;
  if (clean) {
    const base = normTok(clean);
    const patterns = new Set<string>([clean, base]);
    if (SINGLE_WORD_RE.test(base)) {
      for (const form of lemmaForms(base)) patterns.add(form);
    }
    for (const pattern of patterns) {
      const low = pattern.toLowerCase();
      if (!low) continue;
      const wordPattern = /^[a-z][a-z'’-]*$/.test(low);
      const re = wordPattern
        ? new RegExp(`(^|[^a-z])${escapeRe(low)}([^a-z]|$)`)
        : null;
      sentIdx = info.enSents.findIndex((sentence) => {
        const hay = sentence.toLowerCase();
        return re ? re.test(hay) : hay.includes(low);
      });
      if (sentIdx >= 0) break;
    }
  }
  const matched = sentIdx >= 0;
  if (!matched) sentIdx = 0;
  const context = info.enSents[sentIdx] || p.title;
  // For unaligned legacy translations a Chinese sentence found by gloss search
  // may belong to a different paragraph, so quote the verified English sentence
  // inside the Chinese rationale instead of guessing a mismatched sentence.
  const contextZh = info.aligned ? info.zhSents[sentIdx] || '' : '';
  return { context, contextZh, matched };
};

const MATCH_FALLBACK_EN = [
  'The passage “{title}” frames the vocabulary pair “{left}” — “{right}”; its opening line “{context}” sets the topic context for this term-and-meaning match.',
  'For “{title}”, “{left}” is matched with “{right}”; the passage begins “{context}”, which establishes the setting in which the term belongs.',
  'In the topic developed by “{title}”, the term “{left}” corresponds to “{right}”; the opening sentence “{context}” introduces the context for that relationship.',
  'The pair “{left}” — “{right}” is the term-and-meaning match for “{title}”, whose opening sentence “{context}” frames the subject under discussion.',
];

const MATCH_FALLBACK_ZH = [
  '《{titleZh}》将“{left}”与“{right}”列为词义配对；文章开头“{context}”交代了该词所属话题的语境。',
  '在《{titleZh}》所讨论的话题中，“{left}”与“{right}”相互对应；开篇句“{context}”引出了这一搭配的语境。',
  '《{titleZh}》中的词义配对把“{left}”与“{right}”联系起来，其开篇“{context}”为理解这一关系提供了话题背景。',
];

const cleanRightText = (right: string): string => String(right || '').trim().replace(/[.]+$/, '');

const buildMatchPairFromCandidate = (
  p: ReadingComprehension,
  info: PassageInfo,
  id: string,
  c: Candidate,
  seed: number,
): MatchPair => {
  const left = c.t;
  const right = cleanRightText(c.entry.en);
  const meaningZh = c.entry.zh.trim();
  const sentIdx = c.o.sentIdx;
  const context = info.enSents[sentIdx] || p.title;
  const contextZh = info.aligned ? info.zhSents[sentIdx] || '' : '';
  const enVars: Record<string, string> = {
    title: p.title,
    titleZh: p.titleZh,
    left,
    right,
    meaningZh,
    context,
  };
  const zhVars: Record<string, string> = { ...enVars, context: contextZh || context };
  return {
    id,
    left,
    right,
    explanation: fillTemplate(MATCH_EN_TEMPLATES[seed % MATCH_EN_TEMPLATES.length], enVars),
    explanationZh: fillTemplate(MATCH_ZH_TEMPLATES[seed % MATCH_ZH_TEMPLATES.length], zhVars),
  };
};

const replaceInvalidMatchPairs = (p: ReadingComprehension): ReadingComprehension => {
  const pairs = p.matchPairs || [];
  const hasInvalid = pairs.some(
    (pair) => String(pair.left || '').trim().toLowerCase() === String(pair.right || '').trim().toLowerCase(),
  );
  if (!hasInvalid) return p;
  const info = buildPassageInfo(p);
  const usedLeft = new Set(pairs.map((pair) => String(pair.left || '').trim().toLowerCase()));
  const usedRight = new Set(pairs.map((pair) => String(pair.right || '').trim().toLowerCase()));
  const exclude = new Set<string>();
  for (const left of usedLeft) {
    exclude.add(left);
    for (const form of lemmaForms(left)) exclude.add(form);
  }
  const candidates = rankCandidates(p, info, 32, exclude);
  let nextPairIndex = 0;
  let changed = false;
  const nextPairs = pairs.map((pair) => {
    const left = String(pair.left || '').trim().toLowerCase();
    const right = String(pair.right || '').trim().toLowerCase();
    if (left !== right) return pair;
    while (nextPairIndex < candidates.length) {
      const c = candidates[nextPairIndex];
      nextPairIndex += 1;
      const newRight = cleanRightText(c.entry.en);
      if (!newRight || newRight.toLowerCase() === c.t.toLowerCase()) continue;
      if (usedLeft.has(c.t.toLowerCase())) continue;
      if (usedRight.has(newRight.toLowerCase())) continue;
      const replacement = buildMatchPairFromCandidate(
        p,
        info,
        pair.id,
        c,
        hash(`${p.id}:replace:${pair.id}:${nextPairIndex}`),
      );
      usedLeft.add(c.t.toLowerCase());
      usedRight.add(newRight.toLowerCase());
      changed = true;
      return replacement;
    }
    return pair;
  });
  return changed ? { ...p, matchPairs: nextPairs } : p;
};

const rewriteMatchExplanation = (
  p: ReadingComprehension,
  info: PassageInfo,
  pair: MatchPair,
  seed: number,
): { explanation: string; explanationZh: string } => {
  const left = String(pair.left || '').trim();
  const right = String(pair.right || '').trim();
  const { context, contextZh, matched } = findTermContext(p, info, left);
  const leftEntry = lookup(left);
  const meaningZh = HAS_CJK_RE.test(right)
    ? right
    : leftEntry?.entry.zh || right;
  const enVars: Record<string, string> = {
    title: p.title,
    titleZh: p.titleZh,
    left,
    right,
    meaningZh,
    context,
  };
  if (matched) {
    const zhVars: Record<string, string> = { ...enVars, context: contextZh || context };
    return {
      explanation: fillTemplate(MATCH_EN_TEMPLATES[seed % MATCH_EN_TEMPLATES.length], enVars),
      explanationZh: fillTemplate(MATCH_ZH_TEMPLATES[seed % MATCH_ZH_TEMPLATES.length], zhVars),
    };
  }
  return {
    explanation: fillTemplate(MATCH_FALLBACK_EN[seed % MATCH_FALLBACK_EN.length], enVars),
    explanationZh: fillTemplate(MATCH_FALLBACK_ZH[seed % MATCH_FALLBACK_ZH.length], enVars),
  };
};

const countStrings = (values: string[]): Map<string, number> => {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) || 0) + 1);
  return counts;
};

const polishMatchExplanations = (passages: ReadingComprehension[]): ReadingComprehension[] => {
  let current = passages;
  for (let pass = 0; pass < 3; pass += 1) {
    const enCounts = countStrings(
      current.flatMap((p) => (p.matchPairs || []).map((m) => String(m.explanation || ''))),
    );
    const zhCounts = countStrings(
      current.flatMap((p) => (p.matchPairs || []).map((m) => String(m.explanationZh || ''))),
    );
    const needsRewrite = (m: MatchPair): boolean =>
      !String(m.explanation || '').trim() ||
      !String(m.explanationZh || '').trim() ||
      (enCounts.get(String(m.explanation || '')) || 0) > 1 ||
      (zhCounts.get(String(m.explanationZh || '')) || 0) > 1;
    if (!current.some((p) => (p.matchPairs || []).some(needsRewrite))) break;
    let pairIndex = 0;
    current = current.map((p) => {
      const pairs = p.matchPairs || [];
      if (!pairs.some(needsRewrite)) {
        pairIndex += pairs.length;
        return p;
      }
      const info = buildPassageInfo(p);
      const nextPairs = pairs.map((pair) => {
        const idx = pairIndex;
        pairIndex += 1;
        if (!needsRewrite(pair)) return pair;
        const seed = hash(`${p.id}:${pair.id}:${idx}:${pass}`);
        const rewritten = rewriteMatchExplanation(p, info, pair, seed);
        return { ...pair, ...rewritten };
      });
      return { ...p, matchPairs: nextPairs };
    });
  }
  return current;
};

const LEGACY_FILL_EN_RE =
  /^The passage reads\b|is the only option that completes\b|is the word removed from this sentence\b|^The passage says\b/i;
const LEGACY_FILL_ZH_RE =
  /原文(?:为|是|相关句子为)|能保持上下文含义|与上下文自然衔接|是这句话中被删去的词|本题考查词汇与语境/;

const FILL_POLISH_EXTRA_EN = [
  'The surrounding sentence “{masked}” from “{title}” calls for “{answer}” ({answerZh}); “{distractor}” ({distractorZh}) is a close distractor, but it does not carry the meaning needed in this gap.',
  'Examining “{masked}” in “{title}” makes the answer clear: “{answer}” ({answerZh}) fits the sentence, while “{distractor}” ({distractorZh}) would shift the meaning away from the context.',
  'Only “{answer}” ({answerZh}) repairs the gap in “{masked}” from “{title}”; the tempting option “{distractor}” ({distractorZh}) is a plausible word but fails to match the sentence.',
  'In “{title}”, the sentence “{masked}” needs “{answer}” ({answerZh}) to keep its meaning; “{distractor}” ({distractorZh}) is a nearly plausible alternative that does not fit the context.',
];

const FILL_POLISH_EXTRA_ZH = [
  '《{titleZh}》中的句子“{masked}”需要填入“{answer}”（{answerZh}）才能保持原意；“{distractor}”（{distractorZh}）是相近的干扰项，但不符合此处语境。',
  '结合《{titleZh}》的“{masked}”来看，空格处应填“{answer}”（{answerZh}）；“{distractor}”（{distractorZh}）看似可行，却会使句意偏离上下文。',
  '只有“{answer}”（{answerZh}）能补全《{titleZh}》中的“{masked}”；干扰项“{distractor}”（{distractorZh}）虽然合理，但与句子所表达的内容不符。',
  '在《{titleZh}》里，“{masked}”这一句需要“{answer}”（{answerZh}）来恢复原意；“{distractor}”（{distractorZh}）是颇具迷惑性的选项，但不适合此处语境。',
];

const rewriteFillExplanation = (
  p: ReadingComprehension,
  item: FillInBlankQuestion,
  seed: number,
): { explanation: string; explanationZh: string } => {
  const answer = String(item.correctAnswer || item.blank || '').trim();
  const options = Array.isArray(item.options) ? item.options : [];
  const optionsZh = Array.isArray(item.optionsZh) ? item.optionsZh : [];
  let answerIndex = options.findIndex((option) => option === answer);
  if (answerIndex < 0) answerIndex = options.findIndex((option) => option.trim() === answer);
  const answerOpt = answerIndex >= 0 ? options[answerIndex] : answer;
  const answerEntry = lookup(answerOpt);
  const answerZh = (answerIndex >= 0 ? String(optionsZh[answerIndex] || '').trim() : '') ||
    answerEntry?.entry.zh ||
    answer;
  const distractors = options
    .map((option, index) => ({ option, zh: String(optionsZh[index] || '').trim() }))
    .filter((_, index) => index !== answerIndex);
  const distractor = distractors.length
    ? distractors[seed % distractors.length]
    : { option: 'another option', zh: '另一个选项' };
  const pos = answerEntry?.entry.pos || 'noun';
  const vars: Record<string, string> = {
    title: p.title,
    titleZh: p.titleZh,
    masked: item.sentence,
    answer: answerOpt,
    answerZh,
    distractor: distractor.option,
    distractorZh: distractor.zh || lookup(distractor.option)?.entry.zh || '干扰项',
    pos,
    posZh: POS_ZH[pos] || '词',
  };
  const enPool = [...FILL_EN_TEMPLATES, ...FILL_POLISH_EXTRA_EN];
  const zhPool = [...FILL_ZH_TEMPLATES, ...FILL_POLISH_EXTRA_ZH];
  return {
    explanation: fillTemplate(enPool[seed % enPool.length], vars),
    explanationZh: fillTemplate(zhPool[seed % zhPool.length], vars),
  };
};

const polishFillExplanations = (passages: ReadingComprehension[]): ReadingComprehension[] => {
  let current = passages.map((p) => {
    let changed = false;
    const fillInBlanks = (p.fillInBlanks || []).map((item) => {
      const legacy = LEGACY_FILL_EN_RE.test(item.explanation || '') ||
        LEGACY_FILL_ZH_RE.test(item.explanationZh || '') ||
        !String(item.explanation || '').trim() ||
        !String(item.explanationZh || '').trim();
      if (!legacy) return item;
      const rewritten = rewriteFillExplanation(p, item, hash(`${p.id}:${item.id}:fill`));
      changed = true;
      return { ...item, ...rewritten };
    });
    return changed ? { ...p, fillInBlanks } : p;
  });
  for (let pass = 0; pass < 3; pass += 1) {
    const enCounts = countStrings(
      current.flatMap((p) => (p.fillInBlanks || []).map((f) => String(f.explanation || ''))),
    );
    const zhCounts = countStrings(
      current.flatMap((p) => (p.fillInBlanks || []).map((f) => String(f.explanationZh || ''))),
    );
    const needsRewrite = (f: FillInBlankQuestion): boolean =>
      (enCounts.get(String(f.explanation || '')) || 0) > 1 ||
      (zhCounts.get(String(f.explanationZh || '')) || 0) > 1;
    if (!current.some((p) => (p.fillInBlanks || []).some(needsRewrite))) break;
    let itemIndex = 0;
    current = current.map((p) => {
      const fill = p.fillInBlanks || [];
      if (!fill.some(needsRewrite)) {
        itemIndex += fill.length;
        return p;
      }
      let changed = false;
      const fillInBlanks = fill.map((item) => {
        const idx = itemIndex;
        itemIndex += 1;
        if (!needsRewrite(item)) return item;
        const rewritten = rewriteFillExplanation(p, item, hash(`${p.id}:${item.id}:${idx}:${pass}`));
        changed = true;
        return { ...item, ...rewritten };
      });
      return changed ? { ...p, fillInBlanks } : p;
    });
  }
  return current;
};

const polishCompletedPassages = (passages: ReadingComprehension[]): ReadingComprehension[] => {
  let current = passages.map(polishFillOptions).map(replaceInvalidMatchPairs);
  current = polishMatchExplanations(current);
  current = polishFillExplanations(current);
  return current;
};

/**
 * Complete legacy reading passages with derived vocabulary, fill-in-blank and
 * matching exercises.  Existing items are preserved verbatim; new items are
 * only appended when a passage falls short of the minimum counts.
 */
export const backfillLegacyReadingExercises = (
  passages: ReadingComprehension[],
): ReadingComprehension[] => {
  computeDocumentFrequencies(passages);

  const claimCounts = new Map<string, number>();
  for (const p of passages) {
    for (const fb of p.fillInBlanks || []) {
      claimCounts.set(fb.sentence, (claimCounts.get(fb.sentence) || 0) + 1);
    }
  }

  const bank = buildDistractorBank();
  const fillSentenceUniverse = new Set<string>();
  for (const p of passages) {
    for (const fb of p.fillInBlanks || []) fillSentenceUniverse.add(fb.sentence);
  }

  const completed = passages.map((p) => {
    const info = buildPassageInfo(p);
    const vocabulary = ensureVocabulary(p, info);

    let fillInBlanks: FillInBlankQuestion[] = p.fillInBlanks || [];
    if (fillInBlanks.length < 3) {
      const need = 3 - fillInBlanks.length;
      const candidates = buildFillCandidates(p, info, fillSentenceUniverse);
      const chosen: FillInBlankQuestion[] = [];
      const usedKeys = new Set<string>();
      const usedSIdx = new Set<number>();
      const usedIds = new Set(fillInBlanks.map((fb) => fb.id));
      let nextFillId = 1;
      const makeFillId = (): string => {
        while (usedIds.has(`fb${nextFillId}`)) nextFillId += 1;
        const id = `fb${nextFillId}`;
        usedIds.add(id);
        nextFillId += 1;
        return id;
      };
      const tryItem = (it: FillCandidate, allowRelaxed: boolean): void => {
        if (chosen.length >= need) return;
        if (!allowRelaxed && !it.strict) return;
        if (usedKeys.has(it.unitKey) || usedKeys.has(it.answer.key)) return;
        if (usedSIdx.has(it.sIdx)) return;
        if ((claimCounts.get(it.masked) || 0) >= 3) return;
        const seed = hash(`${p.id}:fb:${chosen.length}`);
        const distractors = pickDistractors(p, info, it, seed, bank);
        if (distractors.length < 3) return;
        usedKeys.add(it.unitKey);
        usedKeys.add(it.answer.key);
        const ans = it.answer;
        const optionsPool = [ans.t, ...distractors.map((d) => d.t)];
        const shift = seed % 4;
        const options = optionsPool.map((_, i) => optionsPool[(i + shift) % 4]);
        const zhByOption = new Map<string, string>([
          [ans.t, ans.entry.zh],
          ...distractors.map((d) => [d.t, d.zh] as [string, string]),
        ]);
        const optionsZh = options.map((o) => zhByOption.get(o) || '');
        const strongest = distractors[(seed >>> 3) % 3];
        const vars: Record<string, string> = {
          title: p.title,
          titleZh: p.titleZh,
          masked: it.masked,
          answer: ans.t,
          answerZh: ans.entry.zh,
          distractor: strongest.t,
          distractorZh: strongest.zh,
          pos: ans.entry.pos,
          posZh: POS_ZH[ans.entry.pos],
        };
        chosen.push({
          id: makeFillId(),
          sentence: it.masked,
          sentenceZh: it.sentenceZh,
          blank: ans.t,
          options,
          optionsZh,
          correctAnswer: ans.t,
          explanation: fillTemplate(FILL_EN_TEMPLATES[seed % FILL_EN_TEMPLATES.length], vars),
          explanationZh: fillTemplate(FILL_ZH_TEMPLATES[seed % FILL_ZH_TEMPLATES.length], vars),
        });
        claimCounts.set(it.masked, (claimCounts.get(it.masked) || 0) + 1);
        usedSIdx.add(it.sIdx);
      };
      for (const it of candidates) {
        if (it.strict && !claimCounts.get(it.masked)) tryItem(it, false);
      }
      for (const it of candidates) tryItem(it, false);
      for (const it of candidates) tryItem(it, true);
      if (chosen.length) fillInBlanks = [...fillInBlanks, ...chosen];
    }

    const matchPairs = matchPairsFor(p, info);
    if (vocabulary === p.vocabulary && fillInBlanks === p.fillInBlanks && matchPairs === p.matchPairs) {
      return p;
    }
    return {
      ...p,
      vocabulary: vocabulary.length ? vocabulary : p.vocabulary,
      fillInBlanks,
      matchPairs,
    };
  });
  return polishCompletedPassages(completed);
};
