/**
 * Shared text utilities for the reading experience.
 *
 * Extracted from Reader.tsx so that the reader, the bilingual view and the
 * translation panel all split / align text in exactly the same way.
 */

export interface TextRange {
  text: string;
  start: number;
  end: number;
}

export interface AlignedSentence {
  en: string;
  zh?: string;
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

/** Split text into sentences, preserving character offsets (EN + ZH punctuation). */
export function splitSentences(text: string): TextRange[] {
  const source = text || '';
  const result: TextRange[] = [];
  const regex = /[^.!?。！？]+[.!?。！？]+/g;
  let match: RegExpExecArray | null;
  let last = 0;

  while ((match = regex.exec(source)) !== null) {
    const raw = match[0];
    const trimmed = raw.trim();
    if (trimmed) {
      const start = match.index + (raw.length - raw.trimStart().length);
      result.push({ text: trimmed, start, end: start + trimmed.length });
    }
    last = match.index + raw.length;
  }

  const tail = source.slice(last);
  const tailTrimmed = tail.trim();
  if (tailTrimmed) {
    const start = last + (tail.length - tail.trimStart().length);
    result.push({ text: tailTrimmed, start, end: start + tailTrimmed.length });
  }

  return result;
}

function normalizedLength(value: string): number {
  return value.replace(/\s+/g, '').length;
}

/**
 * Align English and Chinese sentences using character-length ratios rather
 * than a naive index-by-index pairing. When the two sides have different
 * sentence counts, we walk whichever side is shorter and consume Chinese
 * sentences until the accumulated length ratio catches up with English.
 */
export function alignSentences(enText: string, zhText: string): AlignedSentence[] {
  const en = splitSentences(enText).map((s) => s.text);
  const zh = splitSentences(zhText).map((s) => s.text);
  if (en.length === 0 && zh.length === 0) return [];
  if (en.length === 0) return zh.map((text) => ({ en: '', zh: text }));
  if (zh.length === 0) return en.map((text) => ({ en: text }));

  const totalEn = en.reduce((sum, s) => sum + normalizedLength(s), 0) || 1;
  const totalZh = zh.reduce((sum, s) => sum + normalizedLength(s), 0) || 1;
  const aligned: AlignedSentence[] = [];
  let zhIndex = 0;
  let accumulatedEn = 0;
  let accumulatedZh = 0;

  en.forEach((english) => {
    const enLen = normalizedLength(english);
    const targetRatio = (accumulatedEn + enLen) / totalEn;
    const bucket: string[] = [];

    while (zhIndex < zh.length) {
      const nextRatio = (accumulatedZh + normalizedLength(zh[zhIndex])) / totalZh;
      const isLastEn = accumulatedEn + enLen >= totalEn - 0.0001;
      const isLastZh = zhIndex === zh.length - 1;
      bucket.push(zh[zhIndex]);
      accumulatedZh += normalizedLength(zh[zhIndex]);
      zhIndex += 1;
      if (nextRatio >= targetRatio - 0.0001 || isLastEn || isLastZh) break;
    }

    accumulatedEn += enLen;
    aligned.push({ en: english, zh: bucket.length > 0 ? bucket.join('') : undefined });
  });

  // Any trailing Chinese sentences (rare) are appended to the final row.
  while (zhIndex < zh.length) {
    const trailing = zh[zhIndex];
    zhIndex += 1;
    if (aligned.length > 0) {
      aligned[aligned.length - 1].zh = `${aligned[aligned.length - 1].zh ?? ''}${trailing}`;
    } else {
      aligned.push({ en: '', zh: trailing });
    }
  }

  return aligned;
}

/** Find the sentence containing a given word inside a paragraph. */
export function findSentenceForWord(text: string, word: string): string {
  const index = text.indexOf(word);
  if (index < 0) return '';
  const range = splitSentences(text).find((s) => index >= s.start && index < s.end);
  return range?.text.trim() || '';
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

export interface HighlightRange {
  start: number;
  end: number;
  color?: string;
  id: string;
}

/**
 * Merge overlapping highlight ranges into non-overlapping segments. Later
 * highlights win on overlap so newly created annotations remain visible.
 */
export function mergeHighlightRanges(ranges: HighlightRange[]): HighlightRange[] {
  const valid = ranges
    .filter((range) => range.start >= 0 && range.end > range.start)
    .sort((a, b) => a.start - b.start || a.end - b.end);
  if (valid.length === 0) return [];

  const merged: HighlightRange[] = [];
  let current: HighlightRange = { ...valid[0] };
  for (let i = 1; i < valid.length; i += 1) {
    const next = valid[i];
    if (next.start <= current.end) {
      current = {
        ...current,
        end: Math.max(current.end, next.end),
        color: next.color ?? current.color,
        id: `${current.id}+${next.id}`,
      };
    } else {
      merged.push(current);
      current = { ...next };
    }
  }
  merged.push(current);
  return merged;
}
