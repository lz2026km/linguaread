import { describe, expect, it } from 'vitest';
import { getAllTestPreps } from '../toefl';

/**
 * Question IDs are used as React keys and as lookup keys in progress/history
 * storage (see src/utils/storage/quizHistory.ts). A duplicate ID makes one
 * question unreachable and corrupts progress tracking, so the aggregated
 * TestPrep bank must have one unique ID per question.
 */
describe('TestPrep bank integrity', () => {
  it('has 2800 questions with 2800 unique IDs', () => {
    const ids: string[] = [];
    for (const prep of getAllTestPreps()) {
      for (const section of prep.sections) {
        for (const question of section.questions) ids.push(question.id);
      }
    }

    expect(ids).toHaveLength(2800);
    expect(new Set(ids).size).toBe(2800);
  });

  it('keeps the renamed expanded GRE questions distinct from their base questions', () => {
    const ids: string[] = [];
    for (const prep of getAllTestPreps()) {
      for (const section of prep.sections) {
        for (const question of section.questions) ids.push(question.id);
      }
    }

    for (const suffix of ['001', '002', '003']) {
      expect(ids).toContain(`gre-q${suffix}`);
      expect(ids).toContain(`gre-q${suffix}-expanded`);
    }
  });
});
