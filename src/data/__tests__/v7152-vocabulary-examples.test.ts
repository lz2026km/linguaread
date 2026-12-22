import { describe, expect, it } from 'vitest';
import { getAllVocabulary } from '../vocabulary';
import { DEFINITION_ZH_OVERRIDES, EXAMPLE_OVERRIDES } from '../vocabulary/qualityOverrides';

const words = (s: unknown): string[] => String(s ?? '').trim().split(/\s+/).filter(Boolean);
const HAN = /[\u3400-\u9fff]/;
const hanCount = (s: unknown): number => (String(s ?? '').match(/[\u3400-\u9fff]/g) || []).length;

// The v7.1.52 vocabulary workstream: every example is a real sentence, every
// Chinese gloss is present, and the corpus stays at its published size with
// unique ids and words.
describe('v7152 vocabulary examples and glosses', () => {
  const all = getAllVocabulary();

  it('keeps the corpus at exactly 15,715 entries', () => {
    expect(all).toHaveLength(15715);
  });

  it('keeps ids unique and words unique (case-insensitive)', () => {
    expect(new Set(all.map((v) => v.id)).size).toBe(all.length);
    expect(new Set(all.map((v) => String(v.word).trim().toLowerCase())).size).toBe(all.length);
  });

  it('gives every entry an English example of at least five words', () => {
    const bad = all.filter((v) => words(v.example).length < 5);
    expect(bad.map((v) => v.id)).toEqual([]);
  });

  it('gives every entry a non-empty Chinese example translation', () => {
    const bad = all.filter((v) => !HAN.test(String(v.exampleZh ?? '')));
    expect(bad.map((v) => v.id)).toEqual([]);
  });

  it('gives every entry a Chinese definition', () => {
    const bad = all.filter((v) => hanCount(v.definitionZh) < 1);
    expect(bad.map((v) => v.id)).toEqual([]);
    // The v7.1.52 pass brought every gloss to at least two Han characters.
    expect(all.filter((v) => hanCount(v.definitionZh) < 2).map((v) => v.id)).toEqual([]);
  });

  it('keeps example sentences unique across the corpus', () => {
    const counts = new Map<string, string[]>();
    for (const v of all) {
      const key = String(v.example ?? '').trim().toLowerCase();
      counts.set(key, [...(counts.get(key) || []), v.id]);
    }
    const reused = [...counts.entries()].filter(([, ids]) => ids.length > 1);
    const maxReuse = Math.max(...[...counts.values()].map((ids) => ids.length));
    // Spec floor is <= 2; the corpus is currently fully de-duplicated.
    expect(maxReuse, `max reuse ${maxReuse}: ${JSON.stringify(reused.slice(0, 5))}`).toBeLessThanOrEqual(2);
    expect(reused.map(([sentence, ids]) => `${ids.join(',')}: ${sentence}`)).toEqual([]);
  });

  it('contains no placeholder text in examples', () => {
    const banned = ['undefined', 'TODO', 'Lorem', 'This is a sample'];
    const bad: string[] = [];
    for (const v of all) {
      for (const field of ['example', 'exampleZh'] as const) {
        const value = String(v[field] ?? '');
        for (const token of banned) {
          if (value.includes(token)) bad.push(`${v.id}.${field}: ${value}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it('authors every override as a full 8-16 word sentence with a Chinese translation', () => {
    for (const [id, [en, zh]] of Object.entries(EXAMPLE_OVERRIDES)) {
      expect(words(en).length, `${id} length`).toBeGreaterThanOrEqual(8);
      expect(words(en).length, `${id} length`).toBeLessThanOrEqual(16);
      expect(HAN.test(zh), `${id} translation`).toBe(true);
    }
    for (const [id, zh] of Object.entries(DEFINITION_ZH_OVERRIDES)) {
      expect(hanCount(zh), `${id} gloss`).toBeGreaterThanOrEqual(2);
    }
  });

  it('applies every authored override unchanged to the aggregated entry', () => {
    const byId = new Map(all.map((v) => [v.id, v]));
    for (const [id, [en, zh]] of Object.entries(EXAMPLE_OVERRIDES)) {
      const entry = byId.get(id);
      expect(entry, `missing ${id}`).toBeTruthy();
      expect(entry?.example, `${id} example`).toBe(en);
      expect(entry?.exampleZh, `${id} exampleZh`).toBe(zh);
    }
    for (const [id, zh] of Object.entries(DEFINITION_ZH_OVERRIDES)) {
      expect(byId.get(id)?.definitionZh, `${id} definitionZh`).toBe(zh);
    }
  });
});
