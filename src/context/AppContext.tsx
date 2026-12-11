import React, { useState, useEffect, useCallback, useMemo, createContext, useContext, ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { FavoriteWord, FavoriteArticle, Bookmark, QuizHistory, Level } from '../types';
import { Note } from '../utils/storage';
import { AppContext } from './AppContextObject';
import { getAnimationsPreference } from './appearancePreference';
import { configureNotificationSettings } from '../services/notifications';
import {
  getFavoriteWords,
  addFavoriteWord,
  removeFavoriteWord,
  getFavoriteArticles,
  addFavoriteArticle,
  removeFavoriteArticle,
  isArticleFavorited,
  getBookmarks,
  addBookmark,
  removeBookmark,
  hasBookmark,
  getQuizHistory,
  addQuizHistory,
  getNotes,
  addNote,
  deleteNote as removeNote,
  safeGet,
  safeSet,
} from '../utils/storage';

/**
 * AppContext owns the resolved dark-mode state. Everything else (settings
 * pages, toggles) must go through setDarkMode/toggleDarkMode so the `.dark`
 * class and the `darkMode` storage key can never disagree.
 */
const applyThemeClass = (value: boolean): void => {
  const root = document.documentElement;
  root.classList.toggle('dark', value);
  // `data-theme` has a real CSS consumer in index.css (color-scheme).
  root.dataset.theme = value ? 'dark' : 'light';
};

const initA11yClasses = (): void => {
  try {
    const root = document.documentElement;
    root.classList.toggle('high-contrast', localStorage.getItem('linguaread_high_contrast') === 'true');
    root.setAttribute(
      'data-screen-reader',
      String(localStorage.getItem('linguaread_screen_reader_enabled') === 'true')
    );
  } catch {
    // storage unavailable; accessibility defaults remain off
  }
};

const initDarkMode = (): boolean => {
  try {
    const value = safeGet<boolean>('darkMode', false);
    applyThemeClass(value);
    initA11yClasses();
    return value;
  } catch {
    applyThemeClass(false);
    initA11yClasses();
    return false;
  }
};

const readAnimationsEnabled = getAnimationsPreference;

/**
 * Split context values.
 *
 * Appearance changes (dark mode) used to re-render every consumer of the
 * library state and vice versa. The provider now publishes two narrower
 * contexts; `useApp()` remains the composed backward-compatible hook while new
 * code can subscribe only to what it needs via `useAppearance()` /
 * `useLibrary()`.
 */
export interface AppearanceContextValue {
  darkMode: boolean;
  setDarkMode: (next: boolean) => void;
  toggleDarkMode: () => void;
}

export interface LibraryContextValue {
  favorites: FavoriteWord[];
  selectedLevel: Level;
  setSelectedLevel: (level: Level) => void;
  addToFavorites: (word: FavoriteWord) => void;
  removeFromFavorites: (wordId: string) => void;
  isFavorited: (word: string) => boolean;
  refreshFavorites: () => void;
  favoriteArticles: FavoriteArticle[];
  addToFavoriteArticles: (article: FavoriteArticle) => void;
  removeFromFavoriteArticles: (articleId: string) => void;
  isArticleFavorited: (articleId: string) => boolean;
  refreshFavoriteArticles: () => void;
  bookmarks: Bookmark[];
  addToBookmarks: (bookmark: Bookmark) => void;
  removeFromBookmarks: (bookmarkId: string) => void;
  isBookmarked: (articleId: string) => boolean;
  refreshBookmarks: () => void;
  quizHistory: QuizHistory[];
  addToQuizHistory: (history: QuizHistory) => void;
  refreshQuizHistory: () => void;
  notes: Note[];
  addToNotes: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void;
  removeFromNotes: (noteId: string) => void;
  refreshNotes: () => void;
  isOnline: boolean;
  offlineMode: boolean;
  setOfflineMode: (offline: boolean) => void;
}

// These context objects/hooks are part of the public context API and are kept
// here for import stability; they are consumed alongside AppProvider.
// eslint-disable-next-line react-refresh/only-export-components
export const AppearanceContext = createContext<AppearanceContextValue | undefined>(undefined);
// eslint-disable-next-line react-refresh/only-export-components
export const LibraryContext = createContext<LibraryContextValue | undefined>(undefined);

// eslint-disable-next-line react-refresh/only-export-components
export function useAppearance(): AppearanceContextValue {
  const context = useContext(AppearanceContext);
  if (!context) throw new Error('useAppearance must be used within an AppProvider');
  return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLibrary(): LibraryContextValue {
  const context = useContext(LibraryContext);
  if (!context) throw new Error('useLibrary must be used within an AppProvider');
  return context;
}

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<FavoriteWord[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<Level>(() => {
    return safeGet<Level>('linguaread_selected_level', 'junior');
  });
  const [favoriteArticles, setFavoriteArticles] = useState<FavoriteArticle[]>([]);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [quizHistory, setQuizHistory] = useState<QuizHistory[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [offlineMode, setOfflineMode] = useState(false);
  const [darkMode, setDarkModeState] = useState(initDarkMode);
  const [animationsEnabled, setAnimationsEnabled] = useState(readAnimationsEnabled);

  const setDarkMode = useCallback((next: boolean) => {
    safeSet('darkMode', next);
    applyThemeClass(next);
    setDarkModeState(next);
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode(!darkMode);
  }, [darkMode, setDarkMode]);

  // Keep the MotionConfig gate in sync with the appearance page's animation
  // preference (the page dispatches this event after every applied change).
  useEffect(() => {
    const sync = () => setAnimationsEnabled(readAnimationsEnabled());
    const onDataImported = () => {
      const nextDark = safeGet<boolean>('darkMode', false);
      applyThemeClass(nextDark);
      setDarkModeState(nextDark);
      initA11yClasses();
      setAnimationsEnabled(readAnimationsEnabled());
    };
    window.addEventListener('linguaread-appearance-change', sync);
    window.addEventListener('storage', sync);
    window.addEventListener('linguaread-data-imported', onDataImported);
    return () => {
      window.removeEventListener('linguaread-appearance-change', sync);
      window.removeEventListener('storage', sync);
      window.removeEventListener('linguaread-data-imported', onDataImported);
    };
  }, []);

  // Apply notification settings (reminder schedule + deferred quiet-hours
  // items) on app boot, not only when the settings page is opened.
  useEffect(() => {
    configureNotificationSettings();
  }, []);

  useEffect(() => {
    safeSet('linguaread_selected_level', selectedLevel);
  }, [selectedLevel]);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setOfflineMode(false);
    };
    const handleOffline = () => {
      setIsOnline(false);
      setOfflineMode(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const refreshFavorites = useCallback(() => {
    setFavorites(getFavoriteWords());
  }, []);

  const addToFavorites = useCallback((word: FavoriteWord) => {
    addFavoriteWord(word);
    setFavorites(getFavoriteWords());
  }, []);

  const removeFromFavorites = useCallback((wordId: string) => {
    removeFavoriteWord(wordId);
    setFavorites(getFavoriteWords());
  }, []);

  const isFavorited = useCallback((word: string): boolean => {
    return favorites.some(f => f.word.toLowerCase() === word.toLowerCase());
  }, [favorites]);

  const refreshFavoriteArticles = useCallback(() => {
    setFavoriteArticles(getFavoriteArticles());
  }, []);

  const addToFavoriteArticles = useCallback((article: FavoriteArticle) => {
    addFavoriteArticle(article);
    setFavoriteArticles(getFavoriteArticles());
  }, []);

  const removeFromFavoriteArticles = useCallback((articleId: string) => {
    removeFavoriteArticle(articleId);
    setFavoriteArticles(getFavoriteArticles());
  }, []);

  const isArticleFav = useCallback((articleId: string): boolean => {
    return isArticleFavorited(articleId);
  }, []);

  const refreshBookmarks = useCallback(() => {
    setBookmarks(getBookmarks());
  }, []);

  const addToBookmarks = useCallback((bookmark: Bookmark) => {
    addBookmark(bookmark);
    setBookmarks(getBookmarks());
  }, []);

  const removeFromBookmarks = useCallback((bookmarkId: string) => {
    removeBookmark(bookmarkId);
    setBookmarks(getBookmarks());
  }, []);

  const isBookmarked = useCallback((articleId: string): boolean => {
    return hasBookmark(articleId);
  }, []);

  const refreshQuizHistory = useCallback(() => {
    setQuizHistory(getQuizHistory());
  }, []);

  const addToQuizHistory = useCallback((history: QuizHistory) => {
    addQuizHistory(history);
    setQuizHistory(getQuizHistory());
  }, []);

  const refreshNotes = useCallback(() => {
    setNotes(getNotes());
  }, []);

  const addToNotes = useCallback((note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
    addNote(note);
    setNotes(getNotes());
  }, []);

  const removeFromNotes = useCallback((noteId: string) => {
    removeNote(noteId);
    setNotes(getNotes());
  }, []);

  useEffect(() => {
    refreshFavorites();
    refreshFavoriteArticles();
    refreshBookmarks();
    refreshQuizHistory();
    refreshNotes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const appearanceValue = useMemo<AppearanceContextValue>(
    () => ({ darkMode, setDarkMode, toggleDarkMode }),
    [darkMode, setDarkMode, toggleDarkMode]
  );

  const libraryValue = useMemo<LibraryContextValue>(
    () => ({
      favorites,
      selectedLevel,
      setSelectedLevel,
      addToFavorites,
      removeFromFavorites,
      isFavorited,
      refreshFavorites,
      favoriteArticles,
      addToFavoriteArticles,
      removeFromFavoriteArticles,
      isArticleFavorited: isArticleFav,
      refreshFavoriteArticles,
      bookmarks,
      addToBookmarks,
      removeFromBookmarks,
      isBookmarked,
      refreshBookmarks,
      quizHistory,
      addToQuizHistory,
      refreshQuizHistory,
      notes,
      addToNotes,
      removeFromNotes,
      refreshNotes,
      isOnline,
      offlineMode,
      setOfflineMode,
    }),
    [
      favorites, selectedLevel, addToFavorites, removeFromFavorites, isFavorited,
      refreshFavorites, favoriteArticles, addToFavoriteArticles,
      removeFromFavoriteArticles, isArticleFav, refreshFavoriteArticles,
      bookmarks, addToBookmarks, removeFromBookmarks, isBookmarked,
      refreshBookmarks, quizHistory, addToQuizHistory, refreshQuizHistory,
      notes, addToNotes, removeFromNotes, refreshNotes, isOnline, offlineMode,
      setOfflineMode,
    ]
  );

  // Composed value keeps the existing `useApp()` API unchanged.
  const value = useMemo(() => ({ ...appearanceValue, ...libraryValue }), [appearanceValue, libraryValue]);

  return (
    <MotionConfig reducedMotion={animationsEnabled ? 'user' : 'always'}>
      <AppearanceContext.Provider value={appearanceValue}>
        <LibraryContext.Provider value={libraryValue}>
          <AppContext.Provider value={value}>
            {children}
          </AppContext.Provider>
        </LibraryContext.Provider>
      </AppearanceContext.Provider>
    </MotionConfig>
  );
};

export { AppContext };
export default AppProvider;
