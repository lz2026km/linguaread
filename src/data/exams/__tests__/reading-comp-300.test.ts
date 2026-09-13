import { describe, it, expect } from 'vitest';
import { readingComp300Questions } from '../reading-comprehension-300';

describe('readingComp300Questions', () => {
  it('has questions', () => {
    expect(readingComp300Questions.length).toBeGreaterThan(0);
  });
  it('each question has required fields', () => {
    readingComp300Questions.forEach((q) => {
      expect(q.id).toBeTruthy();
      expect(q.passage).toBeTruthy();
      expect(q.question).toBeTruthy();
      expect(q.options.length).toBeGreaterThanOrEqual(4);
      expect(q.correctAnswer).toBeGreaterThanOrEqual(0);
      expect(q.correctAnswer).toBeLessThan(4);
      expect(q.level).toBeTruthy();
    });
  });
  it('has questions for each level', () => {
    const levels = new Set(readingComp300Questions.map((q) => q.level));
    expect(levels.has('elementary')).toBe(true);
    expect(levels.has('junior')).toBe(true);
    expect(levels.has('senior')).toBe(true);
  });
});