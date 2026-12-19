import { describe, expect, it } from 'vitest';
import { listeningLessons } from '../listeningLessons';

describe('Listening optionsZh alignment regression (v7.1.49)', () => {
  it('keeps 1200 lessons', () => {
    expect(listeningLessons).toHaveLength(1200);
  });

  it('keeps optionsZh aligned with options for every listening question', () => {
    let total = 0;
    for (const lesson of listeningLessons) {
      for (const question of lesson.questions) {
        total += 1;
        if (!question.options || question.options.length === 0) continue;
        expect(Array.isArray(question.optionsZh), `${lesson.id}/${question.id} optionsZh`).toBe(true);
        expect(question.optionsZh.length, `${lesson.id}/${question.id} optionsZh length`).toBe(question.options.length);
        for (const gloss of question.optionsZh) {
          expect(typeof gloss === 'string' && gloss.trim().length > 0, `${lesson.id}/${question.id} empty gloss`).toBe(true);
        }
      }
    }
    expect(total).toBeGreaterThan(4000);
  });

  it('keeps the corrected b039 q1 glosses aligned with Paris/London/Edinburgh/Birmingham', () => {
    const lesson = listeningLessons.find((item) => item.id === 'b039');
    expect(lesson).toBeDefined();
    const question = lesson?.questions.find((item) => item.id === 'q1');
    expect(question).toBeDefined();
    expect(question?.options).toEqual(['Paris', 'London', 'Edinburgh', 'Birmingham']);
    expect(question?.optionsZh).toEqual(['巴黎', '伦敦', '爱丁堡', '伯明翰']);
  });
});
