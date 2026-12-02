/**
 * Runtime data-integrity helpers for the generated corpus.
 *
 * The JSON/TS modules under `src/data` are generated content and are owned by
 * other agents.  These helpers repair duplicate IDs/keys, category gaps,
 * level/formality noise and sample-data metadata at consumption time instead
 * of rewriting the generated sources.
 */

type Identity = { id?: string; word?: string; category?: string };

const isDev = import.meta.env?.DEV !== false;

function keyOf<T>(item: T, getKey: ((item: T) => string) | undefined): string {
  if (getKey) return getKey(item);
  const candidate = item as Identity;
  return candidate?.id ?? candidate?.word ?? '';
}

/**
 * Stable de-duplication by id (or by a custom key).  The first occurrence is
 * kept so ordering from the source data is preserved.
 */
export function dedupeById<T extends { id: string }>(items: readonly T[]): T[];
export function dedupeById<T>(items: readonly T[], getKey: (item: T) => string): T[];
export function dedupeById<T>(items: readonly T[], getKey?: (item: T) => string): T[] {
  const seen = new Set<string>();
  const result: T[] = [];
  for (const item of items) {
    const key = keyOf(item, getKey);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }
  return result;
}

/** Generic stable de-duplication by an arbitrary derived key. */
export function dedupeByKey<T, K>(items: readonly T[], getKey: (item: T) => K): T[] {
  const seen = new Set<K>();
  const result: T[] = [];
  for (const item of items) {
    const key = getKey(item);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }
  return result;
}

/** Return the keys that occur more than once, with their occurrence counts. */
export function findDuplicateIds<T>(
  items: readonly T[],
  getKey?: (item: T) => string
): Map<string, number> {
  const counts = new Map<string, number>();
  for (const item of items) {
    const key = keyOf(item, getKey);
    if (!key) continue;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  for (const [key, count] of counts) {
    if (count < 2) counts.delete(key);
  }
  return counts;
}

/** Dev-only warning about colliding identifiers (no-op in production). */
export function warnDuplicateIds<T>(
  label: string,
  items: readonly T[],
  getKey?: (item: T) => string
): Map<string, number> {
  const duplicates = findDuplicateIds(items, getKey);
  if (isDev && duplicates.size > 0) {
    console.warn(
      `[dedupe] ${label}: ${duplicates.size} duplicate id(s) found`,
      Array.from(duplicates.entries()).slice(0, 10)
    );
  }
  return duplicates;
}

/** Dev-only warning when a generated module's declared count disagrees with its contents. */
export function warnCountMismatch(label: string, declared: number, actual: number): boolean {
  const mismatch = declared !== actual;
  if (isDev && mismatch) {
    console.warn(`[dedupe] ${label}: declared ${declared} items, found ${actual}`);
  }
  return mismatch;
}

const wordKey = (item: Identity): string =>
  (item.word ?? item.id ?? '').trim().toLowerCase();

/**
 * Merge every vocabulary module into one map keyed by category.
 * Pass the already imported modules as arguments so this utility never pulls
 * the full corpus into bundles that do not need it.
 */
export function mergeVocabularyByCategory<T extends Identity>(
  modules: readonly (readonly T[])[]
): Record<string, T[]> {
  const byCategory: Record<string, T[]> = {};
  const seenPerCategory = new Map<string, Set<string>>();

  for (const module of modules) {
    for (const item of module) {
      const category = (item.category ?? 'uncategorized').trim().toLowerCase();
      const key = wordKey(item);
      if (!key) continue;

      let seen = seenPerCategory.get(category);
      if (!seen) {
        seen = new Set<string>();
        seenPerCategory.set(category, seen);
        byCategory[category] = [];
      }
      if (seen.has(key)) continue;
      seen.add(key);
      byCategory[category].push(item);
    }
  }
  return byCategory;
}

const FORMALITY_RE = /\b(formal|informal|neutral|slang|colloquial|literal|figurative)\b/gi;

/**
 * Phrasal-verb data sometimes stores formality inside the `level` field
 * (e.g. "informal (B2)").  Strip the formality noise and normalise the label.
 */
export function normalizeLevel(level?: string): string {
  if (!level) return '';
  return level
    .replace(FORMALITY_RE, ' ')
    .replace(/[()[\]{}:;,]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/** True for generated mock/sample records that must be flagged in the UI. */
export function isSampleContent(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  const id = typeof record.id === 'string' ? record.id : '';
  if (/^(mock|sample|demo|placeholder)[-_]/i.test(id)) return true;
  if (record.isSample === true || record.isMock === true || record.mock === true) return true;
  const source = typeof record.source === 'string' ? record.source.toLowerCase() : '';
  if (['mock', 'sample', 'demo', 'placeholder'].includes(source)) return true;
  const word = typeof record.word === 'string' ? record.word.trim() : '';
  return ['示例', 'sample', 'example'].includes(word.toLowerCase());
}

/**
 * Fill empty generated fields (e.g. phonetic/explanationZh) at consumption
 * time so UI components never render blank labels.  Missing, null and empty
 * strings are replaced; other falsy values (including 0) are preserved.
 */
export function fillEmptyFields<T extends object>(
  item: T,
  fallbacks: Partial<Record<keyof T, string>>
): T {
  const result = { ...item } as Record<string, unknown>;
  for (const [key, fallback] of Object.entries(fallbacks)) {
    const value = result[key];
    if (value === undefined || value === null || value === '') {
      result[key] = fallback;
    }
  }
  return result as T;
}

/** Cheap in-memory memoisation for pure getters such as `getAllVocabulary`. */
export function memoize<T>(getter: () => T): (() => T) & { clear: () => void } {
  let cached: T;
  let hasCache = false;

  const memoized = (() => {
    if (!hasCache) {
      cached = getter();
      hasCache = true;
    }
    return cached;
  }) as (() => T) & { clear: () => void };

  memoized.clear = () => {
    hasCache = false;
  };
  return memoized;
}

/**
 * Lazily import a heavy module (e.g. the search corpus) only when it is first
 * requested.  Concurrent callers share the same in-flight promise.
 */
export function lazyImport<T>(
  loader: () => Promise<T>
): (() => Promise<T>) & { clear: () => void } {
  let promise: Promise<T> | null = null;
  const lazy = (() => {
    if (!promise) promise = loader();
    return promise;
  }) as (() => Promise<T>) & { clear: () => void };

  lazy.clear = () => {
    promise = null;
  };
  return lazy;
}

/**
 * Corrected (unbiased) shuffle: crypto-based Fisher-Yates from `./shuffle`.
 * Use this everywhere instead of `arr.sort(() => Math.random() - 0.5)`, whose
 * comparator is inconsistent and therefore biases the resulting order.
 * Re-exported here so existing consumers of `dedupe.ts` can adopt it.
 */
export { shuffleArray } from './shuffle';
