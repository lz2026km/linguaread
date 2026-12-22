import { describe, expect, it } from 'vitest';
import { megaCoreVocabulary6 } from '../vocabulary/mega-core-6';
import { getAllVocabulary } from '../vocabulary/index';
import { megaExamPapers5, MEGA_EXAMS_5_VERSION } from '../exams/mega-exams-5';
import { exams } from '../exams';
import { megaPassages7 } from '../reading/mega-passages-7';
import { readingComprehensions } from '../reading/readingComprehensions';
import { megaWritingSamples4 } from '../mega-writing-samples-4';
import { megaWritingSamples } from '../mega-writing-samples';
import { megaIdioms6 } from '../idioms/mega-idioms-6';
import { aggregatedIdioms } from '../idioms/index';
import { megaCollocations6 } from '../mega-collocations-6';
import { allCollocations } from '../collocations';
import { megaPhrasalVerbs7 } from '../mega-phrasal-7';
import { allPhrasalVerbs, getAllPhrasalVerbs } from '../phrasalVerbs';
import { countWords } from '../../utils/wordCount';

const englishWords = (text: string): number =>
  (String(text).match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || []).length;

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

const newBanks: Record<string, unknown> = {
  vocabulary: megaCoreVocabulary6,
  exams: megaExamPapers5,
  reading: megaPassages7,
  writing: megaWritingSamples4,
  idioms: megaIdioms6,
  collocations: megaCollocations6,
  phrasalVerbs: megaPhrasalVerbs7,
};

const expectUnique = (values: string[], label: string) => {
  expect(new Set(values).size, label).toBe(values.length);
};

describe('v7.1.45 mass content supplement workstream', () => {
  it('is wired into the runtime aggregators with the expected totals', () => {
    expect(getAllVocabulary()).toHaveLength(15715);
    expect(readingComprehensions).toHaveLength(1400);
    expect(megaWritingSamples).toHaveLength(660);
    expect(aggregatedIdioms).toHaveLength(1200);
    expect(allCollocations).toHaveLength(3400);
    expect(allPhrasalVerbs).toHaveLength(1500);
    expect(getAllPhrasalVerbs()).toHaveLength(1500);
    expect(exams).toHaveLength(1015);
    expect(exams.reduce((n, paper) => n + paper.questions.length, 0)).toBe(15651);
  });

  it('keeps every new bank free of template phrases and placeholder tokens', () => {
    for (const [name, bank] of Object.entries(newBanks)) {
      const serialized = JSON.stringify(bank);
      for (const phrase of BANNED) {
        expect(serialized.includes(phrase), `${name} contains banned phrase ${phrase}`).toBe(false);
      }
      expect(/\bundefined\b/i.test(serialized), `${name} contains undefined`).toBe(false);
      expect(/\bsomething\b/i.test(serialized), `${name} contains something`).toBe(false);
    }
  });

  it('adds 400 unique, complete vocabulary entries', () => {
    expect(megaCoreVocabulary6).toHaveLength(400);
    expectUnique(megaCoreVocabulary6.map((entry) => entry.id), 'vocab ids');
    expectUnique(megaCoreVocabulary6.map((entry) => entry.word.toLowerCase()), 'vocab words');
    expectUnique(megaCoreVocabulary6.map((entry) => entry.definition.toLowerCase()), 'vocab definitions');
    expectUnique(megaCoreVocabulary6.map((entry) => entry.example.toLowerCase()), 'vocab examples');
    const allowedLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const allowedPos = ['noun', 'verb', 'adjective', 'adverb', 'phrase', 'preposition', 'conjunction', 'pronoun'];
    const categories = new Set<string>();
    for (const entry of megaCoreVocabulary6) {
      expect(entry.id).toMatch(/^mc6-\d{4}$/);
      expect(entry.word.trim().length).toBeGreaterThan(0);
      expect(entry.wordZh.trim().length).toBeGreaterThan(0);
      expect(entry.phonetic.trim().length).toBeGreaterThan(0);
      expect(entry.definition.length).toBeGreaterThanOrEqual(25);
      expect(entry.definitionZh.trim().length).toBeGreaterThanOrEqual(4);
      expect(entry.partOfSpeech.trim().length).toBeGreaterThan(0);
      expect(allowedPos).toContain(entry.partOfSpeech);
      expect(allowedLevels).toContain(entry.level);
      expect(englishWords(entry.example)).toBeGreaterThanOrEqual(7);
      expect(entry.exampleZh.trim().length).toBeGreaterThanOrEqual(8);
      expect(entry.frequency).toBeGreaterThan(0);
      expect(entry.category.trim().length).toBeGreaterThan(0);
      categories.add(entry.category);
      expect(/[\u4e00-\u9fff]/.test(entry.definitionZh)).toBe(true);
      expect(/[\u4e00-\u9fff]/.test(entry.exampleZh)).toBe(true);
    }
    expect(categories.size).toBeGreaterThanOrEqual(7);
    const runtime = getAllVocabulary();
    const runtimeIds = new Set(runtime.map((entry) => entry.id));
    expect(runtime.filter((entry) => String(entry.id).startsWith('mc6-'))).toHaveLength(400);
    for (const entry of megaCoreVocabulary6) expect(runtimeIds.has(entry.id)).toBe(true);
  });

  it('adds 300 authentic exam questions with balanced keys and bilingual rationales', () => {
    expect(MEGA_EXAMS_5_VERSION).toBe('1.0.0');
    expect(megaExamPapers5).toHaveLength(15);
    expectUnique(megaExamPapers5.map((paper) => paper.id), 'exam paper ids');
    expectUnique(megaExamPapers5.map((paper) => paper.title), 'exam paper titles');
    const questions = megaExamPapers5.flatMap((paper) => paper.questions);
    expect(questions).toHaveLength(300);
    expectUnique(questions.map((question) => question.id), 'exam question ids');
    expectUnique(questions.map((question) => question.question), 'exam question stems');
    const slots = [0, 0, 0, 0];
    for (const paper of megaExamPapers5) {
      expect(paper.questions).toHaveLength(20);
      expect(paper.title.trim().length).toBeGreaterThan(0);
      expect(paper.titleZh.trim().length).toBeGreaterThan(0);
      expect(['elementary', 'junior', 'senior', 'university']).toContain(paper.level);
      expect(paper.duration || 0).toBeGreaterThan(0);
      for (const question of paper.questions) {
        expect(question.options).toHaveLength(4);
        expect(question.optionsZh).toHaveLength(4);
        expect(new Set(question.options.map((option) => option.trim().toLowerCase())).size).toBe(4);
        expect(question.options.every((option) => option.trim().length > 0)).toBe(true);
        expect(question.optionsZh!.every((option) => option.trim().length > 0)).toBe(true);
        expect(question.options.some((option) => /[\u4e00-\u9fff]/.test(option))).toBe(false);
        expect(Number.isInteger(question.correctAnswer)).toBe(true);
        expect(question.correctAnswer).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswer).toBeLessThan(4);
        slots[question.correctAnswer] += 1;
        expect(englishWords(question.explanation)).toBeGreaterThanOrEqual(20);
        expect(question.explanation).toContain(question.options[question.correctAnswer]);
        expect(question.explanation).toMatch(/strongest (?:distractor|wrong option)/i);
        expect(question.explanationZh || '').toMatch(/[\u4e00-\u9fff]/);
        expect((question.explanationZh || '').length).toBeGreaterThanOrEqual(20);
        expect(/\b(?:option|answer)\s+[a-d]\b/i.test(question.explanation)).toBe(false);
      }
    }
    expect(slots).toEqual([75, 75, 75, 75]);
    const runtimeQuestionIds = new Set(exams.flatMap((paper) => paper.questions.map((question) => question.id)));
    expect(runtimeQuestionIds.size).toBeGreaterThanOrEqual(300);
    for (const question of questions) expect(runtimeQuestionIds.has(question.id)).toBe(true);
  });

  it('adds 100 varied CEFR reading passages with questions, glosses, cloze and pairs', () => {
    expect(megaPassages7).toHaveLength(100);
    expectUnique(megaPassages7.map((passage) => passage.id), 'reading ids');
    expectUnique(megaPassages7.map((passage) => passage.title), 'reading titles');
    const cefrCounts: Record<string, number> = { A2: 0, B1: 0, B2: 0, C1: 0, C2: 0 };
    const genres = new Set<string>();
    const categories = new Set<string>();
    for (const passage of megaPassages7) {
      expect(passage.id).toMatch(/^m7-r\d{3}$/);
      expect(passage.titleZh.trim().length).toBeGreaterThan(0);
      expect(passage.passage.trim().length).toBeGreaterThan(200);
      expect(passage.passageZh.trim().length).toBeGreaterThan(80);
      expect(passage.wordCount).toBe(countWords(passage.passage));
      expect(passage.wordCount).toBeGreaterThanOrEqual(270);
      expect(passage.wordCount).toBeLessThanOrEqual(420);
      expect(Object.keys(cefrCounts)).toContain(passage.cefr);
      cefrCounts[passage.cefr] += 1;
      genres.add(passage.genre);
      expect(passage.genreZh.trim().length).toBeGreaterThan(0);
      expect(passage.category.trim().length).toBeGreaterThan(0);
      expect(passage.categoryZh.trim().length).toBeGreaterThan(0);
      categories.add(passage.category);
      expect(passage.questions).toHaveLength(5);
      passage.questions.forEach((question, index) => {
        expect(question.id).toBe(`${passage.id}-q${index + 1}`);
        expect(question.options).toHaveLength(4);
        expect(question.optionsZh).toHaveLength(4);
        expect(new Set(question.options.map((option) => option.trim().toLowerCase())).size).toBe(4);
        expect(question.optionsZh.every((option) => option.trim().length > 0)).toBe(true);
        expect(question.correctAnswer).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswer).toBeLessThan(4);
        expect(englishWords(question.explanation)).toBeGreaterThanOrEqual(20);
        expect(question.explanationZh.trim().length).toBeGreaterThanOrEqual(20);
      });
      expect(passage.vocabulary).toHaveLength(5);
      for (const gloss of passage.vocabulary!) {
        expect(gloss.word.trim().length).toBeGreaterThan(0);
        expect(gloss.meaning.trim().length).toBeGreaterThan(0);
        expect(gloss.meaningZh.trim().length).toBeGreaterThan(0);
      }
      expect(passage.fillInBlanks).toHaveLength(2);
      for (const blank of passage.fillInBlanks) {
        expect(blank.sentence).toContain('_____');
        expect(englishWords(blank.blank)).toBeGreaterThanOrEqual(3);
        expect(passage.passage).toContain(blank.blank);
        expect(blank.options).toHaveLength(4);
        expect(blank.options).toContain(blank.blank);
        expect(blank.optionsZh).toHaveLength(4);
        expect(blank.explanation.trim().length).toBeGreaterThan(10);
        expect(blank.explanationZh.trim().length).toBeGreaterThan(10);
      }
      expect(passage.matchPairs).toHaveLength(2);
      for (const pair of passage.matchPairs) {
        expect(pair.left.trim().length).toBeGreaterThan(0);
        expect(pair.right.trim().length).toBeGreaterThan(0);
        expect((pair.explanation || '').trim().length).toBeGreaterThan(10);
        expect((pair.explanationZh || '').trim().length).toBeGreaterThan(5);
      }
    }
    expect(cefrCounts).toEqual({ A2: 20, B1: 20, B2: 20, C1: 20, C2: 20 });
    expect(genres.size).toBe(6);
    expect(categories.size).toBeGreaterThanOrEqual(15);

    const runtime = readingComprehensions.filter((passage) => passage.id.startsWith('m7-r'));
    expect(runtime).toHaveLength(100);
    for (const passage of runtime) {
      expect(passage.wordCount).toBe(countWords(passage.passage));
      expect(passage.wordCount).toBeGreaterThanOrEqual(250);
      const mcqs = passage.questions.filter((question) => question.options.length === 4);
      expect(mcqs).toHaveLength(5);
      for (const question of mcqs) {
        expect(question.optionsZh).toHaveLength(4);
        expect(question.explanationZh.trim().length).toBeGreaterThan(0);
      }
      expect(passage.fillInBlanks).toHaveLength(3);
      for (const blank of passage.fillInBlanks) {
        expect(blank.optionsZh).toHaveLength(blank.options.length);
        expect(blank.optionsZh!.every((option) => option.trim().length > 0)).toBe(true);
      }
      expect(passage.matchPairs).toHaveLength(3);
    }
  });

  it('adds 60 C1/C2 model essays with rubrics and specific bilingual feedback', () => {
    expect(megaWritingSamples4).toHaveLength(60);
    expect(megaWritingSamples4.filter((sample) => sample.level === 'C1')).toHaveLength(30);
    expect(megaWritingSamples4.filter((sample) => sample.level === 'C2')).toHaveLength(30);
    expectUnique(megaWritingSamples4.map((sample) => sample.id), 'writing ids');
    expectUnique(megaWritingSamples4.map((sample) => sample.promptId), 'writing prompt ids');
    expectUnique(megaWritingSamples4.map((sample) => sample.prompt), 'writing prompts');
    expectUnique(megaWritingSamples4.map((sample) => sample.essay), 'writing essays');
    for (const sample of megaWritingSamples4) {
      expect(sample.id).toMatch(/^mws4-\d{3}$/);
      expect(sample.promptZh.trim().length).toBeGreaterThan(20);
      expect(sample.essayZh.trim().length).toBeGreaterThan(100);
      expect(sample.feedbackZh.trim().length).toBeGreaterThan(40);
      expect(/[\u4e00-\u9fff]/.test(sample.feedbackZh)).toBe(true);
      const wc = countWords(sample.essay);
      expect(wc).toBeGreaterThanOrEqual(280);
      expect(wc).toBeLessThanOrEqual(380);
      expect(sample.rubric).toHaveLength(4);
      for (const criterion of sample.rubric) {
        expect(criterion.criterion.trim().length).toBeGreaterThan(0);
        expect(criterion.comment.trim().length).toBeGreaterThan(10);
        expect(criterion.score).toBeGreaterThan(0);
        expect(criterion.maxScore).toBeGreaterThanOrEqual(criterion.score);
      }
    }
    expect(megaWritingSamples.filter((sample) => sample.level === 'C2')).toHaveLength(90);
    const runtimeById = new Map(megaWritingSamples.map((sample) => [sample.id, sample]));
    for (const sample of megaWritingSamples4) {
      const runtime = runtimeById.get(sample.id);
      expect(runtime, `missing runtime sample ${sample.id}`).toBeDefined();
      expect(runtime!.wordCount).toBe(countWords(runtime!.essay));
      expect(runtime!.wordCount).toBeGreaterThanOrEqual(280);
      expect(runtime!.wordCount).toBeLessThanOrEqual(380);
    }
  });

  it('adds 100 real idioms with origins, registers, L1 equivalents and full examples', () => {
    expect(megaIdioms6).toHaveLength(100);
    expectUnique(megaIdioms6.map((idiom) => String(idiom.id)), 'idiom ids');
    expectUnique(megaIdioms6.map((idiom) => idiom.phrase.toLowerCase()), 'idiom phrases');
    expectUnique(megaIdioms6.map((idiom) => idiom.example.toLowerCase()), 'idiom examples');
    for (const idiom of megaIdioms6) {
      expect(idiom.phrase.trim().length).toBeGreaterThan(0);
      expect(idiom.meaning.trim().length).toBeGreaterThanOrEqual(20);
      expect(idiom.meaningZh.trim().length).toBeGreaterThan(0);
      expect(idiom.origin.trim().length).toBeGreaterThan(20);
      expect(idiom.l1Equivalent.trim().length).toBeGreaterThan(0);
      expect(['formal', 'neutral', 'informal', 'slang']).toContain(idiom.register);
      expect(englishWords(idiom.example)).toBeGreaterThanOrEqual(10);
      const keyWords = idiom.phrase.toLowerCase().split(/\s+/).filter((word) => word.length >= 4);
      expect(keyWords.some((word) => idiom.example.toLowerCase().includes(word)), `example for ${idiom.phrase}`).toBe(true);
      expect(idiom.exampleZh.trim().length).toBeGreaterThan(5);
      expect(idiom.category.trim().length).toBeGreaterThan(0);
    }
    const aggregatedPhrases = new Set(aggregatedIdioms.map((idiom) => idiom.idiom.trim().toLowerCase()));
    for (const idiom of megaIdioms6) {
      expect(aggregatedPhrases.has(idiom.phrase.trim().toLowerCase()), `missing idiom ${idiom.phrase}`).toBe(true);
    }
    expect(aggregatedIdioms.filter((idiom) => idiom.key.startsWith('mega6-'))).toHaveLength(100);
    expect(aggregatedIdioms.filter((idiom) => idiom.key.startsWith('mega6-')).every((idiom) => !!idiom.meaningZh && !!idiom.exampleZh && !!idiom.origin && !!idiom.register && !!idiom.l1Equivalent)).toBe(true);
  });

  it('adds 200 unique collocations split 80/70/50 across domains', () => {
    expect(megaCollocations6).toHaveLength(200);
    expectUnique(megaCollocations6.map((entry) => entry.id), 'collocation ids');
    expectUnique(megaCollocations6.map((entry) => entry.collocation.toLowerCase()), 'collocation pairs');
    expectUnique(megaCollocations6.map((entry) => entry.definition.toLowerCase()), 'collocation definitions');
    expectUnique(megaCollocations6.map((entry) => entry.example.toLowerCase()), 'collocation examples');
    const categoryCounts = megaCollocations6.reduce<Record<string, number>>((acc, entry) => {
      acc[entry.category] = (acc[entry.category] || 0) + 1;
      return acc;
    }, {});
    expect(categoryCounts).toEqual({ academic: 80, business: 70, general: 50 });
    for (const entry of megaCollocations6) {
      expect(entry.id).toMatch(/^mc6-\d{4}$/);
      expect(entry.collocation.trim().split(/\s+/).length).toBeGreaterThanOrEqual(2);
      expect(entry.collocationZh.trim().length).toBeGreaterThan(0);
      expect(entry.definition.length).toBeGreaterThanOrEqual(34);
      expect(entry.definitionZh.length).toBeGreaterThanOrEqual(24);
      expect(entry.partOfSpeech.trim().length).toBeGreaterThan(0);
      expect(englishWords(entry.example)).toBeGreaterThanOrEqual(7);
      expect(entry.exampleZh.trim().length).toBeGreaterThan(8);
      expect(/[\u4e00-\u9fff]/.test(entry.definitionZh)).toBe(true);
      expect(/[\u4e00-\u9fff]/.test(entry.exampleZh)).toBe(true);
    }
    const runtimePairs = new Map(allCollocations.map((entry) => [entry.id, entry]));
    for (const entry of megaCollocations6) {
      const runtime = runtimePairs.get(entry.id);
      expect(runtime, `missing collocation ${entry.collocation}`).toBeDefined();
      expect(runtime!.collocation.toLowerCase()).toBe(entry.collocation.toLowerCase());
      expect(runtime!.definition.length).toBeGreaterThanOrEqual(34);
      expect(runtime!.definitionZh.length).toBeGreaterThanOrEqual(24);
    }
    expect(allCollocations.filter((entry) => entry.id.startsWith('mc6-'))).toHaveLength(200);
  });

  it('adds 100 phrasal verbs with unique verb+particle pairs and natural examples', () => {
    expect(megaPhrasalVerbs7).toHaveLength(100);
    expectUnique(megaPhrasalVerbs7.map((entry) => entry.id), 'phrasal ids');
    expectUnique(megaPhrasalVerbs7.map((entry) => entry.verb.toLowerCase()), 'phrasal verbs');
    expectUnique(megaPhrasalVerbs7.map((entry) => entry.example.toLowerCase()), 'phrasal examples');
    const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    for (const entry of megaPhrasalVerbs7) {
      expect(entry.id).toMatch(/^pv-m7-\d{4}$/);
      expect(entry.verb.trim().split(/\s+/).length).toBeGreaterThanOrEqual(2);
      expect(entry.meaning.trim().length).toBeGreaterThanOrEqual(20);
      expect(entry.meaningZh.trim().length).toBeGreaterThanOrEqual(3);
      expect(englishWords(entry.example)).toBeGreaterThanOrEqual(7);
      expect(entry.exampleZh.trim().length).toBeGreaterThan(8);
      expect(levels).toContain(entry.level);
      expect(['formal', 'neutral', 'informal']).toContain(entry.register);
      expect(entry.category.trim().length).toBeGreaterThan(0);
    }
    expectUnique(allPhrasalVerbs.map((entry) => entry.id), 'aggregated phrasal ids');
    expectUnique(allPhrasalVerbs.map((entry) => entry.verb.trim().toLowerCase()), 'aggregated phrasal verbs');
    const runtimeById = new Map(allPhrasalVerbs.map((entry) => [entry.id, entry]));
    for (const entry of megaPhrasalVerbs7) {
      const runtime = runtimeById.get(entry.id);
      expect(runtime, `missing phrasal verb ${entry.verb}`).toBeDefined();
      expect(runtime!.verb.toLowerCase()).toBe(entry.verb.toLowerCase());
      expect(englishWords(runtime!.example)).toBeGreaterThanOrEqual(7);
    }
    expect(allPhrasalVerbs.filter((entry) => entry.id.startsWith('pv-m7-'))).toHaveLength(100);
    expect(getAllPhrasalVerbs().filter((entry) => entry.id.startsWith('pv-m7-'))).toHaveLength(100);
  });
});
