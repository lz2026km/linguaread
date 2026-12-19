import { beforeEach, describe, expect, it } from 'vitest';
import {
  addWrongWord,
  getWrongWords,
  markWrongWordMastered,
  recordWrongWordRetry,
} from '../storage/wrongWords';

const base = {
  word: 'abandon',
  wrongType: 'meaning' as const,
  wrongAnswer: '放弃？',
  correctAnswer: '放弃',
  mastered: false,
};

describe('wrongWords storage', () => {
  beforeEach(() => localStorage.clear());

  it('adds a new wrong word and dedupes by word + wrongType', () => {
    const first = addWrongWord(base);
    expect(getWrongWords()).toHaveLength(1);
    expect(first.reviewCount).toBe(0);

    const second = addWrongWord({ ...base, wrongAnswer: '放弃！' });
    const list = getWrongWords();
    expect(list).toHaveLength(1);
    expect(second.id).toBe(first.id);
    expect(list[0].wrongAnswer).toBe('放弃！');
    expect(list[0].reviewCount).toBe(1);
  });

  it('resets mastery when a mastered item is answered wrong again', () => {
    const added = addWrongWord(base);
    expect(markWrongWordMastered(added.id)).toBe(true);
    expect(getWrongWords()[0].mastered).toBe(true);
    expect(getWrongWords()[0].masteredAt).toBeTruthy();

    addWrongWord({ ...base, definition: '放弃；抛弃' });
    const updated = getWrongWords()[0];
    expect(updated.mastered).toBe(false);
    expect(updated.masteredAt).toBeUndefined();
    expect(updated.definition).toBe('放弃；抛弃');
  });

  it('keeps existing metadata when a re-wrong entry has no new metadata', () => {
    addWrongWord({ ...base, definition: '旧释义', exampleSentence: 'Never abandon hope.' });
    addWrongWord(base);
    const updated = getWrongWords()[0];
    expect(updated.definition).toBe('旧释义');
    expect(updated.exampleSentence).toBe('Never abandon hope.');
  });

  it('tolerates legacy records with missing reviewCount', () => {
    localStorage.setItem('linguaread_wrong_words', JSON.stringify([
      { id: 'legacy', word: 'abandon', wrongType: 'meaning', wrongAnswer: 'x', correctAnswer: 'y', createdAt: '2025-01-01', mastered: true },
    ]));
    expect(() => addWrongWord(base)).not.toThrow();
    const updated = getWrongWords()[0];
    expect(updated.reviewCount).toBe(1);
    expect(updated.mastered).toBe(false);
  });

  it('records retry attempts and correct counts', () => {
    const added = addWrongWord(base);
    recordWrongWordRetry(added.id, true);
    const afterOne = recordWrongWordRetry(added.id, false);
    expect(afterOne?.retryAttempts).toBe(2);
    expect(afterOne?.retryCorrectCount).toBe(1);
    expect(afterOne?.lastRetriedAt).toBeTruthy();
  });
});
