import { beforeEach, describe, expect, it } from 'vitest';
import {
  addCardsToSchedule,
  clearSchedule,
  getCardById,
  getDeckStats,
  loadSchedule,
  recordReview,
  removeCardFromSchedule,
  saveSchedule,
  searchCards,
  updateCardInSchedule,
} from '../srs/scheduler';

describe('srs/scheduler', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('starts empty and persists added cards', () => {
    expect(loadSchedule()).toEqual([]);

    const created = addCardsToSchedule([
      { word: 'serendipity', definition: '意外发现美好事物的能力' },
      { word: 'ephemeral', definition: '短暂的' },
    ]);

    expect(created).toHaveLength(2);
    expect(loadSchedule()).toHaveLength(2);
    expect(loadSchedule().map((card) => card.word)).toEqual(['serendipity', 'ephemeral']);
  });

  it('de-duplicates words case-insensitively', () => {
    addCardsToSchedule([{ word: 'Hello' }]);
    const again = addCardsToSchedule([{ word: 'hello' }]);

    expect(again).toHaveLength(0);
    expect(loadSchedule()).toHaveLength(1);
  });

  it('removes a card by id and keeps the rest', () => {
    const [first] = addCardsToSchedule([{ word: 'alpha' }]);
    addCardsToSchedule([{ word: 'beta' }]);

    removeCardFromSchedule(first.id);

    const remaining = loadSchedule();
    expect(remaining).toHaveLength(1);
    expect(remaining[0].word).toBe('beta');
  });

  it('records a review and updates the stored card', () => {
    const [card] = addCardsToSchedule([{ word: 'review-me' }]);
    const updated = recordReview(card.id, 3);

    expect(updated).not.toBeNull();
    expect(updated!.reviewCount).toBe(card.reviewCount + 1);
    expect(getCardById(card.id)?.reviewCount).toBe(updated!.reviewCount);
    expect(recordReview('missing-card', 3)).toBeNull();
  });

  it('searches by word and definition', () => {
    addCardsToSchedule([
      { word: 'lucid', definition: '清晰易懂的' },
      { word: 'opaque', definition: '难以理解的' },
    ]);

    expect(searchCards('LUCID').map((card) => card.word)).toEqual(['lucid']);
    expect(searchCards('清晰').map((card) => card.word)).toEqual(['lucid']);
    expect(searchCards('')).toHaveLength(2);
  });

  it('reports deck stats and replaces cards via updateCardInSchedule', () => {
    const [card] = addCardsToSchedule([{ word: 'stats' }]);
    const stats = getDeckStats();
    expect(stats.total).toBe(1);
    expect(stats.newCards).toBeGreaterThanOrEqual(0);

    updateCardInSchedule({ ...card, definition: 'updated' });
    expect(getCardById(card.id)?.definition).toBe('updated');

    // Unknown id is a no-op instead of throwing.
    updateCardInSchedule({ ...card, id: 'nope' });
    expect(loadSchedule()).toHaveLength(1);
  });

  it('survives corrupt storage instead of throwing', () => {
    localStorage.setItem('linguaread_srs_cards', '{not-json');
    expect(loadSchedule()).toEqual([]);
    saveSchedule([]);
    clearSchedule();
    expect(localStorage.getItem('linguaread_srs_cards')).toBeNull();
  });
});
