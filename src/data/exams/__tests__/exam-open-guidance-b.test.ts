import { describe, expect, it } from 'vitest';
import { exams } from '../../exams';
import { openQuestionGuidanceStats } from '../openQuestionGuidance';

const questions = exams.flatMap((paper) => paper.questions);
const BAD = /The correct option is\s*"\s*"/i;
const STRUCTURAL_TYPES = ['cloze', 'listening', 'mcq'];

const REPAIRED_IDS = [
  'exp-j1-cloze-p',
  'exp-j2-cloze-p',
  'exp2-j1-cloze-p',
  'exp2-j2-cloze-p',
  'exp2-j3-cloze-p',
  'exp2-s1-passage-1-p',
  'wp526-q1',
];

describe('exam open-question quality (workstream B)', () => {
  it('keeps the paper and question counts stable', () => {
    expect(exams).toHaveLength(1000);
    expect(questions).toHaveLength(15351);
    expect(questions.every((q) => !!q.id && !!q.question)).toBe(true);
  });

  it('removes the empty-option template explanation everywhere', () => {
    expect(questions.some((q) => BAD.test(String(q.explanation || '')))).toBe(false);
    expect(questions.some((q) => String(q.explanation || '').trim() === 'The correct option is "".')).toBe(false);
    expect(openQuestionGuidanceStats(exams).badExplanation).toBe(0);
    expect(openQuestionGuidanceStats(exams).genericChinese).toBe(0);
  });

  it('gives cloze, listening and mcq questions exactly four options and a valid answer', () => {
    const structural = questions.filter((q) => STRUCTURAL_TYPES.includes(q.type || ''));
    expect(structural.length).toBeGreaterThan(13000);
    expect(structural.every((q) => q.options.length === 4)).toBe(true);
    expect(structural.every((q) => Number.isInteger(q.correctAnswer) && q.correctAnswer >= 0 && q.correctAnswer < 4)).toBe(true);
    expect(structural.every((q) => q.options.every((o) => typeof o === 'string' && o.trim().length > 0))).toBe(true);
    expect(openQuestionGuidanceStats(exams).badOptionShape).toBe(0);
  });

  it('repairs the seven genuinely defective cloze/listening items with specific options', () => {
    for (const id of REPAIRED_IDS) {
      const question = questions.find((q) => q.id === id);
      expect(question, `missing ${id}`).toBeDefined();
      expect(question!.options).toHaveLength(4);
      expect(question!.correctAnswer).toBeGreaterThanOrEqual(0);
      expect(question!.correctAnswer).toBeLessThan(4);
      expect(BAD.test(question!.explanation)).toBe(false);
      expect(String(question!.explanationZh || '').trim().length).toBeGreaterThan(10);
    }
    expect(questions.find((q) => q.id === 'exp-j1-cloze-p')!.explanation).toContain('"goes"');
    expect(questions.find((q) => q.id === 'exp-j2-cloze-p')!.explanation).toContain('"arrived"');
    expect(questions.find((q) => q.id === 'exp2-j2-cloze-p')!.explanation).toContain('present participle');
    expect(questions.find((q) => q.id === 'exp-j1-cloze-p')!.options).toContain('goes');
    expect(questions.find((q) => q.id === 'exp2-s1-passage-1-p')!.explanation).toContain('Media literacy');
    expect(questions.find((q) => q.id === 'wp526-q1')!.explanation).toContain('TED');
  });

  it('replaces all 555 no-option explanations with question-specific bilingual guidance', () => {
    const guided = questions.filter((q) => /^(Model answer points:|Rubric for |Reference translation:|Blank \()/.test(String(q.explanation || '')));
    expect(guided.length).toBeGreaterThanOrEqual(555);
    expect(guided.every((q) => String(q.explanationZh || '').trim().length > 10)).toBe(true);
    expect(guided.every((q) => !/本题考查词汇与语境理解|正确答案对应题干所需的意思或形式/.test(String(q.explanationZh || '')))).toBe(true);
    // Guidance is generated from each stem/prompt, never one shared paragraph.
    expect(new Set(guided.map((q) => q.explanation)).size).toBeGreaterThan(300);
    expect(openQuestionGuidanceStats(exams).guidedDistinct).toBeGreaterThan(300);
  });

  it('uses the right guidance shape for each open-ended question type', () => {
    const passage = questions.find((q) => q.id === 'e3-passage-1-p')!;
    expect(passage.explanation).toContain('Model answer points');
    expect(passage.explanation).toContain('ten years old');
    expect(passage.explanationZh).toContain('参考答案要点');

    const speaking = questions.find((q) => q.id === 'sp-speaking-1-1-1')!;
    expect(speaking.explanation).toContain('technology');
    expect(speaking.explanationZh).toContain('科技');

    const writing = questions.find((q) => q.id === 'wp501-q1')!;
    expect(writing.explanation).toContain('Rubric for this essay task');
    expect(writing.explanationZh).toContain('写作评分要点');

    const translation = questions.find((q) => q.id === 'tr501-q1')!;
    expect(translation.explanation).toContain('Reference translation');
    expect(translation.explanation).toContain('你好');
    expect(translation.explanationZh).toContain('参考译文');

    const cet = questions.find((q) => q.id === 'mega-CET4-1-q15')!;
    expect(cet.explanation).toContain('Reference translation');
    expect(cet.explanation).toContain('passive voice');
    expect(cet.explanation).not.toContain('encryption');
  });
});
