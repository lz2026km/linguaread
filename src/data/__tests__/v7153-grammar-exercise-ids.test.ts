import { describe, expect, it } from 'vitest';
import { grammarData } from '../grammar';

// v7.1.53 grammar exercise-id integrity.
//
// The mega banks originally shipped answer-keyed exercises with no id at all
// (1,705 of 8,682). Ids are now assigned from the owning entry and the exercise
// index, so every item can be addressed, tracked and de-duplicated. Existing
// ids were kept exactly as they were.

type Exercise = {
  id?: string;
  prompt?: string;
  answer?: string;
  promptZh?: string;
  answerZh?: string;
};

type Entry = {
  id: string;
  exercises?: Exercise[];
};

const entries = grammarData as unknown as Entry[];
const exercises = entries.flatMap((entry) => (entry.exercises || []).map((exercise, index) => ({ entry, exercise, index })));

const PLACEHOLDER = /\b(TODO|TBD|Lorem|undefined|PLACEHOLDER|\?\?\?)\b/;

describe('v7.1.53 grammar exercise ids', () => {
  it('keeps the corpus size and gives every exercise an id', () => {
    expect(entries).toHaveLength(2240);
    expect(exercises).toHaveLength(8682);
    for (const { entry, exercise, index } of exercises) {
      expect(typeof exercise.id, `${entry.id} exercise ${index + 1}`).toBe('string');
      expect(String(exercise.id).trim().length, `${entry.id} exercise ${index + 1}`).toBeGreaterThan(0);
    }
  });

  it('uses unique ids across the whole corpus', () => {
    const ids = exercises.map(({ exercise }) => exercise.id as string);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('ties every id to its owning entry with a readable pattern', () => {
    for (const { entry, exercise } of exercises) {
      const id = exercise.id as string;
      expect(id.startsWith(entry.id), `${id} should start with ${entry.id}`).toBe(true);
      expect(id, `${id} should follow <entry>-ex<n>`).toMatch(/-ex\d+$/);
    }
  });

  it('keeps per-entry ids stable and ordered by exercise index', () => {
    for (const entry of entries) {
      const suffixes = (entry.exercises || []).map((exercise, index) => {
        expect(exercise.id, `${entry.id} exercise ${index + 1}`).toBe(`${entry.id}-ex${index + 1}`);
        const match = String(exercise.id).match(/-ex(\d+)$/);
        return Number(match && match[1]);
      });
      for (let i = 1; i < suffixes.length; i += 1) expect(suffixes[i]).toBeGreaterThan(suffixes[i - 1]);
    }
  });

  it('keeps every exercise bilingual and complete', () => {
    for (const { entry, exercise, index } of exercises) {
      for (const field of ['prompt', 'answer', 'promptZh', 'answerZh'] as const) {
        const value = String(exercise[field] || '').trim();
        expect(value.length, `${entry.id} exercise ${index + 1} ${field}`).toBeGreaterThan(0);
        expect(PLACEHOLDER.test(value), `${entry.id} exercise ${index + 1} ${field}: ${value}`).toBe(false);
      }
    }
  });
});
