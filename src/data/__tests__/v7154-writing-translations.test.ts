import { describe, expect, it } from 'vitest';
import { megaWritingSamples } from '../mega-writing-samples';

// v7.1.54 workstream B: the 400 mws2 samples used to carry one-paragraph
// condensed summaries (186-223 Chinese characters) instead of translations.
// This file audits the whole aggregate at a high level: every mws2 essayZh is
// now a full, paragraph-aligned Chinese translation with a sane length ratio.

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
  'TODO',
  'TBD',
  'Lorem ipsum',
  '待翻译',
  '占位文本',
];

const PLACEHOLDER = /undefined|\bXXX\b|\{placeholder\}|\[insert/i;

const hanChars = (text: string): number => (String(text || '').match(/[\u4e00-\u9fff]/g) || []).length;
const englishWords = (text: string): number =>
  (String(text || '').match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || []).length;
const paragraphs = (text: string): number =>
  String(text || '').split(/\n\s*\n/).filter((paragraph) => paragraph.trim()).length;
// Four or more consecutive English words inside a Chinese field means an
// untranslated fragment; short terms such as IELTS or GDP stay allowed.
const LONG_ENGLISH_RUN = /[A-Za-z][A-Za-z'’-]*(?:\s+[A-Za-z][A-Za-z'’-]*){3,}/g;

// Verified after the v7.1.54 translation pass: mws2 translations sit around
// 1.5-1.9 Han characters per English word, like the legacy cohorts (1.2-2.0).
const MIN_RATIO = 1.1;
const MAX_RATIO = 2.4;

const mws2 = megaWritingSamples.filter((sample) => /^mws2-\d{3}$/.test(sample.id));

describe('v7.1.54 writing translations', () => {
  it('keeps the 660-sample aggregate intact with unique ids and unique essayZh', () => {
    expect(megaWritingSamples).toHaveLength(660);
    expect(new Set(megaWritingSamples.map((sample) => sample.id)).size).toBe(660);
    expect(mws2).toHaveLength(400);
    expect(new Set(megaWritingSamples.map((sample) => sample.essayZh.trim())).size).toBe(660);
  });

  it('gives every mws2 sample a full paragraph-aligned Chinese translation', () => {
    for (const sample of mws2) {
      const zh = String(sample.essayZh || '').trim();
      const enWords = englishWords(sample.essay);
      const han = hanChars(zh);
      expect(han, `${sample.id} has Han characters`).toBeGreaterThan(0);
      expect(paragraphs(zh), `${sample.id} paragraph alignment`).toBe(paragraphs(sample.essay));
      expect(han / enWords, `${sample.id} translation ratio ${(han / enWords).toFixed(2)}`).toBeGreaterThanOrEqual(
        MIN_RATIO,
      );
      expect(han / enWords, `${sample.id} translation ratio ${(han / enWords).toFixed(2)}`).toBeLessThanOrEqual(
        MAX_RATIO,
      );
      expect(zh.match(LONG_ENGLISH_RUN) || [], `${sample.id} embedded English fragment`).toEqual([]);
      expect(zh.toLowerCase(), `${sample.id} must not copy the English essay`).not.toBe(
        sample.essay.trim().toLowerCase(),
      );
      for (const token of BANNED) {
        expect(zh.includes(token), `${sample.id} contains banned token: ${token}`).toBe(false);
      }
      expect(PLACEHOLDER.test(zh), `${sample.id} contains a placeholder token`).toBe(false);
    }
  });

  it('no longer matches the old one-paragraph summary shape', () => {
    // Every mws2 English essay has five paragraphs, so a single-paragraph
    // Chinese field would still be the old condensed summary.
    for (const sample of mws2) {
      expect(paragraphs(sample.essay)).toBeGreaterThanOrEqual(4);
      expect(paragraphs(sample.essayZh), `${sample.id} is still a single-paragraph summary`).toBeGreaterThan(1);
      expect(String(sample.essayZh).length, `${sample.id} is still summary-length`).toBeGreaterThan(240);
    }
  });

  it('keeps the whole aggregate paragraph-aligned for multi-paragraph essays', () => {
    for (const sample of megaWritingSamples) {
      if (paragraphs(sample.essay) < 2) continue;
      expect(paragraphs(sample.essayZh), `${sample.id} paragraph alignment`).toBe(paragraphs(sample.essay));
    }
  });
});
