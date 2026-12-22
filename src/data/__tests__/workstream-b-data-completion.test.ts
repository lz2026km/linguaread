import { describe, expect, it } from 'vitest';
import { megaWritingSamples } from '../mega-writing-samples';
import { aggregatedIdioms } from '../idioms/index';

const BANNED = [
  'The teacher explained the word',
  'The original sentence is',
  'relates to the idea of',
  'the only option that fits the meaning and the context given here',
  'a concept that people commonly meet',
  'especially when someone makes a deliberate choice',
  'describes the way an action happens, namely',
  '指在具体情境中出现的相关概念或行为',
  'The correct option is ""',
];

const words = (text: string): number => (String(text || '').trim().match(/\S+/g) || []).length;
const englishWords = (text: string): number =>
  (String(text || '').match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || []).length;
const hanChars = (text: string): number => (String(text || '').match(/[\u4e00-\u9fff]/g) || []).length;
const paragraphs = (text: string): number => String(text || '').split(/\n\s*\n/).filter((p) => p.trim()).length;
// Four or more consecutive English words embedded in a Chinese translation is
// treated as an untranslated fragment; single tokens such as AI or PDF stay allowed.
const LONG_ENGLISH_RUN = /[A-Za-z][A-Za-z'’-]*(?:\s+[A-Za-z][A-Za-z'’-]*){3,}/g;

type SampleWithZh = (typeof megaWritingSamples)[number] & { essayZh?: string };

const samples = megaWritingSamples as SampleWithZh[];

describe('workstream B data completion (v7.1.50): essay translations and idiom examples', () => {
  it('keeps 660 writing samples with complete bilingual essay translations', () => {
    expect(megaWritingSamples).toHaveLength(660);
    expect(new Set(megaWritingSamples.map((sample) => sample.id)).size).toBe(660);
    for (const sample of samples) {
      expect(typeof sample.essayZh, `${sample.id} is missing essayZh`).toBe('string');
      const zh = String(sample.essayZh || '').trim();
      const enWords = englishWords(sample.essay);
      expect(enWords, `${sample.id} English essay word count`).toBeGreaterThanOrEqual(250);
      expect(enWords, `${sample.id} English essay word count`).toBeLessThanOrEqual(400);
      expect(hanChars(zh), `${sample.id} Chinese translation must contain Han characters`).toBeGreaterThanOrEqual(
        Math.round(enWords * 0.4),
      );
      expect(zh.length, `${sample.id} translation length sane`).toBeGreaterThanOrEqual(Math.round(enWords * 0.45));
      expect(zh.length, `${sample.id} translation not bloated`).toBeLessThanOrEqual(enWords * 5);
      expect(zh.toLowerCase(), `${sample.id} translation must not equal the English essay`).not.toBe(
        sample.essay.trim().toLowerCase(),
      );
      const englishRuns = zh.match(LONG_ENGLISH_RUN) || [];
      expect(
        englishRuns,
        `${sample.id} essayZh contains an embedded English fragment: ${englishRuns.slice(0, 2).join(' | ')}`,
      ).toEqual([]);
      const feedback = String(sample.feedbackZh || '').trim();
      expect(feedback.length, `${sample.id} feedbackZh must remain non-empty`).toBeGreaterThan(0);
      expect(hanChars(feedback), `${sample.id} feedbackZh must be Chinese`).toBeGreaterThan(0);
      const feedbackRuns = feedback.match(LONG_ENGLISH_RUN) || [];
      expect(
        feedbackRuns,
        `${sample.id} feedbackZh contains an embedded English fragment: ${feedbackRuns.slice(0, 2).join(' | ')}`,
      ).toEqual([]);
    }
  });

  it('gives all 660 samples full paragraph-aligned translations', () => {
    const legacy = samples.filter((sample) => /^mws-\d{3}$/.test(sample.id));
    const mws2 = samples.filter((sample) => /^mws2-\d{3}$/.test(sample.id));
    const mws3 = samples.filter((sample) => /^mws3-/.test(sample.id));
    const mws4 = samples.filter((sample) => /^mws4-/.test(sample.id));
    expect(legacy).toHaveLength(100);
    expect(mws2).toHaveLength(400);
    expect(mws3).toHaveLength(60);
    expect(mws4).toHaveLength(60);
    expect(samples).toHaveLength(660);
    for (const sample of samples) {
      const zh = String(sample.essayZh || '');
      const enWords = englishWords(sample.essay);
      expect(paragraphs(zh), `${sample.id} paragraph alignment`).toBe(paragraphs(sample.essay));
      expect(hanChars(zh), `${sample.id} full translation ratio`).toBeGreaterThanOrEqual(Math.round(enWords * 1.05));
      expect(hanChars(zh), `${sample.id} translation ratio upper bound`).toBeLessThanOrEqual(Math.round(enWords * 2.4));
      expect(zh.match(LONG_ENGLISH_RUN) || [], `${sample.id} embedded English fragment`).toEqual([]);
    }
    for (const sample of legacy) {
      const zh = String(sample.essayZh || '');
      expect(
        /[A-Za-z]{4,}/.test(zh.replace(/IELTS|GDP|CEO|WHO|TV|AI|UK|US|USA|EU/gi, '')),
        `${sample.id} leftover English`,
      ).toBe(false);
    }
    const serialized = JSON.stringify(megaWritingSamples);
    for (const phrase of BANNED) expect(serialized.includes(phrase), `banned phrase in samples: ${phrase}`).toBe(false);
    expect(/\bundefined\b/.test(serialized), 'undefined token in samples').toBe(false);
  });

  it('keeps all 1,200 aggregated idioms at 8+ word examples with Chinese translations and no repeats', () => {
    expect(aggregatedIdioms).toHaveLength(1200);
    expect(new Set(aggregatedIdioms.map((idiom) => idiom.key)).size).toBe(1200);
    expect(new Set(aggregatedIdioms.map((idiom) => idiom.idiom.trim().toLowerCase())).size).toBe(1200);
    for (const idiom of aggregatedIdioms) {
      const count = words(idiom.example);
      expect(count, `${idiom.key} (${idiom.idiom}) example too short: "${idiom.example}"`).toBeGreaterThanOrEqual(8);
      expect(count, `${idiom.key} (${idiom.idiom}) example unexpectedly long`).toBeLessThanOrEqual(26);
      const zh = String(idiom.exampleZh || '').trim();
      expect(hanChars(zh), `${idiom.key} (${idiom.idiom}) missing Chinese example translation`).toBeGreaterThanOrEqual(4);
      expect(zh.length, `${idiom.key} exampleZh length sane`).toBeLessThanOrEqual(160);
    }
    const freq = new Map<string, number>();
    for (const idiom of aggregatedIdioms) {
      const key = idiom.example.trim().toLowerCase();
      freq.set(key, (freq.get(key) || 0) + 1);
    }
    expect(Math.max(...freq.values()), 'no example sentence repeated more than 3 times').toBeLessThanOrEqual(3);
    const serialized = JSON.stringify(aggregatedIdioms);
    for (const phrase of BANNED) expect(serialized.includes(phrase), `banned phrase in idioms: ${phrase}`).toBe(false);
    expect(/\bundefined\b/.test(serialized), 'undefined token in idioms').toBe(false);
  });
});
