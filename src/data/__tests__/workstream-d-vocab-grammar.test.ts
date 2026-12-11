import { describe, expect, it } from 'vitest';
import { getAllVocabulary } from '../vocabulary/index';
import { megaCoreVocabulary5 } from '../vocabulary/mega-core-5';
import { grammarData } from '../grammar';

const words = (s: string): number => s.trim().split(/\s+/).filter(Boolean).length;

describe('workstream D - vocabulary and grammar expansion', () => {
  it('vocabulary clears the 14,000 target with unique real entries', () => {
    const all = getAllVocabulary();
    expect(all.length).toBeGreaterThanOrEqual(14000);
    expect(megaCoreVocabulary5.length).toBeGreaterThanOrEqual(1600);
    const normalized = all.map((v: { word?: string }) => String(v.word || '').trim().toLowerCase()).filter(Boolean);
    expect(new Set(normalized).size).toBe(normalized.length);
    expect(all.every((v: { word?: string; definition?: string; example?: string }) =>
      !!v.word && !!v.definition && !!v.example)).toBe(true);
    const banned = ['describes the way an action happens', 'a concept that people commonly meet',
      '指在具体情境中出现的相关概念或行为', 'The teacher explained the word',
      'Nobody could agree on how to measure', 'deserve a closer look', 'changed between the first and second drafts'];
    const newBank = JSON.stringify(megaCoreVocabulary5);
    banned.forEach((phrase) => expect(newBank).not.toContain(phrase));
    expect(new Set(megaCoreVocabulary5.map((v) => v.definition)).size).toBe(megaCoreVocabulary5.length);
  });

  it('grammar clears the 2,000 target with 200 complete advanced lessons', () => {
    expect(grammarData.length).toBeGreaterThanOrEqual(2000);
    const mg4 = grammarData.filter((g) => g.id.startsWith('mg4-')) as unknown as Array<{
      content: string; contentZh?: string; exercises?: Array<{ answer: string; answerZh: string }>; cefr?: string;
    }>;
    expect(mg4.length).toBe(200);
    expect(mg4.every((g) => words(g.content) >= 160)).toBe(true);
    expect(mg4.every((g) => !!g.contentZh?.trim())).toBe(true);
    expect(mg4.every((g) => (g.exercises?.length || 0) === 5)).toBe(true);
    expect(mg4.every((g) => g.exercises!.every((e) => !!e.answer.trim() && !!e.answerZh.trim()))).toBe(true);
    expect(new Set(grammarData.map((g) => g.id)).size).toBe(grammarData.length);
  });
});
