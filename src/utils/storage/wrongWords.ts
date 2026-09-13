// Storage Keys
const WRONG_WORDS_KEY = 'linguaread_wrong_words';

// ========== 错题本相关 ==========

// 获取错题列表
export const getWrongWords = (): import('../../types').WrongWord[] => {
  try {
    const data = localStorage.getItem(WRONG_WORDS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting wrong words:', error);
    return [];
  }
};

// 添加错题
export const addWrongWord = (wrongWord: Omit<import('../../types').WrongWord, 'id' | 'createdAt' | 'reviewCount'>): import('../../types').WrongWord => {
  try {
    const wrongWords = getWrongWords();
    // 检查是否已存在相同的错题
    const exists = wrongWords.some(w => w.word === wrongWord.word && w.wrongType === wrongWord.wrongType);
    if (exists) {
      // 更新已存在的错题
      const existing = wrongWords.find(w => w.word === wrongWord.word && w.wrongType === wrongWord.wrongType);
      if (existing) {
        existing.wrongAnswer = wrongWord.wrongAnswer;
        existing.correctAnswer = wrongWord.correctAnswer;
        existing.reviewCount += 1;
        existing.lastReviewedAt = new Date().toISOString();
        localStorage.setItem(WRONG_WORDS_KEY, JSON.stringify(wrongWords));
        return existing;
      }
    }
    const newWrongWord: import('../../types').WrongWord = {
      ...wrongWord,
      id: `wrong_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      reviewCount: 0,
    };
    wrongWords.unshift(newWrongWord);
    localStorage.setItem(WRONG_WORDS_KEY, JSON.stringify(wrongWords));
    return newWrongWord;
  } catch (error) {
    console.error('Error adding wrong word:', error);
    throw error;
  }
};

// 标记错题为已掌握
export const markWrongWordMastered = (wrongWordId: string): boolean => {
  try {
    const wrongWords = getWrongWords();
    const wrongWord = wrongWords.find(w => w.id === wrongWordId);
    if (wrongWord) {
      wrongWord.mastered = true;
      wrongWord.masteredAt = new Date().toISOString();
      localStorage.setItem(WRONG_WORDS_KEY, JSON.stringify(wrongWords));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error marking wrong word as mastered:', error);
    return false;
  }
};

// 标记错题为未掌握
export const markWrongWordNotMastered = (wrongWordId: string): boolean => {
  try {
    const wrongWords = getWrongWords();
    const wrongWord = wrongWords.find(w => w.id === wrongWordId);
    if (wrongWord) {
      wrongWord.mastered = false;
      wrongWord.masteredAt = undefined;
      localStorage.setItem(WRONG_WORDS_KEY, JSON.stringify(wrongWords));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error marking wrong word as not mastered:', error);
    return false;
  }
};

// 删除错题
export const deleteWrongWord = (wrongWordId: string): boolean => {
  try {
    const wrongWords = getWrongWords();
    const filtered = wrongWords.filter(w => w.id !== wrongWordId);
    localStorage.setItem(WRONG_WORDS_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting wrong word:', error);
    return false;
  }
};

// 清空所有错题
export const clearAllWrongWords = (): void => {
  try {
    localStorage.removeItem(WRONG_WORDS_KEY);
  } catch (error) {
    console.error('Error clearing all wrong words:', error);
  }
};

// 获取未掌握的错题数量
export const getUnmasteredWrongWordCount = (): number => {
  return getWrongWords().filter(w => !w.mastered).length;
};

// 按类型获取错题
export const getWrongWordsByType = (wrongType: import('../../types').WrongType): import('../../types').WrongWord[] => {
  try {
    const wrongWords = getWrongWords();
    return wrongWords.filter(w => w.wrongType === wrongType);
  } catch (error) {
    console.error('Error getting wrong words by type:', error);
    return [];
  }
};
