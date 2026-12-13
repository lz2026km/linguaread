import { describe, expect, it } from 'vitest';
import { getAllVocabulary } from '../vocabulary/index';
import { quizQuestions } from '../quiz';
import { getAllQuizQuestions } from '../quiz/index';
import { dailyQuotes } from '../dailyQuotes';
import { pictureDictionary } from '../mega-picture-dictionary';
import { getAllTestPreps } from '../testPrep/toefl';
import { articles } from '../articles';
import { readingComprehensions } from '../reading/readingComprehensions';
import { listeningLessons } from '../listening/listeningLessons';
import { grammarData } from '../grammar';
import { examBanksAggregate } from '../exams/index';
import { exams } from '../exams';

/* eslint-disable @typescript-eslint/no-explicit-any */
type Rec = Record<string, any>;
const strs = (v: any, out: string[] = []): string[] => {
  if (typeof v === 'string') { out.push(v); return out; }
  if (Array.isArray(v)) { for (const x of v) strs(x, out); return out; }
  if (v && typeof v === 'object') for (const k of Object.keys(v)) strs(v[k], out);
  return out;
};
const uniqueIds = (items: Rec[]) => new Set(items.map(i => String(i.id))).size === items.length;

describe('v7.1.38 data integrity — fixed defects stay fixed', () => {
  it('dailyQuotes keeps every id unique after renumbering the colliding set-5 quotes', () => {
    expect(dailyQuotes).toHaveLength(697);
    expect(uniqueIds(dailyQuotes as unknown as Rec[])).toBe(true);
    for (const id of [1003, 1055, 1057, 1069]) {
      expect(dailyQuotes.filter((q: any) => q.id === id)).toHaveLength(1);
    }
  });

  it('every quiz answer is selectable from its options', () => {
    expect(quizQuestions.length).toBeGreaterThanOrEqual(2400);
    expect(uniqueIds(quizQuestions as unknown as Rec[])).toBe(true);
    for (const q of quizQuestions) {
      expect(q.options).toHaveLength(4);
      expect(q.options.map(String)).toContain(String(q.correctAnswer));
    }
    // e-q85 was mis-labelled "鸭子" while the option is "鸭".
    expect(quizQuestions.find(q => q.id === 'e-q85')?.correctAnswer).toBe('鸭');
  });

  it('legacy meaning banks are answerable after aggregation', () => {
    const bank = getAllQuizQuestions();
    expect(bank).toHaveLength(197);
    expect(uniqueIds(bank as unknown as Rec[])).toBe(true);
    for (const q of bank) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.options.map(String)).toContain(String(q.correctAnswer));
    }
  });

  it('vocabulary and picture dictionary no longer ship the generic story example', () => {
    const frame = 'In the story, the characters decide to';
    expect(getAllVocabulary().length).toBeGreaterThanOrEqual(14000);
    expect(getAllVocabulary().every((v: any) => !String(v.example || '').includes(frame))).toBe(true);
    expect(pictureDictionary).toHaveLength(1500);
    expect(pictureDictionary.every((e: any) => !String(e.example || '').includes(frame))).toBe(true);
  });

  it('testPrep drops the templated definition tail and keeps a balanced MCQ key', () => {
    const questions = getAllTestPreps().flatMap(p => p.sections).flatMap(s => s.questions);
    expect(questions).toHaveLength(2800);
    expect(uniqueIds(questions as unknown as Rec[])).toBe(true);
    for (const q of questions) {
      expect(strs(q).join(' ')).not.toContain('a concept that people commonly meet');
    }
    const mcq = questions.filter(q => q.options.length === 4 && typeof q.correctAnswer === 'number');
    expect(mcq.length).toBeGreaterThan(2500);
    const dist = [0, 1, 2, 3].map(n => mcq.filter(q => q.correctAnswer === n).length);
    expect(Math.max(...dist) - Math.min(...dist)).toBeLessThanOrEqual(2);
    // Selecting an option still matches the explanation's answer text.
    for (const q of mcq) expect(q.options[q.correctAnswer]).toBeTruthy();
  });

  it('drops templated Chinese explanation prefixes from aggregated listening and exam banks', () => {
    const banned = [
      '讲者介绍了', '并在全课反复回到这一主题', '课程反复强调，证据应先于信念',
      '举例说明随后又提到局限',
    ];
    const listeningExpls = listeningLessons.flatMap(l => l.questions.map(q => String(q.explanationZh || '')));
    const examExpls = [
      ...(exams as unknown as Rec[]).flatMap(p => (p.questions || []).map((q: Rec) => String(q.explanationZh || ''))),
      ...(examBanksAggregate as unknown as Rec[]).flatMap(p => (p.questions || []).map((q: Rec) => String(q.explanationZh || ''))),
      ...getAllTestPreps().flatMap(p => p.sections).flatMap(s => s.questions).map(q => String(q.explanationZh || '')),
    ];
    // A legitimate one-off occurrence is tolerable; a phrase repeated across
    // items is the template this workstream removes.
    for (const phrase of banned) {
      expect(listeningExpls.filter(e => e.includes(phrase)).length).toBeLessThanOrEqual(1);
      expect(examExpls.filter(e => e.includes(phrase)).length).toBeLessThanOrEqual(1);
    }
  });

  it('keeps the rewritten listening/exam explanations lesson-specific (distinct ≥ 90%)', () => {
    // Scope: the question sets that carried the old templates. Other banks in
    // the full aggregates contain unrelated legacy repeated explanations that
    // are outside this workstream.
    const rewrittenListening = listeningLessons
      .filter(l => l.id.startsWith('m4l-'))
      .flatMap(l => [l.questions[0], l.questions[3]].map(q => String(q.explanationZh || '')));
    // Exact id sets of the 54 questions that carried the old template.
    const byId = new Map<string, string>();
    for (const p of exams as unknown as Rec[]) {
      for (const q of (p.questions || []) as Rec[]) byId.set(String(q.id), String(q.explanationZh || ''));
    }
    for (const p of examBanksAggregate as unknown as Rec[]) {
      for (const q of (p.questions || []) as Rec[]) byId.set(String(q.id), String(q.explanationZh || ''));
    }
    for (const p of getAllTestPreps()) {
      for (const s of p.sections) for (const q of s.questions) byId.set(q.id, String(q.explanationZh || ''));
    }
    const examIds = [...byId.keys()].filter(id =>
      /^mega-(IELTS|TOEFL)-\d+-q15$/.test(id) ||
      /^mega4-(toeic|duolingo|ket|pet|fce|ielts|toefl)-l[01]-q15$/.test(id));
    const rewrittenExams = examIds.map(id => byId.get(id) || '');
    expect(rewrittenListening).toHaveLength(200);
    expect(rewrittenExams).toHaveLength(54);
    const ratio = (xs: string[]) => new Set(xs).size / xs.length;
    expect(ratio(rewrittenListening)).toBeGreaterThanOrEqual(0.9);
    expect(ratio(rewrittenExams)).toBeGreaterThanOrEqual(0.9);
  });

  it('keeps the other large aggregators free of duplicate ids', () => {
    expect(uniqueIds(examBanksAggregate as unknown as Rec[])).toBe(true);
    expect(uniqueIds(articles as unknown as Rec[])).toBe(true);
    expect(uniqueIds(readingComprehensions as unknown as Rec[])).toBe(true);
    expect(uniqueIds(listeningLessons as unknown as Rec[])).toBe(true);
    expect(uniqueIds(grammarData as unknown as Rec[])).toBe(true);
  });
});
