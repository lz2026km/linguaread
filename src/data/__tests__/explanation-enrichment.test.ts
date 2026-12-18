import { describe, expect, it } from 'vitest';
import { exams } from '../exams';
import { quizQuestions } from '../quiz';
import { getAllTestPreps } from '../testPrep/toefl';
import { readingComprehensions } from '../reading/readingComprehensions';
import { listeningLessons } from '../listening/listeningLessons';

interface McqLike {
  id?: string;
  options?: string[];
  correctAnswer?: number | string;
  explanation?: string;
  explanationZh?: string;
}

const englishWords = (text: unknown): number =>
  (String(text || '').match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || []).length;

const looseEnglishTokens = (text: unknown): number =>
  (String(text || '').match(/[A-Za-z0-9'’-]+/g) || []).filter((token) => /[A-Za-z]/.test(token)).length;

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
  '本题考查词汇与语境理解',
];

const hasCjk = (text: string): boolean => /[\u4e00-\u9fff]/.test(text);

const assertMcqBank = (label: string, items: McqLike[]) => {
  expect(items.length, `${label} has MCQs`).toBeGreaterThan(0);
  const failures: string[] = [];
  for (const q of items) {
    const id = String(q.id || '?');
    const en = String(q.explanation || '');
    const zh = String(q.explanationZh || '');
    if (englishWords(en) < 20 || looseEnglishTokens(en) < 20) {
      failures.push(`${id}: English explanation too short (${englishWords(en)}/${looseEnglishTokens(en)} words)`);
    }
    for (const phrase of BANNED) {
      if (en.includes(phrase) || zh.includes(phrase)) failures.push(`${id}: banned phrase "${phrase}"`);
    }
    if (!zh.trim() || !hasCjk(zh) || zh.trim().length < 12) {
      failures.push(`${id}: explanationZh missing, thin or not Chinese`);
    }
  }
  expect(failures.slice(0, 15), `${label}: ${failures.length} explanation defects`).toEqual([]);
};

describe('v7.1.46 explanation enrichment regression', () => {
  const examQuestions = exams.flatMap((paper) => paper.questions);
  const examMcq = examQuestions.filter((q) => (q.options || []).length >= 2);

  it('keeps the aggregated exam bank counts unchanged', () => {
    expect(exams).toHaveLength(1015);
    expect(examQuestions).toHaveLength(15651);
    expect(examMcq).toHaveLength(15103);
    expect(new Set(examQuestions.map((q) => q.id)).size).toBe(examQuestions.length);
  });

  it('gives every exam MCQ a substantial, clean bilingual explanation', () => {
    assertMcqBank('exams', examMcq);
  });

  it('upgrades formerly thin sample items with question-specific content', () => {
    const byId = new Map(examQuestions.map((q) => [q.id, q]));
    const apple = byId.get('e1-1')!;
    expect(apple.explanation).not.toBe('Apple means 苹果');
    expect(apple.explanation).toContain('Apple');
    expect(apple.explanation).toContain('苹果');
    expect(englishWords(apple.explanation)).toBeGreaterThanOrEqual(20);
    expect(apple.explanationZh).toContain('苹果');

    const grammar = byId.get('j1-2')!;
    expect(grammar.explanation).toContain('goes');
    expect(grammar.explanation).toMatch(/third person singular/i);
  });

  it('varies explanation frames so no single opener dominates the exam bank', () => {
    const counts = new Map<string, number>();
    for (const q of examMcq) {
      const opener = String(q.explanation || '').trim().split(/\s+/).slice(0, 4).join(' ');
      counts.set(opener, (counts.get(opener) || 0) + 1);
    }
    const top = Math.max(0, ...counts.values());
    expect(top / examMcq.length).toBeLessThan(0.25);
  });

  it('keeps quiz MCQs enriched and answerable', () => {
    const quiz = quizQuestions as unknown as McqLike[];
    expect(quiz).toHaveLength(2800);
    const mcq = quiz.filter((q) => (q.options || []).length >= 2);
    expect(mcq).toHaveLength(2800);
    assertMcqBank('quiz', mcq);
    for (const q of mcq) {
      expect(q.options!.map(String)).toContain(String(q.correctAnswer));
    }
  });

  it('keeps test-prep MCQs enriched and structurally intact', () => {
    const preps = getAllTestPreps();
    const all = preps.flatMap((prep) => prep.sections.flatMap((section) => section.questions));
    expect(all).toHaveLength(2800);
    const mcq = all.filter((q) => (q.options || []).length >= 2) as unknown as McqLike[];
    expect(mcq).toHaveLength(2625);
    assertMcqBank('testPrep', mcq);
  });

  it('keeps reading MCQ and cloze explanations enriched', () => {
    expect(readingComprehensions).toHaveLength(1400);
    const readingQuestions = readingComprehensions.flatMap((passage) => passage.questions)
      .filter((q) => (q.options || []).length >= 2) as unknown as McqLike[];
    const fillInBlanks = readingComprehensions.flatMap((passage) => passage.fillInBlanks)
      .filter((item) => (item.options || []).length >= 2) as unknown as McqLike[];
    expect(readingQuestions).toHaveLength(6345);
    expect(fillInBlanks).toHaveLength(2648);
    assertMcqBank('reading.questions', readingQuestions);
    assertMcqBank('reading.fillInBlanks', fillInBlanks);
  });

  it('keeps listening MCQ explanations enriched and lesson-specific', () => {
    expect(listeningLessons).toHaveLength(1200);
    const listeningQuestions = listeningLessons.flatMap((lesson) => lesson.questions)
      .filter((q) => (q.options || []).length >= 2) as unknown as McqLike[];
    expect(listeningQuestions).toHaveLength(4287);
    assertMcqBank('listening', listeningQuestions);
  });
});
