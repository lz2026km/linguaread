import { describe, expect, it } from 'vitest';
import { writingPrompts } from '../mega-writing-prompts';
import { megaWritingSamples } from '../mega-writing-samples';
import { megaWritingSamples5 } from '../mega-writing-samples-5';
import { countWords } from '../../utils/wordCount';

// v7.1.52 workstream C: the last 40 writing prompts (mwp3-061 ... mwp3-100)
// now have a model essay, so every prompt in the runtime bank is covered.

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

const hanChars = (text: string): number => (String(text || '').match(/[\u4e00-\u9fff]/g) || []).length;
const paragraphs = (text: string): number =>
  String(text || '').split(/\n\s*\n/).filter((paragraph) => paragraph.trim()).length;
// Four or more consecutive English words inside a Chinese field means an
// untranslated fragment; short terms such as TOEFL or Ms Conti stay allowed.
const LONG_ENGLISH_RUN = /[A-Za-z][A-Za-z'’-]*(?:\s+[A-Za-z][A-Za-z'’-]*){3,}/g;

const promptById = new Map(writingPrompts.map((prompt) => [prompt.id, prompt]));

describe('v7.1.52 writing coverage', () => {
  it('covers all 600 writing prompts with 660 model essays', () => {
    expect(writingPrompts).toHaveLength(600);
    expect(megaWritingSamples).toHaveLength(660);
    expect(new Set(megaWritingSamples.map((sample) => sample.id)).size).toBe(660);
    const covered = new Set(megaWritingSamples.map((sample) => sample.promptId));
    const missing = writingPrompts.filter((prompt) => !covered.has(prompt.id)).map((prompt) => prompt.id);
    expect(missing, `prompts without a model essay: ${missing.join(', ')}`).toEqual([]);
  });

  it('adds 40 complete samples for the previously uncovered prompt ids', () => {
    expect(megaWritingSamples5).toHaveLength(40);
    expect(new Set(megaWritingSamples5.map((sample) => sample.id)).size).toBe(40);
    expect(new Set(megaWritingSamples5.map((sample) => sample.promptId)).size).toBe(40);

    for (const sample of megaWritingSamples5) {
      expect(sample.id).toMatch(/^mws5-\d{3}$/);
      const prompt = promptById.get(sample.promptId);
      expect(prompt, `${sample.id} must target a runtime prompt`).toBeDefined();
      if (!prompt) continue;
      expect(sample.title).toBe(prompt.title);
      expect(sample.prompt).toBe(prompt.prompt);
      expect(sample.promptZh).toBe(prompt.promptZh);
      expect(sample.type).toBe(prompt.type);
      expect(sample.level).toBe(prompt.level);
      expect(sample.topic).toBe(prompt.topic);
      expect(sample.topicZh).toBe(prompt.topicZh);

      expect(sample.essay.trim().length, `${sample.id} essay`).toBeGreaterThan(0);
      expect(sample.wordCount, `${sample.id} declared word count`).toBe(countWords(sample.essay));
      expect(sample.wordCount, `${sample.id} lower bound`).toBeGreaterThanOrEqual(250);
      expect(sample.wordCount, `${sample.id} upper bound`).toBeLessThanOrEqual(380);

      expect(sample.essayZh.trim().length, `${sample.id} essayZh`).toBeGreaterThan(0);
      expect(hanChars(sample.essayZh), `${sample.id} essayZh Han characters`).toBeGreaterThanOrEqual(100);
      expect(paragraphs(sample.essayZh), `${sample.id} paragraph alignment`).toBe(paragraphs(sample.essay));
      expect(sample.essayZh.match(LONG_ENGLISH_RUN) || [], `${sample.id} essayZh English run`).toEqual([]);

      expect(sample.rubric, `${sample.id} rubric size`).toHaveLength(4);
      for (const criterion of sample.rubric) {
        expect(criterion.criterion.trim().length).toBeGreaterThan(0);
        expect(criterion.criterionZh.trim().length).toBeGreaterThan(0);
        expect(criterion.comment.trim().length).toBeGreaterThan(0);
        expect(criterion.commentZh.trim().length).toBeGreaterThan(0);
        expect(criterion.maxScore).toBe(9);
        expect(criterion.score).toBeGreaterThan(0);
        expect(criterion.score).toBeLessThanOrEqual(criterion.maxScore);
      }

      expect(hanChars(sample.feedbackZh), `${sample.id} feedbackZh`).toBeGreaterThanOrEqual(40);
      expect(sample.feedbackZh.match(LONG_ENGLISH_RUN) || [], `${sample.id} feedbackZh English run`).toEqual([]);
      expect(sample.overallBand).toBeGreaterThanOrEqual(6.5);
      expect(sample.overallBand).toBeLessThanOrEqual(8.5);

      const serialized = JSON.stringify(sample);
      for (const phrase of BANNED) {
        expect(serialized.includes(phrase), `${sample.id} contains banned phrase: ${phrase}`).toBe(false);
      }
      expect(/\bundefined\b/.test(serialized), `${sample.id} contains undefined`).toBe(false);
    }
  });

  it('reuses no essay text across the writing corpus', () => {
    expect(new Set(megaWritingSamples.map((sample) => sample.essay)).size).toBe(megaWritingSamples.length);
    const essayCounts = new Map<string, number>();
    for (const sample of megaWritingSamples) {
      const key = sample.essay.trim().toLowerCase();
      essayCounts.set(key, (essayCounts.get(key) || 0) + 1);
    }
    for (const sample of megaWritingSamples5) {
      expect(essayCounts.get(sample.essay.trim().toLowerCase()), `${sample.id} essay reused`).toBe(1);
    }
  });

  it('wires the new cohort into the aggregate without changing older samples', () => {
    const byId = new Map(megaWritingSamples.map((sample) => [sample.id, sample]));
    for (const sample of megaWritingSamples5) {
      const runtime = byId.get(sample.id);
      expect(runtime, `${sample.id} missing from aggregate`).toBeDefined();
      if (!runtime) continue;
      expect(runtime.promptId).toBe(sample.promptId);
      expect(runtime.essay).toBe(sample.essay);
    }
  });
});
