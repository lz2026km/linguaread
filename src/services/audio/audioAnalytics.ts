interface ListeningRecord {
  word: string;
  timestamp: string;
  category?: string;
}

interface PronunciationAttempt {
  word: string;
  timestamp: string;
  score?: number;
}

interface AudioAnalyticsState {
  listeningHistory: ListeningRecord[];
  pronunciationAttempts: PronunciationAttempt[];
  listeningStreak: number;
  lastListeningDate: string | null;
}

const STORAGE_KEY = 'linguaread-audio-analytics';

function getState(): AudioAnalyticsState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch { /* intentionally empty */ }
  return {
    listeningHistory: [],
    pronunciationAttempts: [],
    listeningStreak: 0,
    lastListeningDate: null,
  };
}

function saveState(state: AudioAnalyticsState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function trackListening(word: string, category?: string): void {
  const state = getState();
  state.listeningHistory.push({
    word: word.toLowerCase(),
    timestamp: new Date().toISOString(),
    category,
  });

  const today = new Date().toDateString();
  if (state.lastListeningDate !== today) {
    const lastDate = state.lastListeningDate ? new Date(state.lastListeningDate) : null;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (lastDate && lastDate.toDateString() === yesterday.toDateString()) {
      state.listeningStreak += 1;
    } else if (!lastDate || lastDate.toDateString() !== today) {
      state.listeningStreak = 1;
    }
    state.lastListeningDate = today;
  }

  if (state.listeningHistory.length > 1000) {
    state.listeningHistory = state.listeningHistory.slice(-1000);
  }

  saveState(state);
}

export function trackPronunciation(word: string, score?: number): void {
  const state = getState();
  state.pronunciationAttempts.push({
    word: word.toLowerCase(),
    timestamp: new Date().toISOString(),
    score,
  });

  if (state.pronunciationAttempts.length > 500) {
    state.pronunciationAttempts = state.pronunciationAttempts.slice(-500);
  }

  saveState(state);
}

export function getListeningStreak(): number {
  return getState().listeningStreak;
}

export function getMostListenedCategories(): { category: string; count: number }[] {
  const state = getState();
  const counts: Record<string, number> = {};

  state.listeningHistory.forEach((record) => {
    const cat = record.category || 'unknown';
    counts[cat] = (counts[cat] || 0) + 1;
  });

  return Object.entries(counts)
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);
}

export function getMostListenedWords(limit: number = 10): { word: string; count: number }[] {
  const state = getState();
  const counts: Record<string, number> = {};

  state.listeningHistory.forEach((record) => {
    counts[record.word] = (counts[record.word] || 0) + 1;
  });

  return Object.entries(counts)
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function getPronunciationStats(): {
  totalAttempts: number;
  averageScore: number;
  uniqueWords: number;
} {
  const state = getState();
  const attempts = state.pronunciationAttempts;
  const uniqueWords = new Set(attempts.map((a) => a.word)).size;
  const scored = attempts.filter((a) => a.score !== undefined);
  const averageScore =
    scored.length > 0
      ? scored.reduce((sum, a) => sum + (a.score || 0), 0) / scored.length
      : 0;

  return {
    totalAttempts: attempts.length,
    averageScore: Math.round(averageScore),
    uniqueWords,
  };
}

export function getListeningHistory(days: number = 7): ListeningRecord[] {
  const state = getState();
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return state.listeningHistory.filter(
    (r) => new Date(r.timestamp).getTime() > cutoff
  );
}

export function clearAudioAnalytics(): void {
  localStorage.removeItem(STORAGE_KEY);
}
