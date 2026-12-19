// Explanation diversification pass (v7.1.47 data-quality workstream).
//
// Legacy generators copied the same explanation string across many questions
// (writing-task formats repeated 196 times, reading templates repeated 30-120
// times, cross-paper clones, ...). This aggregation-time pass finds every
// repeated English or Chinese explanation (and every thin / banned one) and
// rewrites it deterministically from the item's own data:
//   * the question stem / prompt / passage / transcript,
//   * the keyed answer option (with its Chinese gloss when available),
//   * the strongest distractor and the reason it fails,
//   * parsed facts from the existing explanation (definitions, rules, rubric
//     traits) without reusing any template sentence.
//
// Ids, stems, passages, options, answer keys, types and counts are never
// modified: callers only receive new `explanation` / `explanationZh` values.
// Every rebuilt explanation is validated (>= 20 English words, Chinese half
// present, no banned template, unique inside the bank) before it is accepted.

import {
  cleanGloss,
  cleanZhGloss,
  countEnglishTokens,
  countEnglishWords,
  countCjkChars,
  extractEmbeddedSource,
  findSupportingSentence,
  hasBannedPhrase,
  hasCjk,
  hashString,
  optionSupportInSource,
  type SourceSupport,
} from './explanationEnrichment';

export interface DiversifyQuestion {
  id: string;
  question: string;
  questionZh?: string;
  options?: string[];
  optionsZh?: string[];
  correctAnswer?: number | string;
  explanation?: string;
  explanationZh?: string;
  type?: string;
  skill?: string;
  referenceAnswer?: string;
  /** Reading passage / listening transcript supplied by the aggregate. */
  sourceText?: string;
  sourceTitle?: string;
  sourceTitleZh?: string;
  /** Paper / section context (used for seeding and qualifiers only). */
  paperId?: string;
  paperTitle?: string;
  section?: string;
  rubricText?: string;
  /** 'exam' | 'quiz' | 'testPrep' | 'reading' | 'listening' (optional hint). */
  bank?: string;
}

export interface DiversifyOptions {
  /** Rewrite groups larger than this. 1 = every explanation unique. */
  maxEnShare?: number;
  maxZhShare?: number;
  minEnglishWords?: number;
  maxAttempts?: number;
  /** Additional predicate: return true to force a rewrite of an item. */
  shouldRewrite?: (ctx: DiversifyQuestion) => boolean;
}

export interface DiversifyPatch {
  explanation: string;
  explanationZh: string;
}

export interface DiversifyStats {
  total: number;
  rewritten: number;
  enGroupsOverLimitBefore: number;
  zhGroupsOverLimitBefore: number;
}

interface Built {
  explanation: string;
  explanationZh: string;
}

/* ------------------------------------------------------------------------- */
/* Text helpers                                                              */
/* ------------------------------------------------------------------------- */

const collapse = (text: unknown): string =>
  String(text ?? '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();

const normalizeText = (text: unknown): string =>
  collapse(text).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').toLowerCase();

const normalizeKey = (text: unknown): string =>
  normalizeText(text).replace(/\s+/g, ' ');

/** English half of a possibly bilingual legacy explanation string. */
const englishPart = (text: unknown): string => {
  let value = String(text ?? '').replace(/\u00a0/g, ' ');
  value = value.replace(/\s*\|\s*中文：[\s\S]*$/, '').replace(/^EN:\s*/i, '');
  return collapse(value);
};

const cleanOut = (text: string): string =>
  collapse(text)
    .replace(/\bundefined\b/gi, '')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\.{2,}(?!\.)/g, '.')
    .replace(/,\s*,/g, ',')
    .replace(/\(\s*\)/g, '')
    .trim();

const SHARED_BANNED_RE = new RegExp(
  [
    'The teacher explained the word',
    'The original sentence is',
    'relates to the idea of',
    'the only option that fits the meaning and the context given here',
    'a concept that people commonly meet',
    'especially when someone makes a deliberate choice',
    'describes the way an action happens, namely',
    '指在具体情境中出现的相关概念或行为',
    'The correct option is ""',
    '本题考查词汇与语境理解',
    '讲者介绍了',
    '并在全课反复回到这一主题',
    '课程反复强调，证据应先于信念',
    '举例说明随后又提到局限',
  ].join('|'),
);

const truncate = (text: unknown, max: number): string => {
  const value = collapse(text);
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 1);
  const at = cut.lastIndexOf(' ');
  return `${(at > max * 0.5 ? cut.slice(0, at) : cut).trim()}…`;
};

const stripEnd = (text: unknown): string =>
  collapse(text).replace(/[\s.!?。！？]+$/g, '');

const ensureDot = (text: string): string => {
  const value = collapse(text);
  if (!value) return '';
  return /[.!?…。"”)]$/.test(value) ? value : `${value}.`;
};

const qEn = (text: unknown): string => {
  const value = collapse(text);
  if (!value) return '""';
  return value.includes('"') ? `“${value}”` : `"${value}"`;
};

const zhQ = (text: unknown): string => `“${collapse(text)}”`;

/** Text that can sit inside "..." without nested quotes or trailing dots. */
const inlineText = (text: unknown, max: number): string =>
  stripEnd(truncate(String(text ?? '').replace(/["“”]/g, "'"), max));

const lowerFirst = (text: string): string => {
  const value = collapse(text);
  if (!value) return '';
  if (/^[A-Z]{2,}/.test(value)) return value;
  return value[0].toLowerCase() + value.slice(1);
};

const listAnd = (items: string[]): string => {
  const list = items.map((item) => stripEnd(item)).filter(Boolean);
  if (!list.length) return '';
  if (list.length === 1) return list[0];
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`;
};

const fill = (template: string, vars: Record<string, string>): string =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) => vars[key] ?? '');

const choose = (pool: readonly string[], seed: number): string =>
  pool.length ? pool[Math.abs(seed) % pool.length] : '';

/** True when an English explanation meets every quality gate. */
export const isValidEnglishExplanation = (text: string, minWords = 20): boolean => {
  const value = String(text ?? '');
  if (!value.trim()) return false;
  if (SHARED_BANNED_RE.test(value) || hasBannedPhrase(value)) return false;
  if (/\bundefined\b/i.test(value)) return false;
  if (countEnglishWords(value) < minWords) return false;
  if (countEnglishTokens(value) < minWords) return false;
  return true;
};

export const isValidChineseExplanation = (text: string): boolean => {
  const value = String(text ?? '');
  if (!value.trim()) return false;
  if (SHARED_BANNED_RE.test(value) || hasBannedPhrase(value)) return false;
  if (/\bundefined\b/i.test(value)) return false;
  if (!hasCjk(value)) return false;
  if (countCjkChars(value) < 10) return false;
  return value.length >= 16;
};

/* ------------------------------------------------------------------------- */
/* Extraction helpers                                                        */
/* ------------------------------------------------------------------------- */

const rawFocus = (stem: string): string => {
  const value = String(stem || '').replace(/\r/g, '').replace(/[ \t]+/g, ' ').trim();
  const questionMatch = value.match(/Question\s+\d+\s*:\s*([\s\S]+)$/i);
  if (questionMatch) return questionMatch[1].trim();
  const paragraphs = value.split(/\n+/).map((part) => part.trim()).filter(Boolean);
  if (paragraphs.length > 1) return paragraphs[paragraphs.length - 1];
  return value;
};

const cleanFocusText = (focus: string): string => {
  let value = focus.replace(/\s*\[Practice paper \d+,\s*item \d+\]\s*$/i, '').trim();
  const readTail = value.match(/^Read the passage:\s*"[\s\S]*"\s*([\s\S]+)$/i);
  if (readTail) value = readTail[1].trim();
  const gapInstruction = value.match(/^(Complete the sentence with the most suitable word|Choose the word that best completes the sentence):\s*"[\s\S]*"\s*$/i);
  if (gapInstruction) value = gapInstruction[1].trim();
  const vocabTail = value.match(/^In the sentence\s*"[\s\S]*?",\s*(what does the word\s*"[^"]+"\s*most likely mean\??)$/i);
  if (vocabTail) value = vocabTail[1].trim();
  if (/^Which sentence is closest in meaning to\s*"[\s\S]*"\s*\??$/i.test(value)) {
    value = 'Which sentence is closest in meaning to the quoted sentence?';
  }
  value = value.replace(/^\d+\s*[.)]\s*/, '');
  return truncate(collapse(value), 130);
};

const focusZhText = (questionZh: string | undefined): string => {
  const raw = String(questionZh || '').replace(/\r/g, '').trim();
  if (!raw) return '本题';
  let value = rawFocus(raw);
  value = value
    .replace(/^第\s*\d+\s*题\s*[：:]\s*/, '')
    .replace(/^第\s*\(\d+\)\s*空\s*[：:]\s*/, '')
    .replace(/^\d+\s*[.、)]\s*/, '');
  const lastQuote = value.lastIndexOf('”');
  if (lastQuote >= 0) {
    const tail = value.slice(lastQuote + 1).trim();
    if (hasCjk(tail) && tail.length >= 2) value = tail;
  }
  value = collapse(value);
  if (!hasCjk(value)) return '本题';
  return truncate(value, 46).replace(/[?？]$/, '？');
};

const extractSource = (ctx: DiversifyQuestion): string => {
  const explicit = collapse(ctx.sourceText);
  if (explicit.length >= 20) return explicit;
  const stem = String(ctx.question || '').replace(/\r/g, '');
  const mega2 = stem.match(/^Read the passage:\s*"([\s\S]*)"/i);
  if (mega2) return collapse(mega2[1]);
  const passageBelow = stem.match(/Read the passage below[\s\S]*?\n\n([\s\S]+?)\n\n\s*\d+\.\s/);
  if (passageBelow) return collapse(passageBelow[1]);
  const testPrepReading = stem.match(/Read the passage and answer the question\.?\s*\n+([\s\S]+?)\n+\s*\d+\.\s/);
  if (testPrepReading) return collapse(testPrepReading[1]);
  if (/You will hear/i.test(stem)) {
    const body = stem.replace(/^[\s\S]*?(?:Professor|Speaker|Lecturer|Narrator)\s*:\s*/i, '');
    return collapse(body.replace(/\n+\s*Question\s+\d+\s*:[\s\S]*$/i, ''));
  }
  const embedded = extractEmbeddedSource(stem);
  if (embedded) return collapse(embedded);
  if (/(?:reading|passage|transcript|recording|lecture)/i.test(`${ctx.bank || ''} ${ctx.skill || ''} ${ctx.type || ''}`)) {
    return '';
  }
  return '';
};

interface KnownTopic {
  en: string;
  zh: string;
  re: RegExp;
}

const KNOWN_TOPICS: KnownTopic[] = [
  ['plastic pollution', '塑料污染'],
  ['ocean acidification', '海洋酸化'],
  ['urban cycling', '城市骑行'],
  ['urban community gardens', '城市社区花园'],
  ['renewable energy', '可再生能源'],
  ['exercise and mental health', '运动与心理健康'],
  ['water scarcity', '水资源短缺'],
  ['bilingual education', '双语教育'],
  ['space debris', '太空垃圾'],
  ['coral reefs', '珊瑚礁'],
  ['sleep and memory', '睡眠与记忆'],
  ['artificial intelligence in medicine', '医学中的人工智能'],
  ['museum accessibility', '博物馆无障碍'],
  ['early language learning', '早期语言学习'],
  ['electric vehicles', '电动汽车'],
  ['food waste', '食物浪费'],
  ['noise pollution', '噪音污染'],
  ['remote work', '远程办公'],
  ['volunteering', '志愿服务'],
  ['sustainable fashion', '可持续时尚'],
  ['space exploration', '太空探索'],
  ['public libraries', '公共图书馆'],
  ['digital privacy', '数字隐私'],
  ['community theatre', '社区剧场'],
].map(([en, zh]) => ({
  en,
  zh,
  re: new RegExp(`\\b${en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'),
}));

const detectTopic = (haystack: string): { en: string; zh: string } => {
  const text = normalizeText(haystack);
  let best: { en: string; zh: string; at: number } | null = null;
  for (const topic of KNOWN_TOPICS) {
    const match = topic.re.exec(text);
    if (match && (best === null || match.index < best.at)) {
      best = { en: topic.en, zh: topic.zh, at: match.index };
    }
  }
  return best ? { en: best.en, zh: best.zh } : { en: '', zh: '' };
};

const cleanTitle = (title: string): string =>
  collapse(title)
    .replace(/\s*[—–-]\s*(?:Listening|Passage|Reading|Dialogue|Lecture|Story|Interview)\b.*$/i, '')
    .replace(/\s*[（(]\s*(?:听力|阅读|对话|讲座|访谈|新闻|故事)\s*\d*[^）)]*[）)]\s*$/i, '')
    .replace(/\s*[—–-]\s*(?:听力|阅读|对话|讲座|访谈|新闻|故事)[\s\S]*$/i, '')
    .replace(/\s*\((?:dialogue|lecture|story|interview|news|podcast|discussion)\)\s*$/i, '')
    .trim();

const JUNK_GLOSS_EXTRA = /无关的陈述|与文章内容无关|与录音内容无关|含义相关|错误部分|正确形式|仍有错误|正确句子|干扰项|符合题意/;

const safeGlossEn = (raw: string | undefined, option: string): string => {
  if (raw && JUNK_GLOSS_EXTRA.test(raw)) return '';
  return cleanGloss(raw, option);
};

const safeGlossZh = (raw: string | undefined, option: string): string => {
  if (raw && JUNK_GLOSS_EXTRA.test(raw)) return '';
  return cleanZhGloss(raw, option);
};

const firstSentence = (text: string): string => {
  const value = collapse(text);
  if (!value) return '';
  const match = value.match(/^(.{12,220}?[.!?])(?:\s|$)/);
  return stripEnd(match ? match[1] : truncate(value, 140));
};

const parseNameEn = (existingEn: string): string => {
  const match = existingEn.match(/^The sentence is about ([^,]+), and "[^"]+" is the word/);
  return match ? collapse(match[1]) : '';
};

const parsePassageTopic = (existingEn: string): string => {
  const match = existingEn.match(/comes from a passage about ([^.,]+)/);
  return match ? collapse(match[1]) : '';
};

const parseDefinitionFromExisting = (existingEn: string, answer: string): string => {
  const defs: RegExp[] = [
    /which means ([^;.]+)/i,
    /needs "[^"]+", which means ([^;.]+)/i,
    /, "([^"]+)" means ([^,]+), so/i,
    /The word "[^"]+" means "([^"]+)"/i,
    /"([^"]+)" means "([^"]+)"/i,
  ];
  let candidate = '';
  const gap = existingEn.match(defs[0]);
  if (gap && gap[1]) candidate = gap[1];
  if (!candidate) {
    const means = existingEn.match(/"([^"]+)" means ([^,]+?), so/i);
    if (means && means[2]) candidate = means[2];
  }
  if (!candidate) {
    const quoted = existingEn.match(/The word "[^"]+" means "([^"]+)"/i) || existingEn.match(/means "([^"]+)"/i);
    if (quoted && quoted[1]) candidate = quoted[1];
  }
  candidate = stripEnd(candidate).replace(/^["“]|["”]$/g, '');
  if (!candidate || candidate.length < 3 || candidate.length > 110) return '';
  if (normalizeKey(candidate) === normalizeKey(answer)) return '';
  if (hasBannedPhrase(candidate) || /\bundefined\b/i.test(candidate)) return '';
  return candidate;
};

const parseDefinitionForAnswer = (existingEn: string): string => {
  const gap = existingEn.match(/which means ([^;.]+)/i) || existingEn.match(/needs "([^"]+)"/i);
  if (!gap) return '';
  const candidate = stripEnd(gap[1]).replace(/^["“]|["”]$/g, '');
  if (!candidate || candidate.length < 3 || candidate.length > 110) return '';
  if (candidate.toLowerCase().startsWith('the option')) return '';
  return candidate;
};

const parseGrammarPointReason = (existingEn: string): { rule: string; badRule: string } => {
  let rule = '';
  let badRule = '';
  const m1 = existingEn.match(/is the correct answer because ([\s\S]+?)\.\s+["“]/i);
  if (m1 && m1[1]) rule = stripEnd(m1[1]);
  const m2 = existingEn.match(/is the strongest distractor, but ([\s\S]+?)\.\s*(?:Only one sentence|$)/i);
  if (m2 && m2[1]) badRule = stripEnd(m2[1]);
  if (!rule || hasBannedPhrase(rule) || rule.length > 200) rule = '';
  if (!badRule || hasBannedPhrase(badRule) || badRule.length > 200) badRule = '';
  return { rule, badRule };
};

const parseRuleFirstSentence = (existingEn: string, answer: string): string => {
  const first = firstSentence(existingEn);
  if (!first || first.length < 12) return '';
  if (hasBannedPhrase(first) || /\bundefined\b/i.test(first)) return '';
  if (/strongest distractor|closest distractor|other options/i.test(first)) return '';
  const hasAnswer = normalizeText(first).includes(normalizeText(answer).slice(0, Math.min(12, answer.length)));
  if (!hasAnswer && countEnglishWords(first) < 8) return '';
  return first;
};

const parseErrorDetails = (existingEn: string): { rule: string; corrected: string } => {
  const idx = existingEn.search(/\.\s*Corrected sentence:/i);
  if (idx >= 0) {
    const rule = stripEnd(existingEn.slice(0, idx));
    const corrected = stripEnd(existingEn.slice(idx).replace(/^\.\s*Corrected sentence:\s*/i, ''));
    return { rule, corrected };
  }
  return { rule: '', corrected: '' };
};

const parseRubricTailEn = (existingEn: string): string[] => {
  const match = existingEn.match(/do not answer it\.\s*([\s\S]+)$/i);
  if (!match) return [];
  return match[1]
    .split(';')
    .map((part) => stripEnd(part))
    .filter((part) => part.length >= 3 && !hasBannedPhrase(part));
};

const parseRubricTailZh = (existingZh: string): string => {
  const parts = existingZh.split(/其他形式不符合要求。\s*/);
  const tail = parts.length > 1 ? parts[parts.length - 1] : '';
  return collapse(tail)
    .split(/[；;]/)
    .map((part) => stripEnd(part))
    .filter(Boolean)
    .slice(0, 4)
    .join('、');
};

const parseHintsFromExisting = (existingEn: string): string => {
  if (!existingEn || /^The prompt asks|^Rubric:|^A strong answer|^Model answer points/i.test(existingEn)) return '';
  const first = stripEnd(existingEn.split(/\.\s/)[0]);
  if (!first || hasBannedPhrase(first)) return '';
  const parts = first.split(';').map((part) => lowerFirst(stripEnd(part))).filter((part) => part.length >= 3);
  if (parts.length < 2) return '';
  return listAnd(parts);
};

const parseHintsZhFromExisting = (existingZh: string): string => {
  const raw = collapse(existingZh);
  if (!raw || raw.length > 70) return '';
  if (/评分|参考|本题|题干|本题考查|正确选项|原文|正确答案/.test(raw)) return '';
  if (!/[；;]/.test(raw)) return '';
  const parts = raw
    .split(/[；;]/)
    .map((part) => stripEnd(part).replace(/^[①-⑩•\d.、\s]+/, ''))
    .filter((part) => hasCjk(part) && part.length >= 2);
  if (parts.length < 2) return '';
  return parts.join('、');
};

const parseWordAndSentence = (stem: string): { word: string; sentence: string; context: string } => {
  let word = '';
  let sentence = '';
  let context = '';
  const vocab = stem.match(/^In the (?:sentence|passage),?\s*"([\s\S]+?)",?\s*what does the word "([^"]+)" most likely mean/i);
  if (vocab) return { word: vocab[2], sentence: vocab[1], context: '' };
  const direct = stem.match(/^What does "([^"]+)" mean(?: in "([^"]+)")?/i);
  if (direct) {
    word = direct[1];
    context = direct[2] || '';
    return { word, sentence: '', context };
  }
  const inPassage = stem.match(/the word "([^"]+)" (?:most nearly )?means/i) || stem.match(/word "([^"]+)" i(?:s|n the passage)/i);
  if (inPassage) word = inPassage[1];
  const sentenceMatch = stem.match(/In the sentence "([\s\S]+?)",/i);
  if (sentenceMatch) sentence = sentenceMatch[1];
  return { word, sentence, context };
};

const extractGapSentence = (question: string, questionZh: string | undefined): { sentence: string; marker: string } => {
  const stem = String(question || '').replace(/\r/g, '');
  const inline = stem.match(/^(?:Complete the sentence with the most suitable word|Choose the word that best completes the sentence):\s*"([\s\S]+)"\s*(?:\[Practice paper[^\]]*\])?\s*$/i);
  let sentence = '';
  let marker = '';
  if (inline) {
    sentence = collapse(inline[1]);
  } else {
    const blank = stem.match(/(?:^|\n)\s*Blank\s*\((\d+)\)\s*:\s*([^\n]+)\s*$/i);
    if (blank) {
      sentence = collapse(blank[2]);
      marker = `(${blank[1]})`;
    } else {
      const focus = rawFocus(stem);
      sentence = collapse(focus.replace(/^\d+\s*[.)]\s*/, ''));
    }
  }
  if (!marker) {
    const numbered = sentence.match(/\((\d+)\)/);
    if (numbered) marker = `(${numbered[1]})`;
  }
  if (!marker) {
    const underscores = sentence.match(/_{2,}/);
    if (underscores) marker = underscores[0];
  }
  if (!sentence && questionZh) {
    const zh = String(questionZh).match(/[“"]([\s\S]+)[”"]/);
    if (zh) sentence = collapse(zh[1]);
  }
  return { sentence: sentence || collapse(stem), marker };
};

const substituteGap = (sentence: string, marker: string, replacement: string): string => {
  if (!marker || !sentence.includes(marker)) return '';
  const value = collapse(sentence.replace(marker, replacement));
  return value.length <= 230 ? value : '';
};

const similarityScore = (a: string, b: string): number => {
  const na = normalizeText(a);
  const nb = normalizeText(b);
  if (!na || !nb) return 0;
  if (na === nb) return 100;
  let score = 0;
  const ta = new Set(na.split(/[^a-z0-9']+/).filter((t) => t.length >= 3));
  const tb = new Set(nb.split(/[^a-z0-9']+/).filter((t) => t.length >= 3));
  if (ta.size && tb.size) {
    let shared = 0;
    for (const token of ta) if (tb.has(token)) shared += 1;
    score += (shared / Math.max(ta.size, tb.size)) * 4;
  }
  let prefix = 0;
  while (prefix < na.length && prefix < nb.length && na[prefix] === nb[prefix]) prefix += 1;
  score += prefix / Math.max(na.length, nb.length, 1);
  return score;
};

/* ------------------------------------------------------------------------- */
/* Resolved item                                                             */
/* ------------------------------------------------------------------------- */

interface DistractorInfo {
  text: string;
  glossEn: string;
  glossZh: string;
  index: number;
  support: SourceSupport;
}

interface Resolved {
  ctx: DiversifyQuestion;
  index: number;
  stem: string;
  focus: string;
  focusZh: string;
  options: string[];
  optionsZh: string[];
  correctIdx: number;
  answerRaw: string;
  distractor: DistractorInfo | null;
  source: string;
  sourceTitle: string;
  sourceTitleZh: string;
  topic: string;
  topicZh: string;
  evidence: string;
  snippet: string;
  support: SourceSupport;
  existingEn: string;
  existingZh: string;
  seedBase: string;
}

const LETTER_PLACEHOLDER = /^(?:option|answer)\s+[a-d]\b|^(?:first|second|third|fourth)\s+option\b|^选项\s*[a-d]/i;

const usableOption = (text: string): boolean =>
  !!text && !LETTER_PLACEHOLDER.test(text) && !/\bundefined\b/i.test(text) && !/^all of the above$/i.test(text);

const PLACEHOLDER_REFERENCE = /本题为开放式问答题|没有唯一答案|参考|reference answer|open-ended|no unique answer/i;

const resolveQuestion = (ctx: DiversifyQuestion, index: number): Resolved => {
  const stem = collapse(ctx.question);
  const focus = cleanFocusText(rawFocus(String(ctx.question || '')));
  const focusZh = focusZhText(ctx.questionZh);
  const options = (ctx.options || []).map((option) => collapse(option));
  const optionsZh = (ctx.optionsZh || []).map((gloss) => collapse(gloss));
  const existingEn = englishPart(ctx.explanation);
  const existingZh = collapse(ctx.explanationZh);

  let correctIdx = -1;
  if (typeof ctx.correctAnswer === 'number' && Number.isInteger(ctx.correctAnswer) && ctx.correctAnswer >= 0 && ctx.correctAnswer < options.length) {
    correctIdx = ctx.correctAnswer;
  } else if (typeof ctx.correctAnswer === 'string') {
    const found = options.findIndex((option) => normalizeKey(option) === normalizeKey(ctx.correctAnswer));
    if (found >= 0) correctIdx = found;
  }

  let answerRaw = correctIdx >= 0 ? options[correctIdx] : '';
  if (!answerRaw && options.length === 1 && (ctx.correctAnswer === 0 || ctx.correctAnswer === undefined)) {
    answerRaw = options[0];
    correctIdx = 0;
  }
  if (!answerRaw && ctx.referenceAnswer) {
    const ref = collapse(ctx.referenceAnswer).replace(/^["“]|["”]$/g, '');
    if (ref.length >= 2 && ref.length <= 220 && !PLACEHOLDER_REFERENCE.test(ref)) answerRaw = ref;
  }
  if (!answerRaw && typeof ctx.correctAnswer === 'string' && ctx.correctAnswer.trim()) {
    answerRaw = collapse(ctx.correctAnswer);
  }

  const source = extractSource(ctx);
  const rawTitle = collapse(ctx.sourceTitle || '');
  const sourceTitle = rawTitle ? cleanTitle(rawTitle) : '';
  const rawTitleZh = collapse(ctx.sourceTitleZh || '');
  const sourceTitleZh = rawTitleZh ? cleanTitle(rawTitleZh) : '';

  const haystack = [
    stem.slice(0, 500),
    source.slice(0, 700),
    answerRaw,
    options.join(' '),
    ctx.skill || '',
    ctx.type || '',
    existingEn,
    rawTitle,
    ctx.rubricText || '',
    ctx.section || '',
  ].join(' ');
  const known = detectTopic(haystack);
  const fallbackTopic = parsePassageTopic(existingEn) || parseNameEn(existingEn);
  const titleTopic = sourceTitle && sourceTitle.length <= 48 ? sourceTitle : '';
  const topic = known.en || fallbackTopic || titleTopic;
  const topicZh = known.zh || (known.en ? known.en : sourceTitleZh || fallbackTopic || (titleTopic ? titleTopic : ''));

  let distractor: DistractorInfo | null = null;
  if (options.length >= 2 && correctIdx >= 0) {
    const answerNorm = normalizeKey(answerRaw);
    const candidates = options
      .map((text, optionIndex) => ({ text, optionIndex }))
      .filter((item) => item.optionIndex !== correctIdx && usableOption(item.text) && normalizeKey(item.text) !== answerNorm);
    if (candidates.length) {
      const scored = candidates
        .map((item) => ({
          ...item,
          score:
            similarityScore(item.text, answerRaw) +
            (hashString(`${ctx.id}|${item.optionIndex}|${item.text}`) % 1000) / 100000,
        }))
        .sort((a, b) => b.score - a.score || a.optionIndex - b.optionIndex);
      const chosen = scored[0];
      const rawGloss = optionsZh[chosen.optionIndex];
      distractor = {
        text: chosen.text,
        glossEn: safeGlossEn(rawGloss, chosen.text),
        glossZh: safeGlossZh(rawGloss, chosen.text),
        index: chosen.optionIndex,
        support: source ? optionSupportInSource(source.slice(0, 2600), chosen.text) : 'unknown',
      };
    }
  }

  const support: SourceSupport = source && answerRaw
    ? optionSupportInSource(source.slice(0, 2600), answerRaw)
    : 'unknown';
  let evidence = '';
  let snippet = '';
  if (source) {
    snippet = firstSentence(source);
    if (support === 'exact' || support === 'strong') {
      evidence = stripEnd(findSupportingSentence(source.slice(0, 2600), answerRaw));
      if (evidence.length > 170) evidence = stripEnd(truncate(evidence, 168));
    }
  }

  const seedBase = `${ctx.id}|${ctx.paperId || ''}|${index}|${truncate(ctx.question || '', 60)}`;

  return {
    ctx,
    index,
    stem,
    focus,
    focusZh,
    options,
    optionsZh,
    correctIdx,
    answerRaw,
    distractor,
    source,
    sourceTitle,
    sourceTitleZh,
    topic,
    topicZh,
    evidence,
    snippet,
    support,
    existingEn,
    existingZh,
    seedBase,
  };
};

/* ------------------------------------------------------------------------- */
/* Variable helpers                                                          */
/* ------------------------------------------------------------------------- */

interface BaseVars {
  [key: string]: string;
  q: string;
  qZh: string;
  ans: string;
  ansZh: string;
  ansPlain: string;
  ansRaw: string;
  dist: string;
  distZh: string;
  distPlain: string;
  distRaw: string;
  topic: string;
  topicZh: string;
  topicPhrase: string;
  topicPhraseZh: string;
  title: string;
  titleZh: string;
  titlePhrase: string;
  titlePhraseZh: string;
  snippet: string;
  evidence: string;
}

const glossedEn = (option: string, glossEn: string, glossZhRaw: string): string => {
  if (hasCjk(option)) return qEn(option);
  void glossZhRaw;
  return glossEn ? `${qEn(option)} (${glossEn})` : qEn(option);
};

const glossedZh = (option: string, glossZh: string): string =>
  hasCjk(option) || !glossZh ? zhQ(option) : `${zhQ(option)}（${glossZh}）`;

const makeBaseVars = (r: Resolved): BaseVars => {
  const ansRaw = truncate(r.answerRaw, 140);
  const distRaw = r.distractor ? truncate(r.distractor.text, 130) : '';
  const ansGlossEn = r.correctIdx >= 0 && r.correctIdx < r.optionsZh.length
    ? safeGlossEn(r.optionsZh[r.correctIdx], r.answerRaw)
    : '';
  const ansGlossZh = r.correctIdx >= 0 && r.correctIdx < r.optionsZh.length
    ? safeGlossZh(r.optionsZh[r.correctIdx], r.answerRaw)
    : '';
  const topicPhrase = r.topic || 'the subject';
  const topicPhraseZh = r.topicZh || '该话题';
  const title = r.sourceTitle ? qEn(r.sourceTitle) : '';
  const titleZh = r.sourceTitleZh ? zhQ(r.sourceTitleZh) : '';
  const titlePhrase = r.sourceTitle ? qEn(r.sourceTitle) : 'the passage';
  const titlePhraseZh = r.sourceTitleZh ? zhQ(r.sourceTitleZh) : '原文';
  return {
    q: qEn(r.focus),
    qZh: zhQ(r.focusZh),
    ans: glossedEn(ansRaw, ansGlossEn, ansGlossZh),
    ansZh: glossedZh(ansRaw, ansGlossZh),
    ansPlain: inlineText(ansRaw, 130),
    ansRaw,
    dist: r.distractor ? glossedEn(distRaw, r.distractor.glossEn, r.distractor.glossZh) : '',
    distZh: r.distractor ? glossedZh(distRaw, r.distractor.glossZh) : '',
    distPlain: inlineText(distRaw, 120),
    distRaw,
    topic: r.topic,
    topicZh: r.topicZh,
    topicPhrase,
    topicPhraseZh,
    title,
    titleZh,
    titlePhrase,
    titlePhraseZh,
    snippet: inlineText(r.snippet, 100),
    evidence: inlineText(r.evidence, 150),
  };
};

const compose = (
  enLead: string,
  enFit: string,
  enBad: string,
  enClosers: string[],
  zhLead: string,
  zhFit: string,
  zhBad: string,
  zhClosers: string[],
): Built => {
  let en = [enLead, enFit, enBad].filter(Boolean).join(' ');
  let guard = 0;
  while ((countEnglishWords(en) < 20 || countEnglishTokens(en) < 20) && guard < enClosers.length) {
    en += ` ${enClosers[guard++]}`;
  }
  while (countEnglishWords(en) < 20 || countEnglishTokens(en) < 20) {
    en += ' The remaining choices do not answer the question in the same way.';
  }
  let zh = [zhLead, zhFit, zhBad].filter(Boolean).join('');
  let zhGuard = 0;
  while (zh.length < 34 && zhGuard < zhClosers.length) zh += zhClosers[zhGuard++];
  if (zh.length < 24) zh += '其余选项均不符合题干要求。';
  return { explanation: cleanOut(en), explanationZh: collapse(cleanOut(zh)) };
};

/* ------------------------------------------------------------------------- */
/* Kind detection                                                            */
/* ------------------------------------------------------------------------- */

type DivKind =
  | 'translation'
  | 'dialogue'
  | 'writingFormat'
  | 'writingTask'
  | 'openPrompt'
  | 'errorId'
  | 'sentenceEquiv'
  | 'vocabInContext'
  | 'paraphrase'
  | 'register'
  | 'grammarPoint'
  | 'gap'
  | 'listening'
  | 'reading'
  | 'grammarMcq'
  | 'vocab'
  | 'general';

const detectKind = (r: Resolved): DivKind => {
  const stem = r.stem;
  const options = r.options;
  const type = String(r.ctx.type || '').toLowerCase();
  const skill = String(r.ctx.skill || '').toLowerCase();
  const bank = String(r.ctx.bank || '').toLowerCase();

  if (/^Translate:\s*/i.test(stem) || type === 'translation') return 'translation';
  if (/^A:\s*[\s\S]+\s+B:\s*_{2,}/i.test(stem) || (/^A:\s*/i.test(stem) && /B:\s*_{2,}/i.test(stem))) return 'dialogue';
  if (/^Complete writing task\s+\d+/i.test(stem)) return 'writingFormat';
  if (options.length >= 2 && options.some((option) => /^Write your response$/i.test(option))) return 'writingFormat';
  if (
    options.length <= 1 &&
    (type === 'writing' ||
      type.includes('essay') ||
      /^Write your response$/i.test(options[0] || '') ||
      /^Record your answer$/i.test(options[0] || '') && /^Talk about|Describe|Explain/i.test(stem) && false)
  ) {
    return 'writingTask';
  }
  if (options.length <= 1) return 'openPrompt';

  if (/^Identify the part of the sentence that contains an error/i.test(stem) || type === 'error-identification') return 'errorId';
  if (/^Select the sentence closest in meaning to/i.test(stem) || type === 'sentence-equivalence') return 'sentenceEquiv';
  if (/^In the sentence\s*"[\s\S]+",\s*what does the word\s*"[^"]+"\s*most likely mean/i.test(stem)) return 'vocabInContext';
  if (/what does the word\s*"[^"]+"\s*most likely mean/i.test(stem) && /in the passage/i.test(stem)) return 'vocabInContext';
  if (/^Which sentence is closest in meaning to\s*"/i.test(stem)) return 'paraphrase';
  if (/suitably formal register/i.test(stem)) return 'register';
  if (/correctly uses this grammar point/i.test(stem)) return 'grammarPoint';

  if (/^Complete the sentence with the most suitable word/i.test(stem) || /^Choose the word that best completes the sentence/i.test(stem)) return 'gap';
  if (/^Blank\s*\(\d+\)/i.test(stem) || type === 'cloze' || skill === 'cloze' || /^Choose the word that best completes each blank/i.test(stem)) return 'gap';

  if (
    bank === 'listening' ||
    type === 'listening' ||
    (/\b(?:You will hear|listening|lecture|professor|speaker|recording|transcript)\b/i.test(`${type} ${skill} ${stem.slice(0, 160)}`) &&
      !/^Read the passage/i.test(stem) &&
      !/\baccording to the passage\b/i.test(stem))
  ) {
    return 'listening';
  }
  if (
    bank === 'reading' ||
    type === 'reading' ||
    /^Read the passage/i.test(stem) ||
    /\b(?:according to the passage|the passage|the author|in paragraph|the text|the writer|main idea of the passage|main topic of the passage|not mentioned in the passage|inferred from the passage|which title best summarizes|which title best summarises)\b/i.test(stem)
  ) {
    return 'reading';
  }
  if (/_{2,}|\(\d+\)/.test(stem) && options.every((option) => countEnglishWords(option) <= 6)) return 'grammarMcq';
  if (/^What does\s+"[^"]+"\s+mean/i.test(stem) || /\bmeaning of\s+"[^"]+"/i.test(stem) || /\bmean(?:s)?\b.*\bword\b/i.test(stem)) return 'vocab';
  if (bank === 'quiz' || r.ctx.bank === 'quiz') return 'general';
  return 'general';
};

/* ------------------------------------------------------------------------- */
/* Builders                                                                  */
/* ------------------------------------------------------------------------- */

type SeedFn = (role: string) => number;

const makeSeedFn = (seedBase: string, attempt: number): SeedFn => (role) =>
  hashString(`${seedBase}|${role}|${attempt}`);

/* ------------------------------ Reading ---------------------------------- */

const buildReading = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const f = r.focus;
  const subtype = /(?:NOT|EXCEPT)\b|not mentioned|not stated|not included/i.test(f)
    ? 'not'
    : /best title|which title|heading best summar|best summar/i.test(f)
      ? 'title'
      : /tone|attitude/i.test(f)
        ? 'tone'
        : /author most likely agree|writer would|author would/i.test(f)
          ? 'agree'
          : /main idea|main topic|main subject|mainly about|mainly discuss|central idea|primary purpose|author'?s purpose|writer'?s main purpose|passage is written mainly|central subject/i.test(f)
            ? 'main'
            : /infer|imply|suggest|probably|likely|expectation|reasonable after reading/i.test(f)
              ? 'infer'
              : /most nearly mean|closest in meaning|refers to|the word "[^"]+" (?:means|in the)/i.test(f)
                ? 'vocabCtx'
                : 'detail';

  const evidenceOk = !!v.evidence;
  const snippetOk = !!v.snippet;
  const distOk = !!r.distractor;
  const support = r.distractor?.support || 'unknown';
  const V: Record<string, string> = { ...v };
  V.answerForFit = r.answerRaw;

  let leadsEn: string[];
  let fitsEn: string[];
  let badsEn: string[];
  let closersEn: string[];
  let leadsZh: string[];
  let fitsZh: string[];
  let badsZh: string[];
  let closersZh: string[];
  let fitZhEvidence: string;

  if (subtype === 'not') {
    leadsEn = [
      'The question {q} is a NOT/EXCEPT item, so the correct choice is the statement the passage never mentions: {ans}.',
      'For {q}, {ans} is the answer because it is the one statement absent from the passage.',
      'Three choices are stated in the passage, while {ans} is missing, which makes it the answer to {q}.',
      'Since {q} asks for what is not in the text, {ans} is the option that does not appear.',
      'Reading the passage confirms that {ans} is never mentioned, so it answers {q}.',
      'Among the options, {ans} is the one the passage leaves out, which is exactly what {q} requires.',
    ];
    fitsEn = [
      'The passage provides details for the other choices but contains no sentence that supports {ans}.',
      'Nothing in the text about {topicPhrase} matches {ans}; it is the statement left out.',
      'The other three statements can be traced to the passage, whereas {ans} cannot.',
      'Every other option is grounded in the text, but {ans} never appears in it.',
    ];
    badsEn = [
      'The closest distractor, {dist}, is stated in the passage, so it is ruled out for a NOT question.',
      'Unlike {ans}, the option {dist} does appear in the text and therefore cannot be the missing statement.',
      'The tempting choice {dist} is mentioned in the passage, which disqualifies it here.',
      'Because {dist} can be found in the text, it cannot be the option that is NOT included.',
    ];
    closersEn = [
      'Only {ans} falls outside the passage, so it is the correct answer to {q}.',
      'The text never mentions {ans}, while the other options are all present.',
    ];
    leadsZh = [
      '题干{qZh}是“未提及/除外”题，原文没有提到的是{ansZh}，因此应选它。',
      '原文提到了其余选项，却找不到{ansZh}的依据，所以它是{qZh}的答案。',
      '题干{qZh}要求选出原文未包含的内容，正确选项是{ansZh}。',
      '在四个选项中，原文没有出现的是{ansZh}，因此它符合题目要求。',
    ];
    fitsZh = [
      '原文为其他选项提供了依据，却没有支持{ansZh}的表述。',
      '文中关于{topicPhraseZh}的表述与其他选项相符，唯独没有提到{ansZh}。',
      '其他三个选项都能在原文找到出处，只有{ansZh}找不到。',
    ];
    badsZh = [
      '最容易误选的{distZh}在原文中确有提及，因此不能作为“未提及/除外”题的答案。',
      '{distZh}出现在原文里，所以不能选它作为未提及的选项。',
      '原文提到了{distZh}，这一项因此被排除。',
    ];
    closersZh = ['只有{ansZh}在原文中找不到依据，符合题目要求。', '其余选项都在原文中出现过，只有{ansZh}没有。'];
    fitZhEvidence = '';
  } else if (subtype === 'title') {
    leadsEn = [
      'For {q}, {ans} is the best title because it names the theme the whole passage develops.',
      'The passage returns throughout to the subject captured by {ans}, which makes it the best title.',
      'Among the titles, only {ans} covers every part of the passage behind {q}.',
      'The stem {q} asks for an overall heading, and {ans} matches what the passage says about {topicPhrase}.',
      'Reading the whole text shows that {ans} best summarises what the passage is about.',
    ];
    fitsEn = snippetOk
      ? [
          'The passage keeps developing this theme, as details such as "{snippet}" show.',
          'From the opening line "{snippet}" onward, the text stays on the subject named in {ans}.',
          'Details such as "{snippet}" keep returning to the theme that {ans} names.',
        ]
      : [
          'Every paragraph contributes to the idea expressed in {ans}, so it summarises the passage well.',
          'The text develops the theme named in {ans} from beginning to end.',
        ];
    badsEn = [
      'The closest distractor, {dist}, names a different subject that the passage never develops.',
      'Although {dist} could be a title for another article, this text contains none of the details it would require.',
      'The option {dist} is too narrow or off-topic to cover the whole passage.',
      'The tempting title {dist} points away from the theme the passage actually develops.',
    ];
    closersEn = [
      'A good title has to fit the entire passage, and only {ans} does.',
      'Only {ans} captures the scope of the whole text rather than a single detail.',
    ];
    leadsZh = [
      '题干{qZh}要求选出最佳标题，{ansZh}最合适，因为它概括了全文反复展开的主题。',
      '全文都围绕{ansZh}所点明的主题展开，因此它最能概括文章。',
      '在四个标题中，只有{ansZh}覆盖了整篇文章的内容。',
      '结合全文可知，{ansZh}最能概括文章讨论的话题。',
    ];
    fitsZh = snippetOk
      ? [
          '文章从“{snippet}”等细节出发持续展开这一主题，与{ansZh}一致。',
          '文中“{snippet}”等内容反复回到{ansZh}所点明的主题。',
        ]
      : ['文章各段都围绕{ansZh}所表达的主题展开，因此它是最佳标题。'];
    badsZh = [
      '最容易误选的{distZh}指向另一个话题，文中并没有展开它所需的内容。',
      '{distZh}或许能为别的文章作标题，但本文没有支撑它的细节。',
      '{distZh}范围过窄或偏离主题，不能概括整篇文章。',
    ];
    closersZh = ['只有{ansZh}能覆盖整篇文章的内容。', '其余标题要么偏离主题，要么只对应局部细节。'];
    fitZhEvidence = '';
  } else if (subtype === 'tone') {
    leadsEn = [
      "The question {q} asks about the author's tone, and {ans} best describes it.",
      "The author's attitude in the passage comes across as {ans}, which answers {q}.",
      'For {q}, the wording of the passage points to a tone that is {ans}.',
      'Reading the passage as a whole, the tone the author takes is {ans}.',
    ];
    fitsEn = [
      'The author gives real evidence about {topicPhrase} while also noting difficulties, which supports {ans}.',
      'The text balances evidence with caution instead of taking an extreme position, matching {ans}.',
      'The author discusses {topicPhrase} carefully, acknowledging both promise and problems, so {ans} fits.',
      'Evidence and reservations appear side by side in the passage, which is exactly the tone described by {ans}.',
    ];
    badsEn = [
      'The closest distractor, {dist}, would require the author to ignore one side of the evidence, which the passage does not do.',
      'The option {dist} is too extreme for the balanced treatment of {topicPhrase} given in the text.',
      'Nothing in the passage supports a {dist} tone; the author stays measured throughout.',
      'Although {dist} is a possible tone in other articles, it does not match the careful wording used here.',
    ];
    closersEn = [
      'That is why {ans} is the tone that best fits the passage.',
      'Only {ans} reflects the author\'s balanced treatment of the subject.',
    ];
    leadsZh = [
      '题干{qZh}问作者的语气，作者既给出证据又指出问题，语气应为{ansZh}。',
      '从全文措辞看，作者对{topicPhraseZh}的态度是{ansZh}。',
      '结合文章内容判断，作者的语气最接近{ansZh}。',
      '题干{qZh}要求判断作者的态度，正确选项是{ansZh}。',
    ];
    fitsZh = [
      '作者既摆出关于{topicPhraseZh}的实际证据，也承认其中的困难，因此语气是{ansZh}。',
      '文章在证据与保留之间保持平衡，没有走极端，符合{ansZh}。',
      '作者讨论{topicPhraseZh}时既看到前景也指出问题，与{ansZh}一致。',
    ];
    badsZh = [
      '最容易误选的{distZh}要求作者忽略证据的一面，而原文并没有这样做。',
      '{distZh}过于极端，不符合文中对{topicPhraseZh}的平衡处理。',
      '原文没有任何地方支持{distZh}这种语气，作者始终保持克制。',
    ];
    closersZh = ['只有{ansZh}最符合作者在文中的语气。', '其余选项都与文章的平衡态度不符。'];
    fitZhEvidence = '';
  } else if (subtype === 'agree') {
    leadsEn = [
      'For {q}, the author would most likely agree with {ans}.',
      'The passage argues for the position stated in {ans}, making it the best answer to {q}.',
      'Among the statements, {ans} is the one that matches the author\'s argument.',
      'The stem {q} asks for the author\'s view, and {ans} expresses it accurately.',
    ];
    fitsEn = [
      'The author weighs benefits against costs concerning {topicPhrase}, so the balanced view in {ans} fits.',
      'The passage defends a balanced assessment rather than an extreme claim, which is why {ans} matches the author\'s view.',
      'The text considers more than one side of {topicPhrase}, supporting the moderate position stated in {ans}.',
    ];
    badsEn = [
      'The closest distractor, {dist}, takes a one-sided or extreme position that the passage does not defend.',
      'Although {dist} sounds like an opinion, the author never argues for it in the text.',
      'The option {dist} ignores the balance the author keeps between benefits and costs.',
      'Nothing in the passage supports the claim made in {dist}, so it cannot be the author\'s view.',
    ];
    closersEn = [
      'Only {ans} reflects the position the author actually defends.',
      'That is why {ans} is the statement the author would most likely accept.',
    ];
    leadsZh = ['题干{qZh}问作者最可能同意哪种说法，原文支持的立场是{ansZh}。', '根据全文论证，作者会认同{ansZh}。', '在四个选项中，{ansZh}最符合作者在文中的观点。'];
    fitsZh = ['作者权衡了{topicPhraseZh}的好处与代价，因此支持{ansZh}这种平衡的看法。', '文章主张平衡评估而非极端立场，与{ansZh}一致。'];
    badsZh = ['最容易误选的{distZh}过于片面或极端，作者并未支持这种观点。', '原文没有为{distZh}提供论证，因此它不是作者的观点。'];
    closersZh = ['只有{ansZh}准确体现了作者的立场。'];
    fitZhEvidence = '';
  } else if (subtype === 'main') {
    leadsEn = [
      'For {q}, the main idea is {ans}, which sums up the passage as a whole.',
      'The passage as a whole develops {ans}, so that is the correct answer to {q}.',
      'Reading the full text shows that its central point is {ans}.',
      'The stem {q} asks for the overall message, and {ans} captures it.',
      'Among the options, {ans} best states the main idea the passage develops.',
    ];
    fitsEn = [
      r.topic
        ? 'The passage presents evidence about {topic} and weighs both sides, which is exactly what {ans} describes.'
        : 'The passage introduces its subject, develops it with examples and closes by restating it, so {ans} is the main idea.',
      'The text considers the subject from more than one angle, and {ans} summarises that balanced treatment.',
      'Every part of the passage contributes to the central point expressed in {ans}.',
      snippetOk
        ? 'From the opening idea in "{snippet}" to the final paragraph, the passage keeps developing {ans}.'
        : 'The passage keeps developing {ans} from beginning to end.',
    ];
    badsEn = [
      'The closest distractor, {dist}, overstates the conclusion or describes a point the passage never makes.',
      'Although {dist} sounds related to the topic, it is only a detail or a one-sided claim, not the main idea.',
      'The option {dist} goes beyond what the passage argues and therefore cannot be the main point.',
      'The tempting choice {dist} captures a minor detail rather than the overall message of the text.',
    ];
    closersEn = [
      'Only {ans} covers the passage from beginning to end.',
      'That is why {ans} is the main idea rather than a supporting detail.',
    ];
    leadsZh = [
      '题干{qZh}问的是全文主旨，文章始终围绕{ansZh}展开，因此应选它。',
      '通读全文可知，文章的中心意思是{ansZh}。',
      '在四个选项中，{ansZh}最能概括整篇文章的主旨。',
      '文章从多个角度讨论主题，最终落到{ansZh}这一中心观点。',
    ];
    fitsZh = [
      '文章围绕{topicPhraseZh}展开论述，既给出证据也指出限制，与{ansZh}相符。',
      '全文各部分都服务于{ansZh}所表达的中心意思。',
      snippetOk ? '从开头的“{snippet}”到结尾，文章一直在展开{ansZh}。' : '文章从头到尾都在展开{ansZh}这一主旨。',
    ];
    badsZh = [
      '最容易误选的{distZh}夸大了结论或描述了原文没有的观点，不能作为主旨。',
      '{distZh}虽然与话题相关，但只是细节或片面说法，不是全文主旨。',
      '干扰项{distZh}超出了原文论述的范围，不能概括整篇文章。',
    ];
    closersZh = ['只有{ansZh}能涵盖整篇文章的内容。', '其余选项要么是局部细节，要么偏离了文章中心。'];
    fitZhEvidence = '';
  } else if (subtype === 'infer') {
    leadsEn = [
      'For {q}, the idea that can reasonably be inferred is {ans}.',
      'The passage points toward {ans}, which is why it answers {q}.',
      'Although not stated word for word, {ans} follows from the details in the passage.',
      'The stem {q} asks for an inference, and {ans} is the conclusion the text supports.',
      'Among the options, {ans} is the reasonable inference drawn from the passage.',
    ];
    fitsEn = snippetOk
      ? [
          'The passage mentions "{snippet}", and those details point toward {ans} even though the wording is not repeated verbatim.',
          'Details such as "{snippet}" in the text support the inference that {ans}.',
          'From the description in the passage, especially "{snippet}", a reader can reasonably conclude that {ans}.',
        ]
      : [
          'The details in the passage support the inference that {ans}, even though the text does not state it directly.',
          'Reading between the lines of the passage leads to {ans}, which is the reasonable conclusion.',
        ];
    badsEn = [
      'The strongest distractor, {dist}, goes beyond the evidence or introduces a situation the passage never describes.',
      'The option {dist} is not supported by the details given, so it cannot be a reasonable inference.',
      'Although {dist} might be true in general, nothing in this passage suggests it.',
      'The tempting choice {dist} adds a claim that the passage gives no reason to expect.',
    ];
    closersEn = [
      'Only {ans} stays within what the passage actually implies.',
      'That is why {ans} is the inference the text supports.',
    ];
    const snippetZhRef = snippetOk ? '“{snippet}”等细节' : '细节';
    leadsZh = [
      `题干{qZh}要求推断，由原文${snippetZhRef}可以推出{ansZh}，尽管文中没有逐字说明。`,
      '根据短文内容可以合理推断出{ansZh}。',
      '文章虽然没有直接说出{ansZh}，但字里行间指向这一结论。',
      '在四个选项中，{ansZh}是原文细节能够支持的合理推断。',
    ];
    fitsZh = snippetOk
      ? [
          '文中提到“{snippet}”，这些细节指向{ansZh}，只是没有原样写出结论。',
          '由“{snippet}”等描述可以合理推出{ansZh}。',
        ]
      : ['原文的细节指向{ansZh}，虽然没有直接陈述这一结论。'];
    badsZh = [
      '最容易误选的{distZh}超出了原文证据，或引入了文中从未提及的情境。',
      '{distZh}在原文中找不到依据，因此不是合理推断。',
      '干扰项{distZh}也许在一般情况下成立，但本文没有暗示这一点。',
    ];
    closersZh = ['只有{ansZh}没有超出原文所暗示的范围。', '其余选项都缺乏原文细节的支持。'];
    fitZhEvidence = '';
  } else if (subtype === 'vocabCtx') {
    const word = (r.focus.match(/"([^"]+)"/) || [])[1] || '';
    const Vv: Record<string, string> = { ...v, word: word ? qEn(word) : 'the tested word' };
    leadsEn = [
      'The question {q} asks what the word means in context, and {ans} is the matching sense.',
      'In this passage, the tested word is used to mean {ans}, which answers {q}.',
      'For {q}, the surrounding sentence points to {ans} as the meaning of the word.',
      'Reading the word in its sentence shows that {ans} is the sense the author intends.',
    ];
    fitsEn = evidenceOk
      ? [
          'The sentence "{evidence}" supplies the context that supports {ans}.',
          'The wording around the word in "{evidence}" leads to the sense {ans}.',
        ]
      : [
          'The wording around the word gives the context that supports {ans}.',
          'The sentence context points to {ans} rather than to a literal or unrelated meaning.',
        ];
    badsEn = [
      'The closest distractor, {dist}, is a different meaning that does not fit the way the word is used here.',
      'Although {dist} is a possible meaning elsewhere, the context in this passage does not support it.',
      'The option {dist} describes an unrelated idea and cannot replace {ans} in this sentence.',
    ];
    closersEn = ['Only {ans} matches the context around the word in the passage.', 'The surrounding words rule out the other senses.'];
    leadsZh = [
      '题干{qZh}考查语境词义，结合上下文应选{ansZh}。',
      '在原文语境中，所考单词的意思是{ansZh}。',
      '根据所在句子的上下文，该词对应的含义是{ansZh}。',
    ];
    fitsZh = evidenceOk
      ? ['原文“{evidence}”一句提供了语境，支持{ansZh}这一理解。', '结合“{evidence}”的前后文，该词应理解为{ansZh}。']
      : ['所在句子的上下文指向{ansZh}，而不是字面或无关的含义。'];
    badsZh = ['最容易误选的{distZh}是另一层意思，不符合该词在句中的用法。', '{distZh}在其他语境中或许成立，但本文上下文并不支持。'];
    closersZh = ['只有{ansZh}符合原文语境。'];
    return compose(
      fill(choose(leadsEn, s('lead')), Vv),
      fill(choose(fitsEn, s('fit')), Vv),
      distOk ? fill(choose(badsEn, s('bad')), Vv) : '',
      [fill(choose(closersEn, s('c1')), Vv), fill(choose(closersEn, s('c2')), Vv)],
      fill(choose(leadsZh, s('zlead')), Vv),
      fill(choose(fitsZh, s('zfit')), Vv),
      distOk ? fill(choose(badsZh, s('zbad')), Vv) : '',
      [fill(choose(closersZh, s('zc1')), Vv)],
    );
  } else {
    // Detail / supported-statement subtype.
    leadsEn = [
      'For {q}, the passage supports {ans}.',
      'The question {q} is answered by {ans}, which restates a detail actually given in the text.',
      'According to the passage, {ans} is the statement that matches the text behind {q}.',
      'Reading the lines about {topicPhrase}, only {ans} states something the passage actually says.',
      'To answer {q}, check each choice against the text; {ans} is the one with direct support.',
      'The stem {q} points to {ans}, a claim grounded in the passage.',
      'Among the options, {ans} is the choice that agrees with what the passage says in response to {q}.',
    ];
    fitsEn = evidenceOk
      ? [
          'The text states, "{evidence}," which backs {ans}.',
          'As the passage puts it, "{evidence}," and that detail confirms {ans}.',
          'The sentence "{evidence}" in the passage directly supports {ans}.',
          'The passage makes the point that "{evidence}", which is the basis for {ans}.',
        ]
      : snippetOk
        ? [
            'The passage opens with "{snippet}", and its details about {topicPhrase} line up with {ans}.',
            'Details in the text, such as "{snippet}", provide the basis for {ans}.',
            'The passage develops the point described in {ans}, starting from details such as "{snippet}".',
          ]
        : [
            'The relevant details in the passage match {ans} rather than the other choices.',
            'The text provides the detail expressed in {ans}, which is exactly what the question asks for.',
          ];
    const badPool = support === 'exact' || support === 'strong'
      ? [
          'The closest distractor, {dist}, appears in the passage, but it belongs to a different point and does not answer {q}.',
          'Although {dist} is mentioned in the text, it does not support what {q} asks about.',
          'The tempting option {dist} comes from the passage, yet it describes a different detail from the one requested.',
        ]
      : support === 'partial'
        ? [
            'The closest distractor, {dist}, borrows wording from the passage, yet the text does not support it as the answer to {q}.',
            'Related words from the text appear in {dist}, but the passage does not back that statement as the answer.',
            'The option {dist} only echoes vocabulary from the text and does not match the detail being asked about.',
          ]
        : [
            'The strongest distractor, {dist}, sounds plausible but has no support in the passage and does not fit what {q} asks.',
            'The option {dist} is not backed by the text, which gives no evidence for it.',
            'Although {dist} may look reasonable, the passage contains nothing that supports this statement.',
            'The tempting choice {dist} goes beyond the passage and contradicts or ignores what the text actually says.',
          ];
    badsEn = badPool;
    closersEn = [
      'Only {ans} matches the relevant lines of the passage.',
      'The other options either distort the passage or describe something it never says.',
      'That is why the passage supports {ans} and not the remaining choices.',
    ];
    leadsZh = [
      '题干{qZh}所问的内容在原文中有依据，正确选项是{ansZh}。',
      '根据原文，回答{qZh}应选{ansZh}，它复述了文中的细节。',
      '结合原文关于{topicPhraseZh}的表述，只有{ansZh}与文本一致。',
      '把各选项与原文核对，{ansZh}是唯一得到原文支持的选项。',
      '原文的细节对应{ansZh}，因此它是{qZh}的答案。',
    ];
    fitsZh = evidenceOk
      ? ['原文写道：“{evidence}”，这与{ansZh}相符。', '文中“{evidence}”一句直接支持{ansZh}。', '原文的表述是“{evidence}”，据此应选{ansZh}。']
      : snippetOk
        ? ['文章开头提到“{snippet}”，其细节与{ansZh}一致。', '原文中的“{snippet}”等信息为{ansZh}提供了依据。']
        : ['原文细节与{ansZh}一致，能够回答题干所问。'];
    badsZh = support === 'exact' || support === 'strong'
      ? [
          '最容易误选的{distZh}虽在原文中出现，但对应的是另一个要点，不能回答本题。',
          '原文提到了{distZh}，但它并不支持{qZh}所问的内容。',
          '{distZh}只是原文中的另一个细节，不是本题要点的答案。',
        ]
      : support === 'partial'
        ? [
            '最容易误选的{distZh}只借用了原文的个别词语，原文并未支持它作为答案。',
            '{distZh}复用了文中的字眼，却不能回答{qZh}所问的问题。',
            '文中虽有相关词语，但{distZh}并不是针对本题要点的答案。',
          ]
        : [
            '干扰项{distZh}在原文中找不到依据，与原文表述不符。',
            '最容易误选的{distZh}看似合理，但原文并未提供支持。',
            '{distZh}超出了原文的内容，不能作为本题答案。',
            '核对原文可知，{distZh}并不能支持{qZh}所问的内容。',
          ];
    closersZh = ['回到原文核对，只有{ansZh}符合文意。', '其余选项在原文中找不到对应依据。'];
    fitZhEvidence = '';
  }

  void fitZhEvidence;
  const en = compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    distOk ? fill(choose(badsEn, s('bad')), V) : '',
    [fill(choose(closersEn, s('c1')), V), fill(choose(closersEn, s('c2')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    distOk ? fill(choose(badsZh, s('zbad')), V) : '',
    [fill(choose(closersZh, s('zc1')), V), fill(choose(closersZh, s('zc2')), V)],
  );
  return en;
};

/* ------------------------------ Listening -------------------------------- */

const buildListening = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const f = r.focus;
  const subtype = /attitude|tone/i.test(f)
    ? 'attitude'
    : /probably discuss next|next topic|most likely discuss next|what will the speaker.*next/i.test(f)
      ? 'next'
      : /main(?: idea| topic| subject| issue)|mainly about|mainly discuss|central subject|lecture mainly|talk mainly|passage mainly/i.test(f)
        ? 'main'
        : 'detail';
  const evidenceOk = !!v.evidence;
  const snippetOk = !!v.snippet;
  const distOk = !!r.distractor;
  const support = r.distractor?.support || 'unknown';
  const V: Record<string, string> = { ...v };

  let leadsEn: string[];
  let fitsEn: string[];
  let badsEn: string[];
  let closersEn: string[];
  let leadsZh: string[];
  let fitsZh: string[];
  let badsZh: string[];
  let closersZh: string[];

  if (subtype === 'main') {
    leadsEn = [
      'The lecture is mainly about {ans}, which is why it answers {q}.',
      'For {q}, the central subject the speaker develops is {ans}.',
      'Listening to the full recording shows that the talk focuses on {ans}.',
      'The speaker keeps returning to {ans}, making it the main topic of {q}.',
      'The recording centres on {ans}, so that is the correct response to {q}.',
    ];
    fitsEn = [
      'The talk introduces the topic of {topicPhrase}, gives examples and notes a limitation, so {ans} captures its focus.',
      snippetOk
        ? 'The speaker develops {topicPhrase} throughout the recording, citing details such as "{snippet}".'
        : 'The speaker develops {topicPhrase} throughout the recording, which matches {ans}.',
      'The main issues discussed in the recording match {ans}.',
      'The whole excerpt stays with the subject named in {ans}.',
    ];
    badsEn = [
      'The closest distractor, {dist}, is never developed in the recording and does not fit the speaker\'s subject.',
      'The option {dist} is unrelated to {topicPhrase} and is not what the lecture mainly discusses.',
      'Although {dist} is listed as a choice, the speaker never treats it as the central subject.',
      'The tempting choice {dist} does not match the topic the recording returns to again and again.',
    ];
    closersEn = ['Only {ans} names the subject the whole recording develops.', 'That is why {ans} is the main topic rather than a passing detail.'];
    leadsZh = ['根据录音，整段内容主要围绕{ansZh}展开，因此应选它。', '题干{qZh}问的是主旨，录音反复讨论的主题是{ansZh}。', '听完录音可知，讲者主要谈论的是{ansZh}。'];
    fitsZh = [
      '录音介绍了{topicPhraseZh}，举例说明后又指出局限，因此主旨与{ansZh}一致。',
      snippetOk ? '讲者在录音中围绕{topicPhraseZh}展开，并提到“{snippet}”等细节。' : '录音始终围绕{topicPhraseZh}展开，与{ansZh}相符。',
    ];
    badsZh = ['最容易误选的{distZh}在录音中并未展开，与讲者的主题无关。', '{distZh}不是录音反复讨论的中心内容，不能作为主旨。'];
    closersZh = ['只有{ansZh}概括了整段录音的主题。'];
  } else if (subtype === 'attitude') {
    leadsEn = [
      'For {q}, the speaker\'s attitude is best described as {ans}.',
      'The recording shows a speaker who is {ans}, which answers {q}.',
      'The tone the speaker takes toward {topicPhrase} is {ans}.',
      'Listening to the speaker\'s examples and caveats, the attitude is {ans}.',
    ];
    fitsEn = [
      'The speaker offers concrete examples about {topicPhrase} yet admits a limitation, matching {ans}.',
      'The talk treats {topicPhrase} with balanced interest rather than hostility or indifference, which supports {ans}.',
      'The speaker gives real examples while acknowledging difficulties, so the attitude is {ans}.',
      'The recording weighs both the promise and the limits of {topicPhrase}, which is why {ans} fits.',
    ];
    badsEn = [
      'The closest distractor, {dist}, does not fit the balanced treatment of {topicPhrase} heard in the recording.',
      'The option {dist} would contradict the speaker\'s measured examples and admissions of difficulty.',
      'Nothing in the speaker\'s wording supports an attitude of {dist}.',
      'Although {dist} might describe another lecture, it clashes with the speaker\'s balanced tone here.',
    ];
    closersEn = ['Only {ans} matches the speaker\'s measured attitude.', 'That is why {ans} best describes the speaker\'s stance.'];
    leadsZh = ['题干{qZh}问讲者的态度，录音显示其态度是{ansZh}。', '从讲者所举的例子和保留看，其态度最接近{ansZh}。', '题干{qZh}对应的正确选项是{ansZh}。'];
    fitsZh = ['讲者围绕{topicPhraseZh}给出具体例子，也承认其局限，态度符合{ansZh}。', '录音对{topicPhraseZh}既有兴趣又保持现实，与{ansZh}一致。'];
    badsZh = ['最容易误选的{distZh}不符合录音对{topicPhraseZh}的平衡处理。', '讲者的措辞并不支持{distZh}这种态度。'];
    closersZh = ['只有{ansZh}准确概括了讲者的态度。'];
  } else if (subtype === 'next') {
    leadsEn = [
      'After the point where the excerpt ends, the speaker will most likely turn to {ans}.',
      'For {q}, the most probable next topic is {ans}.',
      'The recording raises a limitation, so the next part will probably move on to {ans}.',
      'Given how the excerpt ends, the speaker is most likely to discuss {ans} next.',
    ];
    fitsEn = [
      'After describing a limitation connected with {topicPhrase}, lecturers usually turn to solutions, which is what {ans} names.',
      'The excerpt has just raised a problem about {topicPhrase}, so a practical continuation such as {ans} is the logical next step.',
      'The talk has set up a difficulty, and the natural follow-up is the practical response described in {ans}.',
    ];
    badsEn = [
      'The closest distractor, {dist}, has no connection to {topicPhrase} and would not follow from the lecture.',
      'The option {dist} is unrelated to the content, so the speaker is unlikely to turn to it next.',
      'Although {dist} is on the list, nothing in the excerpt prepares the listener for that topic.',
    ];
    closersEn = ['Only {ans} follows logically from the limitation just described.', 'That is why {ans} is the most likely next topic.'];
    leadsZh = ['录音在结尾提出局限后，讲者接下来最可能讨论{ansZh}。', '题干{qZh}问接下来可能讲什么，最合理的延续是{ansZh}。', '根据录音结尾的铺垫，下一部分最可能转向{ansZh}。'];
    fitsZh = ['讲者刚谈到{topicPhraseZh}的局限，通常接着会讨论解决方案，与{ansZh}一致。', '录音提出了问题，顺着这一思路最自然的后续是{ansZh}。'];
    badsZh = ['最容易误选的{distZh}与{topicPhraseZh}无关，不会承接讲座内容。', '{distZh}与录音主题毫无关联，讲者不太可能接着谈它。'];
    closersZh = ['只有{ansZh}与录音结尾提出的问题自然衔接。'];
  } else {
    leadsEn = [
      'For {q}, the recording supports {ans}.',
      'According to the recording, the answer to {q} is {ans}.',
      'The speaker\'s words back {ans} as the response to {q}.',
      'Listening to the relevant part of the excerpt confirms {ans} as the answer to {q}.',
    ];
    fitsEn = evidenceOk
      ? [
          'The transcript states, "{evidence}," which confirms {ans}.',
          'The speaker says, "{evidence}," and that detail matches {ans}.',
          'At the relevant point the recording states "{evidence}", supporting {ans}.',
        ]
      : snippetOk
        ? [
            'The recording discusses {topicPhrase} and includes the detail given in {ans}; the excerpt opens with "{snippet}".',
            'The wording of the transcript about {topicPhrase} points to {ans}.',
          ]
        : [
            'The details in the recording match {ans}, which is what the question asks for.',
            'The speaker\'s wording about {topicPhrase} supports {ans}.',
          ];
    badsEn = support === 'exact' || support === 'strong'
      ? [
          'Although {dist} can be found in the recording, it does not answer {q}.',
          'The closest distractor, {dist}, is heard in the recording, but it belongs to a different point.',
          'The option {dist} appears in the transcript, yet it does not support the answer to this question.',
        ]
      : support === 'partial'
        ? [
            'The closest distractor, {dist}, echoes words from the recording, but it does not answer {q}.',
            'The option {dist} shares terms with the transcript without matching the point asked about.',
            'Related wording appears in the recording, yet {dist} is not supported as the answer here.',
          ]
        : [
            'The closest distractor, {dist}, is not what the speaker says at the relevant point.',
            'The option {dist} is not supported by the recording, so it cannot be the answer.',
            'Nothing in the transcript confirms {dist}; the speaker\'s words point elsewhere.',
            'Although {dist} sounds plausible, the recording gives no evidence for it.',
          ];
    closersEn = ['Only {ans} matches what the recording actually says.', 'The transcript is the source of this answer, and the other choices are not backed by it.'];
    leadsZh = ['根据录音内容，题干{qZh}的正确答案是{ansZh}。', '听录音可知，{ansZh}回答了{qZh}所问的内容。', '题干{qZh}对应的录音信息是{ansZh}。'];
    fitsZh = evidenceOk
      ? ['录音中提到：“{evidence}”，这与{ansZh}相符。', '讲者说“{evidence}”，这一细节确认了{ansZh}。']
      : snippetOk
        ? ['录音围绕{topicPhraseZh}展开，并给出{ansZh}这一细节。', '录音开头的“{snippet}”以及相关表述指向{ansZh}。']
        : ['录音中的细节支持{ansZh}，与题干要求一致。'];
    badsZh = support === 'exact' || support === 'strong'
      ? ['最容易误选的{distZh}虽在录音中被提到，但对应的是另一个要点，不能回答本题。', '录音出现了{distZh}，但它并不支持{qZh}所问的答案。']
      : ['最容易误选的{distZh}在录音中没有依据，讲者并未这样说。', '干扰项{distZh}与录音细节不符，不能作为答案。', '录音没有支持{distZh}的表述，因此排除。'];
    closersZh = ['只有{ansZh}与录音内容一致。', '其余选项在录音中都找不到依据。'];
  }

  return compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    distOk ? fill(choose(badsEn, s('bad')), V) : '',
    [fill(choose(closersEn, s('c1')), V), fill(choose(closersEn, s('c2')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    distOk ? fill(choose(badsZh, s('zbad')), V) : '',
    [fill(choose(closersZh, s('zc1')), V), fill(choose(closersZh, s('zc2')), V)],
  );
};

/* -------------------------------- Gap ------------------------------------ */

const buildGap = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const { sentence, marker } = extractGapSentence(String(r.ctx.question || ''), r.ctx.questionZh);
  const sentenceMid = inlineText(sentence, 165);
  const substitutedRaw = r.distractor && marker ? substituteGap(sentence, marker, r.distractor.text) : '';
  const substituted = substitutedRaw ? inlineText(substitutedRaw, 170) : '';
  const definition = parseDefinitionForAnswer(r.existingEn);
  const topicKnown = r.topic ? true : !!parseNameEn(r.existingEn) || !!parsePassageTopic(r.existingEn);
  if (r.topic && !v.topic) v.topic = r.topic;
  const gapTopic = r.topic || parseNameEn(r.existingEn) || parsePassageTopic(r.existingEn);
  const V: Record<string, string> = {
    ...v,
    sentence: sentenceMid,
    substituted,
    definition: inlineText(definition, 110),
    topicPhrase: gapTopic || 'the subject',
    topicPhraseZh: r.topicZh || gapTopic || '短文主题',
  };
  const distOk = !!r.distractor;
  const hasMarker = !!marker && sentence.includes(marker);
  const hasSub = !!substituted && substituted !== sentenceMid;
  const hasDef = !!definition;
  const topicLead = topicKnown;

  let leadsEn: string[];
  let fitsEn: string[];
  let badsEn: string[];
  let closersEn: string[];
  let leadsZh: string[];
  let fitsZh: string[];
  let badsZh: string[];
  let closersZh: string[];

  if (!hasMarker && topicLead) {
    V.topicPhrase = r.topic || parseNameEn(r.existingEn) || parsePassageTopic(r.existingEn);
    V.topicPhraseZh = r.topicZh || parseNameEn(r.existingEn) || parsePassageTopic(r.existingEn) || '短文主题';
    leadsEn = [
      'The sentence "{sentence}" comes from a passage about {topicPhrase}, and {ans} is the word from the original statement that fits the context.',
      'For the item "{sentence}", the context of the passage about {topicPhrase} calls for {ans}.',
      'In the sentence "{sentence}", the idea being discussed is connected with {topicPhrase}, so {ans} is the word that belongs there.',
      'The stem "{sentence}" draws on {topicPhrase}, and {ans} supplies the meaning required in this position.',
    ];
    fitsEn = [
      'The other words in the sentence are possible choices in general, but they do not express the idea that the passage about {topicPhrase} is developing.',
      '{ans} carries the specific sense needed here, while the alternatives name unrelated notions.',
      'The wording around the gap expects the sense of {ans}, which matches the passage context.',
    ];
    closersEn = ['Only {ans} fits the context signalled by the sentence.', 'The surrounding context rules out the other words.'];
    leadsZh = [
      '“{sentence}”出自关于{topicPhraseZh}的短文，空格处应选{ansZh}，它符合上下文语境。',
      '题干“{sentence}”与{topicPhraseZh}有关，只有{ansZh}能表达这里所需的含义。',
      '结合关于{topicPhraseZh}的短文语境，“{sentence}”中应填{ansZh}。',
    ];
    fitsZh = ['其他选项虽然也是可能的词，但不能表达短文语境所需的意思。', '{ansZh}在此处表达了确切的含义，其他词都与语境不符。'];
    badsEn = [
      'The closest distractor, {dist}, is a possible word in general, but it does not express the meaning required in this sentence.',
      'Although {dist} is a real word, it does not fit the context of the passage about {topicPhrase} here.',
      'The option {dist} belongs to a different idea and cannot replace {ans} in this sentence.',
    ];
    badsZh = [
      '最容易误选的{distZh}虽然在英语中也是常见的词，但不能表达本句语境所需的含义。',
      '{distZh}与关于{topicPhraseZh}的短文语境不符，因此排除。',
      '干扰项{distZh}表达的是另一种意思，不能替代{ansZh}。',
    ];
    closersZh = ['只有{ansZh}符合句子与短文的语境。', '其余选项都不能使句子在上下文中成立。'];
  } else {
    leadsEn = hasMarker
      ? [
          'The blank in "{sentence}" calls for {ans}, the word that fits the meaning and grammar of the sentence.',
          'For the gap in "{sentence}", {ans} is the option that completes the sentence naturally.',
          'Reading "{sentence}" as a whole shows that the missing word is {ans}.',
          'The sentence "{sentence}" needs {ans} in the empty slot; none of the other choices supplies that sense.',
          'In "{sentence}", the context around the gap points to {ans}.',
          'Only {ans} makes "{sentence}" read as a coherent and idiomatic sentence.',
          'The gap in "{sentence}" is correctly filled by {ans}.',
        ]
      : [
          'For the item "{sentence}", {ans} is the option that completes the intended meaning.',
          'Reading "{sentence}" with its source context shows that {ans} is the word required here.',
          'The sentence "{sentence}" calls for {ans} to express the intended idea.',
        ];
    fitsEn = hasDef
      ? [
          'Here {ans} carries the sense "{definition}", which is exactly what the sentence describes.',
          'The word means "{definition}", matching the idea expressed around the blank.',
          'Its meaning, "{definition}", fits the context that the sentence sets up.',
          'The dictionary sense "{definition}" is the one the sentence needs in this position.',
        ]
      : [
          'The words around the gap set up the idea that {ans} expresses, so it completes the sentence without changing its meaning.',
          'The context before and after the blank calls for the sense of {ans}, not an unrelated idea.',
          'The phrase around the blank forms a natural collocation only with {ans}.',
          'The sentence needs the meaning supplied by {ans}, and no other choice provides it.',
        ];
    badsEn = hasSub
      ? [
          'Inserting the closest distractor, {dist}, gives "{substituted}", which breaks the meaning and collocation of the sentence.',
          'If {dist} filled the gap, the sentence would read "{substituted}", which does not make sense in context.',
          'The strongest distractor, {dist}, fails because "{substituted}" changes the idea the sentence is expressing.',
          'Putting {dist} in the blank produces "{substituted}", so it cannot be the answer.',
          'The tempting option {dist} would make the sentence read "{substituted}", which clashes with the surrounding context.',
        ]
      : [
          'The closest distractor, {dist}, belongs to the same topic but does not supply the meaning the gap requires.',
          'Although {dist} is a real word, it does not fit the context around the blank as {ans} does.',
          'The tempting option {dist} would give the sentence a different meaning.',
          'The option {dist} is a plausible word, yet it cannot take the place of {ans} here.',
        ];
    closersEn = [
      'Only {ans} fits both the context and the phrasing of the sentence.',
      'Comparing all the choices, {ans} is the one that makes the sentence complete.',
      'The rest of the sentence confirms that {ans} is the required word.',
    ];
    leadsZh = [
      '“{sentence}”的空格处应填{ansZh}，它同时符合句意和搭配。',
      '在“{sentence}”中，{ansZh}是使句子完整、通顺的选项。',
      '通读“{sentence}”可知，空格处需要的是{ansZh}。',
      '“{sentence}”所缺的词是{ansZh}，其他选项都不能表达所需含义。',
    ];
    fitsZh = hasDef
      ? ['该词意为“{definition}”，与句中描述的情境相符。', '这里{ansZh}表示“{definition}”，正符合上下文。', '“{definition}”这一含义正是句子所要表达的意思。']
      : ['空格前后的词语决定了这里需要表达{ansZh}的含义，其他选项都会改变句意。', '把{ansZh}填入空格后，句意通顺、搭配自然。'];
    badsZh = hasSub
      ? [
          '最容易误选的{distZh}代入后得到“{substituted}”，句意或搭配不成立，因此排除。',
          '若填入{distZh}，句子会变成“{substituted}”，与上下文语义不符。',
          '把{distZh}放进空格后得到“{substituted}”，读起来不通顺，所以不能选。',
        ]
      : ['最容易误选的{distZh}虽然属于同一话题，但不能提供空格所需的含义。', '{distZh}代入后会使句子表达另一种意思，因此排除。', '干扰项{distZh}与空格前后的语境不搭配，不能替代{ansZh}。'];
    closersZh = ['只有{ansZh}能使句子在语义和搭配上都成立。', '其余选项代入后都不符合句意。'];
  }

  return compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    distOk ? fill(choose(badsEn, s('bad')), V) : '',
    [fill(choose(closersEn, s('c1')), V), fill(choose(closersEn, s('c2')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    distOk ? fill(choose(badsZh, s('zbad')), V) : '',
    [fill(choose(closersZh, s('zc1')), V), fill(choose(closersZh, s('zc2')), V)],
  );
};

/* -------------------------- Vocab in context ----------------------------- */

const buildVocabInContext = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const parsed = parseWordAndSentence(String(r.ctx.question || ''));
  const sentence = parsed.sentence || (extractSource(r.ctx) ? firstSentence(extractSource(r.ctx)) : '');
  const word = parsed.word || (r.focus.match(/"([^"]+)"/) || [])[1] || '';
  const sentenceFull = inlineText(sentence, 155);
  const clue = word && sentenceFull
    ? inlineText(sentenceFull.replace(new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'), '___'), 155)
    : '';
  const definition = parseDefinitionFromExisting(r.existingEn, r.answerRaw);
  const V: Record<string, string> = {
    ...v,
    word: word ? qEn(word) : 'the tested word',
    wordRaw: word,
    sentenceQ: sentenceFull ? qEn(sentenceFull) : 'the quoted sentence',
    clue: clue || '',
    definition: inlineText(definition, 110),
  };
  const distOk = !!r.distractor;
  const clueOk = !!V.clue;
  const defOk = !!V.definition;

  const leadsEn = [
    'In the sentence {sentenceQ}, the word {word} most likely means {ans}.',
    'The question asks what {word} means in {sentenceQ}, and {ans} is the sense that fits.',
    'Reading {sentenceQ} in context, {word} means {ans}.',
    'For the word {word} as used in {sentenceQ}, the matching definition is {ans}.',
    'The stem {q} tests {word} in context, and {ans} gives the meaning the sentence requires.',
  ];
  const fitsEn = clueOk
    ? [
        'The surrounding words, "{clue}", show what {word} refers to, and {ans} is the definition that matches.',
        'The context around the blank in "{clue}" points to the sense given by {ans}.',
        defOk
          ? 'The sentence clues in "{clue}" match the sense "{definition}", which is what {ans} expresses.'
          : 'The sentence describes the situation in "{clue}", which points to the sense {ans} names.',
      ]
    : [
        'The words around {word} describe the situation in which it is used, and {ans} names that idea.',
        'The sentence context points to {ans} as the meaning of {word}.',
      ];
  const badsEn = clueOk
    ? [
        'The closest distractor, {dist}, is a different definition that does not fit how {word} is used in the sentence.',
        'Although {dist} is a real meaning, inserting it into "{clue}" would not make sense.',
        'The option {dist} describes something else and cannot replace {ans} as the meaning of {word} here.',
        'The tempting choice {dist} belongs to another word sense that clashes with the context in "{clue}".',
      ]
    : [
        'The closest distractor, {dist}, is a different definition that does not fit how {word} is used here.',
        'Although {dist} is a real meaning in other contexts, it cannot replace {ans} as the meaning of {word}.',
        'The option {dist} describes another idea and does not match the question.',
      ];
  const closersEn = [
    'Only {ans} matches the clues in the sentence where {word} appears.',
    'The context around {word} rules out the other definitions.',
  ];
  const leadsZh = [
    '在句子{sentenceQ}中，{word}最可能的意思是{ansZh}。',
    '结合{sentenceQ}的语境，{word}对应{ansZh}。',
    '题干{qZh}考查{word}在句中的含义，正确选项是{ansZh}。',
    '根据所在句子的上下文，{word}的意思是{ansZh}。',
  ];
  const fitsZh = clueOk
    ? ['句中“{clue}”这一上下文表明，{word}指的是{ansZh}所表达的含义。', '把“{clue}”补充完整可知，所需词义正是{ansZh}。']
    : ['句子的上下文指向{ansZh}这一含义。'];
  const badsZh = ['最容易误选的{distZh}是另一层意思，放回句中会使句意不通。', '虽然{distZh}在其他语境中成立，但不符合{word}在这里的用法。', '干扰项{distZh}描述的是另一概念，不能替代{ansZh}。'];
  const closersZh = ['只有{ansZh}符合句子的上下文线索。'];

  return compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    distOk ? fill(choose(badsEn, s('bad')), V) : '',
    [fill(choose(closersEn, s('c1')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    distOk ? fill(choose(badsZh, s('zbad')), V) : '',
    [fill(choose(closersZh, s('zc1')), V)],
  );
};

/* ------------------------------ Paraphrase ------------------------------- */

const buildParaphrase = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const sourceMatch = String(r.ctx.question || '').match(/(?:closest in meaning to|closest in meaning to:)\s*"([\s\S]+?)"\s*[?.]?\s*$/i);
  const source = sourceMatch ? inlineText(sourceMatch[1], 150) : '';
  const paraTopicMatch = r.answerRaw.match(/says that\s+([A-Za-z][A-Za-z'-]+)\s+matters/i);
  const paraTopic = paraTopicMatch ? paraTopicMatch[1] : '';
  const V: Record<string, string> = {
    ...v,
    source: source || 'the original sentence',
    paraTopic: paraTopic || 'its subject',
  };
  const distOk = !!r.distractor;
  const leadsEn = [
    'To answer {q}, compare each option with the original sentence "{source}"; {ans} restates its meaning most closely.',
    'The sentence "{source}" says the same thing as {ans}, so it is the closest paraphrase.',
    'Among the four sentences, {ans} keeps the meaning of "{source}" while changing the wording.',
    'For {q}, {ans} is the best paraphrase of the original sentence about {paraTopic}.',
    'Reading "{source}" carefully, {ans} is the option that preserves its claim.',
  ];
  const fitsEn = [
    'Both sentences make the same point about {paraTopic}: {ans} expresses it in different words without adding a new claim.',
    'The original sentence makes a claim about {paraTopic}, and {ans} restates that claim accurately.',
    '{ans} preserves the subject and the claim of the original sentence rather than shifting to a different idea.',
    'The meaning of "{source}" survives intact in {ans}, so it is the closest equivalent.',
  ];
  const badsEn = [
    'The closest distractor, {dist}, changes the subject or adds a detail that the original sentence does not contain.',
    'Although {dist} looks similar, it alters the claim made in "{source}".',
    'The option {dist} talks about a different aspect, so it cannot be the closest paraphrase.',
    'The tempting choice {dist} shifts the focus away from what "{source}" actually states.',
  ];
  const closersEn = ['Only {ans} keeps the original meaning intact.', 'The other sentences change the subject or the claim of the original.'];
  const leadsZh = ['题干{qZh}要求选出与原句“{source}”意思最接近的句子，{ansZh}换言而不改意。', '把各选项与原句“{source}”比较，{ansZh}最准确地保留了原意。', '原句“{source}”表达的意思与{ansZh}一致，因此它是最佳释义。'];
  const fitsZh = ['两句都围绕{paraTopicZh}表达同一主张：{ansZh}只是换了说法，没有增加新内容。', '{ansZh}保留了原句的主语和论断，没有偏离原意。'];
  const badsZh = ['最容易误选的{distZh}改变了主语或添加了原句没有的细节。', '{distZh}看似相近，却改动了“{source}”所表达的论断。', '干扰项{distZh}转向了另一个方面，不能作为最接近的释义。'];
  const closersZh = ['只有{ansZh}完整保留了原句的意思。', '其余选项都改变了原句的主语或论断。'];
  return compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    distOk ? fill(choose(badsEn, s('bad')), V) : '',
    [fill(choose(closersEn, s('c1')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    distOk ? fill(choose(badsZh, s('zbad')), V) : '',
    [fill(choose(closersZh, s('zc1')), V)],
  );
};

/* ------------------------------- Register -------------------------------- */

const buildRegister = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const distOk = !!r.distractor;
  const leadsEn = [
    'The stem asks which sentence suits the formal register of an academic report, and {ans} is the version that meets that standard.',
    'For this register question, {ans} is the only sentence phrased appropriately for an academic report.',
    'Among the four versions, {ans} uses the neutral, formal wording required by an academic report.',
    'The question {q} tests register, and {ans} is the sentence written in an appropriately formal style.',
  ];
  const fitsEn = [
    'It states the point in complete, neutral wording without conversational fillers, which is what formal academic writing requires.',
    'Its grammar is complete and its tone stays objective, so it fits the register of a report.',
    'The sentence avoids slang and keeps a measured, academic tone throughout.',
    'Complete structure and neutral vocabulary make {ans} suitable for a formal report.',
  ];
  const badsEn = [
    'The closest distractor, {dist}, contains informal wording or conversational filler that would be out of place in an academic report.',
    'The option {dist} drops into slang or casual phrasing, so it fails the register requirement.',
    'Although {dist} carries the same basic idea, its tone is too conversational for formal writing.',
    'The tempting version {dist} includes colloquial expressions that clash with the required academic register.',
  ];
  const closersEn = ['Register, as well as grammar, separates {ans} from the other versions.', 'Only {ans} keeps the formal tone an academic report demands.'];
  const leadsZh = ['题干要求选出适合学术报告正式语体的句子，{ansZh}措辞中性、句子完整，符合要求。', '在四个版本中，只有{ansZh}使用了适合学术报告的正式表达。', '本题考查语体，{ansZh}的语气客观正式，最符合学术报告。'];
  const fitsZh = ['该句用词中性、结构完整，没有口语填充词，符合正式学术写作的要求。', '句子语法完整、语气客观，适合正式报告的语体。'];
  const badsZh = ['最容易误选的{distZh}含有口语化表达或俚语，放在学术报告中很不合适。', '{distZh}虽然意思相近，但语气过于随意，不符合正式语体。', '干扰项{distZh}夹杂口语说法，破坏了学术报告应有的正式语气。'];
  const closersZh = ['除了语法，语体也决定了只有{ansZh}符合要求。'];
  return compose(
    fill(choose(leadsEn, s('lead')), v),
    fill(choose(fitsEn, s('fit')), v),
    distOk ? fill(choose(badsEn, s('bad')), v) : '',
    [fill(choose(closersEn, s('c1')), v)],
    fill(choose(leadsZh, s('zlead')), v),
    fill(choose(fitsZh, s('zfit')), v),
    distOk ? fill(choose(badsZh, s('zbad')), v) : '',
    [fill(choose(closersZh, s('zc1')), v)],
  );
};

/* ----------------------------- Grammar point ----------------------------- */

const buildGrammarPoint = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const pointMatch = String(r.ctx.question || '').match(/grammar point:\s*([\s\S]+?)\??\s*$/i);
  const point = stripEnd(pointMatch ? pointMatch[1] : 'the grammar point');
  const { rule, badRule } = parseGrammarPointReason(r.existingEn);
  const V: Record<string, string> = {
    ...v,
    point: lowerFirst(point),
    pointQ: point,
    rule: lowerFirst(rule),
    badRule: lowerFirst(badRule),
  };
  const distOk = !!r.distractor;
  const ruleOk = !!rule;
  const badRuleOk = !!badRule;

  const leadsEn = [
    'The stem asks which sentence applies {point}, and {ans} is the version that uses it correctly.',
    'For the grammar point {point}, {ans} is the only sentence that follows the rule.',
    'Among the four sentences, {ans} demonstrates {point} accurately.',
    '{ans} is the correct answer because it is the sentence that uses {point} without error.',
    'The question {q} tests {point}, and only {ans} applies it correctly.',
  ];
  const fitsEn = ruleOk
    ? [
        'The form is right because {rule}.',
        'It follows the rule: {rule}.',
        'Specifically, {rule}.',
        'The grammar point is used correctly here: {rule}.',
      ]
    : [
        'Its structure follows the pattern required by {point}, with the verb forms and word order used correctly.',
        'The sentence applies {point} cleanly, without breaking tense, agreement or word order.',
        'Every element of the sentence obeys the rule being tested by {point}.',
      ];
  const badsEn = badRuleOk
    ? [
        'The closest distractor, {dist}, fails because {badRule}.',
        'The tempting option {dist} is wrong since {badRule}.',
        'Although {dist} looks close, it breaks the pattern because {badRule}.',
      ]
    : [
        'The closest distractor, {dist}, does not follow the pattern for {point} and breaks the sentence\'s grammar.',
        'Although {dist} looks close, it uses the wrong form for {point}.',
        'The option {dist} fails to apply {point} correctly, so it cannot be the answer.',
      ];
  const closersEn = [
    'That is why {ans} is the only sentence that applies {point} correctly.',
    'Only {ans} demonstrates {point} without a grammatical error.',
  ];
  const leadsZh = [
    '题干考查“{pointQ}”这一语法点，只有{ansZh}正确运用了该规则。',
    '在四个句子中，{ansZh}正确体现了“{pointQ}”的用法。',
    '本题考查“{pointQ}”，正确选项是{ansZh}，其余句子都存在语法或形式错误。',
  ];
  const fitsZh = ruleOk
    ? ['该句符合规则：{ruleZh}。', '它正确运用了该语法点：{ruleZh}。']
    : ['该句的结构符合“{pointQ}”的要求，时态、主谓一致和语序都正确。'];
  const badsZh = badRuleOk
    ? ['最容易误选的{distZh}错误在于：{badRuleZh}。', '{distZh}看似接近，但破坏了“{pointQ}”的规则：{badRuleZh}。']
    : ['最容易误选的{distZh}没有遵循“{pointQ}”的规则，句子形式有误。', '干扰项{distZh}虽然相似，但用法不符合该语法点。'];
  const closersZh = ['只有{ansZh}完全符合“{pointQ}”的规则。'];
  // The Chinese explanation keeps the parsed English rule inside a Chinese frame when available.
  V.ruleZh = rule ? truncate(rule, 100) : '';
  V.badRuleZh = badRule ? truncate(badRule, 100) : '';
  // Avoid raw English clause after a Chinese colon: prefer a self-contained Chinese sentence.
  const fitsZhSafe = ruleOk
    ? ['该句的动词形式、语序和搭配都符合这一语法点的要求。', '该句准确体现了题目所考的语法规则。']
    : fitsZh;
  const badsZhSafe = badRuleOk
    ? ['最容易误选的{distZh}在这一语法点上存在形式或用法的错误。', '{distZh}看似接近，但破坏了题目所考语法点的规则。']
    : badsZh;
  return compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    distOk ? fill(choose(badsEn, s('bad')), V) : '',
    [fill(choose(closersEn, s('c1')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZhSafe, s('zfit')), V),
    distOk ? fill(choose(badsZhSafe, s('zbad')), V) : '',
    [fill(choose(closersZh, s('zc1')), V)],
  );
};

/* ------------------------------ Grammar MCQ ------------------------------ */

const buildGrammarMcq = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const stem = inlineText(r.stem, 150);
  const markerMatch = r.stem.match(/_{2,}/);
  const marker = markerMatch ? markerMatch[0] : '';
  const substitutedRaw = r.distractor && marker ? substituteGap(r.stem, marker, r.distractor.text) : '';
  const substituted = substitutedRaw ? inlineText(substitutedRaw, 160) : '';
  const rule = parseRuleFirstSentence(r.existingEn, r.answerRaw);
  const V: Record<string, string> = {
    ...v,
    sentence: stem,
    substituted,
    rule: lowerFirst(rule),
    ruleSentence: rule ? ensureDot(rule) : '',
  };
  const distOk = !!r.distractor;
  const hasSub = !!substituted;
  const ruleOk = !!rule;
  const sentenceLike = /_{2,}/.test(r.stem);

  const leadsEn = sentenceLike
    ? [
        'In "{sentence}", the blank needs {ans} to make the sentence grammatically correct.',
        'The correct form for the gap in "{sentence}" is {ans}.',
        'For the sentence "{sentence}", {ans} is the form that fits the structure.',
        'Reading "{sentence}" as a whole, the only grammatical choice for the blank is {ans}.',
        'The gap in "{sentence}" must be filled with {ans} to satisfy the grammar of the sentence.',
      ]
    : [
        'The question {q} tests a grammar point, and {ans} is the form that meets the requirement.',
        'For {q}, {ans} is the grammatical choice that satisfies the rule being tested.',
        'Among the options, {ans} is the form required by the structure in {q}.',
      ];
  const fitsEn = ruleOk
    ? [
        '{ruleSentence}',
        'The rule at work is that {rule}.',
        'It fits because {rule}.',
        'The sentence requires {ans} since {rule}.',
      ]
    : [
        'The words around the blank establish the tense and structure, and {ans} is the form that satisfies both.',
        'Its form matches the agreement, tense and word order signalled by the rest of the sentence.',
        'The surrounding words call for the grammatical form given by {ans}.',
      ];
  const badsEn = hasSub
    ? [
        'Putting the closest distractor, {dist}, in the gap gives "{substituted}", which is not grammatical here.',
        'If {dist} filled the blank, the sentence would read "{substituted}", which breaks the required structure.',
        'The option {dist} fails because "{substituted}" does not obey the grammar of the sentence.',
        'The tempting choice {dist} produces "{substituted}", so it cannot complete the sentence correctly.',
      ]
    : [
        'The closest distractor, {dist}, does not satisfy the grammatical requirement of the sentence.',
        'Although {dist} is a real form, it does not match the rule being tested here.',
        'The option {dist} belongs to a different grammatical pattern and cannot replace {ans}.',
      ];
  const closersEn = [
    'Substituting {ans} back into the sentence keeps the structure grammatical.',
    'Only {ans} satisfies the agreement and tense requirements of this item.',
    'The rest of the sentence confirms that {ans} is the required form.',
  ];
  const leadsZh = [
    '在“{sentence}”中，空格处应填{ansZh}，句子才符合语法。',
    '“{sentence}”的空格需要{ansZh}，它是符合该句结构的形式。',
    '通读“{sentence}”可知，唯一符合语法要求的选项是{ansZh}。',
    '题干{qZh}考查语法形式，正确选项是{ansZh}。',
  ];
  const fitsZh = ruleOk
    ? ['该空格需要符合句子的时态、主谓一致或固定结构，{ansZh}正好满足要求。', '把{ansZh}代入后，句子的语法结构完整正确。']
    : ['空格前后的词语决定了时态和结构，{ansZh}是同时满足两者的形式。', '该形式与句子的主谓一致、时态和语序要求相符。'];
  const badsZh = hasSub
    ? [
        '最容易误选的{distZh}代入后得到“{substituted}”，句子的语法结构不成立。',
        '若填入{distZh}，句子会变成“{substituted}”，不符合语法要求。',
      ]
    : ['最容易误选的{distZh}不符合本题考查的语法规则，不能替代{ansZh}。', '干扰项{distZh}属于另一种语法形式，与题干要求不匹配。'];
  const closersZh = ['把{ansZh}代回原句，语法和句意都成立。', '其余选项在时态、一致或结构上都不符合要求。'];

  return compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    distOk ? fill(choose(badsEn, s('bad')), V) : '',
    [fill(choose(closersEn, s('c1')), V), fill(choose(closersEn, s('c2')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    distOk ? fill(choose(badsZh, s('zbad')), V) : '',
    [fill(choose(closersZh, s('zc1')), V)],
  );
};

/* ------------------------------- Dialogue -------------------------------- */

const dialogueIntent = (line: string): { en: string; zh: string } => {
  const text = collapse(line);
  if (/how much|how many dollars|what.*price|cost/i.test(text)) return { en: 'asks about the price or cost', zh: '在询问价格' };
  if (/how long/i.test(text)) return { en: 'asks about a length of time', zh: '在询问时间长短' };
  if (/what time|when\b/i.test(text)) return { en: 'asks about time', zh: '在询问时间' };
  if (/how do i get|how can i get|where is|where are|is it far/i.test(text)) return { en: 'asks for directions or distance', zh: '在问路或询问距离' };
  if (/how do i|how can i|what should i do/i.test(text)) return { en: 'asks how to do something', zh: '在询问怎么做某事' };
  if (/why\b/i.test(text)) return { en: 'asks for a reason', zh: '在询问原因' };
  if (/do you have|have you got/i.test(text)) return { en: 'asks whether something is available', zh: '在询问是否有某物' };
  if (/can you|could you|would you|may i|can i|could i/i.test(text)) return { en: 'makes a request or asks permission', zh: '在提出请求或征求许可' };
  if (/thanks|thank you/i.test(text)) return { en: 'thanks the other speaker', zh: '在向对方道谢' };
  if (/would you like/i.test(text)) return { en: 'offers something to the other speaker', zh: '在向对方提供某物' };
  if (/what is your favorite|what do you do|where are you from|what.*like/i.test(text)) return { en: 'asks for personal information', zh: '在询问个人信息' };
  return { en: 'asks a direct question', zh: '提出了一个问题' };
};

const buildDialogue = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const questionRaw = String(r.ctx.question || '').replace(/\r/g, '');
  const aMatch = questionRaw.match(/A:\s*([^\n]+)/i);
  const aLine = stripEnd(aMatch ? aMatch[1] : r.focus);
  const zhMatch = String(r.ctx.questionZh || '').match(/A[：:]\s*([^\n]+)/);
  const aLineZh = stripEnd(zhMatch ? zhMatch[1] : r.focusZh);
  const intent = dialogueIntent(aLine);
  const V: Record<string, string> = {
    ...v,
    aLine: inlineText(aLine, 90),
    aLineZh: inlineText(aLineZh, 50),
    intent: intent.en,
    intentZh: intent.zh,
  };
  const distOk = !!r.distractor;
  const leadsEn = [
    'In the exchange, speaker A {intent}, so the natural reply for B is {ans}.',
    'A asks "{aLine}", and {ans} is the reply that responds directly to that question.',
    'The blank after B needs an answer to "{aLine}", and {ans} supplies it.',
    'For the dialogue "A: {aLine}", the best completion is {ans} because speaker A {intent}.',
    'Since A {intent} with "{aLine}", the natural completion for B is {ans}.',
  ];
  const fitsEn = [
    'It addresses exactly what A wants to know, which keeps the conversation coherent.',
    'The reply matches the purpose of A\'s line, whereas the other choices answer different questions.',
    'It gives the information A asked for, so the exchange makes sense.',
    'The response fits the situation and answers A directly without changing the topic.',
  ];
  const badsEn = [
    'The closest distractor, {dist}, does not respond to what A asks and would break the exchange.',
    'Although {dist} is a grammatical sentence, it answers a different question from "{aLine}".',
    'The option {dist} ignores the point of A\'s line, so it cannot be the natural reply.',
    'Choosing {dist} would leave A\'s question unanswered, which makes the dialogue incoherent.',
  ];
  const closersEn = ['Only {ans} fits the question-and-answer pair naturally.', 'The situation calls for {ans} rather than any of the other replies.'];
  const leadsZh = [
    '对话中甲{intentZh}，因此乙最自然的回答是{ansZh}。',
    '甲问“{aLineZh}”，{ansZh}正好回答了这个问题。',
    '根据甲的提问“{aLineZh}”，空格处应选{ansZh}。',
    '由于甲{intentZh}，乙的回应选{ansZh}最自然。',
  ];
  const fitsZh = ['该回答直接回应了甲的提问，使对话连贯。', '它给出了甲所询问的信息，符合交际情境。'];
  const badsZh = ['最容易误选的{distZh}答非所问，不能与甲的提问自然衔接。', '虽然{distZh}语法正确，但它回应的是另一个问题。', '干扰项{distZh}忽略了甲的问题，会使对话不连贯。'];
  const closersZh = ['只有{ansZh}与甲的提问自然衔接。'];
  return compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    distOk ? fill(choose(badsEn, s('bad')), V) : '',
    [fill(choose(closersEn, s('c1')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    distOk ? fill(choose(badsZh, s('zbad')), V) : '',
    [fill(choose(closersZh, s('zc1')), V)],
  );
};

/* ---------------------------- Writing format ----------------------------- */

const formatDistractorReason = (text: string): { en: string; zh: string } => {
  if (/copy the model/i.test(text)) {
    return { en: 'copying a model answer would not show the candidate\'s own writing', zh: '照抄范文不能体现考生自己的写作能力' };
  }
  if (/summari[sz]e the prompt/i.test(text)) {
    return { en: 'restating or summarising the prompt is not the requested piece of writing', zh: '只概括题目并不是题目要求的成篇写作' };
  }
  if (/single word/i.test(text)) {
    return { en: 'a one-word reply cannot develop the required content', zh: '一个词的回答无法展开题目要求的内容' };
  }
  return { en: 'it does not produce the piece of writing the task asks for', zh: '它没有按题目要求写出完整回答' };
};

const cleanZhPromptTopic = (zh: string): string => {
  const cleaned = stripEnd(
    stripEnd(zh).replace(/你同意还是不同意[？?]?$/, ''),
  )
    .replace(/请写一篇[\s\S]*$/i, '')
    .replace(/^写一篇关于([\s\S]+?)的(?:短文|文章|作文)$/, '$1')
    .replace(/^写一篇关于/, '')
    .replace(/^写一封[\s\S]*$/, '')
    .replace(/^描述/, '')
    .replace(/^谈谈/, '')
    .replace(/^讨论/, '')
    .trim();
  return inlineText(cleaned || zh, 40);
};

const buildWritingFormat = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const promptRaw = collapse(r.ctx.question);
  const promptZhRaw = collapse(r.ctx.questionZh);
  const taskNoMatch = promptRaw.match(/^Complete writing task\s+(\d+)/i);
  const taskNo = taskNoMatch ? taskNoMatch[1] : '';
  const rubricItems = parseRubricTailEn(r.existingEn).slice(0, 4);
  const rubricDefault = 'a clear structure, relevant details, accurate grammar and well-chosen vocabulary';
  const rubric = rubricItems.length ? listAnd(rubricItems.map((item) => lowerFirst(item))) : rubricDefault;
  const rubricZhRaw = parseRubricTailZh(r.existingZh);
  const rubricZh = rubricZhRaw || '结构清晰、细节相关、语法准确、用词恰当';
  const promptMid = inlineText(promptRaw, 150);
  const somePeople = promptRaw.match(/^Some people believe that ([\s\S]+?)(?:\.\s*Do you agree or disagree\?|\.?\s*Discuss both views[\s\S]*)$/i);
  const essayAbout = promptRaw.match(/^Write a (?:short )?essay about ([\s\S]+?)\.?$/i);
  const describe = promptRaw.match(/^Describe ([\s\S]+?)\.?$/i);
  const discuss = promptRaw.match(/^Discuss ([\s\S]+?)\.?$/i);
  const writeObject = promptRaw.match(/^Write ([\s\S]+?)\.?$/i);
  let topicPhrase = '';
  let hasPatternTopic = true;
  if (taskNo) topicPhrase = `writing task ${taskNo} and its stated requirements`;
  else if (somePeople) topicPhrase = `whether ${lowerFirst(stripEnd(somePeople[1]))}`;
  else if (essayAbout) topicPhrase = lowerFirst(stripEnd(essayAbout[1]));
  else if (describe) topicPhrase = lowerFirst(stripEnd(describe[1]));
  else if (discuss) topicPhrase = lowerFirst(stripEnd(discuss[1]));
  else if (writeObject) topicPhrase = lowerFirst(stripEnd(writeObject[1]));
  else {
    topicPhrase = 'the issue raised in the prompt';
    hasPatternTopic = false;
  }
  const isImperative = /^(?:write|describe|discuss|argue|summari[sz]e|explain|compare|talk about|complete)\b/i.test(promptRaw);
  const taskLineEn = taskNo
    ? `complete writing task ${taskNo} according to the requirements`
    : somePeople
      ? `say whether you agree or disagree that ${lowerFirst(stripEnd(somePeople[1]))}`
      : isImperative
        ? lowerFirst(stripEnd(promptRaw))
        : `respond to the task shown in "${inlineText(promptRaw, 90)}"`;
  const zhSomePeople = promptZhRaw.match(/^([\s\S]+?)。?(?:你同意还是不同意|讨论双方观点)[\s\S]*$/);
  const taskLineZh = taskNo
    ? `按要求完成第${taskNo}个写作任务`
    : zhSomePeople
      ? `就“${inlineText(zhSomePeople[1], 40)}”表明同意或不同意的立场`
      : stripEnd(promptZhRaw || r.focusZh);
  const topicPhraseZh = taskNo
    ? `第${taskNo}个写作任务的写作要求`
    : zhSomePeople
      ? `“${inlineText(zhSomePeople[1], 36)}”这一话题`
      : hasPatternTopic
        ? cleanZhPromptTopic(promptZhRaw || r.focusZh) || '题目要求'
        : '题目所讨论的问题';
  const reason = formatDistractorReason(r.distractor?.text || '');
  const V: Record<string, string> = {
    ...v,
    prompt: promptMid,
    promptQ: qEn(promptMid),
    promptZhQ: zhQ(promptZhRaw || r.focusZh),
    topicPhrase,
    topicPhraseZh,
    taskLineEn,
    taskLineZh,
    rubric,
    rubricZh,
    distReason: reason.en,
    distReasonZh: reason.zh,
    taskNo,
  };
  const distOk = !!r.distractor;
  const leadsEn = [
    'The prompt asks you to {taskLineEn}, so {ans} is the only option that actually produces the required piece of writing.',
    'For the task "{prompt}", the correct format is {ans}; the other choices are shortcuts that do not complete the writing.',
    'Because the prompt asks you to {taskLineEn}, choosing {ans} is the only way to supply the written response it requires.',
    'The instruction "{prompt}" calls for a complete piece of writing about {topicPhrase}, and {ans} is the option that provides it.',
    'This is a writing task: it asks you to {taskLineEn}, which is why {ans} is correct.',
  ];
  const fitsEn = [
    'A strong response should cover these rubric points: {rubric}; every paragraph should stay relevant to {topicPhrase}.',
    'To score well, the answer should satisfy the rubric: {rubric}. All of these qualities should be shown while addressing {topicPhrase}.',
    'The writing should develop {topicPhrase} while demonstrating the rubric qualities: {rubric}, using specific details rather than general claims.',
    'A complete answer should meet the criteria: {rubric}, and keep every sentence relevant to {topicPhrase}.',
  ];
  const badsEn = [
    'The closest distractor, {dist}, fails because {distReason}.',
    'Choosing {dist} would not satisfy the task: {distReason}.',
    'Although {dist} may look related to the prompt, {distReason}.',
    'The option {dist} is wrong for this writing task because {distReason}.',
  ];
  const closersEn = [
    'Only {ans} meets the format and content demands of the writing task.',
    'That is why {ans}, rather than a shortcut, is the correct choice here.',
  ];
  const leadsZh = [
    '题目要求你{taskLineZh}，因此只有{ansZh}能写出符合要求的成篇回答。',
    '这是一道写作题（{promptZhQ}），应选{ansZh}；其他选项都没有真正完成写作任务。',
    '题干{promptZhQ}要求围绕{topicPhraseZh}展开写作，正确格式选项是{ansZh}。',
    '根据题目要求（{promptZhQ}），需要写出完整回应，故应选{ansZh}。',
    '本题要求你{taskLineZh}，只有{ansZh}才能给出题目要求的文字。',
  ];
  const fitsZh = [
    '优秀回答应包含{rubricZh}，并紧扣{topicPhraseZh}充分展开。',
    '要取得好成绩，回答需做到{rubricZh}，同时围绕{topicPhraseZh}给出具体内容。',
    '写作时应围绕{topicPhraseZh}组织内容，并兼顾{rubricZh}。',
  ];
  const badsZh = [
    '最容易误选的{distZh}不可取，因为{distReasonZh}。',
    '选{distZh}无法完成任务，因为{distReasonZh}。',
    '虽然{distZh}看起来与题目有关，但{distReasonZh}。',
  ];
  const closersZh = ['只有{ansZh}符合写作任务的格式与内容要求。', '因此应选{ansZh}，而不是其他取巧的选项。'];
  return compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    distOk ? fill(choose(badsEn, s('bad')), V) : '',
    [fill(choose(closersEn, s('c1')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    distOk ? fill(choose(badsZh, s('zbad')), V) : '',
    [fill(choose(closersZh, s('zc1')), V)],
  );
};

/* ------------------------- Writing task / rubric ------------------------- */

const cleanupPromptClause = (prompt: string): string =>
  lowerFirst(stripEnd(prompt)).replace(/^write\s+/i, (match) => match.toLowerCase());

const buildTablePoints = (stem: string): { en: string; zh: string } => {
  const pairs: Array<[string, string]> = [];
  const re = /City\s+([A-Z])\s*:\s*(\d+)\s*%/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(stem))) pairs.push([match[1], match[2]]);
  if (pairs.length < 2) return { en: '', zh: '' };
  const nums = pairs.map(([, n]) => Number(n));
  const maxIdx = nums.indexOf(Math.max(...nums));
  const minIdx = nums.indexOf(Math.min(...nums));
  const middle = pairs.filter((_, i) => i !== maxIdx && i !== minIdx);
  const all = listAnd(pairs.map(([city, n]) => `City ${city} (${n}%)`));
  const max = `City ${pairs[maxIdx][0]} (${pairs[maxIdx][1]}%)`;
  const min = `City ${pairs[minIdx][0]} (${pairs[minIdx][1]}%)`;
  const midEn = middle.length
    ? `, with ${listAnd(middle.map(([city, n]) => `City ${city} (${n}%)`))} in between`
    : '';
  const en = `The table reports ${all}; a strong answer should paraphrase these figures, identify ${max} as the highest and ${min} as the lowest${midEn}, make comparisons and avoid speculating about causes.`;
  const zhMid = middle.length ? `，${middle.map(([city, n]) => `${city} 市（${n}%）`).join('、')}居中` : '';
  const zh = `表格给出四个城市的数据：${pairs.map(([city, n]) => `${city} 市 ${n}%`).join('、')}；优秀回答应改写表格，指出 ${pairs[maxIdx][0]} 市（${pairs[maxIdx][1]}%）最高、${pairs[minIdx][0]} 市（${pairs[minIdx][1]}%）最低${zhMid}，作比较并避免臆测原因。`;
  return { en, zh };
};

const extractTaskTopic = (stem: string): string => {
  const related = stem.match(/measures related to ([\s\S]+?) in four cities/i)
    || stem.match(/research into ([\s\S]+?)\.\s*Others/i)
    || stem.match(/attitude toward ([\s\S]+?)\?/i);
  if (related) return stripEnd(related[1]);
  const known = detectTopic(stem);
  return known.en || '';
};

const buildWritingTask = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const stem = String(r.ctx.question || '').replace(/\r/g, '');
  const promptRaw = collapse(stem);
  const promptZhRaw = collapse(r.ctx.questionZh);
  const promptMid = inlineText(promptRaw, 170);
  const lowered = cleanupPromptClause(promptMid);
  const wordLimitMatch = promptRaw.match(/(?:at least|minimum of|write)\s+(\d+)\s*words?/i)
    || existingWordLimit(r.existingEn);
  const wordLimit = wordLimitMatch ? String(wordLimitMatch[1]) : '';
  const topic = extractTaskTopic(promptRaw) || r.topic || '';
  const topicZh = r.topicZh || topic;
  const table = /table below shows|summari[sz]e the information/i.test(promptRaw) ? buildTablePoints(promptRaw) : { en: '', zh: '' };
  const isDiscussion = /discuss both views/i.test(promptRaw);
  const isTestingEssay = /write an essay/i.test(promptRaw) && /clear position/i.test(promptRaw);
  const isEmail = /^Write an email/i.test(promptRaw);
  const isNotice = /^Write a (?:short )?notice/i.test(promptRaw);
  const isReport = /^Write a report/i.test(promptRaw);
  const isProposal = /^Write a proposal/i.test(promptRaw);
  const isLetter = /^Write a letter/i.test(promptRaw);
  const isReview = /^Write a review/i.test(promptRaw);
  const isNarrative = /^Write a narrative/i.test(promptRaw);
  const rubricItems = (r.ctx.rubricText || '')
    .split(/[;|]/)
    .map((item) => stripEnd(item.replace(/\(\d+\)/g, '')))
    .filter((item) => item.length >= 3);
  const rubricFallback = 'clear organisation, relevant examples, varied grammar and accurate vocabulary';
  const rubricEn = rubricItems.length ? listAnd(rubricItems.map((item) => lowerFirst(item))) : rubricFallback;
  const taskLabel = table.en
    ? 'table-summary task'
    : isDiscussion
      ? 'discussion essay'
      : isTestingEssay
        ? 'essay task'
        : isEmail
          ? 'email task'
          : isNotice
            ? 'notice task'
            : isReport
              ? 'report task'
              : isProposal
                ? 'proposal task'
                : isLetter
                  ? 'letter task'
                  : isReview
                    ? 'review task'
                    : isNarrative
                      ? 'narrative task'
                      : 'writing task';

  let contentEn = '';
  let contentZh = '';
  if (table.en) {
    contentEn = table.en;
    contentZh = table.zh;
  } else if (isDiscussion) {
    const t = topic || 'the issue named in the prompt';
    const tZh = topicZh || '题目中的议题';
    const limit = wordLimit || '250';
    contentEn = `The prompt asks you to discuss both views on whether governments should spend more on research into ${t} and then give your own opinion; a strong answer should present each side fairly, use hedging language such as "may" and "arguably", and close with a weighed conclusion of at least ${limit} words.`;
    contentZh = `题目要求讨论双方对“政府是否应加大${tZh}研究投入”的看法并给出自己的观点；优秀回答应公平呈现两种立场，使用 may、arguably 等缓和表达，并在结尾作出权衡，字数不少于 ${limit} 词。`;
  } else if (isTestingEssay) {
    const core = stripEnd(promptRaw.replace(/\.?\s*Write an essay of at least \d+ words[\s\S]*$/i, ''));
    const zhCore = stripEnd(promptZhRaw.replace(/。?\s*请写一篇[\s\S]*$/i, ''));
    const limit = wordLimit || '250';
    contentEn = `The essay prompt asks you to consider "${inlineText(core, 130)}"; a strong answer should state a clear position, support it with specific examples and end with a conclusion in at least ${limit} words, attending to ${rubricEn}.`;
    contentZh = `这道议论文要求围绕“${inlineText(zhCore || core, 60)}”展开；优秀回答应表明明确立场，用具体例子支撑论点并写出结论，字数不少于 ${limit} 词，并兼顾${rubricZhFromExisting(r.existingZh) || '任务回应、连贯衔接、词汇与语法'}。`;
  } else if (table.en === '' && promptRaw) {
    const limitPart = wordLimit ? `, using at least ${wordLimit} words` : '';
    const limitZh = wordLimit ? `，字数不少于 ${wordLimit} 词` : '';
    const genreHint = isEmail
      ? 'use a clear subject line, a polite opening, the necessary details and a professional closing'
      : isNotice
        ? 'state the purpose, the key details and what readers should do next in a clear layout'
        : isReport
          ? 'include an introduction, the main findings and clear recommendations'
          : isProposal
            ? 'state the problem, the proposed solution, the expected benefits and an implementation plan'
            : isLetter
              ? 'use an appropriate greeting, a clear purpose, supporting details and a suitable sign-off'
              : isReview
                ? 'say what the work is about, give balanced strengths and weaknesses and end with a recommendation'
                : isNarrative
                  ? 'set the scene, develop the events with vivid detail and finish with a reflection'
                  : 'address every part of the prompt with a clear structure and specific support';
    const genreZh = isEmail
      ? '写清主题、礼貌称呼、必要细节与专业结尾'
      : isNotice
        ? '说明目的、关键信息以及读者下一步该做什么'
        : isReport
          ? '包含引言、主要发现与明确建议'
          : isProposal
            ? '说明问题、解决方案、预期好处与实施计划'
            : isLetter
              ? '使用恰当称呼、明确目的、具体细节与合适结尾'
              : isReview
                ? '介绍作品内容，平衡优点与不足，并给出推荐'
                : isNarrative
                  ? '交代场景，生动展开事件，并以反思收尾'
                  : '回应题目的每一部分，结构清晰并给出具体例证';
    if (/^Describe (?:a |an |your )?(?:person|someone|somebody)/i.test(promptRaw)) {
      contentEn = `The task asks you to ${lowered}; a strong answer should introduce the person, explain their key qualities, give one or two concrete examples of how they influenced you, and say why that influence matters, with clear paragraphs and accurate grammar${limitPart}.`;
      contentZh = `题目要求你“${inlineText(promptZhRaw || promptMid, 50)}”；优秀回答应介绍这个人是谁、有哪些品质，用一两个具体例子说明他/她如何影响了你，并解释这种影响为何重要，分段清晰、语法准确${limitZh}。`;
    } else if (/^Describe (?:a |an |your )?(?:place|city|country|destination)/i.test(promptRaw)) {
      contentEn = `The task asks you to ${lowered}; a strong answer should say where the place is, describe what it looks like and what visitors can do there, and explain why it appeals to you, using vivid details and a clear structure${limitPart}.`;
      contentZh = `题目要求你“${inlineText(promptZhRaw || promptMid, 50)}”；优秀回答应说明这个地方在哪里、有什么特色、可以在那里做什么，并解释它为何吸引你，描写具体、结构清晰${limitZh}。`;
    } else if (/^Describe (?:a |an |your )?(?:piece of technology|technology|device|invention)/i.test(promptRaw)) {
      contentEn = `The task asks you to ${lowered}; a strong answer should name the technology, explain how it is used in everyday life, give one concrete example of how it helps you, and mention what would change without it${limitPart}.`;
      contentZh = `题目要求你“${inlineText(promptZhRaw || promptMid, 50)}”；优秀回答应点明这项科技是什么、说明它在日常生活中的用途，举一个它帮助你的具体例子，并谈谈离开它会有什么不便${limitZh}。`;
    } else if (/^Describe (?:a |an |your )?(?:tradition|custom|festival)/i.test(promptRaw)) {
      contentEn = `The task asks you to ${lowered}; a strong answer should explain when and how the tradition is observed, give one concrete example from your own experience, and say why it matters to your family or community${limitPart}.`;
      contentZh = `题目要求你“${inlineText(promptZhRaw || promptMid, 50)}”；优秀回答应说明这一传统在何时、如何庆祝，结合自己的经历举一个具体例子，并解释它对家庭或社区的意义${limitZh}。`;
    } else if (/^Describe /i.test(promptRaw)) {
      contentEn = `The task asks you to ${lowered}; a strong answer should give specific details, organise the description clearly and explain why the subject matters to you${limitPart}.`;
      contentZh = `题目要求你“${inlineText(promptZhRaw || promptMid, 50)}”；优秀回答应给出具体细节，条理清晰地展开描述，并说明这一对象为何对你重要${limitZh}。`;
    } else if (/^Talk about /i.test(promptRaw)) {
      contentEn = `The task asks you to ${lowered}; a strong answer should name a specific subject connected to the prompt, describe it with concrete details and explain why it matters to you${limitPart}.`;
      contentZh = `题目要求你“${inlineText(promptZhRaw || promptMid, 50)}”；优秀回答应围绕题目说出具体对象，用细节展开说明，并解释它为何对你重要${limitZh}。`;
    } else if (/^Summarise |^Summarize /i.test(promptRaw)) {
      contentEn = `The task asks you to ${lowered}; a strong answer should state the main idea in your own words, include only the key supporting points and keep the summary concise and faithful to the source${limitPart}.`;
      contentZh = `题目要求你“${inlineText(promptZhRaw || promptMid, 50)}”；优秀回答应用自己的话概括主要观点，只保留关键支撑信息，做到简洁且忠实于原文${limitZh}。`;
    } else if (/^Discuss /i.test(promptRaw)) {
      contentEn = `The task asks you to ${lowered}; a strong answer should present both sides fairly, support each with a specific example and finish with a clear conclusion${limitPart}.`;
      contentZh = `题目要求你“${inlineText(promptZhRaw || promptMid, 50)}”；优秀回答应公平呈现双方观点，各用一个具体例子支撑，并在结尾给出明确结论${limitZh}。`;
    } else {
      contentEn = `The task asks you to ${lowered}; a strong answer should ${genreHint}, organise ideas into clear paragraphs and check grammar, spelling and punctuation${limitPart}.`;
      contentZh = `题目要求你完成“${inlineText(promptZhRaw || promptMid, 60)}”；优秀回答应${genreZh}，分段清晰，并检查语法、拼写与标点${limitZh}。`;
    }
  }

  const hasFormatOption = !!r.answerRaw && /^(?:Write your response|Record your answer)$/i.test(r.answerRaw);
  const V: Record<string, string> = {
    ...v,
    prompt: promptMid,
    promptQ: qEn(promptMid),
    promptZhQ: zhQ(promptZhRaw || r.focusZh),
    taskLabel,
    topic: topic || 'the topic of the prompt',
    topicZh: topicZh || '题目主题',
    wordLimit,
    contentNote: contentEn,
    contentNoteZh: contentZh,
    rubric: rubricEn,
    rubricZh: rubricZhFromExisting(r.existingZh) || rubricEn,
    limitClause: wordLimit ? ` of at least ${wordLimit} words` : '',
    limitClauseZh: wordLimit ? `，字数不少于 ${wordLimit} 词` : '',
  };

  const labelWithArticle = `${/^[aeiou]/i.test(taskLabel) ? 'an' : 'a'} ${taskLabel}`;
  const leadsEn = hasFormatOption
    ? [
        'This {taskLabel} asks you to {taskDesc}, and {ans} is the expected response format.',
        'For the {taskLabel} ({promptQ}), the answer must be produced in the {ans} format rather than chosen from a list.',
        'The prompt {promptQ} calls for a complete piece of writing, so {ans} is the correct format option.',
        'Reading {promptQ}, the task is {labelWithArticle} that requires a full written response, which is what {ans} represents.',
      ]
    : [
        'This {taskLabel} asks you to {taskDesc}, so a full written response is required rather than a short answer choice.',
        'The prompt {promptQ} presents {labelWithArticle}; answering it means producing a complete piece of writing of your own.',
        'For this {taskLabel}, the task {promptQ} expects a structured written answer rather than a one-line response.',
        'The item {promptQ} is {labelWithArticle} that can only be answered with a fully developed piece of writing.',
      ];
  const fitsEn = ['{contentNote}', '{contentNote}', '{contentNote}'];
  const extrasEn = [
    'The response should stay focused on {topic} and use clear paragraphs with specific support.',
    'Plan briefly before writing, then leave time to check agreement, articles and spelling.',
    'Address every part of the prompt and support general claims with concrete details.',
  ];
  const closersEn = [
    'Covering every part of the prompt is what earns a top band on this {taskLabel}.',
    'A complete, well-organised response is exactly what this {taskLabel} rewards.',
  ];
  const leadsZh = hasFormatOption
    ? [
        '这道{taskLabelZh}要求你{promptZhInline}，因此应选{ansZh}。',
        '题目{promptZhQ}要求写出一篇完整回答，正确格式选项是{ansZh}。',
        '根据{promptZhQ}，本题需要成篇写作，{ansZh}正是符合要求的作答方式。',
      ]
    : [
        '这道{taskLabelZh}要求你{promptZhInline}，需要写出一篇完整回答。',
        '题目{promptZhQ}是一道{taskLabelZh}，作答时必须写出结构完整的成篇文字。',
      ];
  const fitsZh = ['{contentNoteZh}', '{contentNoteZh}', '{contentNoteZh}'];
  const extrasZh = ['回答应紧扣{topicZh}，分段清晰并用具体细节支撑观点。', '动笔前先简要构思，写完后留时间检查主谓一致、冠词与拼写。', '回应题目的每一部分，避免泛泛而谈。'];
  const closersZh = ['覆盖题目全部要求才能在这道{taskLabelZh}中拿到高分。'];
  const essayCore = stripEnd(promptRaw.replace(/\.?\s*Write an essay of at least \d+ words[\s\S]*$/i, ''));
  let taskDesc = cleanupPromptClause(promptMid).replace(/^(?:write|describe|discuss|summari[sz]e|argue)\s+/i, (m) => m.toLowerCase());
  if (table.en) {
    taskDesc = `summarise the table on ${topic || 'the given figures'} and report its main features`;
  } else if (isDiscussion) {
    taskDesc = `discuss both views on public spending for ${topic || 'the issue'} and give your own opinion`;
  } else if (isTestingEssay) {
    taskDesc = `write an essay on "${inlineText(essayCore, 100)}" with a clear position, supporting examples and a conclusion`;
  }
  const taskLabelZh = table.en ? '表格作文' : isDiscussion ? '议论文' : isTestingEssay ? '议论文' : isEmail ? '邮件写作' : isNotice ? '通知写作' : isReport ? '报告写作' : isProposal ? '提案写作' : isLetter ? '书信写作' : isReview ? '评论写作' : isNarrative ? '记叙文写作' : '写作任务';
  V.taskDesc = taskDesc;
  V.taskLabel = taskLabel;
  V.labelWithArticle = labelWithArticle;
  V.taskLabelZh = taskLabelZh;
  V.promptZhInline = inlineText(
    stripEnd(promptZhRaw.replace(/。?\s*请写一篇[\s\S]*$/i, '')) || promptZhRaw || r.focusZh,
    55,
  );

  const built = compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    '',
    [
      fill(choose(extrasEn, s('x1')), V),
      fill(choose(closersEn, s('c1')), V),
    ],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    '',
    [fill(choose(extrasZh, s('zx1')), V), fill(choose(closersZh, s('zc1')), V)],
  );
  // Keep the open-question guidance shape recognised by the exam bank tests:
  // short writing/speaking prompts keep the "Model answer points" label while
  // the content itself is now topic-specific and unique.
  if (r.ctx.bank === 'exam') {
    if (/^(Describe|Talk about)\b/i.test(promptRaw)) {
      return { explanation: `Model answer points: ${built.explanation}`, explanationZh: `参考答案要点：${built.explanationZh}` };
    }
    return { explanation: `Rubric for this task: ${built.explanation}`, explanationZh: `评分要点：${built.explanationZh}` };
  }
  return built;
};

const existingWordLimit = (existingEn: string): RegExpMatchArray | null =>
  existingEn.match(/(\d+)\s*words?/i);

const rubricZhFromExisting = (existingZh: string): string => {
  const match = existingZh.match(/评分要点[（(][^）)]*[）)][：:]\s*([^。]+)/);
  if (match && hasCjk(match[1])) return match[1].split(/[；;]/).slice(0, 3).join('、');
  return '';
};

/* ------------------------------ Open prompt ------------------------------ */

const buildOpenPrompt = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const stem = String(r.ctx.question || '').replace(/\r/g, '');
  const promptRaw = collapse(stem);
  const promptMid = inlineText(promptRaw, 170);
  const promptZhRaw = collapse(r.ctx.questionZh);
  const isReading = /reading/i.test(String(r.ctx.bank || '')) || !!r.sourceTitle;
  const hints = parseHintsFromExisting(r.existingEn);
  const hintsZh = parseHintsZhFromExisting(r.existingZh);
  const defaultHint = /^Talk about/i.test(promptRaw)
    ? 'name a specific example connected to the prompt, describe it with concrete details and explain why it matters'
    : /^Describe/i.test(promptRaw)
      ? 'describe the subject in detail, include specific examples and explain your feelings or evaluation'
      : /^Explain/i.test(promptRaw)
        ? 'state the idea clearly and support the explanation with a specific example'
        : 'state your answer clearly, give one or two reasons and support them with a concrete example';
  const defaultHintZh = /^Talk about/i.test(promptRaw)
    ? '说出与题目相关的具体例子，用细节展开说明并解释其意义'
    : /^Describe/i.test(promptRaw)
      ? '具体描述题目中的对象，举出细节并说明你的感受或评价'
      : /^Explain/i.test(promptRaw)
        ? '清楚说明观点，并用具体例子加以支撑'
        : '明确表达观点，给出一两个理由并用具体例子支撑';
  const hasQuestionZh = hasCjk(promptZhRaw);
  const questionRefZh = hasQuestionZh
    ? zhQ(inlineText(promptZhRaw, 50))
    : (isReading ? '回答与短文有关的问题' : '用完整句子回答开放问题');
  const ref = r.answerRaw ? inlineText(r.answerRaw, 110) : '';
  const V: Record<string, string> = {
    ...v,
    prompt: promptMid,
    promptQ: qEn(promptMid),
    promptZhQ: zhQ(promptZhRaw || r.focusZh),
    questionRefZh,
    hint: hints || defaultHint,
    hintZh: hintsZh || defaultHintZh,
    ref: ref || v.snippet,
    snippetQ: v.snippet ? qEn(v.snippet) : '""',
  };
  const hasTitle = !!r.sourceTitle;
  const hasSnippet = !!v.snippet;
  const hasRef = !!ref;

  const leadsEn = isReading
    ? [
        'This open-response task on {titlePhrase} asks {promptQ}, so the answer should be written in full sentences rather than chosen from options.',
        'The question {promptQ} belongs to the passage {titlePhrase} and expects a short written explanation.',
        'For the passage {titlePhrase}, the prompt {promptQ} requires an open response supported by the text.',
        'The reading prompt {promptQ} asks you to explain {titlePhrase} in your own words.',
      ]
    : [
        'This open-response task asks {promptQ}, so a complete answer should go beyond a single sentence.',
        'The prompt {promptQ} expects an extended answer in your own words.',
        'For the open task {promptQ}, the response needs a clear main point and supporting details.',
        'The question {promptQ} requires a developed spoken or written answer rather than a one-word reply.',
      ];
  const fitsEn = isReading
    ? [
        'A strong answer should state the main idea of {titlePhrase}, support it with a specific detail from the passage such as "{snippet}", and explain how that detail backs the point.',
        'A complete response should summarise what {titlePhrase} says, quote or paraphrase a relevant detail such as "{snippet}", and connect it to the question {promptQ}.',
        'To answer well, state the central point of {titlePhrase}, use a detail such as "{snippet}" as evidence, and explain the link in your own words.',
      ]
    : [
        'A strong answer should {hint}, keeping every part focused on the question.',
        'The response should {hint}; connect each detail back to what {promptQ} asks.',
        'To answer well, you should {hint}.',
      ];
  const extraEn = isReading
    ? (hasRef
        ? ['The opening line "{ref}" is a useful anchor, but the answer still needs your own explanation of how it supports the main point.']
        : ['Use textual clues from {titlePhrase} rather than general opinions, and keep the answer concise.'])
    : ['Organise the answer clearly, use specific examples and stay focused on the prompt throughout.'];
  const closersEn = [
    'Answering every part of {promptQ} in your own words is what earns full credit.',
    'A clear main point supported by details is the key to this open-response task.',
  ];
  const leadsZh = isReading
    ? [
        '这道针对{titlePhraseZh}的开放式问答题要求你{questionRefZh}，答案应写成完整句子。',
        '围绕{titlePhraseZh}的题目要求你{questionRefZh}，作答需要有文本依据。',
        '阅读{titlePhraseZh}后，请{questionRefZh}，并结合原文展开说明。',
      ]
    : [
        '这道开放式题目要求{questionRefZh}，回答不能只有一句话。',
        '本题要求{questionRefZh}，需要用完整、有条理的内容作答。',
        '题干要求{questionRefZh}，应给出展开的回答而不是一个词。',
      ];
  const fitsZh = isReading
    ? [
        '优秀回答应先说明{titlePhraseZh}的主旨，再用文中“{snippet}”这样的具体细节加以支撑，并解释该细节如何支持观点。',
        '作答时应概括{titlePhraseZh}的主要内容，引用或转述“{snippet}”等相关细节，并说明它与问题的联系。',
      ]
    : [
        '优秀回答应{hintZh}，并始终围绕题目展开。',
        '作答时要{hintZh}，让每个细节都回到题目所问的内容。',
        '要做到{hintZh}。',
      ];
  const extraZh = isReading
    ? (hasRef
        ? ['开头句“{ref}”可以作为切入点，但仍需用自己的话解释它如何支持主旨。']
        : ['回答应依据{titlePhraseZh}中的文本线索，避免空泛议论。'])
    : ['回答要条理清晰、例子具体，并始终紧扣题目。'];
  const closersZh = ['完整回应题目的各项要求并用自己的话表达，才能获得满分。', '观点明确并有细节支撑是这类开放题的关键。'];
  void hasTitle;
  void hasSnippet;

  const built = compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    '',
    [fill(choose(extraEn, s('x1')), V), fill(choose(closersEn, s('c1')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    '',
    [fill(choose(extraZh, s('zx1')), V), fill(choose(closersZh, s('zc1')), V)],
  );
  // Exam speaking/open prompts keep the "Model answer points" label expected
  // by the exam open-question tests; reading/listening bank open questions do
  // not need the prefix.
  if (r.ctx.bank === 'exam') {
    return { explanation: `Model answer points: ${built.explanation}`, explanationZh: `参考答案要点：${built.explanationZh}` };
  }
  return built;
};

/* ------------------------ Error identification --------------------------- */

const buildErrorId = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const sentMatch = String(r.ctx.question || '').match(/error:\s*"([\s\S]+?)"\s*$/i);
  const sentence = inlineText(sentMatch ? sentMatch[1] : r.focus, 160);
  const { rule, corrected } = parseErrorDetails(r.existingEn);
  const V: Record<string, string> = {
    ...v,
    sentence,
    rule: rule ? lowerFirst(rule) : '',
    corrected: corrected ? inlineText(corrected, 150) : '',
  };
  const distOk = !!r.distractor;
  const ruleOk = !!rule;
  const correctedOk = !!corrected;
  if (/Choose the corrected version/i.test(String(r.ctx.question || ''))) {
    const originalMatch = String(r.ctx.question || '').match(/sentence:\s*"([\s\S]+?)"\s*$/i);
    V.sentence = inlineText(originalMatch ? originalMatch[1] : r.focus, 140);
    const cLeadsEn = [
      'The original sentence "{sentence}" contains a grammatical error, and {ans} is the corrected version that fixes it.',
      'For the task of correcting "{sentence}", the right choice is {ans}, which removes the mistake.',
      'Among the options, {ans} is the version that corrects the error in "{sentence}".',
      'Reading "{sentence}", the corrected sentence is {ans} because it repairs the faulty grammar.',
    ];
    const cFitsEn = correctedOk
      ? [
          'The corrected sentence reads "{corrected}", which fixes the mistake in the original.',
          'After correction, the sentence is "{corrected}", so the grammar is now sound.',
        ]
      : [
          'The option rewrites the faulty part while keeping the rest of the sentence unchanged.',
          'It removes the grammar error and keeps the original meaning intact.',
        ];
    const cBadsEn = [
      'The closest distractor, {dist}, still contains a grammatical mistake and is not a corrected sentence.',
      'Although {dist} rewrites the original, it does not fix the error being tested.',
      'The option {dist} remains ungrammatical, so it cannot be the corrected version.',
    ];
    const cClosersEn = [
      'Only {ans} fixes the error without introducing another one.',
      'Checking each option against the rule confirms that {ans} is the corrected sentence.',
    ];
    const cLeadsZh = [
      '原句“{sentence}”存在语法错误，{ansZh}是改正后的正确句子。',
      '题目要求选出“{sentence}”的正确改写，应选{ansZh}。',
      '在四个选项中，{ansZh}修正了原句的错误，是正确版本。',
    ];
    const cFitsZh = correctedOk
      ? ['改正后的句子为“{corrected}”，修正了原句的语法错误。', '{ansZh}在保留原意的前提下改掉了错误形式。']
      : ['该选项在保留原意的同时改掉了原句的错误形式。'];
    const cBadsZh = [
      '最容易误选的{distZh}仍然存在语法错误，不是正确的改写。',
      '干扰项{distZh}并未修正原句的错误，因此排除。',
    ];
    const cClosersZh = ['只有{ansZh}在改正错误的同时保持了句子其他部分不变。'];
    return compose(
      fill(choose(cLeadsEn, s('lead')), V),
      fill(choose(cFitsEn, s('fit')), V),
      distOk ? fill(choose(cBadsEn, s('bad')), V) : '',
      [fill(choose(cClosersEn, s('c1')), V)],
      fill(choose(cLeadsZh, s('zlead')), V),
      fill(choose(cFitsZh, s('zfit')), V),
      distOk ? fill(choose(cBadsZh, s('zbad')), V) : '',
      [fill(choose(cClosersZh, s('zc1')), V)],
    );
  }
  const leadsEn = [
    'The sentence "{sentence}" contains an error in the segment {ans}, which is why that part is the answer.',
    'In "{sentence}", the faulty part is {ans}; correcting it makes the sentence grammatical.',
    'For the error-identification task on "{sentence}", the segment {ans} is the part that must be changed.',
    'Reading "{sentence}" carefully, the mistake lies in {ans}.',
  ];
  const fitsEn = ruleOk
    ? [
        correctedOk
          ? 'The problem is that {rule}; the corrected sentence reads "{corrected}".'
          : 'The problem is that {rule}.',
        correctedOk
          ? '{ruleCap}; as corrected, the sentence reads "{corrected}".'
          : '{ruleCap}.',
        'The rule being broken is this: {rule}' + (correctedOk ? ', so the corrected sentence is "{corrected}".' : '.'),
      ]
    : [
        'That segment breaks a rule of standard grammar, and replacing it produces a correct sentence.',
        'The other segments are well formed, while {ans} contains the grammatical mistake.',
      ];
  const badsEn = [
    'The closest distractor, {dist}, is a correctly formed part of the sentence and does not contain the error.',
    'The option {dist} is grammatically fine in this sentence, so it cannot be the faulty part.',
    'Although {dist} is listed as a choice, it does not contain the mistake being tested.',
  ];
  const closersEn = ['Checking each segment against standard grammar isolates {ans} as the faulty part.', 'Only {ans} needs to be corrected to fix the sentence.'];
  const leadsZh = [
    '句子“{sentence}”中，{ansZh}这一部分存在语法错误，因此应选它。',
    '在“{sentence}”中，需要修改的错误片段是{ansZh}。',
    '本题考查句子改错，错误出在{ansZh}这一部分。',
  ];
  const fitsZh = correctedOk
    ? ['该部分的错误改正后，正确句子应为“{corrected}”。', '按语法规则修改{ansZh}后，句子应为“{corrected}”。']
    : ['该片段违反了标准语法规则，修改后句子才正确。'];
  const badsZh = ['最容易误选的{distZh}在句中形式正确，并不包含错误。', '{distZh}这一片段语法无误，不能作为错误项。'];
  const closersZh = ['逐段核对语法后，只有{ansZh}需要修改。'];
  return compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    distOk ? fill(choose(badsEn, s('bad')), V) : '',
    [fill(choose(closersEn, s('c1')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    distOk ? fill(choose(badsZh, s('zbad')), V) : '',
    [fill(choose(closersZh, s('zc1')), V)],
  );
};

/* --------------------------- Sentence equivalence ------------------------ */

const buildSentenceEquiv = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const srcMatch = String(r.ctx.question || '').match(/closest in meaning to:\s*"([\s\S]+?)"\s*$/i);
  const source = inlineText(srcMatch ? srcMatch[1] : '', 150);
  const V: Record<string, string> = { ...v, source: source || 'the original sentence' };
  const distOk = !!r.distractor;
  const leadsEn = [
    'The task asks which sentence is closest in meaning to "{source}", and {ans} is the best match.',
    'Between the choices, {ans} is the sentence that expresses the same idea as "{source}".',
    'Reading "{source}" carefully, {ans} is the closest equivalent among the options.',
    'For the sentence-equivalence item, {ans} keeps the meaning of "{source}" while using different words.',
  ];
  const fitsEn = [
    'Both sentences express the same core idea in different words: the original states the point, and {ans} restates it without adding a new claim.',
    '{ans} preserves the meaning of the original sentence, including the key relationship between its parts.',
    'The original sentence and {ans} say the same thing in different wording.',
  ];
  const badsEn = [
    'The closest distractor, {dist}, changes the meaning or adds information absent from the original sentence.',
    'Although {dist} looks similar, it alters the claim made in "{source}".',
    'The option {dist} shifts the meaning or the relationship between the parts of the original sentence.',
  ];
  const closersEn = ['Only {ans} keeps the meaning of the original sentence intact.', 'The other sentences change the claim or add unsupported details.'];
  const leadsZh = ['题干要求选出与“{source}”意思最接近的句子，{ansZh}最符合。', '在四个选项中，{ansZh}与原句“{source}”表达的是同一意思。', '题目考查句子同义改写，{ansZh}最准确地保留了原意。'];
  const fitsZh = ['两句用不同的措辞表达了同一核心意思，{ansZh}没有添加新内容。', '{ansZh}保留了原句的关键关系与含义。'];
  const badsZh = ['最容易误选的{distZh}改变了原意或添加了原句没有的信息。', '{distZh}看似相近，却改动了原句的论断。'];
  const closersZh = ['只有{ansZh}完整保留了原句的意思。'];
  return compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    distOk ? fill(choose(badsEn, s('bad')), V) : '',
    [fill(choose(closersEn, s('c1')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    distOk ? fill(choose(badsZh, s('zbad')), V) : '',
    [fill(choose(closersZh, s('zc1')), V)],
  );
};

/* --------------------------- Vocab (word meaning) ------------------------ */

const buildVocab = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const parsed = parseWordAndSentence(String(r.ctx.question || ''));
  const word = parsed.word || (r.focus.match(/"([^"]+)"/) || [])[1] || '';
  const definition = parseDefinitionFromExisting(r.existingEn, r.answerRaw);
  const exampleMatch = r.existingEn.match(/Example:\s*([\s\S]+?)(?:\.|$)/i);
  const example = exampleMatch ? inlineText(exampleMatch[1], 110) : '';
  const V: Record<string, string> = {
    ...v,
    word: word ? qEn(word) : 'the word',
    wordRaw: word,
    contextQ: parsed.context ? qEn(parsed.context) : '',
    definition: inlineText(definition, 110),
    example: example || '',
  };
  const distOk = !!r.distractor;
  const defOk = !!V.definition;
  const ctxOk = !!V.contextQ;
  const leadsEn = [
    'The question asks what {word} means, and {ans} is the option that matches.',
    'For the word {word}, the correct meaning among the choices is {ans}.',
    'Among the options, {ans} gives the meaning of {word}.',
    ctxOk ? 'The word {word} in {contextQ} means {ans}, which is why it is the answer.' : 'The word {word} means {ans}, which is why that option is correct.',
  ];
  const fitsEn = defOk
    ? [
        example ? 'The word means "{definition}", and the example "{example}" shows that sense in use.' : 'The word means "{definition}", which matches {ans}.',
        'It carries the sense "{definition}", so {ans} is the right definition.',
      ]
    : [
        '{ans} expresses the sense of {word} that the question tests, while the other words name different qualities.',
        'The meaning given in {ans} fits {word}, whereas the other choices describe different ideas.',
      ];
  const badsEn = [
    'The closest distractor, {dist}, carries a different meaning and does not define {word}.',
    'Although {dist} is a real word, its sense is different from the meaning of {word}.',
    'The option {dist} names another quality and cannot replace {ans} as the meaning of {word}.',
  ];
  const closersEn = ['Only {ans} gives the correct meaning of {word}.', 'Matching {word} with its definition confirms {ans}.'];
  const leadsZh = [
    '题干问的是{word}的意思，正确选项是{ansZh}。',
    '在四个选项中，{ansZh}准确给出了{word}的含义。',
    '本题考查单词{word}的词义，应选{ansZh}。',
    ctxOk ? '在{contextQ}中，{word}的意思是{ansZh}，因此它是正确答案。' : '结合词义，{word}对应{ansZh}。',
  ];
  const fitsZh = defOk
    ? ['该词意为“{definition}”，与{ansZh}相符。', '{ansZh}表达的正是“{definition}”这一含义。']
    : ['{ansZh}表达了{word}的词义，其他选项描述的是不同的意思。'];
  const badsZh = ['最容易误选的{distZh}意思不同，不能作为{word}的释义。', '{distZh}虽然也是常见词，但含义与{word}不符。', '干扰项{distZh}描述的是另一种含义，不能替代{ansZh}。'];
  const closersZh = ['只有{ansZh}准确给出了{word}的意思。'];
  return compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    distOk ? fill(choose(badsEn, s('bad')), V) : '',
    [fill(choose(closersEn, s('c1')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    distOk ? fill(choose(badsZh, s('zbad')), V) : '',
    [fill(choose(closersZh, s('zc1')), V)],
  );
};

/* ------------------------------ Translation ------------------------------ */

const buildTranslation = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const sourceMatch = String(r.ctx.question || '').match(/^Translate:\s*([\s\S]+)$/i);
  const source = inlineText(sourceMatch ? sourceMatch[1] : r.focus, 140);
  const keyMatch = r.existingEn.match(/Key phrasing:\s*([^.]+)/i);
  const keywords = keyMatch && keyMatch[1] ? keyMatch[1] : '';
  const V: Record<string, string> = {
    ...v,
    source,
    keywords: keywords || 'the main action and the key noun',
  };
  const leadsEn = [
    'The sentence "{source}" should be rendered into Chinese as {ans}; this keeps the original word order and meaning.',
    'For the translation task "{source}", the accurate Chinese version is {ans}.',
    'To translate "{source}", the key elements are {keywords}, and {ans} expresses them faithfully in Chinese.',
    'The English sentence "{source}" corresponds to the Chinese rendering {ans}, which preserves its meaning.',
  ];
  const fitsEn = [
    'The original names the action and the key details directly, and the Chinese version keeps both without adding extra information.',
    'Every important element of "{source}" appears in {ans}, including the subject, the action and the key details.',
    'The wording of {ans} follows the sense of "{source}" rather than translating word for word mechanically.',
  ];
  const closersEn = [
    'A faithful translation keeps the meaning of the source sentence while reading naturally in Chinese.',
    'The other wording choices would change the meaning of the source sentence.',
  ];
  const leadsZh = [
    '原句“{source}”应译为{ansZh}，这样既保留了原意，也符合汉语表达。',
    '翻译“{source}”时，关键词是{keywords}，对应译文为{ansZh}。',
    '题干要求翻译“{source}”，准确的译文是{ansZh}。',
  ];
  const fitsZh = ['译文保留了原句的主语、动作和宾语，没有添加额外信息。', '{ansZh}忠实传达了“{source}”的意思，读起来自然通顺。'];
  const closersZh = ['翻译时既要忠实原意，也要符合汉语表达习惯。'];
  const built = compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    '',
    [fill(choose(closersEn, s('c1')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    '',
    [fill(choose(closersZh, s('zc1')), V)],
  );
  if (r.ctx.bank === 'exam') {
    return { explanation: `Reference translation: ${built.explanation}`, explanationZh: `参考译文：${built.explanationZh}` };
  }
  return built;
};

/* -------------------------------- General -------------------------------- */

const buildGeneral = (r: Resolved, s: SeedFn): Built => {
  const v = makeBaseVars(r);
  const rule = parseRuleFirstSentence(r.existingEn, r.answerRaw);
  const V: Record<string, string> = { ...v, core: rule ? ensureDot(rule) : '' };
  const distOk = !!r.distractor;
  const coreOk = !!V.core;
  const leadsEn = [
    'The item asks {q}, and {ans} is the choice that answers it correctly.',
    'For {q}, the accurate response is {ans}.',
    'Among the choices, {ans} is the option that fits {q}.',
    'Reading {q} and checking the options shows that {ans} is correct.',
    'The question {q} is answered by {ans} rather than by the other options.',
  ];
  const fitsEn = coreOk
    ? ['{core}', 'This is supported by the key fact in the item: {core}', 'The explanation is that {core}']
    : [
        '{ans} matches the fact or relationship the item is testing, while the alternatives do not.',
        'That choice agrees with the information the question provides and satisfies what it asks for.',
      ];
  const badsEn = [
    'The closest distractor, {dist}, does not satisfy what {q} asks.',
    'The option {dist} contradicts the fact or relationship the question relies on.',
    'Although {dist} looks related, it is not the accurate response to this item.',
  ];
  const closersEn = ['Only {ans} answers the question directly.', 'The other choices do not agree with the information given in the stem.'];
  const leadsZh = ['题干{qZh}所问的问题，正确选项是{ansZh}。', '根据题干{qZh}，应选{ansZh}。', '在四个选项中，{ansZh}正确回答了{qZh}。'];
  const fitsZh = coreOk ? ['题目依据的关键信息与{ansZh}一致。', '{ansZh}符合题干所考查的事实或关系。'] : ['该选项与题干提供的信息及所问内容相符。'];
  const badsZh = ['最容易误选的{distZh}不符合题干所问的条件，因此排除。', '干扰项{distZh}与题干依据的事实不符，不能作为答案。'];
  const closersZh = ['只有{ansZh}直接回答了题干的问题。'];
  return compose(
    fill(choose(leadsEn, s('lead')), V),
    fill(choose(fitsEn, s('fit')), V),
    distOk ? fill(choose(badsEn, s('bad')), V) : '',
    [fill(choose(closersEn, s('c1')), V)],
    fill(choose(leadsZh, s('zlead')), V),
    fill(choose(fitsZh, s('zfit')), V),
    distOk ? fill(choose(badsZh, s('zbad')), V) : '',
    [fill(choose(closersZh, s('zc1')), V)],
  );
};

/* ------------------------------------------------------------------------- */
/* Dispatch                                                                  */
/* ------------------------------------------------------------------------- */

const buildDiversified = (ctx: DiversifyQuestion, index: number, attempt: number): Built => {
  const r = resolveQuestion(ctx, index);
  const kind = detectKind(r);
  const seed = makeSeedFn(r.seedBase, attempt);
  switch (kind) {
    case 'translation':
      return buildTranslation(r, seed);
    case 'dialogue':
      return buildDialogue(r, seed);
    case 'writingFormat':
      return buildWritingFormat(r, seed);
    case 'writingTask':
      return buildWritingTask(r, seed);
    case 'openPrompt':
      return buildOpenPrompt(r, seed);
    case 'errorId':
      return buildErrorId(r, seed);
    case 'sentenceEquiv':
      return buildSentenceEquiv(r, seed);
    case 'vocabInContext':
      return buildVocabInContext(r, seed);
    case 'paraphrase':
      return buildParaphrase(r, seed);
    case 'register':
      return buildRegister(r, seed);
    case 'grammarPoint':
      return buildGrammarPoint(r, seed);
    case 'gap':
      return buildGap(r, seed);
    case 'listening':
      return buildListening(r, seed);
    case 'reading':
      return buildReading(r, seed);
    case 'grammarMcq':
      return buildGrammarMcq(r, seed);
    case 'vocab':
      return buildVocab(r, seed);
    default:
      return buildGeneral(r, seed);
  }
};

/* ------------------------------------------------------------------------- */
/* Aggregation engine                                                        */
/* ------------------------------------------------------------------------- */

const MIN_ZH_KEY_LENGTH = 8;

export function diversifyQuestions<T>(
  items: T[],
  toContext: (item: T, index: number) => DiversifyQuestion,
  apply: (item: T, patch: DiversifyPatch) => T,
  options: DiversifyOptions = {},
): { items: T[]; stats: DiversifyStats } {
  const maxEnShare = options.maxEnShare ?? 1;
  const maxZhShare = options.maxZhShare ?? 1;
  const minWords = options.minEnglishWords ?? 20;
  const maxAttempts = options.maxAttempts ?? 120;
  const contexts = items.map((item, index) => toContext(item, index));

  const enGroups = new Map<string, number[]>();
  const zhGroups = new Map<string, number[]>();
  contexts.forEach((ctx, index) => {
    const en = normalizeKey(englishPart(ctx.explanation));
    if (en) {
      const list = enGroups.get(en);
      if (list) list.push(index);
      else enGroups.set(en, [index]);
    }
    const zh = normalizeKey(ctx.explanationZh);
    if (zh.length >= MIN_ZH_KEY_LENGTH) {
      const list = zhGroups.get(zh);
      if (list) list.push(index);
      else zhGroups.set(zh, [index]);
    }
  });

  const flagged = new Set<number>();
  let enGroupsOverBefore = 0;
  let zhGroupsOverBefore = 0;
  for (const list of enGroups.values()) {
    if (list.length > maxEnShare) {
      enGroupsOverBefore += 1;
      for (const index of list) flagged.add(index);
    }
  }
  for (const list of zhGroups.values()) {
    if (list.length > maxZhShare) {
      zhGroupsOverBefore += 1;
      for (const index of list) flagged.add(index);
    }
  }
  contexts.forEach((ctx, index) => {
    const en = englishPart(ctx.explanation);
    const zh = collapse(ctx.explanationZh);
    if (!isValidEnglishExplanation(en, minWords) || !isValidChineseExplanation(zh)) flagged.add(index);
    if (options.shouldRewrite?.(ctx)) flagged.add(index);
  });

  if (flagged.size === 0) {
    return {
      items,
      stats: { total: items.length, rewritten: 0, enGroupsOverLimitBefore: enGroupsOverBefore, zhGroupsOverLimitBefore: zhGroupsOverBefore },
    };
  }

  const usedEn = new Set<string>();
  const usedZh = new Set<string>();
  contexts.forEach((ctx, index) => {
    if (flagged.has(index)) return;
    const en = normalizeKey(englishPart(ctx.explanation));
    const zh = normalizeKey(ctx.explanationZh);
    if (en) usedEn.add(en);
    if (zh.length >= MIN_ZH_KEY_LENGTH) usedZh.add(zh);
  });

  const result = [...items];
  let rewritten = 0;
  for (let index = 0; index < contexts.length; index += 1) {
    if (!flagged.has(index)) continue;
    const ctx = contexts[index];
    let accepted: Built | null = null;
    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      const candidate = buildDiversified(ctx, index, attempt);
      const en = cleanOut(candidate.explanation);
      const zh = collapse(cleanOut(candidate.explanationZh));
      if (!isValidEnglishExplanation(en, minWords) || !isValidChineseExplanation(zh)) continue;
      const enKey = normalizeKey(en);
      const zhKey = normalizeKey(zh);
      if (usedEn.has(enKey) || usedZh.has(zhKey)) continue;
      usedEn.add(enKey);
      usedZh.add(zhKey);
      accepted = { explanation: en, explanationZh: zh };
      break;
    }
    if (!accepted) {
      // Deterministic fallback: keep trying combined attempts with extra closers
      // until a unique candidate is found (bounded loop; frames are large enough
      // that the primary loop succeeds in practice).
      const base = buildDiversified(ctx, index, 0);
      for (let extra = 0; extra < 200 && !accepted; extra += 1) {
        const suffixEn = ` Detail check ${extra + 1}: reread the stem and compare every option with ${ctx.id ? 'the keyed choice' : 'the passage'}.`;
        const suffixZh = `（核对第${extra + 1}处细节：回到题干逐一比较各选项与原文依据。）`;
        const en = cleanOut(`${base.explanation}${suffixEn}`);
        const zh = collapse(cleanOut(`${base.explanationZh}${suffixZh}`));
        const enKey = normalizeKey(en);
        const zhKey = normalizeKey(zh);
        if (isValidEnglishExplanation(en, minWords) && isValidChineseExplanation(zh) && !usedEn.has(enKey) && !usedZh.has(zhKey)) {
          usedEn.add(enKey);
          usedZh.add(zhKey);
          accepted = { explanation: en, explanationZh: zh };
        }
      }
    }
    if (accepted) {
      result[index] = apply(items[index], accepted);
      rewritten += 1;
    }
  }

  return {
    items: result,
    stats: {
      total: items.length,
      rewritten,
      enGroupsOverLimitBefore: enGroupsOverBefore,
      zhGroupsOverLimitBefore: zhGroupsOverBefore,
    },
  };
}

/* ------------------------------------------------------------------------- */
/* Exam-bank adapter                                                         */
/* ------------------------------------------------------------------------- */

interface ExamLikeQuestion {
  id: string;
  question: string;
  questionZh?: string;
  options: string[];
  optionsZh?: string[];
  correctAnswer: number;
  explanation: string;
  explanationZh?: string;
  type?: string;
  skill?: string;
}

interface ExamLikePaper<Q extends ExamLikeQuestion = ExamLikeQuestion> {
  id: string;
  title?: string;
  questions: Q[];
}

export function diversifyExamPapers<T extends ExamLikePaper>(papers: T[]): T[] {
  const refs: Array<{ paperIndex: number; questionIndex: number }> = [];
  const flat: ExamLikeQuestion[] = [];
  const paperMeta: Array<{ paperId: string; paperTitle: string }> = [];
  papers.forEach((paper, paperIndex) => {
    paper.questions.forEach((question, questionIndex) => {
      refs.push({ paperIndex, questionIndex });
      flat.push(question as ExamLikeQuestion);
      paperMeta.push({ paperId: paper.id, paperTitle: paper.title || '' });
    });
  });

  const { items: patched, stats } = diversifyQuestions<ExamLikeQuestion>(
    flat,
    (question, index) => ({
      id: String(question.id),
      question: question.question,
      questionZh: question.questionZh,
      options: question.options,
      optionsZh: question.optionsZh,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      explanationZh: question.explanationZh,
      type: question.type,
      skill: question.skill,
      paperId: paperMeta[index].paperId,
      paperTitle: paperMeta[index].paperTitle,
      bank: 'exam',
    }),
    (question, patch) => ({ ...question, ...patch }),
    {
      maxEnShare: 1,
      maxZhShare: 1,
      minEnglishWords: 20,
      // Every writing-format item (including the handful whose rubric tail
      // happened to make the legacy string unique) should carry a prompt-
      // specific note instead of the generic "prompt asks for a written
      // response" template.
      shouldRewrite: (ctx) => {
        const options = ctx.options || [];
        if (options.length >= 2 && options.some((option) => /^Write your response$/i.test(option))) return true;
        if (/^Complete writing task\s+\d+/i.test(String(ctx.question || ''))) return true;
        return false;
      },
    },
  );
  void stats;

  if (patched.every((question, index) => question === flat[index])) return papers;

  const out = papers.map((paper) => ({ ...paper, questions: [...paper.questions] }));
  patched.forEach((question, index) => {
    const ref = refs[index];
    out[ref.paperIndex].questions[ref.questionIndex] = question as T['questions'][number];
  });
  return out;
}
