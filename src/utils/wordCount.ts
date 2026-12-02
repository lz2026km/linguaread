/**
 * Word-count utilities used to recompute the real length of generated
 * articles/course units at render time.  Many generated records contain a
 * stale `wordCount`; recomputing avoids editing the generated data files.
 */

// CJK ideographs plus kana (each character counts as one "word").
const CJK_RE = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g;
const LATIN_WORD_RE = /[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g;

export function countWords(text?: string): number {
  if (!text) return 0;
  const cjk = text.match(CJK_RE)?.length ?? 0;
  const latin = text.replace(CJK_RE, ' ').match(LATIN_WORD_RE)?.length ?? 0;
  return cjk + latin;
}

export interface WordCountSource {
  wordCount?: number;
  contentEn?: string;
  contentZh?: string;
  content?: string;
  text?: string;
  paragraphs?: readonly string[];
}

export interface WithComputedWordCount<T> {
  item: T;
  wordCount: number;
  declaredWordCount?: number;
  mismatch: boolean;
}

/** Pick the longest English body available on an article-like record. */
export function getBodyText(item: WordCountSource): string {
  const candidates = [
    item.contentEn ?? '',
    item.content ?? '',
    item.text ?? '',
    ...(item.paragraphs ?? []),
  ];
  return candidates.reduce((longest, text) =>
    text.length > longest.length ? text : longest, '');
}

/**
 * Compare a declared `wordCount` against the text and return the corrected
 * value.  The caller can display the corrected value without mutating data.
 */
export function computeWordCount(item: WordCountSource): WithComputedWordCount<WordCountSource> {
  const wordCount = countWords(getBodyText(item));
  const declaredWordCount = typeof item.wordCount === 'number' ? item.wordCount : undefined;
  return {
    item,
    wordCount,
    declaredWordCount,
    mismatch: declaredWordCount !== undefined && declaredWordCount !== wordCount,
  };
}

/** Immutable copy of an article-like record with a corrected `wordCount`. */
export function withComputedWordCount<T extends WordCountSource>(item: T): T {
  const { wordCount } = computeWordCount(item);
  return wordCount === item.wordCount ? item : { ...item, wordCount };
}

/** Map variant for lists of articles/units. */
export function withComputedWordCounts<T extends WordCountSource>(items: readonly T[]): T[] {
  return items.map(withComputedWordCount);
}
