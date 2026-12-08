import { describe, expect, it } from 'vitest';
import { megaCourseUnits4 } from '../mega-units-4';

const words = (s: string): number => (s.match(/[A-Za-z0-9'’-]+/g) || []).length;

describe('mega-units-4 content', () => {
  it('has 200 unique, complete units', () => {
    expect(megaCourseUnits4).toHaveLength(200);
    expect(new Set(megaCourseUnits4.map((u) => u.id)).size).toBe(200);
    expect(new Set(megaCourseUnits4.map((u) => u.contentEn)).size).toBe(200);
  });

  it('keeps every unit inside the 500-900 word band with all required parts', () => {
    for (const unit of megaCourseUnits4) {
      expect(words(unit.contentEn)).toBeGreaterThanOrEqual(500);
      expect(words(unit.contentEn)).toBeLessThanOrEqual(900);
      expect(unit.wordCount).toBe(words(unit.contentEn));
      expect(unit.objectives.length).toBeGreaterThanOrEqual(3);
      expect(unit.vocabulary).toHaveLength(8);
      expect(unit.grammarFocus.length).toBeGreaterThan(0);
      expect(unit.grammarFocusZh.length).toBeGreaterThan(0);
      expect(unit.exercises).toHaveLength(5);
      expect(unit.answerKey).toHaveLength(5);
      expect(unit.contentZh.length).toBeGreaterThan(300);
      expect(unit.contentEn).not.toContain('\uFFFD');
      expect(unit.contentZh).not.toContain('\uFFFD');
    }
  });
});
