import { QuizHistory } from '../../types';

// Storage Keys
const QUIZ_HISTORY_KEY = 'linguaread_quiz_history';

// ========== 测试历史相关 ==========

// 获取测试历史
export const getQuizHistory = (): QuizHistory[] => {
  try {
    const data = localStorage.getItem(QUIZ_HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting quiz history:', error);
    return [];
  }
};

// 添加测试历史
export const addQuizHistory = (history: QuizHistory): void => {
  try {
    const histories = getQuizHistory();
    histories.unshift(history);
    const trimmed = histories.slice(0, 20);
    localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(trimmed));
  } catch (error) {
    console.error('Error adding quiz history:', error);
  }
};

// 获取测试历史数量
export const getQuizHistoryCount = (): number => {
  return getQuizHistory().length;
};

// 获取最近一次测试成绩
export const getLastQuizScore = (): { correct: number; total: number } | null => {
  try {
    const histories = getQuizHistory();
    if (histories.length === 0) return null;
    const last = histories[0];
    return { correct: last.correctAnswers, total: last.totalQuestions };
  } catch (error) {
    console.error('Error getting last quiz score:', error);
    return null;
  }
};

// 清空测试历史
export const clearQuizHistory = (): void => {
  try {
    localStorage.removeItem(QUIZ_HISTORY_KEY);
  } catch (error) {
    console.error('Error clearing quiz history:', error);
  }
};
