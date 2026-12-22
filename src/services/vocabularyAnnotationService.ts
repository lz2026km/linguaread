import type { VocabularyAnnotation, VocabularyItem } from '../types';

/**
 * Generated vocabulary gloss for an article without hand-authored annotations.
 */
export interface GeneratedVocabularyItem extends VocabularyItem {
  definition: string;
  definitionZh: string;
}

export interface GeneratedVocabularyAnnotation extends VocabularyAnnotation {
  vocabularies: GeneratedVocabularyItem[];
  generated: true;
}

const MAX_GENERATED_GLOSSES = 80;
const MAX_NGRAM = 3;

let corpusMap: Map<string, GeneratedVocabularyItem> | null = null;
let corpusMapPromise: Promise<Map<string, GeneratedVocabularyItem>> | null = null;
const articleCache = new Map<string, GeneratedVocabularyAnnotation>();
const pendingAnnotations = new Map<string, Promise<GeneratedVocabularyAnnotation>>();

function buildCorpusMap(vocabulary: ReadonlyArray<{
  word?: string;
  phonetic?: string;
  definition?: string;
  definitionZh?: string;
  example?: string;
}>): Map<string, GeneratedVocabularyItem> {
  const map = new Map<string, GeneratedVocabularyItem>();
  for (const entry of vocabulary) {
    if (!entry || typeof entry.word !== 'string') continue;
    const key = entry.word.trim().toLowerCase();
    if (!key || map.has(key)) continue;
    map.set(key, {
      word: entry.word,
      phonetic: entry.phonetic || '',
      meaning: entry.definitionZh || entry.definition || '',
      definition: entry.definition || '',
      definitionZh: entry.definitionZh || '',
      example: entry.example || undefined,
    });
  }
  return map;
}

/**
 * The vocabulary corpus is ~15k entries and every article used to pay for it
 * up front. Loading it through a dynamic import keeps the reader's first
 * render light: the corpus is fetched only once an article actually needs
 * generated glosses.
 */
function loadCorpusMap(): Promise<Map<string, GeneratedVocabularyItem>> {
  if (corpusMap) return Promise.resolve(corpusMap);
  if (!corpusMapPromise) {
    corpusMapPromise = import('../data/vocabulary').then(({ getAllVocabulary }) => {
      corpusMap = buildCorpusMap(getAllVocabulary());
      return corpusMap;
    });
  }
  return corpusMapPromise;
}

function tokenize(text: string): string[] {
  return text.toLowerCase().match(/[a-z]+(?:['-][a-z]+)*/g) ?? [];
}

function annotate(
  articleId: string,
  contentEn: string,
  map: Map<string, GeneratedVocabularyItem>
): GeneratedVocabularyAnnotation {
  const tokens = tokenize(contentEn);
  const seen = new Set<string>();
  const vocabularies: GeneratedVocabularyItem[] = [];

  for (let i = 0; i < tokens.length && vocabularies.length < MAX_GENERATED_GLOSSES; i += 1) {
    for (let n = 1; n <= MAX_NGRAM && i + n <= tokens.length; n += 1) {
      const ngram = tokens.slice(i, i + n).join(' ');
      if (seen.has(ngram)) continue;
      const entry = map.get(ngram);
      if (!entry) continue;
      seen.add(ngram);
      vocabularies.push(entry);
      if (vocabularies.length >= MAX_GENERATED_GLOSSES) break;
    }
  }

  const annotation: GeneratedVocabularyAnnotation = {
    articleId,
    vocabularies,
    generated: true,
  };
  articleCache.set(articleId, annotation);
  return annotation;
}

/**
 * Derive candidate glosses for an article by matching its English content
 * against the vocabulary corpus. Results are cached per article in memory.
 */
export function getGeneratedVocabularyAnnotation(
  articleId: string,
  contentEn: string
): Promise<GeneratedVocabularyAnnotation> {
  const cached = articleCache.get(articleId);
  if (cached) return Promise.resolve(cached);

  const pending = pendingAnnotations.get(articleId);
  if (pending) return pending;

  const promise = loadCorpusMap()
    .then((map) => annotate(articleId, contentEn, map))
    .finally(() => pendingAnnotations.delete(articleId));
  pendingAnnotations.set(articleId, promise);
  return promise;
}

export function hasGeneratedVocabularyAnnotation(articleId: string): boolean {
  return articleCache.has(articleId);
}

export function clearGeneratedVocabularyCache(): void {
  articleCache.clear();
}
