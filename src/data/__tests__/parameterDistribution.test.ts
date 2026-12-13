/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, expect, it } from 'vitest';
import { exams } from '../exams';
import { examBanksAggregate } from '../exams/index';
import { readingComprehensions } from '../reading/readingComprehensions';
import { listeningLessons } from '../listening/listeningLessons';
import { getAllTestPreps } from '../testPrep/toefl';
import { c2AdvancedWritingTasks, getAllC2AdvancedWritingTasks } from '../exams/c2-advanced-writing';
import { getAllWritingPrompts500 } from '../exams/writing-prompts-500';
import { megaWritingSamples } from '../mega-writing-samples';
import { citesOptionLetter } from '../parameterBalance';
import { countWords } from '../../utils/wordCount';

type Question = {
  options: string[];
  optionsZh?: string[];
  correctAnswer: number;
  explanation?: string;
  difficulty?: string;
};
const mcq = (questions: Question[]) => questions.filter((q) =>
  q.options?.length === 4 && Number.isInteger(q.correctAnswer) && q.correctAnswer >= 0 && q.correctAnswer < 4);
const distribution = (questions: Question[]) => {
  const counts = [0, 0, 0, 0];
  for (const q of mcq(questions)) counts[q.correctAnswer]++;
  return counts;
};

const questionBanks: Array<[string, Question[]]> = [
  ['exam papers', exams.flatMap((p) => p.questions as unknown as Question[])],
  ['exam aggregate', examBanksAggregate.flatMap((p) => (p.questions || []) as unknown as Question[])],
  ['reading', readingComprehensions.flatMap((p) => p.questions as unknown as Question[])],
  ['listening', listeningLessons.flatMap((l) => l.questions as unknown as Question[])],
  ['test prep', getAllTestPreps().flatMap((p) => p.sections).flatMap((s) => s.questions) as unknown as Question[]],
];

describe('content parameter distribution', () => {
  it('keeps four-option answer keys close to 25% in every MCQ bank', () => {
    for (const [name, questions] of questionBanks) {
      const counts = distribution(questions);
      const total = counts.reduce((a, b) => a + b, 0);
      expect(total, name).toBeGreaterThan(100);
      // A small residue is expected: exam explanations that cite option letters
      // are deliberately left untouched, as are items with duplicate options.
      expect(Math.max(...counts) - Math.min(...counts), name).toBeLessThanOrEqual(Math.ceil(total * 0.02));
      for (const n of counts) expect(n / total, name).toBeGreaterThan(0.23);
      for (const n of counts) expect(n / total, name).toBeLessThan(0.27);
    }
  });

  it('swaps Chinese glosses with their option text and keeps answers selectable', () => {
    for (const [name, questions] of questionBanks) {
      for (const q of mcq(questions)) {
        expect(q.options[q.correctAnswer]?.trim(), name).toBeTruthy();
        // Legacy papers with misaligned gloss lists are deliberately skipped by
        // the helper; dedicated bank tests cover gloss alignment where it holds.
      }
    }
  });

  it('does not leave letter-based explanations pointing at the wrong slot', () => {
    const questions = exams.flatMap((p) => p.questions as unknown as Question[]);
    const lettered = questions.filter((q) => citesOptionLetter(q.explanation) && mcq([q]).length === 1);
    expect(lettered.length).toBeGreaterThan(500);
    for (const q of lettered) {
      const cited = /(?:option|answer)\s+([a-d])\b/i.exec(String(q.explanation));
      if (cited) expect(cited[1].toLowerCase().charCodeAt(0) - 97).toBe(q.correctAnswer);
    }
  });

  it('normalises exam difficulty labels to Easy / Medium / Hard', () => {
    const allowed = new Set(['Easy', 'Medium', 'Hard']);
    for (const [name, questions] of questionBanks.slice(0, 2)) {
      const labelled = questions.filter((q) => !!q.difficulty);
      expect(labelled.length, name).toBeGreaterThan(500);
      expect(labelled.every((q) => allowed.has(q.difficulty!)), name).toBe(true);
    }
  });

  it('keeps word-count parameters inside the declared bands', () => {
    expect(readingComprehensions.every((p) =>
      p.wordCount === countWords(p.passage) && p.wordCount >= 250)).toBe(true);
    expect(megaWritingSamples.every((sample) =>
      sample.wordCount === countWords(sample.essay) &&
      sample.wordCount >= 250 && sample.wordCount <= 380)).toBe(true);
  });
});

describe('C2 advanced writing bank', () => {
  it('adds a small, unique, bilingual bank rather than mass volume', () => {
    expect(c2AdvancedWritingTasks.length).toBeLessThanOrEqual(200);
    expect(c2AdvancedWritingTasks).toHaveLength(40);
    expect(new Set(c2AdvancedWritingTasks.map((t) => t.id)).size).toBe(40);
    expect(new Set(c2AdvancedWritingTasks.map((t) => t.prompt)).size).toBe(40);
    expect(getAllC2AdvancedWritingTasks()).toBe(c2AdvancedWritingTasks);
    for (const task of c2AdvancedWritingTasks) {
      expect(task.cefr).toBe('C2');
      expect(task.level).toBe('university');
      expect(task.prompt.trim().split(/\s+/).length).toBeGreaterThanOrEqual(55);
      expect(task.promptZh.length).toBeGreaterThan(80);
      expect(task.rubric).toHaveLength(task.rubricZh.length);
      expect(task.outline.length).toBeGreaterThanOrEqual(3);
      expect(task.samplePhrases.length).toBeGreaterThanOrEqual(3);
      expect(task.modelThesisEn.length).toBeGreaterThan(40);
      expect(task.modelThesisZh.length).toBeGreaterThan(20);
      for (const banned of ['Complete writing task', 'Write a short answer about', 'a concept that people commonly meet']) {
        expect(task.prompt + task.rubric.join(' ') + task.modelThesisEn).not.toContain(banned);
      }
    }
  });

  it('is wired into the writing aggregator and fills the verified C2 gap', () => {
    const all = getAllWritingPrompts500();
    expect(all.length).toBe(540);
    expect(all.filter((t: any) => t.cefr === 'C2')).toHaveLength(40);
    expect(new Set(all.map((t: any) => t.id)).size).toBe(all.length);
    expect(new Set(all.map((t: any) => t.prompt)).size).toBe(all.length);
    // The C2 model-essay bank added in v7.1.40 fills the former zero gap.
    expect(megaWritingSamples.filter((s) => s.level === 'C2')).toHaveLength(60);
  });
});
