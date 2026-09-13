import { describe, it, expect } from 'vitest';
import {
  initializeCard,
  scheduleCard,
  calculateRetrievability,
  getDueCards,
  getCardsForReview,
  hasCardExpired,
  getCardStats,
  type Card,
  type Grade,
} from '../../srs/fsrs';

function makeCard(overrides: Partial<Card> = {}): Card {
  return {
    id: 'card-1',
    word: 'hello',
    state: 'new',
    difficulty: 0,
    stability: 0,
    retrievability: 0,
    due: new Date().toISOString(),
    lastReview: '',
    reviewCount: 0,
    lapses: 0,
    ...overrides,
  };
}

describe('fsrs', () => {
  describe('initializeCard', () => {
    it('should create a new card with default state', () => {
      const card = initializeCard('hello');
      expect(card.word).toBe('hello');
      expect(card.state).toBe('new');
      expect(card.reviewCount).toBe(0);
      expect(card.lapses).toBe(0);
    });

    it('should generate unique id', () => {
      const card1 = initializeCard('hello');
      const card2 = initializeCard('world');
      expect(card1.id).not.toBe(card2.id);
    });

    it('should include optional fields', () => {
      const card = initializeCard('hello', { phonetic: '/həˈloʊ/', definition: 'greeting' });
      expect(card.phonetic).toBe('/həˈloʊ/');
      expect(card.definition).toBe('greeting');
    });
  });

  describe('scheduleCard', () => {
    it('should transition new card to learning on grade 2', () => {
      const card = makeCard();
      const scheduled = scheduleCard(card, 2);
      expect(scheduled.state).toBe('learning');
      expect(scheduled.reviewCount).toBe(1);
    });

    it('should transition new card to review on grade 3', () => {
      const card = makeCard();
      const scheduled = scheduleCard(card, 3);
      expect(scheduled.state).toBe('review');
    });

    it('should transition new card to review on grade 4', () => {
      const card = makeCard();
      const scheduled = scheduleCard(card, 4);
      expect(scheduled.state).toBe('review');
    });

    it('should keep card in learning on grade 1', () => {
      const card = makeCard({ state: 'learning' });
      const scheduled = scheduleCard(card, 1);
      expect(scheduled.state).toBe('learning');
    });

    it('should increment lapses on grade 1', () => {
      const card = makeCard({ lapses: 2 });
      const scheduled = scheduleCard(card, 1);
      expect(scheduled.lapses).toBe(3);
    });

    it('should not increment lapses on grade 3', () => {
      const card = makeCard({ lapses: 2 });
      const scheduled = scheduleCard(card, 3);
      expect(scheduled.lapses).toBe(2);
    });

    it('should update lastReview', () => {
      const card = makeCard();
      const scheduled = scheduleCard(card, 3);
      expect(scheduled.lastReview).not.toBe('');
    });

    it('should set difficulty on first review', () => {
      const card = makeCard();
      const scheduled = scheduleCard(card, 3);
      expect(scheduled.difficulty).toBeGreaterThan(0);
    });
  });

  describe('calculateRetrievability', () => {
    it('should return 1 for new card', () => {
      const card = makeCard({ state: 'new' });
      expect(calculateRetrievability(card)).toBe(1);
    });
  });

  describe('getDueCards', () => {
    it('should include new cards', () => {
      const cards = [makeCard({ state: 'new' })];
      expect(getDueCards(cards)).toHaveLength(1);
    });

    it('should include overdue cards', () => {
      const pastDate = new Date(Date.now() - 86400000).toISOString();
      const cards = [makeCard({ state: 'review', due: pastDate, lastReview: pastDate })];
      expect(getDueCards(cards)).toHaveLength(1);
    });

    it('should exclude future cards', () => {
      const futureDate = new Date(Date.now() + 86400000).toISOString();
      const cards = [makeCard({ state: 'review', due: futureDate, lastReview: futureDate })];
      expect(getDueCards(cards)).toHaveLength(0);
    });
  });

  describe('getCardsForReview', () => {
    it('should respect count limit', () => {
      const cards = Array.from({ length: 20 }, (_, i) =>
        makeCard({ id: `c-${i}`, state: 'new' })
      );
      expect(getCardsForReview(cards, 5)).toHaveLength(5);
    });
  });

  describe('hasCardExpired', () => {
    it('should return true for new cards', () => {
      expect(hasCardExpired(makeCard({ state: 'new' }))).toBe(true);
    });

    it('should return true for overdue cards', () => {
      const pastDate = new Date(Date.now() - 86400000).toISOString();
      expect(hasCardExpired(makeCard({ state: 'review', due: pastDate }))).toBe(true);
    });
  });

  describe('getCardStats', () => {
    it('should count cards by state', () => {
      const cards = [
        makeCard({ id: '1', state: 'new' }),
        makeCard({ id: '2', state: 'learning' }),
        makeCard({ id: '3', state: 'review' }),
      ];
      const stats = getCardStats(cards);
      expect(stats.new).toBe(1);
      expect(stats.learning).toBe(1);
      expect(stats.review).toBe(1);
      expect(stats.total).toBe(3);
    });
  });
});
