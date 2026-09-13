const STORAGE_KEY = 'linguaread_word_lookup_history';

export interface WordLookupItem {
  id: string;
  word: string;
  phonetic?: string;
  meaning: string;
  partOfSpeech?: string;
  timestamp: string;
}

export function getWordLookupHistory(): WordLookupItem[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addWordLookup(
  word: string,
  phonetic: string | undefined,
  meaning: string,
  partOfSpeech?: string
): void {
  try {
    const history = getWordLookupHistory();
    const filtered = history.filter(
      (h) => h.word.toLowerCase() !== word.toLowerCase()
    );
    filtered.unshift({
      id: `lookup_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      word,
      phonetic,
      meaning,
      partOfSpeech,
      timestamp: new Date().toISOString(),
    });
    const trimmed = filtered.slice(0, 100);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch (error) {
    console.error('Error adding word lookup:', error);
  }
}

export function clearWordLookupHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing word lookup history:', error);
  }
}
