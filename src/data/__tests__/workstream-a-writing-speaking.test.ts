import { describe, expect, it } from 'vitest';
import { writingPrompts, megaWritingPrompts2 } from '../mega-writing-prompts';
import { megaWritingSamples } from '../mega-writing-samples';
import { megaWritingSamples2 } from '../mega-writing-samples-2';
import { megaSpeakingScores, megaSpeakingScores2 } from '../mega-speaking-scores';
import { allOralScenarios } from '../oral/index';
import { megaOralScenarios4 } from '../oral/mega-scenarios-4';

const words = (s: string): number => (String(s || '').match(/[A-Za-z0-9'’-]+/g) || []).length;
const sentences = (s: string): string[] => String(s).split(/(?<=[.!?])\s+/).map((x) => x.trim());
const badZh = (s: string): boolean => /[A-Za-z]{20}/.test(s);

describe('content workstream A v7.1.35 - writing, speaking and oral', () => {
  it('delivers 500 writing prompts with unique, bilingual, topic-specific text', () => {
    expect(writingPrompts.length).toBeGreaterThanOrEqual(500);
    expect(megaWritingPrompts2).toHaveLength(400);
    expect(new Set(writingPrompts.map((p) => p.id)).size).toBe(writingPrompts.length);
    expect(new Set(megaWritingPrompts2.map((p) => p.prompt)).size).toBe(400);
    expect(megaWritingPrompts2.every((p) => words(p.prompt) >= 100 && words(p.prompt) <= 180)).toBe(true);
    expect(megaWritingPrompts2.every((p) => p.tipsZh && p.rubric.length === 4 && p.rubricZh.length === 4)).toBe(true);
    expect(megaWritingPrompts2.every((p) => !badZh(p.promptZh) && !badZh(p.tipsZh))).toBe(true);
    expect(new Set(megaWritingPrompts2.map((p) => p.type)).size).toBeGreaterThanOrEqual(8);
    const seen = new Map<string, number>();
    megaWritingPrompts2.forEach((p) => sentences(p.prompt).forEach((s) => s.length > 25 && seen.set(s, (seen.get(s) || 0) + 1)));
    expect(Math.max(0, ...seen.values())).toBeLessThanOrEqual(3);
  });

  it('delivers 500 model essays with per-criterion scores and specific feedback', () => {
    expect(megaWritingSamples.length).toBeGreaterThanOrEqual(500);
    expect(megaWritingSamples2).toHaveLength(400);
    expect(new Set(megaWritingSamples.map((s) => s.id)).size).toBe(megaWritingSamples.length);
    expect(new Set(megaWritingSamples2.map((s) => s.essay)).size).toBe(400);
    expect(megaWritingSamples2.every((s) => s.wordCount >= 250 && s.wordCount <= 380)).toBe(true);
    expect(megaWritingSamples2.every((s) => s.rubric.length === 4 && s.feedbackZh.length >= 80)).toBe(true);
    expect(megaWritingSamples2.every((s) => !!s.essayZh && !badZh(s.essayZh) && !badZh(s.feedbackZh))).toBe(true);
    const ids = new Set(megaWritingPrompts2.map((p) => p.id));
    expect(megaWritingSamples2.every((s) => ids.has(s.promptId))).toBe(true);
    expect(megaWritingSamples2.every((s) => s.prompt.length > 100)).toBe(true);
    const seen = new Map<string, number>();
    megaWritingSamples2.forEach((s) => sentences(s.essay).forEach((x) => x.length > 25 && seen.set(x, (seen.get(x) || 0) + 1)));
    expect(Math.max(0, ...seen.values())).toBeLessThanOrEqual(3);
  });

  it('delivers 300 speaking samples with transcript-estimated pronunciation feedback', () => {
    expect(megaSpeakingScores.length).toBeGreaterThanOrEqual(300);
    expect(megaSpeakingScores2).toHaveLength(250);
    expect(new Set(megaSpeakingScores.map((s) => s.id)).size).toBe(megaSpeakingScores.length);
    expect(new Set(megaSpeakingScores2.map((s) => s.transcript)).size).toBe(250);
    expect(megaSpeakingScores2.every((s) => s.wordCount >= 120 && s.wordCount <= 220)).toBe(true);
    expect(megaSpeakingScores2.every((s) => s.overallBand >= 5 && s.overallBand <= 8)).toBe(true);
    expect(megaSpeakingScores2.every((s) => s.criteria.length === 4)).toBe(true);
    expect(megaSpeakingScores2.every((s) => s.criteria[3].comment.startsWith('Estimated from the transcript:') && s.criteria[3].commentZh.startsWith('据文本估计：'))).toBe(true);
    expect(megaSpeakingScores2.every((s) => !badZh(s.promptZh) && s.strengthsZh.length === 3 && s.improvementsZh.length === 3 && s.tipsZh.length === 3)).toBe(true);
  });

  it('delivers 500 oral scenarios with unique multi-turn dialogues', () => {
    expect(allOralScenarios.length).toBeGreaterThanOrEqual(500);
    expect(megaOralScenarios4).toHaveLength(330);
    expect(new Set(allOralScenarios.map((s) => s.id)).size).toBe(allOralScenarios.length);
    expect(new Set(megaOralScenarios4.map((s) => s.modelDialogue.map((t) => t.english).join(' '))).size).toBe(330);
    expect(megaOralScenarios4.every((s) => s.modelDialogue.length >= 8 && s.modelDialogue.length <= 12)).toBe(true);
    expect(megaOralScenarios4.every((s) => s.rubric.length === 4 && s.keyPhrases.length >= 5 && s.keyPhrases.length <= 8)).toBe(true);
    expect(megaOralScenarios4.every((s) => s.tipsZh.length === s.tips.length && !!s.situationZh)).toBe(true);
    expect(new Set(megaOralScenarios4.map((s) => s.category)).size).toBeGreaterThanOrEqual(8);
    const seen = new Map<string, number>();
    megaOralScenarios4.forEach((s) => s.modelDialogue.forEach((t) => sentences(t.english).forEach((x) => x.length > 25 && seen.set(x, (seen.get(x) || 0) + 1))));
    expect(Math.max(0, ...seen.values())).toBeLessThanOrEqual(3);
  });
});
