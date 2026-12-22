import { describe, expect, it } from 'vitest';
import { grammarData } from '../grammar';

// v7.1.54 workstream A: every grammar example ships with an aligned Chinese
// translation (`examplesZh`), rendered under the English sentence in the UI.
//
// The checks below guard the whole corpus: alignment, real Chinese (never a
// copy of the English), a sane length ratio, no repeated boilerplate, no long
// untranslated English runs and no placeholder text.

const HAN = /[\u4e00-\u9fff]/;
const hanCount = (text: string): number => (String(text).match(/[\u4e00-\u9fff]/g) || []).length;

// English words only: parenthetical Chinese (grammar labels, glosses) is not
// part of the English sentence.
const englishWords = (text: string): number =>
  (String(text).replace(/[（(][^）)]*[\u4e00-\u9fff][^）)]*[）)]/g, ' ').match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g) || []).length;

// Short terms that may legitimately stay in English inside a translation:
// proper names, exam names and grammar terminology without a fixed Chinese
// equivalent. They are removed before the "long English run" check.
const ALLOWED_TERMS = [
  'New York', 'Los Angeles', 'San Francisco', 'United States', 'United Kingdom',
  'present perfect continuous', 'present perfect', 'past perfect', 'future perfect',
  'phrasal verb', 'COVID-19', 'IELTS', 'TOEFL', 'CEO',
];

const withoutAllowedTerms = (text: string): string =>
  ALLOWED_TERMS.reduce((value, term) => value.split(term).join(' '), text);

const BANNED = /\b(TODO|TBD|Lorem|undefined|PLACEHOLDER)\b|\?\?\?|待翻译|例句的意思是|此处省略|机器翻译/;

type Entry = {
  id: string;
  examples: string[];
  examplesZh?: string[];
};

const entries = grammarData as unknown as Entry[];
const allTranslations = entries.flatMap((entry) => entry.examplesZh || []);

describe('v7.1.54 grammar example translations', () => {
  it('keeps the full corpus and gives every entry aligned translations', () => {
    expect(entries).toHaveLength(2240);
    for (const entry of entries) {
      expect(Array.isArray(entry.examplesZh), `${entry.id} examplesZh`).toBe(true);
      expect(entry.examplesZh!.length, `${entry.id} alignment`).toBe(entry.examples.length);
    }
    expect(allTranslations).toHaveLength(8379);
  });

  it('gives every example a real, non-empty Chinese translation', () => {
    for (const entry of entries) {
      entry.examples.forEach((example, index) => {
        const translation = String(entry.examplesZh?.[index] || '').trim();
        const label = `${entry.id} example ${index + 1}`;
        expect(translation.length, label).toBeGreaterThan(0);
        expect(HAN.test(translation), `${label}: ${translation}`).toBe(true);
        expect(translation.toLowerCase(), label).not.toBe(String(example).trim().toLowerCase());
        expect(translation.toLowerCase(), label).not.toContain(String(example).trim().toLowerCase());
      });
    }
  });

  it('keeps the translation length proportional to the English sentence', () => {
    for (const entry of entries) {
      entry.examples.forEach((example, index) => {
        const translation = String(entry.examplesZh?.[index] || '');
        const words = Math.max(1, englishWords(example));
        const ratio = hanCount(translation) / words;
        expect(ratio, `${entry.id} example ${index + 1} (${words} words, ${hanCount(translation)} Han): ${translation}`).toBeGreaterThanOrEqual(0.2);
        expect(ratio, `${entry.id} example ${index + 1} (${words} words, ${hanCount(translation)} Han): ${translation}`).toBeLessThanOrEqual(2.5);
      });
    }
  });

  it('does not reuse one translation more than three times', () => {
    const counts = new Map<string, number>();
    for (const translation of allTranslations) {
      const key = String(translation).trim();
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    const worst = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
    expect(worst, 'most reused translation').toBeDefined();
    expect(worst![1], `reused: ${worst![0]}`).toBeLessThanOrEqual(3);
  });

  it('leaves no long English run inside a translation', () => {
    for (const entry of entries) {
      entry.examplesZh!.forEach((translation, index) => {
        const cleaned = withoutAllowedTerms(String(translation));
        const runs = cleaned.match(/[A-Za-z][A-Za-z'’-]*(?:\s+(?:[A-Za-z][A-Za-z'’-]*|[0-9]+))*/g) || [];
        for (const run of runs) {
          const words = run.trim().split(/\s+/).length;
          expect(words, `${entry.id} example ${index + 1}: “${run}” in ${translation}`).toBeLessThan(4);
        }
      });
    }
  });

  it('contains no placeholder or template text', () => {
    for (const entry of entries) {
      entry.examplesZh!.forEach((translation, index) => {
        expect(BANNED.test(translation), `${entry.id} example ${index + 1}: ${translation}`).toBe(false);
      });
    }
  });
});
