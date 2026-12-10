import { describe, expect, it } from 'vitest';
import { courses } from '../../courses';
import { megaCourseUnits4 } from '../mega-units-4';

const countWords = (text: string): number =>
  (String(text || '').match(/[A-Za-z0-9'’-]+/g) || []).length;

const allUnits = courses.flatMap((course) => course.units);

describe('course catalogue quality', () => {
  it('contains 2050 units with unique ids', () => {
    expect(courses).toHaveLength(41);
    expect(allUnits).toHaveLength(2050);
    expect(new Set(allUnits.map((unit) => unit.id)).size).toBe(allUnits.length);
  });

  it('gives every unit at least 300 real English words and a complete translation', () => {
    for (const unit of allUnits) {
      const actual = countWords(unit.contentEn);
      expect(actual, `${unit.id} body is too short`).toBeGreaterThanOrEqual(300);
      // The catalogue convention is an exact word count derived from contentEn.
      expect(Math.abs(unit.wordCount - actual), `${unit.id} wordCount mismatch`).toBeLessThanOrEqual(2);
      expect(unit.contentZh.trim().length, `${unit.id} has no Chinese body`).toBeGreaterThan(0);
      expect(unit.contentEn).not.toContain('\uFFFD');
      expect(unit.contentZh).not.toContain('\uFFFD');
    }
  });

  it('keeps all 2050 bodies distinct', () => {
    expect(new Set(allUnits.map((unit) => unit.contentEn)).size).toBe(allUnits.length);
  });

  it('does not repeat any instructional sentence more than three times in mega-units-4', () => {
    const sentences = new Map<string, number>();
    megaCourseUnits4.forEach((unit) => {
      const text = String(unit.contentEn || '')
        .replace(/^#{1,6}\s*.*$/gm, '')
        .replace(/^\|.*\|$/gm, '');
      for (const sentence of text.split(/(?<=[.!?])\s+|\n+/)) {
        const trimmed = sentence.trim();
        if (trimmed.length < 30) continue;
        sentences.set(trimmed, (sentences.get(trimmed) || 0) + 1);
      }
    });
    const offenders = [...sentences.entries()]
      .filter(([, count]) => count > 3)
      .map(([sentence]) => sentence);
    expect(offenders).toEqual([]);
  });
});
