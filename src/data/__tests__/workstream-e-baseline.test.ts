import { describe, expect, it } from 'vitest';
import { quizQuestions } from '../quiz';
import { getAllTestPreps } from '../testPrep/toefl';
import { aggregatedIdioms } from '../idioms/index';
import { allPhrasalVerbs } from '../phrasalVerbs';
import { allCollocations } from '../collocations';
import { sentenceFrames } from '../mega-sentence-frames';
import { megaQuizQuestions4 } from '../mega-quiz-4';
import { megaTestPreps5 } from '../testPrep/mega-testprep-5';
import { megaIdioms5 } from '../idioms/mega-idioms-5';
import { megaPhrasalVerbs6 } from '../mega-phrasal-6';
import { megaCollocations5 } from '../mega-collocations-5';
import { sentenceFramesExtra3 } from '../mega-sentence-frames-3';

describe('workstream E runtime counts and quality', () => {
  it('delivers every expansion target with unique keys', () => {
    const testQuestions = getAllTestPreps().flatMap((p) => p.sections).flatMap((s) => s.questions);
    expect(quizQuestions.length).toBeGreaterThanOrEqual(2400);
    expect(testQuestions.length).toBeGreaterThanOrEqual(2800);
    expect(aggregatedIdioms.length).toBeGreaterThanOrEqual(1100);
    expect(allPhrasalVerbs.length).toBeGreaterThanOrEqual(1400);
    expect(allCollocations.length).toBeGreaterThanOrEqual(3000);
    expect(sentenceFrames.length).toBeGreaterThanOrEqual(900);

    expect(megaQuizQuestions4).toHaveLength(400);
    expect(new Set(megaQuizQuestions4.map((q) => q.id)).size).toBe(400);
    expect(megaTestPreps5.reduce((n, p) => n + p.sections.reduce((m, s) => m + s.questions.length, 0), 0)).toBe(400);
    expect(megaIdioms5).toHaveLength(154);
    expect(new Set(megaIdioms5.map((i) => i.phrase.toLowerCase())).size).toBe(154);
    expect(megaPhrasalVerbs6).toHaveLength(200);
    expect(new Set(megaPhrasalVerbs6.map((p) => p.verb.toLowerCase())).size).toBe(200);
    expect(megaCollocations5).toHaveLength(505);
    expect(new Set(megaCollocations5.map((c) => c.collocation.toLowerCase())).size).toBe(505);
    expect(sentenceFramesExtra3).toHaveLength(186);
    expect(new Set(sentenceFramesExtra3.map((f) => f.frame)).size).toBe(186);
  });

  it('keeps new items bilingual, non-templated and well formed', () => {
    const banned = [
      'relates to the idea of',
      'the only option that fits the meaning and the context given here',
      'The teacher explained the word',
      'asked every student to use it in a sentence today',
      'a concept that people commonly meet in many different contexts',
      'describes the way an action happens, namely',
    ];
    const serialize = (items: unknown[]) => JSON.stringify(items);
    expect(serialize(megaQuizQuestions4)).not.toContain(banned[0]);
    expect(serialize(megaQuizQuestions4)).not.toContain(banned[1]);
    expect(serialize(megaQuizQuestions4)).not.toContain(banned[2]);
    expect(serialize(megaQuizQuestions4)).not.toContain(banned[3]);
    expect(megaQuizQuestions4.every((q) => q.explanation.trim().split(/\s+/).length >= 20 && !!q.explanationZh.trim())).toBe(true);

    const tp = megaTestPreps5.flatMap((p) => p.sections).flatMap((s) => s.questions);
    expect(tp.every((q) => q.optionsZh.length === 4 && !!q.explanationZh.trim() && !!q.type)).toBe(true);
    const dist = [0, 1, 2, 3].map((n) => tp.filter((q) => q.correctAnswer === n).length);
    expect(Math.max(...dist) - Math.min(...dist)).toBeLessThanOrEqual(2);

    expect(megaIdioms5.every((i) => i.example.trim().split(/\s+/).length >= 10 && !!i.origin && !!i.register && !!i.l1Equivalent && !!i.meaningZh && !!i.exampleZh)).toBe(true);
    expect(megaCollocations5.every((c) => c.definition.length >= 34 && !!c.definitionZh && !!c.exampleZh)).toBe(true);
    expect(sentenceFramesExtra3.every((f) => !/undefined|something/i.test(f.frame + f.example + f.frameZh + f.exampleZh)
      && (f.frame.match(/___/g) || []).length === (f.frameZh.match(/___/g) || []).length)).toBe(true);
  });
});
