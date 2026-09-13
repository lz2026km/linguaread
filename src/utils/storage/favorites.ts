import { FavoriteWord } from '../../types';

// Storage Keys
const FAVORITE_WORDS_KEY = 'linguaread_favorites';

// ========== 单词收藏相关 ==========

// 获取收藏的单词列表
export const getFavoriteWords = (): FavoriteWord[] => {
  try {
    const data = localStorage.getItem(FAVORITE_WORDS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting favorite words:', error);
    return [];
  }
};

// 保存单词到收藏
export const addFavoriteWord = (word: FavoriteWord): void => {
  try {
    const favorites = getFavoriteWords();
    const exists = favorites.some(f => f.word.toLowerCase() === word.word.toLowerCase());
    if (!exists) {
      favorites.unshift(word);
      localStorage.setItem(FAVORITE_WORDS_KEY, JSON.stringify(favorites));
    }
  } catch (error) {
    console.error('Error adding favorite word:', error);
  }
};

// 从收藏中删除单词
export const removeFavoriteWord = (wordId: string): void => {
  try {
    const favorites = getFavoriteWords();
    const filtered = favorites.filter(f => f.id !== wordId);
    localStorage.setItem(FAVORITE_WORDS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error removing favorite word:', error);
  }
};

// 检查单词是否已收藏
export const isWordFavorited = (word: string): boolean => {
  try {
    const favorites = getFavoriteWords();
    return favorites.some(f => f.word.toLowerCase() === word.toLowerCase());
  } catch (error) {
    console.error('Error checking favorite status:', error);
    return false;
  }
};

// 获取收藏单词的数量
export const getFavoriteCount = (): number => {
  return getFavoriteWords().length;
};

// 清空所有收藏
export const clearAllFavorites = (): void => {
  try {
    localStorage.removeItem(FAVORITE_WORDS_KEY);
  } catch (error) {
    console.error('Error clearing favorites:', error);
  }
};
