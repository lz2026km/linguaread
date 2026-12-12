import { SRS_DEFAULTS } from '../../constants/defaults';

export type CardState = 'new' | 'learning' | 'review' | 'relearning';
export type Grade = 1 | 2 | 3 | 4;

export interface Card {
  id: string;
  word: string;
  phonetic?: string;
  definition?: string;
  example?: string;
  state: CardState;
  difficulty: number;
  stability: number;
  retrievability: number;
  due: string;
  lastReview: string;
  reviewCount: number;
  lapses: number;
}

export interface ReviewLog {
  grade: Grade;
  review: string;
  duration?: number;
}

export interface FSRSParameters {
  requestRetention: number;
  maximumInterval: number;
  w: number[];
}

/** 统一默认参数来自 constants/defaults.ts，避免散落在各服务里。 */
export const DEFAULT_PARAMETERS: FSRSParameters = {
  requestRetention: SRS_DEFAULTS.requestRetention,
  maximumInterval: SRS_DEFAULTS.maximumInterval,
  w: [...SRS_DEFAULTS.w],
};

function constrainDifficulty(d: number): number {
  return Math.max(1, Math.min(10, d));
}

function initialDifficulty(grade: Grade, parameters: FSRSParameters): number {
  const newD = parameters.w[2] - grade * parameters.w[3] + 1;
  return constrainDifficulty(newD);
}

function initialStability(grade: Grade, parameters: FSRSParameters): number {
  return Math.max(
    parameters.w[grade - 1],
    0.1
  );
}

function nextInterval(
  stability: number,
  retrievability: number,
  parameters: FSRSParameters
): number {
  const interval = stability / 18 * Math.pow(
    retrievability / (1 - retrievability),
    1 / parameters.w[8]
  );
  return Math.min(Math.max(Math.round(interval), 1), parameters.maximumInterval);
}

function nextDifficulty(difficulty: number, grade: Grade, parameters: FSRSParameters): number {
  const newD = difficulty - parameters.w[6] * (grade - 3);
  return constrainDifficulty(newD);
}

function nextStability(
  state: CardState,
  difficulty: number,
  stability: number,
  retrievability: number,
  grade: Grade,
  parameters: FSRSParameters
): number {
  if (state === 'new') {
    return initialStability(grade, parameters);
  }
  if (grade === 1) {
    return Math.max(
      parameters.w[11] * Math.pow(difficulty, -parameters.w[12]) *
        Math.pow(stability, parameters.w[13]) * Math.exp(parameters.w[14] * (1 - retrievability)),
      0.1
    );
  }
  if (state === 'learning' || state === 'relearning') {
    return Math.max(
      stability * (1 + Math.exp(parameters.w[8]) *
        (11 - difficulty) * Math.pow(stability, -parameters.w[9]) *
        (Math.exp(parameters.w[10] * (1 - retrievability)) - 1)),
      0.1
    );
  }
  const retrievabilityBonus = grade === 4 ? parameters.w[17] : 1;
  return Math.max(
    stability * (1 + Math.exp(parameters.w[8]) *
      (11 - difficulty) * Math.pow(stability, -parameters.w[9]) *
      (Math.exp(parameters.w[10] * (1 - retrievability)) - 1) *
      retrievabilityBonus),
    stability
  );
}

function nextState(
  state: CardState,
  grade: Grade,
  _parameters: FSRSParameters
): CardState {
  if (grade === 1) {
    if (state === 'new' || state === 'learning') return 'learning';
    return 'relearning';
  }
  if (grade === 2) {
    if (state === 'new') return 'learning';
    if (state === 'learning') return 'learning';
    return 'review';
  }
  if (state === 'new' || state === 'learning') return 'review';
  return 'review';
}

function nextDueDate(interval: number): string {
  const now = new Date();
  const days = Math.max(1, Math.min(365, Math.round(Number(interval) || 1)));
  now.setDate(now.getDate() + days);
  return now.toISOString();
}

function retrievabilityAfterDays(stability: number, days: number, parameters: FSRSParameters): number {
  const decay = -days / (stability * (18 / parameters.w[8]));
  return Math.pow(1 + decay, -1);
}

export function initializeCard(word: string, options?: { phonetic?: string; definition?: string; example?: string }): Card {
  return {
    id: `card_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    word,
    phonetic: options?.phonetic,
    definition: options?.definition,
    example: options?.example,
    state: 'new',
    difficulty: 0,
    stability: 0,
    retrievability: 0,
    due: new Date().toISOString(),
    lastReview: '',
    reviewCount: 0,
    lapses: 0,
  };
}

export function calculateRetrievability(
  card: Card,
  parameters: FSRSParameters = DEFAULT_PARAMETERS
): number {
  if (card.state === 'new') return 1;
  const lastReview = new Date(card.lastReview);
  const now = new Date();
  const daysSinceReview = (now.getTime() - lastReview.getTime()) / (1000 * 60 * 60 * 24);
  return retrievabilityAfterDays(card.stability, daysSinceReview, parameters);
}

export function scheduleCard(
  card: Card,
  grade: Grade,
  parameters: FSRSParameters = DEFAULT_PARAMETERS
): Card {
  const now = new Date().toISOString();
  const newState = nextState(card.state, grade, parameters);
  const newDifficulty = card.state === 'new'
    ? initialDifficulty(grade, parameters)
    : nextDifficulty(card.difficulty, grade, parameters);
  const newStability = nextStability(
    card.state,
    card.difficulty,
    card.stability,
    card.retrievability,
    grade,
    parameters
  );
  const newR = retrievabilityAfterDays(newStability, 0, parameters);
  const interval = nextInterval(newStability, parameters.requestRetention, parameters);
  const newDue = nextDueDate(interval);

  return {
    ...card,
    state: newState,
    difficulty: newDifficulty,
    stability: newStability,
    retrievability: newR,
    due: newDue,
    lastReview: now,
    reviewCount: card.reviewCount + 1,
    lapses: grade === 1 ? card.lapses + 1 : card.lapses,
  };
}

export function getDueCards(
  cards: Card[],
  _parameters: FSRSParameters = DEFAULT_PARAMETERS
): Card[] {
  const now = new Date();
  return cards
    .filter((card) => {
      if (card.state === 'new') return true;
      const due = new Date(card.due);
      return due <= now;
    })
    .sort((a, b) => {
      if (a.state === 'new' && b.state !== 'new') return -1;
      if (a.state !== 'new' && b.state === 'new') return 1;
      return new Date(a.due).getTime() - new Date(b.due).getTime();
    });
}

export function getCardsForReview(
  cards: Card[],
  count: number = SRS_DEFAULTS.reviewBatchSize,
  parameters: FSRSParameters = DEFAULT_PARAMETERS
): Card[] {
  return getDueCards(cards, parameters).slice(0, count);
}

export function hasCardExpired(card: Card, _parameters: FSRSParameters = DEFAULT_PARAMETERS): boolean {
  if (card.state === 'new') return true;
  const due = new Date(card.due);
  return due <= new Date();
}

export function getCardStats(cards: Card[]) {
  const newCards = cards.filter((c) => c.state === 'new').length;
  const learningCards = cards.filter((c) => c.state === 'learning' || c.state === 'relearning').length;
  const reviewCards = cards.filter((c) => c.state === 'review').length;
  const dueCards = getDueCards(cards).length;
  return { new: newCards, learning: learningCards, review: reviewCards, due: dueCards, total: cards.length };
}
