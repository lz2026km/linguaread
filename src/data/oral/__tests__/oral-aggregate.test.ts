import { describe, expect, it } from 'vitest';
import { allOralScenarios } from '../index';
import { megaOralScenarios3 } from '../mega-scenarios-3';

describe('oral scenarios aggregate', () => {
  it('includes all 50 new scenarios with dialogues and rubrics', () => {
    expect(megaOralScenarios3).toHaveLength(50);
    const ids = new Set(allOralScenarios.map((s) => s.id));
    for (const scenario of megaOralScenarios3) {
      expect(ids.has(scenario.id)).toBe(true);
      expect(scenario.modelDialogue.length).toBeGreaterThanOrEqual(8);
      expect(scenario.modelDialogue.length).toBeLessThanOrEqual(12);
      expect(scenario.rubric).toHaveLength(4);
      expect(scenario.keyPhrases.length).toBeGreaterThanOrEqual(5);
      expect(scenario.situationZh.length).toBeGreaterThan(10);
      expect(scenario.tipsZh.length).toBe(scenario.tips.length);
    }
    expect(new Set(megaOralScenarios3.map((s) => s.id)).size).toBe(50);
  });
});
