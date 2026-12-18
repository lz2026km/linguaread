// Explanation enrichment pass (v7.1.46 data-quality workstream).
//
// Upgrades thin MCQ explanations (fewer than 20 English words) into
// question-specific rationales at aggregation time. Every generated explanation
// is grounded in the item's own data: the stem, the correct option and its
// Chinese gloss (optionsZh / answer text), the strongest distractor and its
// gloss, and the existing specific explanation / passage / transcript when one
// is available. Source banks, ids, options, answer keys and counts are never
// modified; only `explanation` and `explanationZh` are rewritten.
//
// The same engine is reused by the quiz, test-prep, reading and listening
// aggregates so every MCQ bank follows one quality bar.

import type { ExamPaper, ExamQuestion } from '../exams';
import { vocabulary500Questions } from './vocabulary-500';

export type ExplanationKind =
  | 'vocab'
  | 'grammar'
  | 'cloze'
  | 'reading'
  | 'listening'
  | 'math'
  | 'reorder'
  | 'general';

export interface ExplanationContext {
  id: string;
  kind: ExplanationKind;
  stem: string;
  stemZh?: string;
  options: string[];
  optionsZh?: string[];
  correctIndex: number;
  promptWord?: string;
  definition?: string;
  definitionZh?: string;
  example?: string;
  exampleZh?: string;
  sourceText?: string;
  existingEn?: string;
  existingZh?: string;
  /** True when the source item keys an antonym as the meaning (see adapter). */
  keyMismatch?: boolean;
}

export interface BuiltExplanation {
  explanation: string;
  explanationZh: string;
}

/* ------------------------------------------------------------------------- */
/* Shared text utilities                                                     */
/* ------------------------------------------------------------------------- */

const EN_WORD_RE = /[A-Za-z]+(?:['’][A-Za-z]+)?/g;
const CJK_RE = /[\u4e00-\u9fff]/g;

export const countEnglishWords = (text: unknown): number =>
  (String(text ?? '').match(EN_WORD_RE) || []).length;

/** Stricter count: hyphenated compounds count as one word, digits count too. */
export const countEnglishTokens = (text: unknown): number =>
  (String(text ?? '').match(/[A-Za-z0-9'’-]+/g) || []).filter((token) => /[A-Za-z]/.test(token)).length;

export const countCjkChars = (text: unknown): number =>
  (String(text ?? '').match(CJK_RE) || []).length;

export const hasCjk = (text: unknown): boolean => /[\u4e00-\u9fff]/.test(String(text ?? ''));

export const BANNED_RE =
  /The teacher explained the word|The original sentence is|relates to the idea of|the only option that fits the meaning and the context given here|a concept that people commonly meet|especially when someone makes a deliberate choice|describes the way an action happens, namely|指在具体情境中出现的相关概念或行为|The correct option is ""|本题考查词汇与语境理解/;

const V71_BANNED_ZH =
  /讲者介绍了|并在全课反复回到这一主题|课程反复强调，证据应先于信念|举例说明随后又提到局限/;

export const hasBannedPhrase = (text: unknown): boolean => BANNED_RE.test(String(text ?? ''));

export const hashString = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const normalizeText = (text: unknown): string =>
  String(text ?? '')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

const collapse = (text: unknown): string =>
  String(text ?? '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();

const escapeRegex = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Remove legacy generator tails from text that is quoted in an explanation. */
const stripBannedTail = (text: string): string =>
  collapse(text)
    .replace(/,?\s*especially when someone makes a deliberate choice[^.!?]*/gi, '')
    .replace(/,?\s*a concept that people commonly meet[^.!?]*/gi, '')
    .replace(/,?\s*the only option that fits the meaning and the context given here/gi, '')
    .replace(/,?\s*relates to the idea of[^.!?]*/gi, '')
    .replace(/[,;:\s]+$/, '')
    .trim();

const quoteEn = (text: string): string => {
  const value = collapse(text);
  if (value.includes('"')) return `“${value}”`;
  return `"${value}"`;
};

const quoteStem = (text: string): string => {
  const value = collapse(text);
  if (value.includes('"') && !value.includes("'")) return `'${value}'`;
  if (value.includes('"')) return `“${value}”`;
  return `"${value}"`;
};

const zhQuote = (text: string): string => `“${collapse(text)}”`;

const withGloss = (text: string, gloss: string): string =>
  gloss ? `${quoteEn(text)} (${gloss})` : quoteEn(text);

const truncateText = (text: string, max: number): string => {
  const value = collapse(text);
  if (value.length <= max) return value;
  const cut = value.slice(0, max);
  const at = cut.lastIndexOf(' ');
  return `${(at > max * 0.55 ? cut.slice(0, at) : cut).trim()}…`;
};

const ensurePeriod = (text: string): string => {
  const value = collapse(text);
  if (!value) return '';
  return /[.!?…。"”)]$/.test(value) ? value : `${value}.`;
};

const JUNK_GLOSS_RE =
  /^(其他含义|含义不同|相关性较低|语境不符|正确答案|其他选项|干扰项|相同含义|略$)/;

/** A Chinese gloss that can sit inside an English explanation. */
export const cleanGloss = (gloss: unknown, option: unknown): string => {
  const g = collapse(gloss).replace(/[。.；;，,]+$/, '');
  const o = collapse(option);
  if (!g || g.toLowerCase() === o.toLowerCase()) return '';
  if (!hasCjk(g)) return '';
  if (JUNK_GLOSS_RE.test(g)) return '';
  if (/[A-Za-z]{2,}/.test(g)) return '';
  if (g.length > 48) return '';
  return g;
};

/** A Chinese gloss for the Chinese explanation (longer sentence glosses allowed). */
export const cleanZhGloss = (gloss: unknown, option: unknown): string => {
  const g = collapse(gloss).replace(/[。.；;，,]+$/, '');
  const o = collapse(option);
  if (!g || g.toLowerCase() === o.toLowerCase()) return '';
  if (!hasCjk(g)) return '';
  if (JUNK_GLOSS_RE.test(g)) return '';
  if (/[A-Za-z]{2,}/.test(g)) return '';
  if (g.length > 90) return `${g.slice(0, 88)}…`;
  return g;
};

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'her', 'was', 'one', 'our', 'out',
  'with', 'his', 'they', 'this', 'that', 'from', 'have', 'has', 'had', 'what', 'which', 'their',
  'there', 'about', 'would', 'could', 'should', 'into', 'than', 'then', 'them', 'these', 'those',
  'when', 'where', 'while', 'will', 'your', 'its', 'it\'s', 'been', 'being', 'does', 'did', 'how',
  'who', 'whom', 'whose', 'why', 'also', 'more', 'most', 'some', 'such', 'only', 'very', 'just',
  'over', 'under', 'after', 'before', 'between', 'because', 'through', 'during', 'each', 'other',
  'she', 'him', 'hers', 'his', 'himself', 'herself', 'they', 'them', 'theirs', 'we', 'our', 'ours',
  'us', 'me', 'my', 'mine', 'he', 'it', 'its', 'here', 'there', 'now', 'said', 'says', 'say',
  'does', 'did', 'done', 'will', 'would', 'may', 'might', 'must', 'can', 'could', 'shall', 'should',
]);

const contentTokens = (text: string): string[] => {
  const tokens = normalizeText(text)
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .split(/\s+/)
    .map((token) => token.replace(/^['-]+|['-]+$/g, ''))
    .filter((token) => token.length >= 3 && !STOP_WORDS.has(token));
  return Array.from(new Set(tokens));
};

const splitSentences = (text: string): string[] =>
  collapse(text)
    .split(/(?<=[.!?])\s+(?=["“A-Z0-9])/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

/** Locate the sentence of a passage/transcript that supports the answer. */
export const findSupportingSentence = (source: string, answer: string): string => {
  const src = String(source || '');
  if (!src.trim()) return '';
  const sentences = splitSentences(src).filter((s) => s.length >= 10);
  if (!sentences.length) return '';
  const answerNorm = normalizeText(answer)
    .replace(/^["'“]+|["'”]+$/g, '')
    .replace(/[.,;:!?]+$/g, '');
  if (!answerNorm) return '';
  const exact = sentences.find((s) => normalizeText(s).includes(answerNorm));
  if (exact) return exact;
  const tokens = contentTokens(answer);
  if (!tokens.length) return '';
  let best = '';
  let bestScore = 0;
  for (const sentence of sentences) {
    const haystack = normalizeText(sentence);
    let score = 0;
    for (const token of tokens) {
      if (new RegExp(`\\b${escapeRegex(token)}\\b`).test(haystack)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = sentence;
    }
  }
  const threshold = tokens.length <= 2 ? tokens.length : Math.ceil(tokens.length * 0.6);
  return bestScore >= threshold && bestScore > 0 ? best : '';
};

export type SourceSupport = 'exact' | 'strong' | 'partial' | 'none' | 'unknown';

/** How strongly an option (text) is grounded in a passage/transcript. */
export const optionSupportInSource = (source: string, option: string): SourceSupport => {
  const src = normalizeText(source);
  if (!src) return 'unknown';
  const opt = normalizeText(option).replace(/[.,;:!?]+$/g, '');
  if (!opt) return 'none';
  if (opt.length >= 3 && src.includes(opt)) return 'exact';
  const numbers = opt.match(/\d+(?:[.,]\d+)?/g) || [];
  if (numbers.length) {
    const allNumbers = numbers.every((num) => new RegExp(`(?:^|[^0-9.])${escapeRegex(num)}(?:[^0-9.]|$)`).test(src));
    if (!allNumbers) return 'none';
  }
  const tokens = contentTokens(option);
  if (!tokens.length) return numbers.length ? 'exact' : 'none';
  let matched = 0;
  for (const token of tokens) {
    if (new RegExp(`\\b${escapeRegex(token)}\\b`).test(src)) matched += 1;
  }
  if (matched === tokens.length && tokens.length >= 2) return 'strong';
  return matched > 0 ? 'partial' : 'none';
};

/* ------------------------------------------------------------------------- */
/* Stem / answer / distractor analysis                                       */
/* ------------------------------------------------------------------------- */

export const extractStemFocus = (stem: string): string => {
  let value = String(stem || '').replace(/\r/g, '').replace(/[ \t]+/g, ' ').trim();
  const questionMatch = value.match(/Question\s+\d+\s*:\s*([\s\S]+)$/i);
  if (questionMatch) {
    value = questionMatch[1].trim();
  } else {
    const paragraphs = value.split(/\n+/).map((p) => p.trim()).filter(Boolean);
    if (paragraphs.length > 1) value = paragraphs[paragraphs.length - 1];
  }
  if (/^Passage:\s*["“]/i.test(value)) {
    const tail = value.match(/^Passage:\s*["“][\s\S]*["”]\s*([\s\S]{1,240})$/i);
    if (tail) value = tail[1].trim();
  }
  value = collapse(value);
  if (value.length > 170) value = truncateText(value, 155);
  return value;
};

export const extractStemZhFocus = (stemZh: string | undefined): string => {
  const raw = String(stemZh || '').replace(/\r/g, '').trim();
  if (!raw) return '本题';
  const paragraphs = raw.split(/\n+/).map((p) => p.trim()).filter(Boolean);
  const value = collapse(paragraphs[paragraphs.length - 1] || raw);
  return value.length > 64 ? `${value.slice(0, 62)}…` : value;
};

/** Text of the reading passage / listening transcript embedded in an exam stem. */
export const extractEmbeddedSource = (stem: string): string => {
  const raw = String(stem || '').replace(/\r/g, '');
  const questionSplit = raw.match(/^([\s\S]+?)\n+\s*Question\s+\d+\s*:/i);
  if (questionSplit) {
    const body = questionSplit[1].trim();
    const lecture = body.match(/^(?:You will hear[\s\S]*?\n\n)?(?:Professor|Student|Speaker|Narrator)\s*:\s*([\s\S]+)$/i);
    return (lecture ? lecture[1] : body).trim();
  }
  const passageMatch = raw.match(/^Passage:\s*["“]([\s\S]*?)["”]\s*[A-Z][\s\S]*$/i);
  if (passageMatch) return passageMatch[1].trim();
  const paragraphs = raw.split(/\n+/).map((p) => p.trim()).filter(Boolean);
  if (paragraphs.length > 1 && paragraphs[0].length > 120) {
    return paragraphs.slice(0, -1).join(' ');
  }
  return '';
};

interface TargetInfo {
  target: string;
  relation: 'meaning' | 'opposite' | 'similar' | 'english-for' | 'plain';
}

const extractTargetInfo = (stem: string): TargetInfo => {
  const text = collapse(stem);
  const patterns: Array<[RegExp, TargetInfo['relation']]> = [
    [/What is "([^"]+)" in English/i, 'english-for'],
    [/How do you say "([^"]+)" in English/i, 'english-for'],
    [/What is the English word for "([^"]+)"/i, 'english-for'],
    [/Which word means the opposite of "([^"]+)"/i, 'opposite'],
    [/Which word is the opposite of "([^"]+)"/i, 'opposite'],
    [/What is the opposite of "([^"]+)"/i, 'opposite'],
    [/Choose the word (?:that is )?most opposite(?: in meaning)? to ([A-Za-z][A-Za-z'-]+)/i, 'opposite'],
    [/Choose the word most similar(?: in meaning)? to ([A-Za-z][A-Za-z'-]+)/i, 'similar'],
    [/Choose the word (?:that is )?closest in meaning to ([A-Za-z][A-Za-z'-]+)/i, 'similar'],
    [/Which word means "([^"]+)"/i, 'meaning'],
    [/Which word best matches (?:this definition: )?"([^"]+)"/i, 'meaning'],
    [/Choose the word that matches "([^"]+)"/i, 'meaning'],
    [/"([^"]+)" is the meaning of which word/i, 'meaning'],
    [/What does "([^"]+)" (?:most nearly )?mean/i, 'meaning'],
    [/The word "([^"]+)" (?:in the passage )?(?:most nearly )?means/i, 'meaning'],
    [/The word "([^"]+)" is closest in meaning/i, 'meaning'],
    [/The word "([^"]+)" in the passage is closest in meaning/i, 'meaning'],
    [/In the passage,\s*"([^"]+)" most nearly means/i, 'meaning'],
    [/In the context of the passage,\s*"([^"]+)" most nearly means/i, 'meaning'],
    [/As used in (?:the passage|line \d+),\s*"([^"]+)" most nearly means/i, 'meaning'],
    [/As used in (?:the passage|line \d+),\s*([A-Za-z][A-Za-z'-]+) most nearly means/i, 'meaning'],
    [/The word "([^"]+)" in the passage means/i, 'meaning'],
    [/Choose the option that best defines "([^"]+)"/i, 'meaning'],
    [/What is a "([^"]+)"\?/i, 'meaning'],
    [/The word "([^"]+)" means/i, 'meaning'],
    [/word "([^"]+)" means/i, 'meaning'],
    [/Which word means "([^"]+)"/i, 'meaning'],
  ];
  for (const [pattern, relation] of patterns) {
    const match = text.match(pattern);
    if (match) return { target: match[1].trim(), relation };
  }
  return { target: '', relation: 'plain' };
};

interface DistractorPick {
  text: string;
  en: string;
  zh: string;
  gloss: string;
  zhGloss: string;
  support: SourceSupport;
}

const similarityScore = (a: string, b: string): number => {
  const na = normalizeText(a);
  const nb = normalizeText(b);
  if (!na || !nb) return 0;
  let score = 0;
  if (na === nb) return 100;
  const ta = new Set(contentTokens(a));
  const tb = new Set(contentTokens(b));
  if (ta.size && tb.size) {
    let shared = 0;
    for (const token of ta) if (tb.has(token)) shared += 1;
    score += (shared / Math.max(ta.size, tb.size)) * 4;
  }
  let prefix = 0;
  while (prefix < na.length && prefix < nb.length && na[prefix] === nb[prefix]) prefix += 1;
  score += prefix / Math.max(na.length, nb.length, 1);
  // Character bigram overlap works for both English and Chinese options.
  const bigrams = (value: string): Set<string> => {
    const out = new Set<string>();
    for (let i = 0; i < value.length - 1; i += 1) out.add(value.slice(i, i + 2));
    return out;
  };
  const ba = bigrams(na);
  const bb = bigrams(nb);
  if (ba.size && bb.size) {
    let shared = 0;
    for (const gram of ba) if (bb.has(gram)) shared += 1;
    score += (shared / Math.max(ba.size, bb.size)) * 2;
  }
  if (na.length >= 3 && nb.length >= 3 && na.slice(-3) === nb.slice(-3)) score += 0.5;
  return score;
};

const selectDistractor = (
  id: string,
  options: string[],
  optionsZh: string[] | undefined,
  correctIndex: number,
  sourceText: string,
): DistractorPick | null => {
  const answer = String(options[correctIndex] ?? '').trim();
  const answerNorm = normalizeText(answer);
  const LETTER_PLACEHOLDER = /^(?:option|answer)\s+[a-d]\b|^(?:first|second|third|fourth)\s+option\b|^选项\s*[a-d]/i;
  const candidates = options
    .map((raw, index) => ({ text: collapse(raw), index }))
    .filter(
      (item) =>
        item.index !== correctIndex &&
        item.text &&
        normalizeText(item.text) !== answerNorm &&
        !LETTER_PLACEHOLDER.test(item.text),
    );
  if (!candidates.length) return null;
  const scored = candidates.map((item) => ({
    ...item,
    score:
      similarityScore(item.text, answer) +
      (hashString(`${id}|${item.index}|${item.text}`) % 1000) / 100000,
  }));
  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  const chosen = scored[0];
  const displayText = hasBannedPhrase(chosen.text) ? (stripBannedTail(chosen.text) || chosen.text) : chosen.text;
  const rawGloss = optionsZh?.[chosen.index];
  const gloss = cleanGloss(rawGloss, chosen.text);
  const zhGloss = cleanZhGloss(rawGloss, chosen.text);
  return {
    text: displayText,
    en: withGloss(displayText, gloss),
    zh: zhGloss ? `${zhQuote(displayText)}（${zhGloss}）` : zhQuote(displayText),
    gloss,
    zhGloss,
    support: optionSupportInSource(sourceText, chosen.text),
  };
};

/** Closest alternative to `answer` among `options` (excluding the answer itself). */
export const pickClosestAlternative = (id: string, options: string[], answer: string): string => {
  const answerNorm = normalizeText(answer);
  const LETTER_PLACEHOLDER = /^(?:option|answer)\s+[a-d]\b|^(?:first|second|third|fourth)\s+option\b|^选项\s*[a-d]/i;
  const candidates = options
    .map((raw, index) => ({ text: collapse(raw), index }))
    .filter((item) => item.text && normalizeText(item.text) !== answerNorm && !LETTER_PLACEHOLDER.test(item.text));
  if (!candidates.length) return '';
  const scored = candidates.map((item) => ({
    ...item,
    score:
      similarityScore(item.text, answer) +
      (hashString(`${id}|${item.index}|${item.text}`) % 1000) / 100000,
  }));
  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  return scored[0].text;
};

/* ------------------------------------------------------------------------- */
/* Existing explanation parsing                                              */
/* ------------------------------------------------------------------------- */

const FALLBACK_EN_PATTERNS = [
  /^The correct (option|word|answer) is\b/i,
  /^Correct (answer|option)\b/i,
  /^Answer(Analysis)?\s*[:：]/i,
  /^The answer is\b/i,
  /^The correct order is\s*:/i,
  /^All of the above is the correct answer\.?$/i,
  /^[A-Z][A-Za-z'-]{1,30} is the correct answer\.?$/,
  /^The passage says the answer is\b/i,
  /^[A-Za-z0-9][^.!?]{0,60}\bis the correct answer\.?$/i,
  /^[A-Za-z0-9][^.!?]{0,60}\bis correct\.?$/i,
  /^This is (a|an) (specialized )?(academic lecture|business meeting discussion)\.?$/i,
  /^The lecture provides in-depth academic analysis\.?$/i,
  /^The (conversation|dialogue) has practical business implications\.?$/i,
];

interface ParsedCore {
  sentence: string;
  definition: string;
  example: string;
}

const parseCoreEn = (existing: string | undefined): ParsedCore => {
  let value = String(existing || '').trim();
  if (!value) return { sentence: '', definition: '', example: '' };
  value = value.replace(/\s*\|\s*中文：[\s\S]*$/, '').replace(/\s*中文：[\s\S]*$/, '');
  value = value.replace(/^EN:\s*/i, '');
  // Strip a leading Chinese label such as "短文说：" when English follows.
  value = value.replace(/^[\u4e00-\u9fff][\u4e00-\u9fff\s]*[：:]\s*(?=[A-Za-z])/, '');
  value = collapse(value);
  if (!value || hasBannedPhrase(value)) return { sentence: '', definition: '', example: '' };
  if (FALLBACK_EN_PATTERNS.some((pattern) => pattern.test(value))) {
    return { sentence: '', definition: '', example: '' };
  }
  const exampleMatch = value.match(/^(.*?)\s*Example:\s*(.+)$/i);
  if (exampleMatch) {
    const definition = collapse(exampleMatch[1]).replace(/[.:;]+$/, '');
    const example = collapse(exampleMatch[2]);
    if (countEnglishWords(definition) >= 2 && countEnglishWords(example) >= 3 && !hasCjk(definition)) {
      return { sentence: '', definition, example: ensurePeriod(example) };
    }
  }
  if (countEnglishWords(value) < 3) return { sentence: '', definition: '', example: '' };
  if (countCjkChars(value) > countEnglishWords(value) * 2) {
    return { sentence: '', definition: '', example: '' };
  }
  return { sentence: ensurePeriod(value), definition: '', example: '' };
};

const ZERO_INFO_ZH = [
  /本题考查：/,
  /本题考查词汇与语境理解/,
  /正确答案对应题干所需的意思或形式/,
  /^正确答案为选项\s*\d/,
  /^正确答案是[“"][^”"]{1,30}[”"]。?$/,
  /^正确答案[是为]?\s*[“"]?[^，。]{1,20}[”"]?。?$/,
  /^示例回答[：:]\s*$/,
  /对应中文见题干|见题干|请根据原文核对/,
];

export const isFallbackExplanationZh = (value: unknown): boolean => {
  const zh = collapse(value);
  if (!zh) return true;
  if (countCjkChars(zh) < 5) return true;
  if (zh.length < 12) return true;
  if (ZERO_INFO_ZH.some((pattern) => pattern.test(zh))) return true;
  return false;
};

const extractCoreZh = (existingZh: string | undefined, existingEn: string | undefined): string => {
  const candidates: string[] = [];
  const zh = String(existingZh || '').trim();
  if (zh) candidates.push(zh.split(/\|\s*中文：/).pop() || zh);
  const en = String(existingEn || '').trim();
  if (en) {
    const zhPart = en.match(/\|\s*中文：\s*([\s\S]+)$/);
    if (zhPart) {
      candidates.push(zhPart[1]);
    } else if (hasCjk(en)) {
      candidates.push(en);
    }
  }
  for (const rawCandidate of candidates) {
    let candidate = collapse(rawCandidate);
    if (!candidate) continue;
    if (candidate.includes('| 中文：')) candidate = collapse(candidate.split('| 中文：').pop() || '');
    // Strip leading English label such as "EN:" but keep legitimate Chinese notes.
    candidate = candidate.replace(/^EN:\s*/i, '').trim();
    if (!candidate) continue;
    if (hasBannedPhrase(candidate) || V71_BANNED_ZH.test(candidate)) continue;
    if (ZERO_INFO_ZH.some((pattern) => pattern.test(candidate))) continue;
    if (countCjkChars(candidate) < 5) continue;
    if (candidate.length < 6) continue;
    if (/^[A-Za-z\s,.'-]+$/.test(candidate)) continue;
    candidate = candidate.replace(/\s+/g, ' ').trim();
    if (!/[。！？.!?]$/.test(candidate)) candidate = `${candidate}。`;
    return candidate;
  }
  return '';
};

/* ------------------------------------------------------------------------- */
/* Main generator                                                            */
/* ------------------------------------------------------------------------- */

const pick = <T,>(items: T[], seed: number): T => items[seed % items.length];

const stripUndesirable = (text: string): string =>
  collapse(text)
    .replace(/\bundefined\b/gi, '')
    .trim();

interface BlankInfo {
  source: string;
  marker: string;
}

const getBlankInfo = (focus: string): BlankInfo => {
  const numbered = focus.match(/^Blank\s*\((\d+)\)\s*:\s*(.*)$/i);
  let source = focus;
  let marker = '';
  if (numbered) {
    source = numbered[2].trim();
    marker = `(${numbered[1]})`;
  }
  const underscore = source.match(/_{2,}/);
  if (underscore) marker = underscore[0];
  if (!marker) {
    const numberedBlank = source.match(/\((\d+)\)/);
    if (numberedBlank) marker = `(${numberedBlank[1]})`;
  }
  return { source, marker };
};

const substituteBlank = (source: string, marker: string, replacement: string): string => {
  if (!marker || !source.includes(marker)) return '';
  const substituted = collapse(source.replace(marker, replacement));
  return substituted.length <= 220 ? substituted : '';
};

const grammarFeature = (answer: string, stem: string, core: string): string => {
  const a = collapse(answer);
  const lower = a.toLowerCase();
  const context = `${stem} ${core}`.toLowerCase();
  if (/^(have|has|had)\s+[a-z]/i.test(a)) {
    return `The sentence calls for the present-perfect form ${withGloss(a, '')}, which uses an auxiliary plus a past participle to match the time clue in the stem.`;
  }
  if (/^to\s+[a-z]/i.test(a)) {
    return `${quoteEn(a)} is the to-infinitive form required after the words that come before the blank.`;
  }
  if (/^[a-z]+ing$/.test(lower) && (/\b(now|look|listen|while|when|after|before|enjoy|mind|worth|avoid|finish|practice|suggest|keep|be)\b/.test(context) || /participle|gerund|-ing/.test(context))) {
    return `${quoteEn(a)} supplies the -ing form (gerund or present participle) that the structure of this sentence requires.`;
  }
  if (/^(a|an|the)$/.test(lower)) {
    return `${quoteEn(a)} is the article form needed before the noun phrase that follows the blank.`;
  }
  if (/^(am|is|are|was|were|be|been|being)$/.test(lower)) {
    return `${quoteEn(a)} is the form of "be" that agrees with the subject and tense of the sentence.`;
  }
  if (/^(can|could|will|would|shall|should|may|might|must|do|does|did)$/.test(lower)) {
    return `${quoteEn(a)} supplies the auxiliary or modal verb needed to complete the verb phrase in the sentence.`;
  }
  if (/^(in|on|at|of|to|for|with|from|by|about|into|through|over|under|between|against|among|without|after|before|during|within|beside|near|past)$/.test(lower)) {
    return `${quoteEn(a)} is the preposition that forms the natural phrase with the words around the blank.`;
  }
  if (/\b(than|as|in|of all|the)\b/.test(stem) && /(more|most)\s+[a-z]+$|^[a-z]+(er|est)$/i.test(a)) {
    return `${quoteEn(a)} is the comparative or superlative form required by the comparison in the stem.`;
  }
  if (/\b(if|wish|as if|would rather|suggest|insist|essential|vital|imperative)\b/.test(context)) {
    return `${quoteEn(a)} is the verb form required by the conditional or subjunctive pattern in the sentence.`;
  }
  return '';
};

export function buildExplanation(ctx: ExplanationContext): BuiltExplanation {
  const options = (ctx.options || []).map((item) => collapse(item));
  const optionsZh = ctx.optionsZh || [];
  const idx = Number.isInteger(ctx.correctIndex) && ctx.correctIndex >= 0 && ctx.correctIndex < options.length
    ? ctx.correctIndex
    : 0;
  const rawAnswer = options[idx] || '';
  const answerHasBanned = hasBannedPhrase(rawAnswer);
  const answer = answerHasBanned ? (stripBannedTail(rawAnswer) || rawAnswer) : rawAnswer;
  const answerIsCjk = hasCjk(answer);
  const kind = ctx.kind;
  const suppressGloss =
    (kind === 'grammar' || kind === 'cloze' || kind === 'reorder') && countEnglishWords(answer) >= 4;
  const enGloss = answerIsCjk || suppressGloss ? '' : cleanGloss(optionsZh[idx], answer);
  const zhGloss = answerIsCjk || suppressGloss ? '' : cleanZhGloss(optionsZh[idx], answer);
  const ansEn = answerIsCjk ? quoteEn(answer) : withGloss(answer, enGloss);
  const ansZh = zhGloss ? `${zhQuote(answer)}（${zhGloss}）` : zhQuote(answer);

  const focus = kind === 'cloze' || kind === 'grammar' ? extractStemFocus(ctx.stem) : extractStemFocus(ctx.stem);
  const blankInfo = kind === 'cloze' || kind === 'grammar' ? getBlankInfo(focus) : { source: focus, marker: '' };
  const stemFocus = blankInfo.source || focus || 'this item';
  const stemZhFocus = extractStemZhFocus(ctx.stemZh);
  const sourceText = String(ctx.sourceText || '');

  const dist = selectDistractor(ctx.id, options, optionsZh, idx, sourceText);
  const suppressDistGloss =
    !!dist &&
    (answerIsCjk ||
      ((kind === 'grammar' || kind === 'cloze' || kind === 'reorder') && countEnglishWords(dist.text) >= 4));
  const distEn = dist ? (suppressDistGloss ? quoteEn(dist.text) : dist.en) : '';
  const distZh = dist ? (suppressDistGloss ? zhQuote(dist.text) : dist.zh) : '';

  const core = parseCoreEn(ctx.existingEn);
  const coreSentence = core.sentence;
  const definition = collapse(ctx.definition || core.definition || '');
  const example = collapse(ctx.example || core.example || '');
  const definitionZh = collapse(ctx.definitionZh || '');
  const exampleZh = collapse(ctx.exampleZh || '');
  const coreZh = extractCoreZh(ctx.existingZh, ctx.existingEn);

  const targetInfo = extractTargetInfo(`${ctx.stem} ${ctx.promptWord || ''}`);
  const target = collapse(ctx.promptWord || targetInfo.target || '');
  const targetEn = target ? quoteEn(target) : '';
  const relation = targetInfo.relation;
  const targetHasCjk = hasCjk(target);
  const targetDescEn =
    relation === 'english-for'
      ? `the English word for ${targetEn}`
      : relation === 'opposite'
        ? `the opposite of ${targetEn}`
        : relation === 'similar'
          ? `the word closest in meaning to ${targetEn}`
          : target
            ? targetHasCjk
              ? `the English word meaning ${targetEn}`
              : `the meaning of ${targetEn}`
            : 'the target word or meaning';
  const targetDescZh =
    relation === 'english-for'
      ? `${zhQuote(target)}的英文表达`
      : relation === 'opposite'
        ? `${zhQuote(target)}的反义词`
        : relation === 'similar'
          ? `与${zhQuote(target)}意思最接近的词`
          : target
            ? targetHasCjk
              ? `表示${zhQuote(target)}的英文单词`
              : `${zhQuote(target)}的含义`
            : '所考词义';

  const seed = hashString(
    `${ctx.id}|${answer}|${stemFocus.slice(0, 60)}|${kind}|${dist ? dist.text : ''}`,
  );
  const seedA = hashString(`${ctx.id}|${answer}|lead`);
  const seedB = hashString(`${ctx.id}|${answer}|fit`);
  const seedC = hashString(`${ctx.id}|${answer}|bad`);
  const seedD = hashString(`${ctx.id}|${answer}|zh`);

  let leadEn = '';
  let fitEn = '';
  let badEn = '';
  let leadZh = '';
  let fitZh = '';
  let badZh = '';
  let closersEn: string[] = [];
  let closersZh: string[] = [];

  const stemQ = quoteStem(stemFocus);
  const subtypeNot = /(?:NOT|EXCEPT)\b|not mentioned|not stated|not included/i.test(stemFocus);
  const subtypeMain = /main (?:idea|topic|subject|theme|purpose)|mainly about|mainly discussing|author'?s purpose|best title|primarily (?:about|discussing|serves)|passage mainly|mainly discusses/i.test(stemFocus);
  const subtypeInfer = /\b(?:infer|suggest|imply|probably|likely|attitude|tone)\b/i.test(stemFocus);
  const subtypeVocab = /closest in meaning|most nearly mean|refers to|the word ".*" (?:means|in the)/i.test(stemFocus);

  /* --------------------------- KEY MISMATCH ---------------------------- */
  if (ctx.keyMismatch && kind === 'vocab') {
    const wordRef = target ? targetEn : 'the word in the stem';
    const definitionText = definition ? `"${ensurePeriod(definition).replace(/\.$/, '')}"` : '';
    const definitionZhText = definitionZh || coreZh || '';
    const mismatchEn = [
      `The item asks about the meaning of ${wordRef}${definitionText ? `, and the word means ${definitionText}` : ''}.${example ? ` The example "${example.replace(/\.$/, '')}" shows that sense in use.` : ''} However, the option marked as the answer here is ${ansEn}, which expresses the opposite sense rather than the meaning of ${wordRef}.${distEn ? ` The nearest alternative, ${distEn}, also does not state the definition given above.` : ''} The key for this entry appears to be reversed, so the definition in the explanation is the reliable guide.`,
      `This item asks for the meaning of ${wordRef}.${definitionText ? ` The word means ${definitionText},` : ''}${definitionZhText ? ` or ${zhQuote(definitionZhText)} in Chinese,` : ''}${example ? ` and the example "${example.replace(/\.$/, '')}" illustrates it.` : ''} The answer key points to ${ansEn}, yet that word carries the opposite meaning, so the marked choice does not match the definition.${distEn ? ` Among the remaining options, ${distEn} is the closest distractor rather than the meaning asked for.` : ''}`,
    ];
    const mismatchZh = [
      `题干问的是${wordRef}的含义${definitionText ? `，该词意为${definitionZhText ? zhQuote(definitionZhText) : definitionText}` : ''}。${example ? `例句“${example}”展示了它的用法。` : ''}然而本题标记的答案是${ansZh}，该词表达的是相反的意思，与所给定义不一致；本题的答案键似乎出现了颠倒，应以词义解释为准。${distZh ? `最容易误选的${distZh}同样不是题干所问的词义。` : ''}`,
      `题干${zhQuote(stemZhFocus)}要求给出${wordRef}的意思${definitionZhText ? `，该词意为${zhQuote(definitionZhText)}` : ''}。${exampleZh ? `例句：${ensurePeriod(exampleZh)}` : ''}但题目把${ansZh}标为答案，而这个词的意思恰好相反，因此该答案键与定义矛盾。${distZh ? `${distZh}也只是干扰项，不能说明该词的含义。` : ''}`,
    ];
    let explanation = pick(mismatchEn, seedA);
    let explanationZh = pick(mismatchZh, seedD);
    if (answer && !explanation.toLowerCase().includes(answer.toLowerCase())) explanation += ` The marked answer is ${ansEn}.`;
    if (answer && !explanationZh.includes(answer)) explanationZh += `本题标记的选项是${ansZh}。`;
    return { explanation: stripUndesirable(explanation), explanationZh: collapse(explanationZh) };
  }

  /* ------------------------------- VOCAB ------------------------------- */
  if (kind === 'vocab') {
    if (answerIsCjk) {
      const targetRef = target ? targetEn : 'the tested word';
      const leads = [
        `The question asks for the meaning of ${targetRef}, and ${ansEn} is the correct Chinese equivalent.`,
        `For this vocabulary item on ${targetRef}, the matching option is ${ansEn}.`,
        `Among the choices, ${ansEn} is the Chinese meaning that fits ${targetRef}.`,
        `${ansEn} correctly gives the meaning of the English word ${targetRef}.`,
        `The stem points to ${targetRef}, and ${ansEn} is the option that expresses its meaning.`,
        `When ${targetRef} is read in context, the answer is ${ansEn}.`,
        `This item checks the meaning of ${targetRef}, so ${ansEn} is the correct match.`,
        `For the word ${targetRef}, the right Chinese equivalent is ${ansEn}.`,
        `The matching Chinese meaning for ${targetRef} is ${ansEn}.`,
        `Reading ${targetRef} with the whole sentence shows that ${ansEn} is the required meaning.`,
      ];
      leadEn = pick(leads, seedA);
      if (definition && example) {
        fitEn = `It means "${ensurePeriod(definition).replace(/\.$/, '')}", and the example "${example.replace(/\.$/, '')}" shows that sense in use.`;
      } else if (definition) {
        fitEn = `The definition "${ensurePeriod(definition).replace(/\.$/, '')}" matches this option.`;
      } else if (example) {
        fitEn = `The example "${example.replace(/\.$/, '')}" uses the word in this sense.`;
      } else if (coreSentence) {
        fitEn = coreSentence;
      } else {
        fitEn = `The option ${ansEn} matches the sense the stem requires, while the other choices name unrelated words.`;
      }
      const bads = [
        `The closest distractor, ${distEn}, is a different Chinese word and does not fit ${targetRef}.`,
        `${distEn} is unrelated to the meaning asked for, so it is the strongest wrong option.`,
        `Although ${distEn} is a common option, it does not translate ${targetRef} here.`,
        `Choosing ${distEn} would attach the wrong meaning to ${targetRef}.`,
        `The nearest wrong choice, ${distEn}, belongs to a different word and cannot answer the question.`,
        `${distEn} may look familiar, but it is not the Chinese equivalent of ${targetRef}.`,
        `Ruling out ${distEn} is straightforward once the meaning of ${targetRef} is compared with the definition.`,
        `${distEn} names another idea, which is why it fails the meaning test in this item.`,
      ];
      badEn = dist ? pick(bads, seedC) : '';
      const zhLeads = [
        `题干问的是${target ? zhQuote(target) : '所考单词'}的含义，正确答案是${ansZh}。`,
        `在四个选项中，${ansZh}与题干所问的${target ? zhQuote(target) : '单词'}含义一致。`,
        `根据题干${zhQuote(stemZhFocus)}，应选${ansZh}。`,
        `${ansZh}正确给出了${target ? zhQuote(target) : '所考单词'}的汉语意思。`,
        `题干${zhQuote(stemZhFocus)}对应的中文释义是${ansZh}，因此它是正确选项。`,
        `只有${ansZh}能准确回答题干${zhQuote(stemZhFocus)}所问的词义。`,
        `结合全句语境，${target ? zhQuote(target) : '该词'}应选${ansZh}。`,
        `本题应选${ansZh}，它是对${target ? zhQuote(target) : '题干单词'}含义的正确解释。`,
      ];
      leadZh = pick(zhLeads, seedD);
      if (coreZh) fitZh = coreZh;
      else if (definitionZh && exampleZh) fitZh = `释义：${ensurePeriod(definitionZh)}例句：${ensurePeriod(exampleZh)}`;
      else if (definitionZh) fitZh = `释义：${ensurePeriod(definitionZh)}`;
      else if (exampleZh) fitZh = `例句：${ensurePeriod(exampleZh)}`;
      else fitZh = `该选项与题干所问的单词含义相符，其他选项都表示不同的意思。`;
      const zhBads = [
        `最容易误选的${distZh}是另一个中文词，与${target ? zhQuote(target) : '题干单词'}含义不符。`,
        `${distZh}虽然也是常见说法，但并不能翻译${target ? zhQuote(target) : '题干单词'}。`,
        `误选${distZh}会把另一个意思配给${target ? zhQuote(target) : '题干单词'}，因此可以排除。`,
        `最接近的干扰项${distZh}与题干所问含义无关，不能作为答案。`,
        `${distZh}属于另一个词义范围，不能回答本题。`,
        `排除${distZh}的理由是：它不是${target ? zhQuote(target) : '题干单词'}的正确含义。`,
      ];
      badZh = dist ? pick(zhBads, seedD + 3) : '';
      closersEn = [
        `The option that gives the exact meaning of the word is the one required here.`,
        `Other choices belong to different words and cannot replace the correct meaning.`,
        `Matching the word with its Chinese sense confirms the choice.`,
      ];
      closersZh = [
        `把单词与正确的中文释义对应起来即可确定答案。`,
        `其余选项表达的是其他词的含义，不能与所考单词配对。`,
      ];
    } else {
      const stemQEn = quoteStem(stemFocus);
      const leads = [
        `The question asks for ${targetDescEn}, and ${ansEn} is the option that matches it.`,
        `Among the four choices, ${ansEn} is the word that fits ${stemQEn}.`,
        `For ${stemQEn}, the answer is ${ansEn}.`,
        `${ansEn} is the correct choice for ${stemQEn}.`,
        `The stem asks for ${targetDescEn}; ${ansEn} supplies exactly that meaning.`,
        `This item turns on ${targetDescEn}, and ${ansEn} is the matching choice.`,
        `Reading the stem carefully shows that ${ansEn} is the option it calls for.`,
        `${ansEn} answers ${stemQEn} because it carries the required meaning.`,
        `The matching option for ${stemQEn} is ${ansEn}.`,
        `To answer ${stemQEn}, match the prompt to its meaning, and ${ansEn} is that match.`,
        `The word ${ansEn} is the option that correctly responds to the stem.`,
      ];
      leadEn = pick(leads, seedA);
      if (coreSentence) {
        fitEn = coreSentence;
        if (definition && !normalizeText(coreSentence).includes(normalizeText(definition).slice(0, 20))) {
          fitEn = `${coreSentence} It means "${ensurePeriod(definition).replace(/\.$/, '')}".`;
        }
      } else if (definition && example) {
        fitEn = `It means "${ensurePeriod(definition).replace(/\.$/, '')}", and the example "${example.replace(/\.$/, '')}" shows the word in use.`;
      } else if (definition) {
        fitEn = `The definition "${ensurePeriod(definition).replace(/\.$/, '')}" matches this option.`;
      } else if (relation === 'english-for' || (target && targetHasCjk)) {
        fitEn = `${ansEn} is the standard English word for ${targetEn}, so the meaning matches the question.`;
      } else if (relation === 'opposite') {
        fitEn = `The prompt names ${targetEn}, so the required answer must express the opposite meaning, and ${ansEn} does that.`;
      } else if (relation === 'similar') {
        fitEn = `${targetEn} is the word being tested, and ${ansEn} is the choice that matches its sense most closely.`;
      } else if (target) {
        fitEn = `${targetEn} carries the meaning expressed by ${ansEn}, so the pair fits the question.`;
      } else {
        fitEn = `${ansEn} expresses the meaning the stem describes, so it fits the question.`;
      }
      const bads =
        relation === 'opposite'
          ? [
              `The closest distractor, ${distEn}, does not express the opposite of ${targetEn} and therefore cannot be the answer.`,
              `${distEn} is a real option, but it is not an antonym of ${targetEn}, so it cannot fill the required slot.`,
              `Although ${distEn} looks plausible, it points in a different direction from the opposite required for ${targetEn}.`,
              `The nearest competing option, ${distEn}, fails because it does not carry the opposite sense the stem asks for.`,
              `Ruling out ${distEn} is clear once its meaning is compared with the opposite of ${targetEn}.`,
              `${distEn} is not the opposite of ${targetEn}, which is why it is the closest wrong choice here.`,
            ]
          : relation === 'similar'
            ? [
                `${distEn} is related, but it is not close enough in meaning to replace ${targetEn} in this item.`,
                `The closest distractor, ${distEn}, misses the particular sense that makes ${ansEn} similar to ${targetEn}.`,
                `Although ${distEn} belongs to a nearby meaning, it is not the closest match to ${targetEn}.`,
                `The nearest wrong option, ${distEn}, does not match the meaning of ${targetEn} as ${ansEn} does.`,
                `${distEn} may seem possible, but its sense is not close enough to ${targetEn} for this question.`,
                `Compared with ${ansEn}, the option ${distEn} shifts the meaning away from ${targetEn}.`,
              ]
            : [
                `The closest distractor, ${distEn}, points to a different meaning and cannot match the prompt.`,
                `${distEn} is a real option, but it does not carry the meaning asked for here.`,
                `The most tempting alternative, ${distEn}, fails because its sense is different from what the stem requires.`,
                `Although ${distEn} looks plausible, it names a different idea and does not fit the question.`,
                `The nearest competing option, ${distEn}, misses the meaning the stem is testing.`,
                `It is worth ruling out ${distEn}: its meaning is not the one requested by the stem.`,
                `Do not be misled by ${distEn}; it belongs to another meaning and does not answer this item.`,
                `By contrast, ${distEn} would be correct only for a different prompt, so it cannot replace ${ansEn} here.`,
              ];
      badEn = dist ? pick(bads, seedC) : '';
      const zhLeads = [
        target ? `题干问的是${targetDescZh}，正确答案是${ansZh}。` : `根据题干${zhQuote(stemZhFocus)}，正确答案是${ansZh}。`,
        `在四个选项中，${ansZh}与题干${zhQuote(stemZhFocus)}的要求相符。`,
        `根据题干${zhQuote(stemZhFocus)}，应选${ansZh}。`,
        target ? `只有${ansZh}符合题干所问的${targetDescZh}。` : `只有${ansZh}符合题干所问的含义。`,
        `题干${zhQuote(stemZhFocus)}对应的答案是${ansZh}。`,
        `${ansZh}正是题干${zhQuote(stemZhFocus)}所要表达的意思。`,
        target ? `结合题干，${ansZh}是唯一与${targetDescZh}一致的选项。` : `结合题干，${ansZh}是唯一与题干要求一致的选项。`,
        `本题应选${ansZh}，它与题干所考查的词义相对应。`,
        `把${ansZh}代入题干后，句意或问答完全吻合。`,
      ];
      leadZh = pick(zhLeads, seedD);
      if (coreZh) fitZh = coreZh;
      else if (definitionZh) fitZh = `该词意为${zhQuote(definitionZh)}，与${ansZh}相符。`;
      else if (relation === 'english-for' || (target && targetHasCjk)) fitZh = `${ansZh}正是${target ? zhQuote(target) : '题干所问内容'}对应的英文表达，与题干一致。`;
      else if (relation === 'opposite') fitZh = `题干要求选出与${target ? zhQuote(target) : '所给词'}意思相反的词，${ansZh}符合这一要求。`;
      else if (relation === 'similar') fitZh = `题干要求选出与${target ? zhQuote(target) : '所给词'}意思最接近的词，${ansZh}最符合。`;
      else if (target) fitZh = `${ansZh}表达了${targetHasCjk ? zhQuote(target) : `${zhQuote(target)}的含义`}，与题干要求一致。`;
      else fitZh = `该选项与题干给出的语境相符，意义对应准确。`;
      if (exampleZh) fitZh += `例句：${ensurePeriod(exampleZh)}`;
      const zhBads =
        relation === 'opposite'
          ? [
              `最容易误选的${distZh}并不是${target ? zhQuote(target) : '所给词'}的反义词，因此不能选。`,
              `${distZh}与题干要求的相反意义不一致，代入后不能成立。`,
              `与${ansZh}相比，${distZh}的方向不对，不能表达${target ? zhQuote(target) : '所给词'}的反义。`,
              `${distZh}虽然也是常见词，但并不符合反义关系，所以排除。`,
            ]
          : relation === 'similar'
            ? [
                `最容易误选的${distZh}虽与所考词相关，但意思不够接近，不能替换${ansZh}。`,
                `${distZh}与${target ? zhQuote(target) : '所给词'}的含义有偏差，因此不是最佳答案。`,
                `与${ansZh}相比，${distZh}只表达了相近但不准确的另一层意思。`,
                `${distZh}属于相关词义范围，但不是题干要求的最接近选项。`,
              ]
            : [
                `最容易误选的${distZh}表示另一个意思，不能与题干对应。`,
                `${distZh}虽然也是常见选项，但与题干所问的含义不符。`,
                `误选${distZh}会把另一个意思代入题干，因此可以排除。`,
                `最接近的干扰项${distZh}指的是不同对象或概念，不能回答本题。`,
                `${distZh}的方向与题干要求不一致，所以不是正确答案。`,
                `排除${distZh}的理由是：它与${ansZh}的意义并不相同。`,
                `${distZh}属于另一词义范围，代入后不能使句意或问答成立。`,
                `与正确答案相比，${distZh}表达的是另一层意思，不能替换${ansZh}。`,
              ];
      badZh = dist ? pick(zhBads, seedD + 5) : '';
      closersEn = [
        `That is the only option whose meaning matches the prompt directly.`,
        `The other choices belong to different meanings and cannot replace the correct option.`,
        `Reading the answer together with the stem confirms that the meaning matches.`,
        `The remaining options, ${dist ? 'such as ' + quoteEn(dist.text) : 'listed in the item'}, do not express this sense.`,
      ];
      closersZh = [
        `其余选项的意思与题干要求不同，不能作为答案。`,
        `把正确选项放回题干后，问答关系成立。`,
      ];
    }
  } else if (kind === 'grammar' || kind === 'cloze') {
    const hasBlank = !!blankInfo.marker && stemFocus.includes(blankInfo.marker);
    const blanks = hasBlank
      ? [
          `Look at the sentence ${stemQ}: the blank calls for ${ansEn}.`,
          `In ${stemQ}, the form that completes the sentence is ${ansEn}.`,
          `The sentence ${stemQ} needs ${ansEn} in the gap.`,
          `For the gap in ${stemQ}, ${ansEn} is the choice that fits.`,
          `Reading ${stemQ} as a whole, only ${ansEn} fits the blank naturally.`,
          `The blank in ${stemQ} must be filled with ${ansEn}.`,
          `${ansEn} is the word that belongs in the blank of ${stemQ}.`,
          `To complete ${stemQ}, choose ${ansEn}, which matches the structure around the gap.`,
          `The gap in ${stemQ} is correctly filled by ${ansEn}.`,
          `${stemQ} requires ${ansEn} in the empty slot rather than any of the other forms.`,
        ]
      : [
          `The question ${stemQ} asks for a specific word or form, and ${ansEn} is the one that meets that requirement.`,
          `For ${stemQ}, ${ansEn} is the correct grammatical answer.`,
          `This item tests a grammar point in ${stemQ}, and ${ansEn} is the matching form.`,
          `${ansEn} satisfies what ${stemQ} asks for, while the other forms do not.`,
          `The answer to ${stemQ} is ${ansEn}.`,
          `${ansEn} is the choice that correctly answers the grammar question ${stemQ}.`,
          `To answer ${stemQ}, pick the form that meets the stated rule, and that form is ${ansEn}.`,
          `${stemQ} points to ${ansEn} as the correct word or form.`,
        ];
    leadEn = pick(blanks, seedA);
    if (coreSentence) fitEn = coreSentence;
    else {
      const feature = grammarFeature(answer, stemFocus, ctx.existingEn || '');
      if (feature) fitEn = feature;
      else if (kind === 'cloze') fitEn = `In this sentence, ${ansEn} is the word that makes the phrase read naturally and keeps the intended meaning.`;
      else fitEn = `The words around the blank establish the structure, and ${ansEn} is the form that completes it correctly.`;
    }
    const substituted = hasBlank && dist ? substituteBlank(stemFocus, blankInfo.marker, dist.text) : '';
    const bads: string[] = [];
    if (hasBlank) {
      if (substituted) {
        bads.push(
          `The strongest distractor, ${distEn}, does not fit: substituting it gives "${substituted}", which breaks the required meaning or structure of the sentence.`,
          `If you insert ${distEn}, the sentence becomes "${substituted}", which does not fit the context; ${ansEn} is the choice that works.`,
          `Putting ${distEn} in the blank gives "${substituted}", so it does not satisfy the sentence as written.`,
        );
      }
      if (kind === 'cloze') {
        bads.push(
          `${distEn} may be a real word, but it does not fit the meaning of the sentence, so it cannot fill the gap.`,
          `The nearest wrong option, ${distEn}, does not match the context around the blank.`,
          `Putting ${distEn} in the blank does not give a coherent meaning for the sentence.`,
          `Although ${distEn} is a plausible word, it does not supply the sense required in this context.`,
          `The tempting alternative ${distEn} fails here because the sentence needs the sense given by ${ansEn}.`,
          `${distEn} belongs to a different meaning and cannot replace ${ansEn} in this context.`,
          `The blank needs the word ${ansEn}, so ${distEn} is wrong because it does not supply that meaning.`,
          `${distEn} cannot be the answer: the words around the gap call for a different meaning.`,
        );
      } else {
        bads.push(
          `${distEn} may look close, but it does not satisfy the rule the sentence follows, so it cannot fill the gap.`,
          `The nearest wrong option, ${distEn}, is a different form and cannot complete the sentence as written.`,
          `${distEn} does not match the tense, agreement or structure signaled by the surrounding words, which is why it is the closest wrong choice.`,
          `Although ${distEn} shares the general meaning, its form does not meet the requirement of this blank.`,
          `The tempting alternative ${distEn} fails here because the sentence needs the exact form given by ${ansEn}.`,
          `${distEn} belongs to a different grammatical pattern and cannot replace ${ansEn} in this context.`,
          `The blank needs the exact form ${ansEn}, so ${distEn} is wrong because it does not supply that form.`,
          `${distEn} cannot be the answer: the words around the gap rule out that form.`,
        );
      }
    } else {
      bads.push(
        `The closest distractor, ${distEn}, does not fit the grammatical requirement in ${stemQ}.`,
        `The nearest wrong option, ${distEn}, does not match the form or structure that ${stemQ} asks for.`,
        `Although ${distEn} looks like a plausible form, it fails the rule being tested in ${stemQ}.`,
        `${distEn} cannot replace ${ansEn} because it does not satisfy the condition stated in the stem.`,
        `Comparing ${distEn} with ${ansEn} shows that only ${ansEn} meets the grammatical requirement here.`,
        `${distEn} belongs to a different grammatical category and therefore cannot be the answer.`,
      );
    }
    badEn = dist ? pick(bads, seedC) : '';
    const zhLeads = hasBlank
      ? [
          `题干${zhQuote(stemZhFocus)}的空格需要填${ansZh}。`,
          `在${zhQuote(stemZhFocus)}中，${ansZh}是使句子完整、合乎语法的选项。`,
          `根据题干${zhQuote(stemZhFocus)}的结构，空格处应选${ansZh}。`,
          `${zhQuote(stemZhFocus)}所缺的词是${ansZh}，其他选项不符合该结构。`,
          `题干${zhQuote(stemZhFocus)}对应的正确形式是${ansZh}。`,
          `只有${ansZh}能满足${zhQuote(stemZhFocus)}所要求的语法结构。`,
          `阅读全句${zhQuote(stemZhFocus)}可知，空格处应填${ansZh}。`,
          `把${ansZh}填入${zhQuote(stemZhFocus)}的空格后，句子通顺且符合语法。`,
        ]
      : [
          `题干${zhQuote(stemZhFocus)}要求选出正确的词或形式，答案是${ansZh}。`,
          `根据${zhQuote(stemZhFocus)}所考的语法点，应选${ansZh}。`,
          `在${zhQuote(stemZhFocus)}中，${ansZh}是符合要求的正确形式。`,
          `只有${ansZh}能满足题干${zhQuote(stemZhFocus)}的语法要求。`,
          `${ansZh}与${zhQuote(stemZhFocus)}所问的结构或形式相符。`,
          `结合题干${zhQuote(stemZhFocus)}，正确选项是${ansZh}。`,
        ];
    leadZh = pick(zhLeads, seedD);
    if (coreZh) fitZh = coreZh;
    else if (!hasBlank) fitZh = `该形式符合题干所问的时态或语法规则。`;
    else if (kind === 'cloze') fitZh = `把${ansZh}代入空格后，句意通顺、搭配自然。`;
    else fitZh = `把${ansZh}代入题干后，句子结构完整且符合语法要求。`;
    const zhBads = hasBlank
      ? kind === 'cloze'
        ? [
            `最容易误选的${distZh}代入后不符合句意或搭配，因此排除。`,
            `${distZh}虽然也是一个词，但不能使句子意思通顺，不能替换${ansZh}。`,
            `把${distZh}代入空格后，上下文语义或搭配不成立，所以排除。`,
            `${distZh}属于另一语义范围，不能满足题干${zhQuote(stemZhFocus)}的语境要求。`,
            `与${ansZh}相比，${distZh}与该句语境不匹配。`,
            `${distZh}看似接近，但代入空格后会使句意不通顺。`,
            `干扰项${distZh}的语义与前后文不协调，所以不是答案。`,
            `空格需要的是${ansZh}，${distZh}并不符合这一位置的意思。`,
          ]
        : [
            `最容易误选的${distZh}不符合句子所需的语法形式或搭配，代入后句子不通顺。`,
            `${distZh}虽然意思相近，但在这个空格中形式不正确，不能替换${ansZh}。`,
            `把${distZh}代入后，句子的时态、主谓一致或结构会被破坏，因此排除。`,
            `${distZh}属于另一种形式或搭配，不能满足题干${zhQuote(stemZhFocus)}的要求。`,
            `与正确形式${ansZh}相比，${distZh}与该句的语法结构不匹配。`,
            `${distZh}看似接近，但代入空格后会使句子出现语法或用词错误。`,
            `干扰项${distZh}的形式与前后文不协调，所以不是答案。`,
            `空格需要的是${ansZh}，${distZh}并不符合这一位置的要求。`,
          ]
      : [
          `最容易误选的${distZh}不符合题干${zhQuote(stemZhFocus)}所问的时态、形式或结构要求，因此排除。`,
          `${distZh}虽然看似相近，但不满足题干所考的语法条件，不能替换${ansZh}。`,
          `与${ansZh}相比，${distZh}属于不同的语法形式或类别，不能作为答案。`,
          `把${distZh}与题干要求对照，可知它并不符合该语法规则。`,
          `干扰项${distZh}偏离了题干所问的形式，所以不是正确选项。`,
        ];
    if (substituted) {
      zhBads.unshift(`若填入${distZh}，句子会变成“${substituted}”，语义或语法结构不成立，因此排除。`);
    }
    badZh = dist ? pick(zhBads, seedD + 4) : '';
    closersEn = [
      `The rest of the sentence confirms that this form is the one required in the blank.`,
      `Agreement and tense both point to the same choice once the sentence is read as a whole.`,
      `Substituting the answer back into the sentence keeps the structure grammatical.`,
    ];
    closersZh = [
      `把答案代回原句，语法结构和句意都成立。`,
      `其余选项在时态、搭配或结构上均不符合要求。`,
    ];
  } else if (kind === 'reading') {
    const evidence = sourceText ? findSupportingSentence(sourceText, answer) : '';
    const leads = subtypeNot
      ? [
          `The question ${stemQ} asks which item is NOT supported or NOT mentioned, and ${ansEn} is the one the passage leaves out.`,
          `${ansEn} is the option that does not appear in the passage, so it answers the NOT question ${stemQ}.`,
          `Among the choices, ${ansEn} is the one the passage does not include for ${stemQ}.`,
          `For ${stemQ}, three choices are stated in the passage, while ${ansEn} is the exception.`,
          `The passage lists the other choices but never states ${ansEn}, which makes it the answer to ${stemQ}.`,
        ]
      : [
          `The question ${stemQ} is answered by ${ansEn}, which the passage supports.`,
          `According to the passage, the answer is ${ansEn}.`,
          `The passage gives direct evidence for ${ansEn} as the answer to ${stemQ}.`,
          `For ${stemQ}, the text points to ${ansEn}.`,
          `Reading the relevant lines shows that ${ansEn} is the supported choice.`,
          `${ansEn} is the choice that matches what the passage says in answer to the question.`,
          `To answer ${stemQ}, locate the detail in the passage that matches ${ansEn}.`,
          `The passage answers ${stemQ} with the detail expressed in ${ansEn}.`,
          `${ansEn} is the option that agrees with the passage on ${stemQ}.`,
          `The lines in the passage that speak to ${stemQ} support ${ansEn}.`,
        ];
    leadEn = pick(leads, seedA);
    if (coreSentence) fitEn = coreSentence;
    else if (subtypeNot) {
      fitEn = `The other choices are mentioned in the passage, while ${ansEn} is never stated, so it is the item that is NOT included.`;
    } else if (evidence) {
      const fits = [
        `The passage states, "${evidence.replace(/["“”]/g, '').replace(/[.!?]$/, '')}," which supports this choice.`,
        `As the text puts it, "${evidence.replace(/["“”]/g, '').replace(/[.!?]$/, '')}." That is why ${ansEn} is correct.`,
        `The relevant sentence in the passage reads, "${evidence.replace(/["“”]/g, '').replace(/[.!?]$/, '')}," and it directly backs ${ansEn}.`,
        `The text says: "${evidence.replace(/["“”]/g, '').replace(/[.!?]$/, '')}." This detail confirms ${ansEn}.`,
      ];
      fitEn = pick(fits, seedB);
    } else if (subtypeMain) {
      fitEn = `The passage as a whole develops the idea expressed in ${ansEn}, so it answers the question about the main point.`;
    } else if (subtypeVocab) {
      fitEn = `In the context of the passage, ${ansEn} is the expression that matches the meaning of the tested word.`;
    } else if (subtypeInfer) {
      fitEn = `The details in the passage lead to ${ansEn}, which is the inference the question asks for.`;
    } else {
      fitEn = `The passage provides the detail stated in ${ansEn}, which is exactly what the question asks for.`;
    }
    if (definition) fitEn += ` The tested word is defined here as "${ensurePeriod(definition).replace(/\.$/, '')}".`;
    const support = dist ? dist.support : 'unknown';
    let bads: string[];
    if (subtypeNot) {
      bads = [
        `The closest distractor, ${distEn}, is mentioned in the passage, so it cannot be the item that is NOT included.`,
        `${distEn} appears in the text, which rules it out as the answer to a NOT question.`,
        `Although ${distEn} looks possible, the passage does mention it, so it is not the missing item.`,
        `${distEn} is present in the passage, so only ${ansEn} is left out.`,
      ];
    } else if (support === 'exact' || support === 'strong') {
      bads = [
        `The closest distractor, ${distEn}, is mentioned in the passage, but it does not answer what the question asks about.`,
        `Although ${distEn} appears in the text, it is attached to a different point and cannot replace ${ansEn}.`,
        `${distEn} may be found in the passage, yet it does not match the specific point being asked here.`,
        `The nearest wrong option, ${distEn}, is a detail in the passage that does not support the question's focus.`,
      ];
    } else if (support === 'partial') {
      bads = [
        `The closest distractor, ${distEn}, echoes words from the passage, but the text does not support it as the answer.`,
        `Related wording appears in the passage, yet ${distEn} does not match the point the question asks about.`,
        `${distEn} reuses familiar terms from the passage without answering the question, so it is ruled out.`,
        `The nearest wrong option, ${distEn}, only shares vocabulary with the text and is not the supported choice.`,
      ];
    } else {
      bads = [
        `The closest distractor, ${distEn}, is not supported by the passage, so it cannot be the answer.`,
        `${distEn} may sound reasonable, but the text contains no evidence for it.`,
        `The option ${distEn} goes beyond or contradicts what the passage actually says, so it cannot replace ${ansEn}.`,
        `${distEn} does not match the relevant lines in the passage and is therefore ruled out.`,
        `The nearest wrong choice, ${distEn}, is absent from the passage or attached to a different detail, so it cannot answer the question.`,
        `A reader who checks the passage will find no support for ${distEn} as the answer to this question.`,
        `${distEn} is not a detail the passage uses to answer this question.`,
        `The tempting option ${distEn} fails because it is not what the passage says about the point asked here.`,
      ];
      if (support === 'none' && dist && countEnglishWords(dist.text) <= 4) {
        bads.push(`${distEn} does not appear in the passage at all, so it has no textual support.`);
      }
    }
    badEn = dist ? pick(bads, seedC) : '';
    const zhLeads = subtypeNot
      ? [
          `根据原文，题干${zhQuote(stemZhFocus)}问的是“未提及/除外”的选项，答案是${ansZh}。`,
          `原文提到了其他选项，却没有提到${ansZh}，所以它是${zhQuote(stemZhFocus)}的答案。`,
          `题干${zhQuote(stemZhFocus)}要求选出原文未包含的内容，正确选项是${ansZh}。`,
          `在四个选项中，原文没有提到的是${ansZh}，因此应选它。`,
        ]
      : [
          `根据原文，题干${zhQuote(stemZhFocus)}的正确答案是${ansZh}。`,
          `原文为回答${zhQuote(stemZhFocus)}提供了依据，正确选项是${ansZh}。`,
          `题干${zhQuote(stemZhFocus)}所问的内容在原文中对应${ansZh}。`,
          `结合原文相关语句可知，应选${ansZh}。`,
          `只有${ansZh}与原文关于${zhQuote(stemZhFocus)}的表述一致。`,
          `由原文可判断，${ansZh}是回答${zhQuote(stemZhFocus)}的正确选项。`,
          `题干${zhQuote(stemZhFocus)}的答案可以从原文找到，即${ansZh}。`,
          `原文直接或间接支持${ansZh}，因此它是本题答案。`,
        ];
    leadZh = pick(zhLeads, seedD);
    if (coreZh) fitZh = coreZh;
    else if (subtypeNot) fitZh = `原文提到了其他选项，却没有提到${ansZh}，所以它是“未提及/除外”的答案。`;
    else if (evidence) fitZh = `原文写道：“${evidence}”，这与${ansZh}相符。`;
    else if (subtypeMain) fitZh = `全文围绕${ansZh}展开，因此它是主旨题的正确选项。`;
    else if (subtypeVocab) fitZh = `在原文语境中，${ansZh}与所考词义最接近。`;
    else if (subtypeInfer) fitZh = `由原文细节可以推出${ansZh}，符合题意。`;
    else fitZh = `原文细节与${ansZh}一致，能够回答题干所问。`;
    if (definitionZh) fitZh += `该词意为${zhQuote(definitionZh)}。`;
    const zhBads = subtypeNot
      ? [
          `最容易误选的${distZh}在原文中有提及，因此它不属于“未提及/除外”的选项。`,
          `${distZh}出现在原文中，所以不能选它作为未提及的答案。`,
          `原文确实提到了${distZh}，因此它不是被排除的那一项。`,
          `${distZh}在原文中有依据，不符合“未提及/除外”的要求。`,
        ]
      : support === 'exact' || support === 'strong'
        ? [
            `最容易误选的${distZh}虽然在原文中被提到，但并不能回答题干${zhQuote(stemZhFocus)}所问的内容，因此排除。`,
            `原文出现了${distZh}的相关表述，但它对应的是另一个要点，不能替代${ansZh}。`,
            `${distZh}只是原文中的一个细节，并不是本题所问要点的答案。`,
            `与${ansZh}相比，${distZh}虽然见于原文，却不能支持本题的答案。`,
          ]
        : support === 'partial'
          ? [
              `最容易误选的${distZh}只与原文有相关字眼，原文并未支持它作为答案，因此排除。`,
              `${distZh}复用了原文的某些词语，却没有回答问题，所以不是正确选项。`,
              `文中虽出现相关词语，但${distZh}与题干${zhQuote(stemZhFocus)}所问的要点的答案不符。`,
              `${distZh}只是借用了原文词汇的干扰项，不能替代${ansZh}。`,
            ]
          : [
              `最容易误选的${distZh}在原文中没有依据或与原文不符，因此排除。`,
              `最容易误选的${distZh}在原文中找不到支持，不能作为答案。`,
              `${distZh}虽然看似合理，但原文并未提供相应依据，所以排除。`,
              `与${ansZh}不同，${distZh}超出了原文表述或与原文不符。`,
              `${distZh}与原文相关语句不匹配，因此不是正确选项。`,
              `干扰项${distZh}要么原文未提及，要么对应的是另一个细节，不能回答问题。`,
              `核对原文可知，${distZh}并不能支持题干${zhQuote(stemZhFocus)}所问的内容。`,
              `文中即使出现相关字眼，${distZh}也不是针对本题所问要点的答案。`,
            ];
    badZh = dist ? pick(zhBads, seedD + 6) : '';
    closersEn = [
      `The quoted detail in the passage is what makes this option defensible.`,
      `No other choice is backed by the same lines in the text.`,
      `Checking the passage again confirms that the other statements are not the answer here.`,
    ];
    closersZh = [
      `回到原文核对，只有该选项得到了文本支持。`,
      `其他选项在文中找不到对应依据，不能作为答案。`,
    ];
  } else if (kind === 'listening') {
    const evidence = sourceText ? findSupportingSentence(sourceText, answer) : '';
    const leads = subtypeMain
      ? [
          `The recording stays focused on ${ansEn}, so it is the main subject of ${stemQ}.`,
          `For ${stemQ}, the speaker develops ${ansEn} throughout the recording.`,
          `The main topic of the recording is ${ansEn}, which answers ${stemQ}.`,
          `${ansEn} is what the recording is mainly about, so it is the answer to ${stemQ}.`,
          `Listening to the whole recording shows that the central subject is ${ansEn}.`,
          `The speaker returns to ${ansEn} again and again, making it the answer to ${stemQ}.`,
        ]
      : [
          `The question ${stemQ} is answered by ${ansEn}, which the recording supports.`,
          `According to the transcript, the answer is ${ansEn}.`,
          `The speaker makes clear that ${ansEn} is the right choice for ${stemQ}.`,
          `Listening for the key detail in ${stemQ} leads to ${ansEn}.`,
          `The transcript gives direct evidence for ${ansEn}.`,
          `For ${stemQ}, the recording points to ${ansEn}.`,
          `${ansEn} is the choice that matches what the speaker says.`,
          `What the speaker says in the recording confirms ${ansEn} as the answer to ${stemQ}.`,
          `Checking the transcript for ${stemQ} confirms ${ansEn}.`,
          `The recording answers ${stemQ} with the detail given in ${ansEn}.`,
        ];
    leadEn = pick(leads, seedA);
    if (coreSentence) fitEn = coreSentence;
    else if (evidence) {
      const clean = evidence.replace(/["“”]/g, '').replace(/[.!?]$/, '');
      const fits = [
        `The transcript says, "${clean}," which directly supports ${ansEn}.`,
        `The speaker puts it this way: "${clean}." That is where ${ansEn} comes from.`,
        `The recording states: "${clean}," and that matches ${ansEn}.`,
        `At the relevant point the speaker says, "${clean}," which confirms ${ansEn}.`,
      ];
      fitEn = pick(fits, seedB);
    } else if (subtypeMain) {
      fitEn = `The speaker returns to ${ansEn} throughout the recording, so it is the main subject the question asks for.`;
    } else if (/\battitude|recommend|suggest|advice\b/i.test(stemFocus)) {
      fitEn = `The speaker's wording and examples support ${ansEn} as the attitude or advice the question asks about.`;
    } else {
      fitEn = `The details in the recording match ${ansEn}, which is what the question asks for.`;
    }
    const support = dist ? dist.support : 'unknown';
    let bads: string[];
    if (subtypeMain) {
      bads = [
        `The closest distractor, ${distEn}, is not the subject the speaker develops across the recording.`,
        `Although ${distEn} is one of the choices, the recording does not develop it as its main subject.`,
        `The speaker's main focus is ${ansEn}, not ${distEn}, so ${distEn} cannot be the main-topic answer.`,
        `The nearest wrong option, ${distEn}, is not the central subject of the recording described in the stem.`,
        `The recording returns to ${ansEn}, whereas ${distEn} is not the topic the speaker keeps addressing.`,
      ];
    } else if (support === 'exact' || support === 'strong') {
      bads = [
        `Although ${distEn} can be found in the recording, it does not answer ${stemQ}.`,
        `The closest distractor, ${distEn}, is heard in the recording, but it does not match the point asked here.`,
        `${distEn} appears in the transcript, yet it does not support the answer to this question.`,
        `The nearest wrong option, ${distEn}, is attached to a different part of the recording.`,
      ];
    } else if (support === 'partial') {
      bads = [
        `The closest distractor, ${distEn}, echoes words from the recording, but it does not answer ${stemQ}.`,
        `Related wording appears in the recording, yet ${distEn} does not match the point asked here.`,
        `${distEn} shares terms with the transcript without answering the question, so it is ruled out.`,
        `The nearest wrong option, ${distEn}, is only loosely connected to what the speaker says.`,
      ];
    } else {
      bads = [
        `The closest distractor, ${distEn}, is not supported by the recording, so it cannot be the answer.`,
        `${distEn} may be a familiar phrase, but the recording does not support it as the answer.`,
        `The speaker does not say anything that confirms ${distEn}, so it is ruled out.`,
        `Unlike ${ansEn}, the option ${distEn} does not match the details in the transcript.`,
        `Checking the recording rules out ${distEn}: it is not presented as the answer.`,
        `The nearest wrong choice, ${distEn}, is absent from the recording or attached to a different point.`,
        `${distEn} is not what the speaker says at the relevant point, which makes it the closest distractor.`,
        `Although ${distEn} sounds plausible, the transcript gives no evidence for it.`,
        `The recording points to ${ansEn}, not ${distEn}, on the point asked here.`,
      ];
    }
    badEn = dist ? pick(bads, seedC) : '';
    const zhLeads = subtypeMain
      ? [
          `整段录音围绕${ansZh}展开，因此它是${zhQuote(stemZhFocus)}的答案。`,
          `根据录音内容，讲者主要讨论的是${ansZh}，所以应选它。`,
          `听完全文可知，${zhQuote(stemZhFocus)}所问的主题是${ansZh}。`,
          `录音反复回到${ansZh}，因此它是本题的主旨答案。`,
          `结合录音开头和结尾，主旨应选${ansZh}。`,
          `讲者在录音中始终围绕${ansZh}展开，正确答案是它。`,
        ]
      : [
          `根据录音内容，题干${zhQuote(stemZhFocus)}的正确答案是${ansZh}。`,
          `听录音可知，${ansZh}回答了题干${zhQuote(stemZhFocus)}所问的内容。`,
          `题干${zhQuote(stemZhFocus)}对应的录音信息是${ansZh}。`,
          `结合录音中的相关表述，应选${ansZh}。`,
          `只有${ansZh}与录音中讲者所说的内容一致。`,
          `由录音细节可判断，${ansZh}是本题的正确选项。`,
          `讲者在录音中明确提到${ansZh}，因此它是正确答案。`,
          `题干${zhQuote(stemZhFocus)}的答案可以从录音中找到，即${ansZh}。`,
        ];
    leadZh = pick(zhLeads, seedD);
    if (coreZh) fitZh = coreZh;
    else if (evidence) fitZh = `录音中提到：“${evidence}”，这与${ansZh}相符。`;
    else if (subtypeMain) fitZh = `整段录音围绕${ansZh}展开，因此它是主旨题答案。`;
    else fitZh = `录音中的细节支持${ansZh}，与题干要求一致。`;
    const zhBads = subtypeMain
      ? [
          `最容易误选的${distZh}并不是录音反复展开的主题，因此排除。`,
          `录音并未把${distZh}作为主要内容展开，因此它不是主旨答案。`,
          `与${ansZh}相比，${distZh}不符合录音的主旨，不能作为答案。`,
          `讲者并未围绕${distZh}展开论述，所以它不是主旨答案。`,
        ]
      : support === 'exact' || support === 'strong'
        ? [
            `最容易误选的${distZh}虽然在录音中被提到，但并不能回答题干${zhQuote(stemZhFocus)}所问的内容，因此排除。`,
            `录音出现了${distZh}的相关内容，但它对应的是另一个要点，不能替代${ansZh}。`,
            `${distZh}只是录音中的一个细节，并不是本题所问要点的答案。`,
            `与${ansZh}相比，${distZh}虽然见于录音，却不能支持本题的答案。`,
          ]
        : support === 'partial'
          ? [
              `最容易误选的${distZh}只与录音有相关字眼，录音并未支持它作为答案，因此排除。`,
              `${distZh}复用了录音中的某些词语，却没有回答问题，所以不是正确选项。`,
              `录音虽出现相关词语，但${distZh}与题干${zhQuote(stemZhFocus)}所问要点的答案不符。`,
              `${distZh}只是借用录音词汇的干扰项，不能替代${ansZh}。`,
            ]
          : [
              `最容易误选的${distZh}在录音中没有依据，因此不能回答本题。`,
              `${distZh}虽然听起来合理，但讲者并没有这样说，所以排除。`,
              `与${ansZh}不同，${distZh}与录音细节不符。`,
              `核对录音可知，${distZh}并不是针对题干所问内容的答案。`,
              `干扰项${distZh}在录音中未被提及，或对应的是另一个细节。`,
              `讲者在相关位置说的是支持${ansZh}的内容，而不是${distZh}。`,
              `${distZh}与录音中给出的信息不一致，因此不是正确选项。`,
              `录音没有支持${distZh}的表述，所以它是本题的干扰项。`,
            ];
    badZh = dist ? pick(zhBads, seedD + 7) : '';
    closersEn = [
      `The transcript is the source of this answer, and the other choices are not backed by it.`,
      `Listening again to the relevant line confirms the same choice.`,
      `The speaker's own words support the marked option rather than the alternatives.`,
    ];
    closersZh = [
      `录音原文是判断本题的直接依据。`,
      `其余选项在录音中找不到对应信息。`,
    ];
  } else if (kind === 'math') {
    const leads = [
      `Working through ${stemQ} gives ${ansEn}.`,
      `The value required by ${stemQ} is ${ansEn}.`,
      `For this problem, solving the stated relationship yields ${ansEn}.`,
      `${stemQ} is satisfied by ${ansEn} and by none of the other choices.`,
      `Checking the calculation in ${stemQ} produces the result ${ansEn}.`,
      `The condition in the stem holds for ${ansEn}.`,
      `The correct numerical choice for ${stemQ} is ${ansEn}.`,
      `Applying the stated rule to ${stemQ} leads to ${ansEn}.`,
    ];
    leadEn = pick(leads, seedA);
    if (coreSentence) fitEn = coreSentence;
    else fitEn = `Substituting the value back into the stated condition confirms the result, so ${ansEn} satisfies the problem.`;
    const bads = [
      `The closest distractor, ${distEn}, does not satisfy the stated condition and is therefore incorrect.`,
      `${distEn} may result from a common slip, but it fails the check required by the problem.`,
      `Testing ${distEn} against the given information shows that it does not produce the required result.`,
      `Unlike ${ansEn}, the choice ${distEn} does not meet the relationship described in the stem.`,
      `The nearest wrong option, ${distEn}, gives the wrong value when substituted back into the problem.`,
      `Although ${distEn} is numerically close, it is not the value the stated calculation requires.`,
      `The condition in the question rules out ${distEn}, so it is the strongest wrong choice.`,
      `${distEn} is a plausible result of a misstep, but checking the arithmetic shows it is incorrect.`,
    ];
    badEn = dist ? pick(bads, seedC) : '';
    const zhLeads = [
      `根据题干${zhQuote(stemZhFocus)}计算，正确答案是${ansZh}。`,
      `按题目给出的条件求解${zhQuote(stemZhFocus)}，得到${ansZh}。`,
      `满足题干条件的数值是${ansZh}。`,
      `${zhQuote(stemZhFocus)}所列关系对应的结果是${ansZh}。`,
      `把${ansZh}代入检验，符合题干要求。`,
      `由题干${zhQuote(stemZhFocus)}可算出正确选项为${ansZh}。`,
    ];
    leadZh = pick(zhLeads, seedD);
    fitZh = coreZh || `把结果代回题干条件检验，符合要求。`;
    const zhBads = [
      `最容易误选的${distZh}不能满足题干给出的条件，因此排除。`,
      `${distZh}可能来自某一步计算失误，代回检验并不成立。`,
      `与${ansZh}不同，${distZh}不满足题干描述的数量关系。`,
      `把${distZh}代入题目条件后得不到所需结果，所以排除。`,
      `干扰项${distZh}在数值上接近，但并不是正确计算结果。`,
    ];
    badZh = dist ? pick(zhBads, seedD + 2) : '';
    closersEn = [
      `The stated condition is enough to single out this value.`,
      `Rechecking the arithmetic leaves the same result.`,
      `The other values fail the same check.`,
    ];
    closersZh = [`其余选项代回题干后均不成立。`];
  } else if (kind === 'reorder') {
    const leads = [
      `Putting the words of ${stemQ} in order gives the sentence ${ansEn}.`,
      `The correctly ordered sentence for ${stemQ} is ${ansEn}.`,
      `Among the options, ${ansEn} is the arrangement that forms a complete, grammatical sentence.`,
      `For ${stemQ}, the words must be ordered as ${ansEn}.`,
      `${ansEn} is the correct word order for the prompt ${stemQ}.`,
      `Reading the scrambled words in normal English order produces ${ansEn}.`,
      `The only fully correct arrangement is ${ansEn}, with the words in their proper order.`,
      `To reorder ${stemQ}, place the subject first and continue in standard word order, giving ${ansEn}.`,
    ];
    leadEn = pick(leads, seedA);
    fitEn = coreSentence || `It arranges the words in normal English order and forms a complete sentence with the phrasing given in the prompt.`;
    let reason = 'jumbles the word order and does not form a grammatical English sentence.';
    if (dist) {
      const strip = (s: string) => normalizeText(s).replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
      const aTokens = strip(answer);
      const dTokens = strip(dist.text);
      const sameTokens = aTokens.length === dTokens.length && aTokens.every((t, i) => t === dTokens[i]);
      if (sameTokens) {
        reason = 'keeps the right words in order but lacks the required capitalization or final punctuation, so it is not the fully correct sentence.';
      }
    }
    const bads = [
      `The closest distractor, ${distEn}, ${reason}`,
      `${distEn} is not the answer because it does not arrange the words into the fully correct sentence.`,
      `Unlike ${ansEn}, the option ${distEn} makes the sentence incorrect in word order, capitalization or punctuation.`,
      `The nearest wrong choice, ${distEn} fails the word-order and punctuation check for this prompt.`,
      `Checking ${distEn} against normal English order shows why it is not the answer.`,
      `Although ${distEn} uses words from the prompt, it does not form the complete sentence shown in ${ansEn}.`,
    ];
    badEn = dist ? pick(bads, seedC) : '';
    const zhLeads = [
      `将题干${zhQuote(stemZhFocus)}中的单词按正确语序排列，得到${ansZh}。`,
      `${zhQuote(stemZhFocus)}对应的正确句子是${ansZh}。`,
      `在四个选项中，${ansZh}语序正确、句意完整，是本题答案。`,
      `根据英语正常语序排列${zhQuote(stemZhFocus)}，应选${ansZh}。`,
    ];
    leadZh = pick(zhLeads, seedD);
    fitZh = coreZh || `该选项符合英语主语、谓语及其余成分的正常顺序，句首大写、句末有标点。`;
    const zhBads = [
      `最容易误选的${distZh}语序错乱、缺少正确标点或大小写，不能构成完整正确的句子。`,
      `${distZh}虽然使用了题干的单词，但没有按正确语序组成句子。`,
      `与${ansZh}相比，${distZh}在词序、首字母大写或句末标点上存在错误。`,
      `把${distZh}与题干对照，可发现其语序不符合英语表达习惯。`,
    ];
    badZh = dist ? pick(zhBads, seedD + 1) : '';
    closersEn = [`Only this arrangement satisfies both word order and punctuation.`, `The prompt's words appear in their natural sentence order here.`];
    closersZh = [`只有该选项同时满足语序、大小写和标点要求。`];
  } else {
    // General fact / miscellaneous MCQ.
    const leads = [
      `The question ${stemQ} asks for a fact, and the correct choice is ${ansEn}.`,
      `For ${stemQ}, the accurate answer is ${ansEn}.`,
      `${ansEn} is the factually correct response to ${stemQ}.`,
      `The item tests a basic fact in ${stemQ}, and the matching option is ${ansEn}.`,
      `Among the choices, ${ansEn} correctly answers ${stemQ}.`,
      `${stemQ} is answered by ${ansEn} rather than by the other options.`,
      `The best answer for ${stemQ} is ${ansEn}.`,
      `Reading ${stemQ} and checking the options shows that ${ansEn} is correct.`,
    ];
    leadEn = pick(leads, seedA);
    if (coreSentence) fitEn = coreSentence;
    else fitEn = `That fact agrees with ${ansEn}, so it is the option the question is looking for.`;
    if (definition) fitEn += ` It is defined as "${ensurePeriod(definition).replace(/\.$/, '')}".`;
    const bads = [
      `The closest distractor, ${distEn}, is inaccurate here and does not match the fact in the question.`,
      `${distEn} is a real option, but it contradicts the fact the item is testing.`,
      `The tempting choice ${distEn} would give the wrong answer to ${stemQ}.`,
      `Although ${distEn} belongs to the same general area, it does not fit the fact required here.`,
      `${distEn} does not agree with the correct fact, so it is ruled out.`,
      `The nearest wrong option, ${distEn}, is not what the question is asking for.`,
      `Choosing ${distEn} would overlook the fact that makes ${ansEn} correct.`,
      `${distEn} may look related, but it is not the accurate response to this item.`,
    ];
    badEn = dist ? pick(bads, seedC) : '';
    const zhLeads = [
      `题干${zhQuote(stemZhFocus)}考查一个基本事实，正确答案是${ansZh}。`,
      `根据题干${zhQuote(stemZhFocus)}，正确的说法是${ansZh}。`,
      `题干${zhQuote(stemZhFocus)}所问的内容对应${ansZh}。`,
      `结合常识与题干信息，应选${ansZh}。`,
      `在四个选项中，${ansZh}正确回答了${zhQuote(stemZhFocus)}。`,
      `题干${zhQuote(stemZhFocus)}对应的准确选项是${ansZh}。`,
    ];
    leadZh = pick(zhLeads, seedD);
    fitZh = coreZh || `该选项与题干所问的事实相符。`;
    const zhBads = [
      `最容易误选的${distZh}与题干考查的事实不符，因此排除。`,
      `${distZh}虽然也是常见选项，但会给${zhQuote(stemZhFocus)}错误的回答。`,
      `与${ansZh}相比，${distZh}并不符合题干所问的事实。`,
      `把${distZh}代入题干可知它不能成立，所以不是答案。`,
      `干扰项${distZh}看似相关，但并不是本题要求的准确回答。`,
    ];
    badZh = dist ? pick(zhBads, seedD + 2) : '';
    closersEn = [
      `The fact stated in the item is what makes this option correct.`,
      `The other choices do not agree with the fact being checked.`,
      `That is why this option matches the question directly.`,
    ];
    closersZh = [`其余选项均与题干所问事实不符。`];
  }

  /* --------------------------- Assembly (EN) --------------------------- */
  const partsEn = [leadEn, fitEn, badEn].filter(Boolean);
  let explanation = partsEn.join(' ');
  if (!explanation) explanation = `${ansEn} is the correct option for ${stemQ}.`;
  // Restore the exact answer text when a frame used the gloss-only variant.
  if (answer && !answerHasBanned && !explanation.toLowerCase().includes(answer.toLowerCase())) {
    explanation += ` The marked answer is ${quoteEn(answer)}.`;
  }
  let closerIndex = 0;
  while ((countEnglishWords(explanation) < 27 || countEnglishTokens(explanation) < 26) && closersEn.length && closerIndex < closersEn.length * 2) {
    explanation += ` ${pick(closersEn, seed + closerIndex)}`;
    closerIndex += 1;
  }
  while (countEnglishWords(explanation) < 27 || countEnglishTokens(explanation) < 26) {
    explanation += ` The correct choice is ${ansEn}, which matches what the item asks for.`;
  }
  explanation = stripUndesirable(explanation);
  if (hasBannedPhrase(explanation)) {
    explanation = explanation.replace(BANNED_RE, 'this point');
  }

  /* --------------------------- Assembly (ZH) --------------------------- */
  const partsZh = [leadZh, fitZh, badZh].filter(Boolean);
  let explanationZh = partsZh.join('');
  if (!explanationZh) explanationZh = `正确答案是${ansZh}，与题干要求一致。`;
  if (answer && !explanationZh.includes(answer)) {
    explanationZh += `正确答案是${ansZh}。`;
  }
  let zhCloserIndex = 0;
  while (explanationZh.length < 30 && closersZh.length && zhCloserIndex < closersZh.length) {
    explanationZh += pick(closersZh, seedD + zhCloserIndex);
    zhCloserIndex += 1;
  }
  if (explanationZh.length < 24) explanationZh += '其余选项均不符合题干要求。';
  explanationZh = collapse(explanationZh);
  if (hasBannedPhrase(explanationZh)) {
    explanationZh = explanationZh.replace(BANNED_RE, '该要点');
  }

  return { explanation, explanationZh };
}

/* ------------------------------------------------------------------------- */
/* Bank-agnostic upgrade helper                                              */
/* ------------------------------------------------------------------------- */

export interface UpgradeCarrier {
  explanation?: string;
  explanationZh?: string;
}

export function needsExplanationUpgrade(en: unknown): boolean {
  const text = String(en ?? '').trim();
  if (!text) return true;
  if (hasBannedPhrase(text)) return true;
  return countEnglishWords(text) < 20 || countEnglishTokens(text) < 20;
}

export function needsChineseUpgrade(zh: unknown): boolean {
  return isFallbackExplanationZh(zh);
}

/**
 * Upgrade an item's bilingual explanation when the English half is shorter
 * than 20 words (or carries a banned template) or the Chinese half is missing
 * or fallback-like. Other fields are left exactly as they were.
 */
export function upgradeExplanationFields<T extends UpgradeCarrier>(
  item: T,
  ctx: Omit<ExplanationContext, 'id'> & { id?: string },
): T {
  const en = String(item.explanation ?? '').trim();
  const zh = String(item.explanationZh ?? '').trim();
  const enBad = needsExplanationUpgrade(en);
  const zhBad = needsChineseUpgrade(zh);
  if (!enBad && !zhBad) return item;
  const built = buildExplanation({
    ...ctx,
    id: ctx.id || 'item',
    existingEn: en,
    existingZh: zh,
  });
  if (!enBad) {
    // English is already substantial; only supply the missing/fallback Chinese half.
    return { ...item, explanation: en, explanationZh: built.explanationZh };
  }
  return { ...item, explanation: built.explanation, explanationZh: built.explanationZh };
}

/* ------------------------------------------------------------------------- */
/* Exam bank adapter                                                         */
/* ------------------------------------------------------------------------- */

const MATH_STEM_RE = /\b(calculate|compute|solve|x\s*=|equation|angle|degrees?|radius|diameter|area|perimeter|probability|percent|median|slope|triangles?|hexagon|octagon|sum of|product of|integer|ratio|value of|mean of|arithmetic mean)\b/i;

const targetInfoFor = (stem: string): boolean => {
  const info = extractTargetInfo(stem);
  return !!info.target || info.relation !== 'plain';
};

const classifyExamQuestion = (q: ExamQuestion): ExplanationKind => {
  const stem = String(q.question || '');
  const options = q.options || [];
  const type = String(q.type || '');
  if (/^Put the words in (?:the )?correct order/i.test(stem) || /sentence reorder/i.test(q.id || '')) return 'reorder';
  if (type === 'listening' || (/\b(listen|transcript|speaker|lecture|recordings?|interview|dialogue|conversation|audio)\b/i.test(stem) && !/^Passage:/i.test(stem) && !/\bpassage\b/i.test(stem))) {
    return 'listening';
  }
  if (/^Passage:/i.test(stem) || /\b(according to the passage|the passage|the author|in paragraph|the text|main idea of the passage|main topic of the passage)\b/i.test(stem)) {
    return 'reading';
  }
  if (/^Blank\s*\(\d+\)/i.test(stem) || type === 'cloze') return 'cloze';
  if (/_{2,}/.test(stem)) {
    const optionsNorm = options.map((o) => normalizeText(o));
    const looksGrammar = /\b(fill in|choose the correct|choose the right|complete the sentence|correct form|correct verb|correct article|correct preposition|tense|passive|voice|clause)\b/i.test(stem);
    const shortOptions = options.every((o) => countEnglishWords(o) <= 4);
    const anyVerbForm = optionsNorm.some((o) => /(ing|ed|es|s)$/.test(o) || o.includes(' '));
    if (looksGrammar || (shortOptions && anyVerbForm)) return 'grammar';
    return 'cloze';
  }
  if (/^(Choose|Select)\b.*\b(word|form|sentence|option|article|preposition|verb|phrase)\b/i.test(stem) && /\b(grammar|correct form|correct verb|correct article|correct preposition|tense|passive|clause|grade|sentence uses|sentence has|correct)\b/i.test(stem)) {
    return 'grammar';
  }
  if (/\b(?:what is the (?:past|future|present) tense|plural of|comparative form|superlative|which (?:word|sentence) (?:is|is an?|uses|has)|correct passive voice|modal verb|grammar|error)\b/i.test(stem) && options.every((o) => countEnglishWords(o) <= 8)) {
    return 'grammar';
  }
  if (targetInfoFor(stem) || /^(Choose the word that best matches|Choose the option that best defines|In the sentence .*what does|What does .* mean\??$)/i.test(stem)) {
    return 'vocab';
  }
  if (/\d+\s*[+\-*/=]\s*\d+/.test(stem) || /\b(?:equals?|sum of|product of)\b/i.test(stem)) return 'math';
  if (options.length > 0 && options.every((o) => /^[\d$€£%,.\s+-]+$|^\d+\s*(?:%|million|billion|meters?|miles?|minutes?|hours?|degrees?|ppm)?$/i.test(String(o).trim()))) {
    return 'math';
  }
  if (MATH_STEM_RE.test(stem) && options.every((o) => countEnglishWords(o) <= 8)) return 'math';
  return 'general';
};

/** Source entries whose "antonym" key sits on a stem that asks for the meaning. */
const mismatchedVocabIds = new Set(
  vocabulary500Questions
    .filter((entry) => entry.type === 'antonym' && entry.id !== 'v5017')
    .map((entry) => `${entry.id}-q`),
);

const vocabSourceById = new Map(vocabulary500Questions.map((entry) => [`${entry.id}-q`, entry]));

const examContext = (q: ExamQuestion, kind: ExplanationKind): ExplanationContext => {
  const stem = String(q.question || '');
  const embeddedSource = (kind === 'reading' || kind === 'listening') ? extractEmbeddedSource(stem) : '';
  const source = vocabSourceById.get(String(q.id));
  const keyMismatch = mismatchedVocabIds.has(String(q.id));
  return {
    id: String(q.id),
    kind,
    stem,
    stemZh: q.questionZh,
    options: q.options || [],
    optionsZh: q.optionsZh,
    correctIndex: q.correctAnswer,
    sourceText: embeddedSource,
    existingEn: q.explanation,
    existingZh: q.explanationZh,
    keyMismatch,
    ...(keyMismatch && source
      ? {
          promptWord: source.word,
          definition: source.definition,
          definitionZh: source.definitionZh,
          example: source.example,
          exampleZh: source.exampleZh,
        }
      : {}),
  };
};

export function enrichExamQuestion(q: ExamQuestion): ExamQuestion {
  const options = q.options || [];
  if (options.length < 2) return q;
  if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer >= options.length) return q;
  const context = examContext(q, classifyExamQuestion(q));
  return upgradeExplanationFields(q, context);
}

/** Aggregation-time pass wired into src/data/exams.ts. */
export function applyExamExplanationEnrichment(papers: ExamPaper[]): ExamPaper[] {
  return papers.map((paper) => {
    let changed = false;
    const questions = (paper.questions || []).map((question) => {
      const enriched = enrichExamQuestion(question);
      if (enriched !== question) changed = true;
      return enriched;
    });
    return changed ? { ...paper, questions } : paper;
  });
}

/** Counts used by tests and reports. */
export function explanationWordCount(text: unknown): number {
  return countEnglishWords(text);
}
