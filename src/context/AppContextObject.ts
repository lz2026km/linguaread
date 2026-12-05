import { createContext } from 'react';
import { FavoriteWord, FavoriteArticle, Bookmark, QuizHistory, Level } from '../types';
import { Note } from '../utils/storage';

export interface AppContextType {
  darkMode: boolean;
  setDarkMode: (next: boolean) => void;
  toggleDarkMode: () => void;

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

export const AppContext = createContext<AppContextType | undefined>(undefined);
