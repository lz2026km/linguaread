import { Card, Grade, getDueCards, scheduleCard, initializeCard, getCardStats } from './fsrs';
import { SRS_DEFAULTS } from '../../constants/defaults';

const STORAGE_KEY = 'linguaread_srs_cards';

export interface DeckStats {
  due: number;
  newCards: number;
  learning: number;
  review: number;
  total: number;
  mastered: number;
}

export function loadSchedule(): Card[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading SRS schedule:', error);
    return [];
  }
}

export function saveSchedule(cards: Card[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  } catch (error) {
    console.error('Error saving SRS schedule:', error);
  }
}

export function addCardsToSchedule(words: Array<{ word: string; phonetic?: string; definition?: string; example?: string }>): Card[] {
  const existing = loadSchedule();
  const newCards: Card[] = [];
  for (const item of words) {
    const exists = existing.some((c) => c.word.toLowerCase() === item.word.toLowerCase());
    if (!exists) {
      const card = initializeCard(item.word, {
        phonetic: item.phonetic,
        definition: item.definition,
        example: item.example,
      });
      newCards.push(card);
    }
  }
  if (newCards.length > 0) {
    saveSchedule([...existing, ...newCards]);
  }
  return newCards;
}

export function removeCardFromSchedule(cardId: string): void {
  const cards = loadSchedule();
  const filtered = cards.filter((c) => c.id !== cardId);
  saveSchedule(filtered);
}

export function getTodayDeck(count: number = SRS_DEFAULTS.reviewBatchSize): Card[] {
  const cards = loadSchedule();
  return getDueCards(cards).slice(0, count);
}

export function getNextCard(): Card | null {
  const dueCards = getTodayDeck(1);
  return dueCards.length > 0 ? dueCards[0] : null;
}

export function recordReview(cardId: string, grade: Grade): Card | null {
  const cards = loadSchedule();
  const cardIndex = cards.findIndex((c) => c.id === cardId);
  if (cardIndex === -1) return null;
  const updatedCard = scheduleCard(cards[cardIndex], grade);
  cards[cardIndex] = updatedCard;
  saveSchedule(cards);
  return updatedCard;
}

export function getDeckStats(): DeckStats {
  const cards = loadSchedule();
  const stats = getCardStats(cards);
  return {
    due: stats.due,
    newCards: stats.new,
    learning: stats.learning,
    review: stats.review,
    total: stats.total,
    mastered: cards.filter((c) => c.state === 'review' && c.stability > 21).length,
  };
}

export function searchCards(query: string): Card[] {
  const cards = loadSchedule();
  const lower = query.toLowerCase();
  return cards.filter(
    (c) =>
      c.word.toLowerCase().includes(lower) ||
      (c.definition && c.definition.toLowerCase().includes(lower))
  );
}

export function getCardById(cardId: string): Card | null {
  const cards = loadSchedule();
  return cards.find((c) => c.id === cardId) || null;
}

export function updateCardInSchedule(updatedCard: Card): void {
  const cards = loadSchedule();
  const index = cards.findIndex((c) => c.id === updatedCard.id);
  if (index !== -1) {
    cards[index] = updatedCard;
    saveSchedule(cards);
  }
}

export function clearSchedule(): void {
  localStorage.removeItem(STORAGE_KEY);
}
