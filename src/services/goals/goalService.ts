import { getEvents, type AnalyticsEvent } from '../analytics/eventBus';

export interface Goal {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly' | 'custom';
  category: 'speaking' | 'listening' | 'reading' | 'writing' | 'vocabulary' | 'grammar' | 'streak';
  target: number;
  current: number;
  unit: string;
  startDate: string;
  endDate?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const STORAGE_KEY = 'linguaread-goals';

const defaultGoals: Goal[] = [
  {
    id: 'goal-1',
    title: 'Daily Practice',
    description: 'Practice English for 15 minutes every day',
    type: 'daily',
    category: 'streak',
    target: 15,
    current: 0,
    unit: 'minutes',
    startDate: new Date().toISOString().split('T')[0],
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'goal-2',
    title: 'Learn 10 New Words',
    description: 'Add 10 new vocabulary words to your dictionary',
    type: 'daily',
    category: 'vocabulary',
    target: 10,
    current: 0,
    unit: 'words',
    startDate: new Date().toISOString().split('T')[0],
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'goal-3',
    title: 'Complete 3 Lessons',
    description: 'Finish 3 lessons this week',
    type: 'weekly',
    category: 'speaking',
    target: 3,
    current: 0,
    unit: 'lessons',
    startDate: new Date().toISOString().split('T')[0],
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export function getGoals(): Goal[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultGoals));
    return defaultGoals;
  } catch (error) {
    console.error('[goalService] Could not read saved goals; using defaults:', error);
    return defaultGoals;
  }
}

export function createGoal(goal: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>): Goal {
  const newGoal: Goal = {
    ...goal,
    id: `goal-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const goals = getGoals();
  goals.push(newGoal);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  return newGoal;
}

export function updateGoal(id: string, updates: Partial<Goal>): Goal | null {
  const goals = getGoals();
  const index = goals.findIndex(g => g.id === id);
  if (index === -1) return null;

  goals[index] = { ...goals[index], ...updates, updatedAt: new Date() };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  return goals[index];
}

export function deleteGoal(id: string): boolean {
  const goals = getGoals();
  const filtered = goals.filter(g => g.id !== id);
  if (filtered.length === goals.length) return false;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return true;
}

export function incrementGoalProgress(id: string, amount: number = 1): Goal | null {
  const goals = getGoals();
  const goal = goals.find(g => g.id === id);
  if (!goal) return null;

  goal.current = Math.min(goal.current + amount, goal.target);
  goal.completed = goal.current >= goal.target;
  goal.updatedAt = new Date();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  return goal;
}

export function resetDailyGoals(): void {
  const goals = getGoals();
  const today = new Date().toISOString().split('T')[0];
  goals.forEach(goal => {
    if (goal.type === 'daily') {
      goal.current = 0;
      goal.completed = false;
      goal.startDate = today;
    }
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
}

export function getGoalsByType(type: Goal['type']): Goal[] {
  return getGoals().filter(g => g.type === type);
}

export function getGoalsByCategory(category: Goal['category']): Goal[] {
  return getGoals().filter(g => g.category === category);
}

export function getCompletionRate(): number {
  const goals = getGoals();
  if (goals.length === 0) return 0;
  const completed = goals.filter(g => g.completed).length;
  return Math.round((completed / goals.length) * 100);
}

// ========== Automatic progress from learning events ==========

/**
 * Goal progress is driven by the analytics event bus:
 * `article_read`, `quiz_complete`, `words_added`, `minutes_studied` and
 * `check_in`. Events are identified by a stable key and the processed keys are
 * persisted, so reloading the page (or calling this function twice) never
 * double-counts the same event.
 */
const EVENT_CURSOR_KEY = 'linguaread_goal_event_cursor';
// Matches the event bus cap (5,000) so a still-retained event is never reprocessed.
const MAX_CURSOR_KEYS = 5000;
const GOAL_PROGRESS_EVENT = 'linguaread:goal-progress';

const GOAL_EVENT_CATEGORIES: Record<string, Goal['category'][]> = {
  article_read: ['reading'],
  quiz_complete: ['vocabulary', 'grammar'],
  words_added: ['vocabulary'],
  minutes_studied: ['streak', 'listening', 'speaking'],
  check_in: ['streak'],
};

const GOAL_CATEGORIES: Goal['category'][] = [
  'speaking', 'listening', 'reading', 'writing', 'vocabulary', 'grammar', 'streak',
];

function eventKey(event: AnalyticsEvent): string {
  let properties = '';
  try {
    properties = JSON.stringify(event.properties ?? {});
  } catch {
    properties = '';
  }
  return `${event.timestamp}|${event.type}|${properties}`;
}

function readEventCursor(): Set<string> {
  try {
    const raw = localStorage.getItem(EVENT_CURSOR_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed.filter((key): key is string => typeof key === 'string') : []);
  } catch {
    return new Set();
  }
}

function writeEventCursor(cursor: Set<string>): void {
  try {
    const keys = Array.from(cursor).slice(-MAX_CURSOR_KEYS);
    localStorage.setItem(EVENT_CURSOR_KEY, JSON.stringify(keys));
  } catch {
    // Quota/unavailable storage: progress still persists, only the cursor is lost.
  }
}

function eventAmount(event: AnalyticsEvent): number {
  const raw = event.properties?.amount ?? event.properties?.count ?? event.properties?.minutes;
  const value = typeof raw === 'number' ? raw : Number(raw);
  return Number.isFinite(value) && value > 0 ? value : 1;
}

function categoriesForEvent(event: AnalyticsEvent): Goal['category'][] {
  const mapped = GOAL_EVENT_CATEGORIES[event.type];
  if (!mapped) return [];
  if (event.type === 'quiz_complete') {
    const raw = event.properties?.category;
    if (typeof raw === 'string' && (GOAL_CATEGORIES as string[]).includes(raw)) {
      return [raw as Goal['category']];
    }
  }
  return mapped;
}

function startOfWindow(goal: Goal, now: Date): Date {
  const created = new Date(goal.createdAt as unknown as string);
  const createdValid = !Number.isNaN(created.getTime()) ? created : new Date(0);
  const startDate = goal.startDate ? new Date(`${goal.startDate}T00:00:00`) : createdValid;
  if (goal.type === 'custom') {
    const candidates = [startDate, createdValid].filter((date) => !Number.isNaN(date.getTime()));
    return new Date(Math.max(...candidates.map((date) => date.getTime())));
  }
  // Daily/weekly/monthly goals count the whole current period, even if the
  // goal record itself was created later in the day.
  const periodStart = new Date(now);
  if (goal.type === 'daily') {
    periodStart.setHours(0, 0, 0, 0);
  } else if (goal.type === 'weekly') {
    periodStart.setDate(periodStart.getDate() - 6);
    periodStart.setHours(0, 0, 0, 0);
  } else {
    periodStart.setDate(1);
    periodStart.setHours(0, 0, 0, 0);
  }
  const candidates = [periodStart, startDate].filter((date) => !Number.isNaN(date.getTime()));
  return new Date(Math.max(...candidates.map((date) => date.getTime())));
}

function isEventInWindow(eventDate: Date, goal: Goal, now: Date): boolean {
  return eventDate.getTime() >= startOfWindow(goal, now).getTime();
}

export function notifyGoalProgressChanged(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(GOAL_PROGRESS_EVENT));
}

/** Listen for auto-tracked progress from this tab or another tab. */
export function subscribeToGoalUpdates(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onProgress = () => listener();
  const onStorage = () => {
    // Another tab flushed new events: apply them before notifying.
    processGoalEvents();
    listener();
  };
  window.addEventListener(GOAL_PROGRESS_EVENT, onProgress);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(GOAL_PROGRESS_EVENT, onProgress);
    window.removeEventListener('storage', onStorage);
  };
}

/**
 * Apply unprocessed learning events to matching goals.
 * Returns the updated goal list (also persisted).
 */
export function processGoalEvents(events: AnalyticsEvent[] = getEvents()): Goal[] {
  const cursor = readEventCursor();
  const goals = getGoals();
  const now = new Date();
  let changed = false;

  for (const event of events) {
    const categories = categoriesForEvent(event);
    if (categories.length === 0) continue;
    const key = eventKey(event);
    if (cursor.has(key)) continue;
    cursor.add(key);

    const eventDate = new Date(event.timestamp);
    if (Number.isNaN(eventDate.getTime())) continue;
    const amount = eventAmount(event);

    for (const goal of goals) {
      if (goal.completed) continue;
      if (!categories.includes(goal.category)) continue;
      if (!isEventInWindow(eventDate, goal, now)) continue;
      goal.current = Math.min(goal.current + amount, goal.target);
      goal.completed = goal.current >= goal.target;
      goal.updatedAt = new Date();
      changed = true;
    }
  }

  if (changed) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
    } catch (error) {
      console.error('[goalService] Could not persist auto-tracked progress:', error);
    }
  }
  // Cursor is written after progress so a failed progress write is retried.
  writeEventCursor(cursor);
  if (changed) notifyGoalProgressChanged();
  return goals;
}

/** Count of events that have not been applied to goals yet (for UI badges). */
export function getPendingGoalEventCount(events: AnalyticsEvent[] = getEvents()): number {
  const cursor = readEventCursor();
  return events.filter((event) => categoriesForEvent(event).length > 0 && !cursor.has(eventKey(event))).length;
}
