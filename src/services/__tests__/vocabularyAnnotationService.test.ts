import { beforeEach, describe, expect, it } from 'vitest';
import {
  clearGeneratedVocabularyCache,
  getGeneratedVocabularyAnnotation,
  hasGeneratedVocabularyAnnotation,
} from '../vocabularyAnnotationService';

describe('vocabularyAnnotationService', () => {
  beforeEach(() => {
    clearGeneratedVocabularyCache();
  });

  it('resolves generated glosses from the vocabulary corpus', async () => {
    const annotation = await getGeneratedVocabularyAnnotation(
      'test-article',
      'Hello, how are you? I am very happy to meet you.'
    );
    expect(annotation.articleId).toBe('test-article');
    expect(annotation.generated).toBe(true);
    expect(annotation.vocabularies.length).toBeGreaterThan(0);
    const words = annotation.vocabularies.map((item) => item.word.toLowerCase());
    expect(words).toContain('hello');
    for (const item of annotation.vocabularies) {
      expect(item.word.trim().length).toBeGreaterThan(0);
      expect(item.meaning.trim().length).toBeGreaterThan(0);
    }
  });

  it('caches per article and shares concurrent work', async () => {
    const [first, second] = await Promise.all([
      getGeneratedVocabularyAnnotation('same-article', 'Hello there.'),
      getGeneratedVocabularyAnnotation('same-article', 'Hello there.'),
    ]);
    expect(first).toBe(second);
    expect(hasGeneratedVocabularyAnnotation('same-article')).toBe(true);
    const third = await getGeneratedVocabularyAnnotation('same-article', 'Hello there.');
    expect(third).toBe(first);
  });

  it('drops cached annotations when cleared', async () => {
    await getGeneratedVocabularyAnnotation('cleared-article', 'Hello there.');
    expect(hasGeneratedVocabularyAnnotation('cleared-article')).toBe(true);
    clearGeneratedVocabularyCache();
    expect(hasGeneratedVocabularyAnnotation('cleared-article')).toBe(false);
  });
});
