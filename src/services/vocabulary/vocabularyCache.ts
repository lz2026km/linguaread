/**
 * Memoised vocabulary accessors.
 *
 * `getAllVocabulary()` merges ~40 modules and de-duplicates the result on every
 * call. Search corpus building, dictionary lookup and reader tooling only need
 * the merged list, so wrap it in a single cached, Map-backed accessor.
 *
 * NOTE: `src/data/vocabulary/index.ts` is owned by the content workstream; it
 * should adopt `memoize` from `utils/dedupe` directly once that file is free to
 * change. Until then this service provides the memoisation without touching the
 * data module.
 */
import { getAllVocabulary, type AllVocabularyEntry } from '../../data/vocabulary';
import { memoize } from '../../utils/dedupe';

const getDedupedVocabulary = memoize((): AllVocabularyEntry[] => {
  const byId = new Map<string, AllVocabularyEntry>();
  for (const entry of getAllVocabulary()) {
    if (!entry || typeof entry.id !== 'string' || byId.has(entry.id)) continue;
    byId.set(entry.id, entry);
  }
  return Array.from(byId.values());
});

const getVocabularyById = memoize((): Map<string, AllVocabularyEntry> => {
  const map = new Map<string, AllVocabularyEntry>();
  for (const entry of getDedupedVocabulary()) {
    map.set(entry.id, entry);
  }
  return map;
});

const getVocabularyByWord = memoize((): Map<string, AllVocabularyEntry> => {
  const map = new Map<string, AllVocabularyEntry>();
  for (const entry of getDedupedVocabulary()) {
    const word = typeof entry.word === 'string' ? entry.word.trim().toLowerCase() : '';
    if (word && !map.has(word)) map.set(word, entry);
  }
  return map;
});

/** De-duplicated vocabulary list (stable reference across calls). */
export function getVocabulary(): AllVocabularyEntry[] {
  return getDedupedVocabulary();
}

/** Vocabulary indexed by id. */
export function getVocabularyMap(): Map<string, AllVocabularyEntry> {
  return getVocabularyById();
}

/** First vocabulary entry for an English word (case-insensitive). */
export function findVocabularyByWord(word: string): AllVocabularyEntry | undefined {
  return getVocabularyByWord().get(word.trim().toLowerCase());
}

/** Drop every cache after a data import replaces the corpus. */
export function clearVocabularyCache(): void {
  getDedupedVocabulary.clear();
  getVocabularyById.clear();
  getVocabularyByWord.clear();
}
