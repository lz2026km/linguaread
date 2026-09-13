import React, { useState, useEffect, useCallback, useMemo, ReactNode } from 'react';
import { FavoriteWord, FavoriteArticle, Bookmark, QuizHistory, Level } from '../types';
import { Note } from '../utils/storage';
import { AppContext } from './AppContextObject';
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

const initDarkMode = (): boolean => {
  try {
    const value = safeGet<boolean>('darkMode', false);
    if (value) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return value;
  } catch {
    return false;
  }
};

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
  const [darkMode, setDarkMode] = useState(initDarkMode);

  const toggleDarkMode = useCallback(() => {
    setDarkMode(prev => {
      const newVal = !prev;
      safeSet('darkMode', newVal);
      if (newVal) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return newVal;
    });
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

  const value = useMemo(() => ({
    darkMode,
    toggleDarkMode,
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
  }), [
    darkMode, toggleDarkMode, favorites, selectedLevel, addToFavorites,
    removeFromFavorites, isFavorited, refreshFavorites, favoriteArticles,
    addToFavoriteArticles, removeFromFavoriteArticles, isArticleFav,
    refreshFavoriteArticles, bookmarks, addToBookmarks, removeFromBookmarks,
    isBookmarked, refreshBookmarks, quizHistory, addToQuizHistory,
    refreshQuizHistory, notes, addToNotes, removeFromNotes, refreshNotes,
    isOnline, offlineMode, setOfflineMode,
  ]);

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export { AppContext };
export default AppProvider;
