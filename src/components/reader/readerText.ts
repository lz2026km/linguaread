/**
 * Shared text utilities for the reading experience.
 *
 * Everything that needs to split paragraphs, split sentences, align English
 * with Chinese or translate a DOM selection into a paragraph index goes
 * through this module so the reader body, bilingual view, translation panel
 * and TTS engine all agree on offsets and boundaries.
 */

export interface TextRange {
  text: string;
  start: number;
  end: number;
}

export interface AlignedSentence {
  en: string;
  zh?: string;
  /** 0..1 confidence that the English and Chinese sentences are translations. */
  confidence?: number;
}

export interface WordToken {
  text: string;
  start: number;
  end: number;
  wordIndex: number;
  isWord: boolean;
}

/** Split an article body into paragraphs (blank-line paragraphs, fallback to single lines). */
export function splitParagraphs(content: string): string[] {
  const normalized = (content || '').replace(/\r\n/g, '\n');
  const blocks = normalized
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
  if (blocks.length > 1) return blocks;
  return normalized
    .split('\n')
    .map((block) => block.trim())
    .filter(Boolean);
}

/** Character offsets of each paragraph inside the original article text. */
export function getParagraphOffsets(content: string, paragraphs: string[]): number[] {
  let cursor = 0;
  return paragraphs.map((paragraph) => {
    const found = content.indexOf(paragraph, cursor);
    const offset = found >= 0 ? found : cursor;
    cursor = offset + paragraph.length;
    return offset;
  });
}

// ---------------------------------------------------------------------------
// Sentence splitting
// ---------------------------------------------------------------------------

/**
 * Common abbreviations that end in a period but do not end a sentence.
 * Compared lowercase without the trailing dot.
 */
const ABBREVIATIONS = new Set([
  'mr', 'mrs', 'ms', 'dr', 'prof', 'sir', 'madam', 'sr', 'jr', 'st', 'mt',
  'vs', 'etc', 'eg', 'ie', 'cf', 'al', 'inc', 'ltd', 'co', 'corp', 'dept',
  'fig', 'no', 'vol', 'pp', 'ed', 'eds', 'approx', 'est', 'min', 'max',
  'jan', 'feb', 'mar', 'apr', 'jun', 'jul', 'aug', 'sep', 'sept', 'oct',
  'nov', 'dec', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun',
  'gen', 'gov', 'sen', 'rep', 'capt', 'lt', 'col', 'maj', 'sgt', 'cmdr',
  'u.s', 'u.k', 'e.u', 'a.m', 'p.m', 'ph.d', 'b.a', 'm.a', 'd.c',
]);

const CJK_TERMINATORS = new Set(['。', '！', '？', '；', '…']);
const ASCII_TERMINATORS = new Set(['.', '!', '?']);
const CLOSING_CHARS = new Set(['"', '”', '’', "'", ')', ']', '}', '」', '』', '》', '〉']);

function isDigit(char: string | undefined): boolean {
  return !!char && char >= '0' && char <= '9';
}

function isWordChar(char: string | undefined): boolean {
  return !!char && /[A-Za-z0-9]/.test(char);
}

function wordBeforePeriod(source: string, periodIndex: number): string {
  let start = periodIndex;
  while (start > 0 && /[A-Za-z.]/.test(source[start - 1])) start -= 1;
  return source.slice(start, periodIndex).toLowerCase();
}

function isAbbreviationAt(source: string, periodIndex: number): boolean {
  const word = wordBeforePeriod(source, periodIndex);
  if (!word) return false;
  if (ABBREVIATIONS.has(word)) return true;
  // Single capital initial, e.g. "J. K. Rowling" or "E. Hemingway".
  if (/^[A-Za-z]$/.test(word) && /[A-Z]/.test(source[periodIndex - 1] ?? '')) return true;
  // Initials with dots, e.g. "U.S." / "Ph.D.".
  if (/^[a-z](\.[a-z])+$/.test(word)) return true;
  return false;
}

/**
 * True when the period at `index` closes a sentence rather than an
 * abbreviation, decimal, initial or ellipsis.
 */
function isSentencePeriod(source: string, index: number, runEnd: number): boolean {
  const previous = source[index - 1];
  const next = source[runEnd];
  if (previous === '.' || next === '.') return false; // ellipsis / repeated dots
  if (isDigit(previous) && isDigit(next)) return false; // decimal number
  if (isAbbreviationAt(source, index)) return false; // Mr. / Dr. / U.S.
  if (isWordChar(previous) && next && /[a-z]/.test(next)) return false; // domain / e.g. foo.com
  return true;
}

/**
 * Split text into sentences preserving character offsets. Handles English
 * abbreviations, decimals, initials, ellipses and CJK punctuation.
 */
export function splitSentences(text: string): TextRange[] {
  const source = text || '';
  const result: TextRange[] = [];
  const length = source.length;
  let sentenceStart = 0;

  const push = (start: number, end: number) => {
    let from = start;
    let to = end;
    while (from < to && /\s/.test(source[from])) from += 1;
    while (to > from && /\s/.test(source[to - 1])) to -= 1;
    if (to <= from) return;
    const value = source.slice(from, to);
    if (!value) return;
    result.push({ text: value, start: from, end: to });
  };

  let i = 0;
  while (i < length) {
    const char = source[i];
    const isCjk = CJK_TERMINATORS.has(char);
    const isAscii = ASCII_TERMINATORS.has(char);
    if (!isCjk && !isAscii) {
      i += 1;
      continue;
    }

    // Consume a run of terminators ("?!", "……", "...") as one boundary.
    let runEnd = i + 1;
    while (runEnd < length && (ASCII_TERMINATORS.has(source[runEnd]) || CJK_TERMINATORS.has(source[runEnd]))) {
      runEnd += 1;
    }

    if (isAscii && !CJK_TERMINATORS.has(char)) {
      // A "." only terminates when at least one of the run is a period that
      // passes the abbreviation/decimal checks.
      const periodIndex = source.indexOf('.', i);
      if (periodIndex !== -1 && periodIndex < runEnd && !isSentencePeriod(source, periodIndex, runEnd)) {
        i = runEnd;
        continue;
      }
    }

    // Include trailing closing quotes / brackets in the sentence.
    let end = runEnd;
    while (end < length && CLOSING_CHARS.has(source[end])) end += 1;

    const next = source[end];
    // Do not split in the middle of a lowercase continuation.
    if (isAscii && next && /[a-z]/.test(next) && !isCjk) {
      i = end;
      continue;
    }

    push(sentenceStart, end);
    sentenceStart = end;
    i = end;
  }

  if (sentenceStart < length) push(sentenceStart, length);
  return result;
}

/**
 * Split a segment into whitespace-preserving word tokens. Word tokens include
 * apostrophes, hyphens and digits; the offsets are relative to `text`.
 */
export function splitWords(text: string): WordToken[] {
  const tokens: WordToken[] = [];
  const source = text || '';
  const regex = /\S+/g;
  let match: RegExpExecArray | null;
  let wordIndex = 0;
  while ((match = regex.exec(source)) !== null) {
    const raw = match[0];
    const isWord = /[\p{L}\p{N}]/u.test(raw);
    tokens.push({
      text: raw,
      start: match.index,
      end: match.index + raw.length,
      wordIndex: isWord ? wordIndex : -1,
      isWord,
    });
    if (isWord) wordIndex += 1;
  }
  return tokens;
}

// ---------------------------------------------------------------------------
// Bilingual alignment
// ---------------------------------------------------------------------------

function normalizedLength(value: string): number {
  return value.replace(/\s+/g, '').length || 1;
}

function terminalPunctuation(value: string): string {
  const match = value.trim().match(/[.!?。！？…]+$/u);
  return match ? match[0] : '';
}

function digitSignature(value: string): string {
  return (value.match(/\d+/g) ?? []).join(',');
}

/**
 * Cost of treating one English and one Chinese sentence as a translation
 * pair. Lower is better. The cost combines the expected length ratio,
 * punctuation parity and matching numeric tokens.
 */
function pairCost(en: string, zh: string, ratio: number): number {
  const expected = normalizedLength(en) * ratio;
  const actual = normalizedLength(zh);
  // Symmetric log ratio keeps very short and very long sentences comparable.
  const lengthCost = Math.abs(Math.log((actual + 1) / (expected + 1)));
  const enPunct = terminalPunctuation(en);
  const zhPunct = terminalPunctuation(zh);
  const punctuationCost = enPunct === zhPunct ? 0 : enPunct && zhPunct ? 0.05 : 0.18;
  const enDigits = digitSignature(en);
  const zhDigits = digitSignature(zh);
  const digitCost = enDigits && zhDigits && enDigits !== zhDigits ? 0.12 : 0;
  return lengthCost * 0.55 + punctuationCost + digitCost;
}

function confidenceFromCost(cost: number): number {
  return Math.max(0, Math.min(1, Math.exp(-cost)));
}

/**
 * Align English and Chinese sentences with a monotonic dynamic program scored
 * by translation confidence. Unlike the old character-ratio bucketing this
 * tolerates missing sentences on either side, unequal paragraph counts and
 * abbreviations inside sentences.
 */
export function alignSentences(enText: string, zhText: string): AlignedSentence[] {
  const en = splitSentences(enText).map((s) => s.text);
  const zh = splitSentences(zhText).map((s) => s.text);
  if (en.length === 0 && zh.length === 0) return [];
  if (en.length === 0) return zh.map((text) => ({ en: '', zh: text, confidence: 1 }));
  if (zh.length === 0) return en.map((text) => ({ en: text }));

  const totalEn = en.reduce((sum, s) => sum + normalizedLength(s), 0);
  const totalZh = zh.reduce((sum, s) => sum + normalizedLength(s), 0);
  const ratio = totalZh / Math.max(1, totalEn);

  const SKIP_EN = 0.55; // English sentence with no Chinese counterpart
  const SKIP_ZH = 0.4; // Chinese sentence with no English counterpart
  const rows = en.length + 1;
  const cols = zh.length + 1;
  const dp: number[][] = Array.from({ length: rows }, () => new Array<number>(cols).fill(Infinity));
  // 0 = pair, 1 = skip English, 2 = skip Chinese
  const move: number[][] = Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
  dp[0][0] = 0;

  for (let i = 1; i < rows; i += 1) {
    dp[i][0] = dp[i - 1][0] + SKIP_EN;
    move[i][0] = 1;
  }
  for (let j = 1; j < cols; j += 1) {
    dp[0][j] = dp[0][j - 1] + SKIP_ZH;
    move[0][j] = 2;
  }

  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      const pair = dp[i - 1][j - 1] + pairCost(en[i - 1], zh[j - 1], ratio);
      const skipEn = dp[i - 1][j] + SKIP_EN;
      const skipZh = dp[i][j - 1] + SKIP_ZH;

      let best = pair;
      let bestMove = 0;
      if (skipEn < best) {
        best = skipEn;
        bestMove = 1;
      }
      if (skipZh < best) {
        best = skipZh;
        bestMove = 2;
      }
      dp[i][j] = best;
      move[i][j] = bestMove;
    }
  }

  // Backtrack into a forward list of moves.
  const moves: Array<'pair' | 'skip-en' | 'skip-zh'> = [];
  let i = en.length;
  let j = zh.length;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && move[i][j] === 0) {
      moves.push('pair');
      i -= 1;
      j -= 1;
    } else if (i > 0 && (j === 0 || move[i][j] === 1)) {
      moves.push('skip-en');
      i -= 1;
    } else {
      moves.push('skip-zh');
      j -= 1;
    }
  }
  moves.reverse();

  const aligned: AlignedSentence[] = [];
  let pendingZh: string[] = [];
  let ei = 0;
  let zi = 0;
  for (const step of moves) {
    if (step === 'skip-zh') {
      pendingZh.push(zh[zi]);
      zi += 1;
      continue;
    }
    if (step === 'skip-en') {
      const english = en[ei];
      ei += 1;
      if (pendingZh.length > 0) {
        aligned.push({ en: english, zh: pendingZh.join(''), confidence: 0.2 });
        pendingZh = [];
      } else {
        aligned.push({ en: english, confidence: 0.25 });
      }
      continue;
    }
    const english = en[ei];
    const chinese = zh[zi];
    const cost = pairCost(english, chinese, ratio);
    ei += 1;
    zi += 1;
    const zhText = [...pendingZh, chinese].join('');
    pendingZh = [];
    aligned.push({ en: english, zh: zhText, confidence: confidenceFromCost(cost) });
  }
  if (pendingZh.length > 0) {
    if (aligned.length > 0) {
      const last = aligned[aligned.length - 1];
      last.zh = `${last.zh ?? ''}${pendingZh.join('')}`;
      last.confidence = Math.min(last.confidence ?? 0.5, 0.4);
    } else {
      aligned.push({ en: '', zh: pendingZh.join(''), confidence: 0.5 });
    }
  }

  return aligned;
}

/** Find the sentence containing a given word inside a paragraph. */
export function findSentenceForWord(text: string, word: string, fromIndex = 0): string {
  const index = text.indexOf(word, fromIndex);
  if (index < 0) return '';
  const range = splitSentences(text).find((s) => index >= s.start && index < s.end);
  return range?.text.trim() || '';
}

/** Find the sentence containing a character offset. */
export function findSentenceAtOffset(text: string, offset: number): TextRange | undefined {
  return splitSentences(text).find((s) => offset >= s.start && offset < s.end);
}

/** Click character offset inside a container, for sentence-level translation popovers. */
export function getClickTextOffset(container: HTMLElement, x: number, y: number): number {
  const doc = document as Document & {
    caretRangeFromPoint?: (px: number, py: number) => Range | null;
    caretPositionFromPoint?: (px: number, py: number) => { offsetNode: Node; offset: number } | null;
  };

  let range: Range | null = null;
  if (typeof doc.caretRangeFromPoint === 'function') {
    range = doc.caretRangeFromPoint(x, y);
  } else if (typeof doc.caretPositionFromPoint === 'function') {
    const position = doc.caretPositionFromPoint(x, y);
    if (position) {
      range = document.createRange();
      range.setStart(position.offsetNode, position.offset);
    }
  }

  if (!range || !container.contains(range.startContainer)) return -1;

  try {
    const pre = document.createRange();
    pre.selectNodeContents(container);
    pre.setEnd(range.startContainer, range.startOffset);
    return pre.toString().length;
  } catch {
    return -1;
  }
}

// ---------------------------------------------------------------------------
// Selection helpers
// ---------------------------------------------------------------------------

/** Walk up from a DOM node until a `data-paragraph-index` element is found. */
export function getParagraphIndexFromNode(node: Node | null, root?: Element | null): number | null {
  let current: Node | null = node;
  while (current && current !== root && current !== document.body) {
    if (current instanceof HTMLElement && current.dataset.paragraphIndex !== undefined) {
      const value = Number(current.dataset.paragraphIndex);
      if (Number.isFinite(value)) return value;
    }
    current = current.parentNode;
  }
  return null;
}

/**
 * Resolve the paragraph index for the current text selection. Both the reader
 * body and the article page use this so selection anchoring is identical.
 */
export function getSelectionParagraphIndex(fallback: number, root?: Element | null): number {
  if (typeof window === 'undefined') return fallback;
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return fallback;
  const index = getParagraphIndexFromNode(selection.anchorNode, root);
  return index ?? fallback;
}

// ---------------------------------------------------------------------------
// Highlight ranges
// ---------------------------------------------------------------------------

export interface HighlightRange {
  start: number;
  end: number;
  color?: string;
  id: string;
}

/**
 * Split overlapping highlights into non-overlapping segments. For every
 * segment the most recently supplied highlight wins, so a newer highlight
 * stays visible when it overlaps an older one while the untouched tails of
 * both ranges are still rendered with their own colour.
 */
export function mergeHighlightRanges(ranges: HighlightRange[]): HighlightRange[] {
  const ordered = ranges
    .map((range, order) => ({ ...range, order }))
    .filter((range) => range.start >= 0 && range.end > range.start);
  if (ordered.length === 0) return [];
  const sorted = [...ordered].sort((a, b) => a.start - b.start || a.end - b.end);

  const boundaries = Array.from(
    new Set(sorted.flatMap((range) => [range.start, range.end]))
  ).sort((a, b) => a - b);

  const merged: HighlightRange[] = [];
  for (let i = 0; i < boundaries.length - 1; i += 1) {
    const start = boundaries[i];
    const end = boundaries[i + 1];
    if (end <= start) continue;
    // The most recently supplied highlight wins on overlap.
    let winner: (HighlightRange & { order: number }) | null = null;
    for (const range of sorted) {
      if (range.start <= start && range.end >= end) {
        if (!winner || range.order > winner.order) winner = range;
      }
    }
    if (!winner) continue;
    const previous = merged[merged.length - 1];
    if (
      previous &&
      previous.end === start &&
      previous.color === winner.color &&
      previous.id === winner.id
    ) {
      previous.end = end;
    } else {
      merged.push({ start, end, color: winner.color, id: winner.id });
    }
  }
  return merged;
}
