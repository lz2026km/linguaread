import { describe, expect, it } from 'vitest';
import { readingComprehensions } from '../readingComprehensions';

describe('Reading questionZh and optionsZh regression (v7.1.49)', () => {
  it('keeps 1400 passages', () => {
    expect(readingComprehensions).toHaveLength(1400);
  });

  it('gives every question a non-empty Chinese translation', () => {
    let total = 0;
    for (const passage of readingComprehensions) {
      for (const question of passage.questions) {
        total += 1;
        expect(question.questionZh.trim().length, `${passage.id}/${question.id} questionZh`).toBeGreaterThan(0);
        expect(/[\u4e00-\u9fff]/.test(question.questionZh), `${passage.id}/${question.id} questionZh CJK`).toBe(true);
      }
    }
    expect(total).toBeGreaterThan(0);
  });

  it('keeps optionsZh aligned whenever options exist', () => {
    for (const passage of readingComprehensions) {
      for (const question of passage.questions) {
        if (!question.options || question.options.length === 0) continue;
        expect(Array.isArray(question.optionsZh), `${passage.id}/${question.id} optionsZh`).toBe(true);
        expect(question.optionsZh.length, `${passage.id}/${question.id} optionsZh length`).toBe(question.options.length);
        for (const gloss of question.optionsZh) {
          expect(typeof gloss === 'string' && gloss.trim().length > 0, `${passage.id}/${question.id} empty gloss`).toBe(true);
        }
      }
    }
  });

  it('translates all 225 V7 open-response questions', () => {
    const v7Questions: Array<{ id: string; questionZh: string }> = [];
    for (const passage of readingComprehensions) {
      if (!/^(biz|cul|sci)-v7-/.test(passage.id)) continue;
      for (const question of passage.questions) v7Questions.push(question);
    }
    expect(v7Questions).toHaveLength(225);
    for (const question of v7Questions) {
      expect(question.questionZh.trim().length, `${question.id} questionZh`).toBeGreaterThan(0);
    }
  });
});
