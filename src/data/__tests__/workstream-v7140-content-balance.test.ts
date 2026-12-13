/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, expect, it } from 'vitest';
import { megaGrammar5 } from '../grammar/mega-grammar-5';
import { megaGrammar6 } from '../grammar/mega-grammar-6';
import { megaQuizQuestions5 } from '../mega-quiz-5';
import { megaWritingSamples3 } from '../mega-writing-samples-3';
import { grammarData } from '../grammar';
import { quizQuestions } from '../quiz';
import { megaWritingSamples } from '../mega-writing-samples';
import { countWords } from '../../utils/wordCount';

const BANNED = [
  'The teacher explained the word',
  'relates to the idea of',
  '指在具体情境中出现的相关概念或行为',
  'a concept that people commonly meet',
  'undefined',
];

describe('v7.1.40 content balance — new CEFR bands are really present', () => {
  it('adds 120 genuine C2 grammar lessons with answer keys and bilingual examples', () => {
    expect(megaGrammar5).toHaveLength(120);
    expect(new Set(megaGrammar5.map((g) => g.id)).size).toBe(120);
    expect(new Set(megaGrammar5.map((g) => g.title)).size).toBe(120);
    expect(megaGrammar5.every((g) => g.cefr === 'C2')).toBe(true);
    expect(megaGrammar5.every((g) => g.level === 'university')).toBe(true);
    expect(megaGrammar5.every((g) => g.examples.length === 4)).toBe(true);
    expect(megaGrammar5.every((g) => g.examples.every((e) => e.includes('（') && e.includes('）')))).toBe(true);
    expect(megaGrammar5.every((g) => !!g.contentZh?.trim() && g.content.trim().split(/\s+/).length >= 150)).toBe(true);
    expect(megaGrammar5.every((g) => g.exercises.length === 5)).toBe(true);
    expect(megaGrammar5.every((g) => g.exercises.every((e) => !!e.answer.trim() && !!e.answerZh.trim()))).toBe(true);
    expect(grammarData.filter((g: any) => g.cefr === 'C2').length).toBeGreaterThan(0);
  });

  it('fills the lower band with 120 A2/B1 grammar lessons', () => {
    expect(megaGrammar6).toHaveLength(120);
    expect(new Set(megaGrammar6.map((g) => g.id)).size).toBe(120);
    expect(new Set(megaGrammar6.map((g) => g.title)).size).toBe(120);
    expect(megaGrammar6.every((g) => g.cefr === 'A2' || g.cefr === 'B1')).toBe(true);
    expect(new Set(megaGrammar6.map((g) => g.cefr))).toEqual(new Set(['A2', 'B1']));
    expect(megaGrammar6.every((g) => g.examples.length === 4 && g.exercises.length === 5)).toBe(true);
    expect(megaGrammar6.every((g) => !!g.contentZh?.trim())).toBe(true);
    expect(grammarData.filter((g: any) => g.cefr === 'A2' || g.cefr === 'B1').length).toBeGreaterThan(200);
  });

  it('adds a deterministic 160-item quiz balanced across the two low and two middle bands', () => {
    expect(megaQuizQuestions5).toHaveLength(160);
    expect(new Set(megaQuizQuestions5.map((q) => q.id)).size).toBe(160);
    const band = (bands: string[]) => megaQuizQuestions5.filter((q) => bands.includes(q.cefr)).length;
    expect(band(['A1', 'A2'])).toBe(80);
    expect(band(['B1', 'B2'])).toBe(80);
    expect(new Set(megaQuizQuestions5.map((q) => q.type))).toEqual(new Set(['mcq', 'cloze', 'matching', 'translation']));
    for (const q of megaQuizQuestions5) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.options).toContain(q.correctAnswer);
      expect(q.definition.length).toBeGreaterThan(10);
      expect(q.definitionZh.trim()).toBeTruthy();
      expect(q.example.trim()).toBeTruthy();
      expect(q.exampleZh.trim()).toBeTruthy();
      expect(q.explanation.trim().split(/\s+/).length).toBeGreaterThanOrEqual(20);
      expect(q.explanationZh.trim().length).toBeGreaterThan(30);
      expect(q.explanation).toContain(q.correctAnswer);
    }
    expect(quizQuestions.some((q) => String(q.id).startsWith('mq5-'))).toBe(true);
  });

  it('adds 60 unique C2 essays with rubrics, specific feedback and real bodies', () => {
    expect(megaWritingSamples3).toHaveLength(60);
    expect(new Set(megaWritingSamples3.map((s) => s.id)).size).toBe(60);
    expect(new Set(megaWritingSamples3.map((s) => s.promptId)).size).toBe(60);
    expect(new Set(megaWritingSamples3.map((s) => s.essay)).size).toBe(60);
    expect(new Set(megaWritingSamples3.map((s) => s.prompt)).size).toBe(60);
    expect(megaWritingSamples3.every((s) => s.level === 'C2')).toBe(true);
    for (const s of megaWritingSamples3) {
      expect(s.wordCount).toBe(countWords(s.essay));
      expect(s.wordCount).toBeGreaterThanOrEqual(280);
      expect(s.wordCount).toBeLessThanOrEqual(380);
      expect(s.prompt.length).toBeGreaterThan(100);
      expect(s.promptZh.length).toBeGreaterThanOrEqual(40);
      expect(s.rubric).toHaveLength(4);
      expect(s.rubric.every((r) => r.comment.trim() && r.commentZh.trim())).toBe(true);
      expect(s.feedbackZh.length).toBeGreaterThanOrEqual(80);
      expect(s.essayZh.length).toBeGreaterThan(100);
      expect(s.essayZh).not.toMatch(/[A-Za-z]{20}/);
    }
    const inAggregate = megaWritingSamples.filter((s) => s.id.startsWith('mws3-'));
    expect(inAggregate).toHaveLength(60);
    expect(megaWritingSamples.filter((s) => s.level === 'C2').length).toBeGreaterThan(0);
  });

  it('keeps every new bank free of the retired template phrases', () => {
    for (const bank of [megaGrammar5, megaGrammar6, megaQuizQuestions5, megaWritingSamples3]) {
      const text = JSON.stringify(bank);
      for (const phrase of BANNED) expect(text).not.toContain(phrase);
      expect(text).not.toContain('something');
    }
  });
});
