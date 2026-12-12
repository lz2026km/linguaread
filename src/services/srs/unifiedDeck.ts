// Unified, error-driven SRS deck. Every reviewable item (vocabulary, idiom,
// grammar, listening, writing, wrong answer) is stored as one card with an
// embedded FSRS state, so one scheduler and one daily limit apply to all of
// them. The deck is fed by the existing error sources (favourites, wrong book,
// quiz history) and by manual adds from the vocabulary explorer / review pages.
import {
  initializeCard,
  scheduleCard,
  hasCardExpired,
  type Card,
  type Grade,
} from './fsrs';
import { getFavoriteWords, getWrongWords, getQuizHistory } from '../../utils/storage';
import { SRS_DEFAULTS } from '../../constants/defaults';

const DECK_KEY = 'linguaread_unified_srs_deck_v1';
const LIMITS_KEY = 'linguaread_unified_srs_limits_v1';
const DAILY_KEY = 'linguaread_unified_srs_daily_v1';

/** Cards are suspended once they have lapsed this many times (leech). */
export const LEECH_THRESHOLD = SRS_DEFAULTS.leechThreshold;

export type UnifiedCardType =
  | 'vocabulary'
  | 'idiom'
  | 'grammar'
  | 'listening'
  | 'writing'
  | 'wrong-answer';

export interface UnifiedCard {
  id: string;
  type: UnifiedCardType;
  front: string;
  back: string;
  source: string;
  fsrsState: Card;
  createdAt: string;
  suspended?: boolean;
  suspendedAt?: string;
  tags?: string[];
}

export interface UnifiedDailyLimits {
  newCards: number;
  reviews: number;
}

export interface UnifiedDailyProgress {
  date: string;
  newIntroduced: number;
  reviews: number;
}

export interface UnifiedDeckStats {
  total: number;
  due: number;
  newCards: number;
  learning: number;
  review: number;
  suspended: number;
  leeches: number;
  byType: Record<UnifiedCardType, number>;
  todayNew: number;
  todayReviews: number;
  limits: UnifiedDailyLimits;
}

export interface AddCardInput {
  type: UnifiedCardType;
  front: string;
  back: string;
  source: string;
  tags?: string[];
}

export interface SeedResult {
  added: number;
  skipped: number;
}

export const DEFAULT_DAILY_LIMITS: UnifiedDailyLimits = {
  newCards: SRS_DEFAULTS.dailyNewCards,
  reviews: SRS_DEFAULTS.dailyReviews,
};

export const UNIFIED_CARD_TYPE_LABELS: Record<
  UnifiedCardType,
  { label: string; labelZh: string; badge: string }
> = {
  vocabulary: {
    label: 'Vocabulary',
    labelZh: '词汇',
    badge: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
  },
  idiom: {
    label: 'Idiom',
    labelZh: '习语',
    badge: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  },
  grammar: {
    label: 'Grammar',
    labelZh: '语法',
    badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  },
  listening: {
    label: 'Listening',
    labelZh: '听力',
    badge: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
  },
  writing: {
    label: 'Writing',
    labelZh: '写作',
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  },
  'wrong-answer': {
    label: 'Wrong answer',
    labelZh: '错题',
    badge: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  },
};

function todayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error(`Error reading ${key}:`, error);
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing ${key}:`, error);
  }
}

function normalizeFront(front: string): string {
  return front.trim().toLowerCase();
}

function makeCardId(type: UnifiedCardType, front: string): string {
  const slug = normalizeFront(front)
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `uni_${type}_${slug || 'card'}`;
}

export function loadUnifiedDeck(): UnifiedCard[] {
  const cards = readJson<UnifiedCard[]>(DECK_KEY, []);
  if (!Array.isArray(cards)) return [];
  return cards.filter((card) => !!card && !!card.fsrsState && typeof card.front === 'string');
}

export function saveUnifiedDeck(cards: UnifiedCard[]): void {
  writeJson(DECK_KEY, cards);
}

export function getDailyLimits(): UnifiedDailyLimits {
  const stored = readJson<Partial<UnifiedDailyLimits>>(LIMITS_KEY, {});
  return {
    newCards:
      typeof stored.newCards === 'number' && stored.newCards >= 0
        ? stored.newCards
        : DEFAULT_DAILY_LIMITS.newCards,
    reviews:
      typeof stored.reviews === 'number' && stored.reviews >= 0
        ? stored.reviews
        : DEFAULT_DAILY_LIMITS.reviews,
  };
}

export function setDailyLimits(limits: Partial<UnifiedDailyLimits>): UnifiedDailyLimits {
  const next = { ...getDailyLimits(), ...limits };
  writeJson(LIMITS_KEY, next);
  return next;
}

export function getDailyProgress(): UnifiedDailyProgress {
  const stored = readJson<UnifiedDailyProgress>(DAILY_KEY, {
    date: todayKey(),
    newIntroduced: 0,
    reviews: 0,
  });
  if (stored.date !== todayKey()) {
    return { date: todayKey(), newIntroduced: 0, reviews: 0 };
  }
  return {
    date: stored.date,
    newIntroduced: Number(stored.newIntroduced) || 0,
    reviews: Number(stored.reviews) || 0,
  };
}

function bumpDailyProgress(kind: 'new' | 'review'): void {
  const progress = getDailyProgress();
  if (kind === 'new') progress.newIntroduced += 1;
  else progress.reviews += 1;
  writeJson(DAILY_KEY, progress);
}

/**
 * Add a card to the unified deck. Duplicate fronts of the same type are
 * ignored (the existing card is returned unchanged).
 */
export function addCard(input: AddCardInput): UnifiedCard | null {
  const front = input.front.trim();
  if (!front) return null;
  const cards = loadUnifiedDeck();
  const existing = cards.find(
    (card) => card.type === input.type && normalizeFront(card.front) === normalizeFront(front)
  );
  if (existing) return existing;

  const id = makeCardId(input.type, front);
  const fsrsState: Card = {
    ...initializeCard(front, { definition: input.back }),
    id,
  };
  const card: UnifiedCard = {
    id,
    type: input.type,
    front,
    back: input.back,
    source: input.source,
    fsrsState,
    createdAt: new Date().toISOString(),
    tags: input.tags,
  };
  saveUnifiedDeck([card, ...cards]);
  return card;
}

export function addCards(inputs: AddCardInput[]): number {
  let cards = loadUnifiedDeck();
  const keys = new Set(cards.map((card) => `${card.type}:${normalizeFront(card.front)}`));
  let added = 0;
  inputs.forEach((input) => {
    const front = input.front.trim();
    if (!front) return;
    const key = `${input.type}:${normalizeFront(front)}`;
    if (keys.has(key)) return;
    keys.add(key);
    const id = makeCardId(input.type, front);
    cards = [
      {
        id,
        type: input.type,
        front,
        back: input.back,
        source: input.source,
        fsrsState: { ...initializeCard(front, { definition: input.back }), id },
        createdAt: new Date().toISOString(),
        tags: input.tags,
      },
      ...cards,
    ];
    added += 1;
  });
  if (added > 0) saveUnifiedDeck(cards);
  return added;
}

export function getCardById(cardId: string): UnifiedCard | null {
  return loadUnifiedDeck().find((card) => card.id === cardId) ?? null;
}

export function removeCard(cardId: string): void {
  saveUnifiedDeck(loadUnifiedDeck().filter((card) => card.id !== cardId));
}

export function suspendCard(cardId: string): void {
  saveUnifiedDeck(
    loadUnifiedDeck().map((card) =>
      card.id === cardId
        ? { ...card, suspended: true, suspendedAt: new Date().toISOString() }
        : card
    )
  );
}

export function unsuspendCard(cardId: string): void {
  saveUnifiedDeck(
    loadUnifiedDeck().map((card) =>
      card.id === cardId ? { ...card, suspended: false, suspendedAt: undefined } : card
    )
  );
}

export function clearUnifiedDeck(): void {
  try {
    localStorage.removeItem(DECK_KEY);
    localStorage.removeItem(DAILY_KEY);
  } catch (error) {
    console.error('Error clearing unified deck:', error);
  }
}

function dueCardsAll(cards: UnifiedCard[]): UnifiedCard[] {
  return cards
    .filter((card) => !card.suspended && hasCardExpired(card.fsrsState))
    .sort((a, b) => {
      const aNew = a.fsrsState.state === 'new';
      const bNew = b.fsrsState.state === 'new';
      if (aNew && !bNew) return -1;
      if (!aNew && bNew) return 1;
      if (aNew && bNew) {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      return new Date(a.fsrsState.due).getTime() - new Date(b.fsrsState.due).getTime();
    });
}

/**
 * Due cards, split by new/review and clipped to the remaining daily quota.
 * Pass `{ respectLimits: false }` to inspect the whole backlog.
 */
export function getDueCards(
  limit?: number,
  options: { respectLimits?: boolean } = {}
): UnifiedCard[] {
  const cards = dueCardsAll(loadUnifiedDeck());
  let selected = cards;
  if (options.respectLimits !== false) {
    const limits = getDailyLimits();
    const progress = getDailyProgress();
    const remainingNew = Math.max(0, limits.newCards - progress.newIntroduced);
    const remainingReview = Math.max(0, limits.reviews - progress.reviews);
    const newCards = cards.filter((card) => card.fsrsState.state === 'new').slice(0, remainingNew);
    const reviewCards = cards
      .filter((card) => card.fsrsState.state !== 'new')
      .slice(0, remainingReview);
    selected = [...reviewCards, ...newCards];
  }
  return typeof limit === 'number' ? selected.slice(0, limit) : selected;
}

/** Grade a card with the shared FSRS scheduler; leeches are auto-suspended. */
export function gradeCard(cardId: string, grade: Grade): UnifiedCard | null {
  const cards = loadUnifiedDeck();
  const index = cards.findIndex((card) => card.id === cardId);
  if (index === -1) return null;
  const card = cards[index];
  if (card.suspended) return card;

  const wasNew = card.fsrsState.state === 'new';
  const scheduled = scheduleCard(card.fsrsState, grade);
  const isLeech = scheduled.lapses >= LEECH_THRESHOLD;
  const updated: UnifiedCard = {
    ...card,
    fsrsState: scheduled,
    suspended: isLeech ? true : card.suspended,
    suspendedAt: isLeech ? new Date().toISOString() : card.suspendedAt,
  };
  cards[index] = updated;
  saveUnifiedDeck(cards);
  bumpDailyProgress(wasNew ? 'new' : 'review');
  return updated;
}

export function getStats(): UnifiedDeckStats {
  const cards = loadUnifiedDeck();
  const byType: Record<UnifiedCardType, number> = {
    vocabulary: 0,
    idiom: 0,
    grammar: 0,
    listening: 0,
    writing: 0,
    'wrong-answer': 0,
  };
  cards.forEach((card) => {
    byType[card.type] = (byType[card.type] ?? 0) + 1;
  });
  const progress = getDailyProgress();
  return {
    total: cards.length,
    due: dueCardsAll(cards).length,
    newCards: cards.filter((card) => card.fsrsState.state === 'new').length,
    learning: cards.filter(
      (card) => card.fsrsState.state === 'learning' || card.fsrsState.state === 'relearning'
    ).length,
    review: cards.filter((card) => card.fsrsState.state === 'review').length,
    suspended: cards.filter((card) => card.suspended).length,
    leeches: cards.filter((card) => card.fsrsState.lapses >= LEECH_THRESHOLD).length,
    byType,
    todayNew: progress.newIntroduced,
    todayReviews: progress.reviews,
    limits: getDailyLimits(),
  };
}

/** Public helper so a grammar-mistake event (when one exists) can feed the deck. */
export function addGrammarMistake(front: string, back: string, source = '语法练习'): UnifiedCard | null {
  return addCard({ type: 'grammar', front, back, source });
}

const READING_COMP_WRONG_QUEUE_KEY = 'linguaread_reading_comp_wrong_queue';

interface ReadingCompWrongEntry {
  passageId: string;
  questionId: string;
  dueAt: string;
  times: number;
}

function loadReadingCompWrongQueue(): ReadingCompWrongEntry[] {
  try {
    const raw = localStorage.getItem(READING_COMP_WRONG_QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is ReadingCompWrongEntry =>
        !!entry && typeof entry.passageId === 'string' && typeof entry.questionId === 'string'
    );
  } catch (error) {
    console.error('Error loading reading-comprehension wrong queue:', error);
    return [];
  }
}

/**
 * Pull every existing error source into the unified deck:
 * - favourite words          -> vocabulary
 * - wrong book entries       -> grammar / listening / wrong-answer
 * - quiz-history wrong words -> vocabulary (reading-comprehension misses are
 *   stored as quiz wrong words; there is no separate grammar event yet, the
 *   wrong book's grammar entries are used instead)
 */
export function seedFromSources(): SeedResult {
  const inputs: AddCardInput[] = [];

  getFavoriteWords().forEach((favorite) => {
    inputs.push({
      type: 'vocabulary',
      front: favorite.word,
      back: [favorite.definition, favorite.partOfSpeech].filter(Boolean).join(' · '),
      source: favorite.articleTitle || '生词本',
    });
  });

  getWrongWords().forEach((wrong) => {
    const type: UnifiedCardType =
      wrong.wrongType === 'grammar'
        ? 'grammar'
        : wrong.wrongType === 'pronunciation'
          ? 'listening'
          : 'wrong-answer';
    inputs.push({
      type,
      front: wrong.word,
      back: `正确：${wrong.correctAnswer}｜你的答案：${wrong.wrongAnswer}`,
      source: '错题本',
    });
  });

  getQuizHistory().forEach((history) => {
    history.wrongWords.forEach((word) => {
      inputs.push({
        type: 'vocabulary',
        front: word,
        back: '测试中答错的单词',
        source: `测试历史 ${new Date(history.date).toLocaleDateString()}`,
      });
    });
  });

  // Reading-comprehension misses are kept by ReadingCompPage in its own
  // wrong-answer queue; read it defensively instead of importing that page.
  loadReadingCompWrongQueue().forEach((entry) => {
    inputs.push({
      type: 'wrong-answer',
      front: `阅读理解 ${entry.passageId} · ${entry.questionId}`,
      back: `答错 ${entry.times} 次，下次复习 ${new Date(entry.dueAt).toLocaleDateString()}`,
      source: '阅读理解错题',
    });
  });

  const before = loadUnifiedDeck().length;
  const unique = new Map<string, AddCardInput>();
  inputs.forEach((input) => {
    const key = `${input.type}:${normalizeFront(input.front)}`;
    if (!unique.has(key)) unique.set(key, input);
  });
  addCards(Array.from(unique.values()));
  const after = loadUnifiedDeck().length;
  return { added: after - before, skipped: inputs.length - (after - before) };
}
