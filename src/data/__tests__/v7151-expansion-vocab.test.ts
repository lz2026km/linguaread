import { describe, expect, it } from 'vitest';
import { megaVocab6 } from '../vocabulary/mega-vocab-6';
import { getAllVocabulary } from '../vocabulary/index';
import { megaCollocations7 } from '../mega-collocations-7';
import { allCollocations } from '../collocations';

const englishWords = (text: string): number =>
  (String(text).match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || []).length;

const normalize = (value: string): string => value.replace(/\s+/g, ' ').trim().toLowerCase();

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
  'In everyday use it appears like this',
  'is a conventional combination used to express',
  '这一常用搭配',
];

const PLACEHOLDER = /\bundefined\b|\bTODO\b|Lorem ipsum|This is a sample|\bsomething\b/i;

const ALLOWED_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const ALLOWED_VOCAB_POS = ['noun', 'verb', 'adjective', 'adverb', 'phrase', 'preposition', 'conjunction', 'pronoun'];
const ALLOWED_COLLOCATION_POS = [
  'verb+noun', 'verb+prep', 'verb+adverb', 'verb+adjective', 'adjective+noun', 'noun+noun',
  'adverb+adjective', 'noun+prep', 'phrase',
];

type RuntimeVocab = {
  id: string;
  word: string;
  wordZh?: string;
  phonetic: string;
  definition: string;
  definitionZh: string;
  partOfSpeech: string;
  level: string;
  example: string;
  exampleZh: string;
  frequency: number;
  category?: string;
};

type RuntimeCollocation = {
  id: string;
  collocation: string;
  collocationZh: string;
  definition?: string;
  definitionZh?: string;
  partOfSpeech: string;
  example: string;
  exampleZh: string;
  category: string;
};

describe('v7.1.51 content expansion workstream B - vocabulary and collocations', () => {
  it('wires the new banks into the runtime aggregators with the expected totals', () => {
    expect(megaVocab6).toHaveLength(400);
    expect(megaCollocations7).toHaveLength(200);
    expect(getAllVocabulary()).toHaveLength(15715);
    expect(allCollocations).toHaveLength(3400);
    const vocabRuntime = getAllVocabulary() as unknown as RuntimeVocab[];
    const collocationRuntime = allCollocations as unknown as RuntimeCollocation[];
    expect(vocabRuntime.filter((entry) => String(entry.id).startsWith('mv6-'))).toHaveLength(400);
    expect(collocationRuntime.filter((entry) => String(entry.id).startsWith('mc7-'))).toHaveLength(200);
  });

  it('adds 400 authentic vocabulary entries with unique headwords and complete bilingual fields', () => {
    expect(megaVocab6).toHaveLength(400);
    const ids = megaVocab6.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(400);
    const normalizedWords = megaVocab6.map((entry) => normalize(entry.word));
    expect(new Set(normalizedWords).size).toBe(400);
    expect(new Set(megaVocab6.map((entry) => entry.definition.toLowerCase())).size).toBe(400);
    expect(new Set(megaVocab6.map((entry) => entry.example.toLowerCase())).size).toBe(400);

    const categories = new Set<string>();
    const levels = new Set<string>();
    const partsOfSpeech = new Set<string>();
    const serialized = JSON.stringify(megaVocab6);
    for (const phrase of BANNED) expect(serialized).not.toContain(phrase);
    expect(PLACEHOLDER.test(serialized)).toBe(false);

    megaVocab6.forEach((entry, index) => {
      expect(entry.id).toBe(`mv6-${String(index + 1).padStart(4, '0')}`);
      expect(entry.word.trim().length).toBeGreaterThan(0);
      expect(/^[A-Za-z][A-Za-z' -]*$/.test(entry.word), `word ${entry.word}`).toBe(true);
      expect(/[\u4e00-\u9fff]/.test(entry.wordZh)).toBe(true);
      expect(entry.phonetic).toMatch(/^\/.+\/$/);
      expect(entry.definition.length).toBeGreaterThanOrEqual(25);
      expect(/[A-Za-z]/.test(entry.definition)).toBe(true);
      expect(entry.definitionZh.trim().length).toBeGreaterThanOrEqual(4);
      expect(/[\u4e00-\u9fff]/.test(entry.definitionZh)).toBe(true);
      expect(ALLOWED_VOCAB_POS).toContain(entry.partOfSpeech);
      expect(ALLOWED_LEVELS).toContain(entry.level);
      expect(englishWords(entry.example)).toBeGreaterThanOrEqual(7);
      expect(entry.exampleZh.trim().length).toBeGreaterThanOrEqual(8);
      expect(/[\u4e00-\u9fff]/.test(entry.exampleZh)).toBe(true);
      expect(Number.isInteger(entry.frequency)).toBe(true);
      expect(entry.frequency).toBeGreaterThanOrEqual(1);
      expect(entry.frequency).toBeLessThanOrEqual(100);
      expect(entry.category.trim().length).toBeGreaterThan(0);
      categories.add(entry.category);
      levels.add(entry.level);
      partsOfSpeech.add(entry.partOfSpeech);
    });

    expect(categories.size).toBeGreaterThanOrEqual(12);
    expect(levels.size).toBeGreaterThanOrEqual(4);
    expect(partsOfSpeech.size).toBeGreaterThanOrEqual(5);
    for (const pos of ['noun', 'verb', 'adjective', 'adverb', 'phrase']) {
      expect(partsOfSpeech.has(pos), `missing part of speech ${pos}`).toBe(true);
    }
    const advancedLevels = megaVocab6.filter((entry) => ['B2', 'C1', 'C2'].includes(entry.level)).length;
    expect(advancedLevels).toBeGreaterThanOrEqual(300);
  });

  it('keeps every new vocabulary entry after runtime quality transforms without collisions', () => {
    const runtime = getAllVocabulary() as unknown as RuntimeVocab[];
    const legacyWords = new Set(
      runtime.filter((entry) => !String(entry.id).startsWith('mv6-')).map((entry) => normalize(String(entry.word))),
    );
    const runtimeById = new Map(runtime.map((entry) => [entry.id, entry]));
    for (const entry of megaVocab6) {
      expect(legacyWords.has(normalize(entry.word)), `collision with existing word ${entry.word}`).toBe(false);
      const live = runtimeById.get(entry.id);
      expect(live, `missing runtime vocabulary ${entry.id}`).toBeDefined();
      expect(live!.word).toBe(entry.word);
      expect(live!.definition).toBe(entry.definition);
      expect(live!.definitionZh).toBe(entry.definitionZh);
      expect(live!.example).toBe(entry.example);
      expect(live!.exampleZh).toBe(entry.exampleZh);
      expect(live!.level).toBe(entry.level);
      expect(live!.partOfSpeech).toBe(entry.partOfSpeech);
      expect(live!.category).toBe(entry.category);
    }
  });

  it('adds 200 authentic collocations with unique pairs, varied patterns and complete bilingual fields', () => {
    expect(megaCollocations7).toHaveLength(200);
    const ids = megaCollocations7.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(200);
    const normalizedPairs = megaCollocations7.map((entry) => normalize(entry.collocation));
    expect(new Set(normalizedPairs).size).toBe(200);
    expect(new Set(megaCollocations7.map((entry) => entry.definition.toLowerCase())).size).toBe(200);
    expect(new Set(megaCollocations7.map((entry) => entry.example.toLowerCase())).size).toBe(200);

    const categories = new Set<string>();
    const partsOfSpeech = new Set<string>();
    const serialized = JSON.stringify(megaCollocations7);
    for (const phrase of BANNED) expect(serialized).not.toContain(phrase);
    expect(PLACEHOLDER.test(serialized)).toBe(false);

    megaCollocations7.forEach((entry, index) => {
      expect(entry.id).toBe(`mc7-${String(index + 1).padStart(4, '0')}`);
      expect(entry.collocation.trim().split(/\s+/).length).toBeGreaterThanOrEqual(2);
      expect(entry.collocationZh.trim().length).toBeGreaterThanOrEqual(2);
      expect(/[\u4e00-\u9fff]/.test(entry.collocationZh)).toBe(true);
      expect(entry.definition.length).toBeGreaterThanOrEqual(34);
      expect(entry.definitionZh.length).toBeGreaterThanOrEqual(24);
      expect(/[\u4e00-\u9fff]/.test(entry.definitionZh)).toBe(true);
      expect(ALLOWED_COLLOCATION_POS).toContain(entry.partOfSpeech);
      expect(englishWords(entry.example)).toBeGreaterThanOrEqual(7);
      expect(entry.exampleZh.trim().length).toBeGreaterThanOrEqual(10);
      expect(/[\u4e00-\u9fff]/.test(entry.exampleZh)).toBe(true);
      expect(entry.category.trim().length).toBeGreaterThan(0);
      categories.add(entry.category);
      partsOfSpeech.add(entry.partOfSpeech);
    });

    expect(categories.size).toBeGreaterThanOrEqual(10);
    expect(partsOfSpeech.size).toBeGreaterThanOrEqual(6);
  });

  it('keeps every new collocation after runtime transforms without collisions', () => {
    const runtime = allCollocations as unknown as RuntimeCollocation[];
    const legacyPairs = new Set(
      runtime.filter((entry) => !String(entry.id).startsWith('mc7-')).map((entry) => normalize(String(entry.collocation))),
    );
    const runtimeById = new Map(runtime.map((entry) => [entry.id, entry]));
    for (const entry of megaCollocations7) {
      expect(legacyPairs.has(normalize(entry.collocation)), `collision with existing collocation ${entry.collocation}`).toBe(false);
      const live = runtimeById.get(entry.id);
      expect(live, `missing runtime collocation ${entry.id}`).toBeDefined();
      expect(live!.collocation).toBe(entry.collocation);
      expect(live!.collocationZh).toBe(entry.collocationZh);
      expect(live!.definition).toBe(entry.definition);
      expect(live!.definitionZh).toBe(entry.definitionZh);
      expect(live!.example).toBe(entry.example);
      expect(live!.exampleZh).toBe(entry.exampleZh);
      expect(live!.partOfSpeech).toBe(entry.partOfSpeech);
      expect(live!.category).toBe(entry.category);
      expect(live!.definition!.length).toBeGreaterThanOrEqual(34);
      expect(live!.definitionZh!.length).toBeGreaterThanOrEqual(24);
    }
  });
});
