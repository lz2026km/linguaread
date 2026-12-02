import type { VocabularyAnnotation, VocabularyItem } from '../types';
import { getAllVocabulary } from '../data/vocabulary';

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
const articleCache = new Map<string, GeneratedVocabularyAnnotation>();

function buildCorpusMap(): Map<string, GeneratedVocabularyItem> {
  const map = new Map<string, GeneratedVocabularyItem>();
  for (const entry of getAllVocabulary()) {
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

function tokenize(text: string): string[] {
  return text.toLowerCase().match(/[a-z]+(?:['-][a-z]+)*/g) ?? [];
}

/**
 * Derive candidate glosses for an article by matching its English content
 * against the vocabulary corpus. Results are cached per article in memory.
 */
export function getGeneratedVocabularyAnnotation(
  articleId: string,
  contentEn: string
): GeneratedVocabularyAnnotation {
  const cached = articleCache.get(articleId);
  if (cached) return cached;

  if (!corpusMap) {
    corpusMap = buildCorpusMap();
  }

  const tokens = tokenize(contentEn);
  const seen = new Set<string>();
  const vocabularies: GeneratedVocabularyItem[] = [];

  for (let i = 0; i < tokens.length && vocabularies.length < MAX_GENERATED_GLOSSES; i += 1) {
    for (let n = 1; n <= MAX_NGRAM && i + n <= tokens.length; n += 1) {
      const ngram = tokens.slice(i, i + n).join(' ');
      if (seen.has(ngram)) continue;
      const entry = corpusMap.get(ngram);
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

export function hasGeneratedVocabularyAnnotation(articleId: string): boolean {
  return articleCache.has(articleId);
}

export function clearGeneratedVocabularyCache(): void {
  articleCache.clear();
}
