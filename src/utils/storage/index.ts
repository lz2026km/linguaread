// ========== Re-export all storage modules ==========

// 单词收藏
export {
  getFavoriteWords,
  addFavoriteWord,
  removeFavoriteWord,
  isWordFavorited,
  getFavoriteCount,
  clearAllFavorites,
} from './favorites';

// 文章收藏
export {
  getFavoriteArticles,
  addFavoriteArticle,
  removeFavoriteArticle,
  isArticleFavorited,
  getFavoriteArticleCount,
} from './favoriteArticles';

// 书签
export {
  getBookmarks,
  addBookmark,
  removeBookmark,
  getBookmarksByArticle,
  hasBookmark,
  getBookmarkCount,
} from './bookmarks';

// 测试历史
export {
  getQuizHistory,
  addQuizHistory,
  getQuizHistoryCount,
  getLastQuizScore,
  clearQuizHistory,
} from './quizHistory';

// 语音设置
export {
  defaultVoiceSettings,
  getVoiceSettings,
  saveVoiceSettings,
} from './voice';

// 阅读历史
export type { ReadingHistoryItem } from './readingHistory';
export {
  getReadingHistory,
  addReadingHistory,
  clearReadingHistory,
  getReadingTime,
  addReadingTime,
  formatReadingTime,
} from './readingHistory';

// 课程学习
export {
  getCourseProgressList,
  getCourseProgress,
  saveCourseProgress,
  getCourseOverallProgress,
  getCourseBookmarks,
  addCourseBookmark,
  removeCourseBookmark,
  getCourseBookmarksByUnit,
  getCourseStudyRecord,
  saveCourseStudyRecord,
  getLastStudiedUnit,
} from './courses';

// 学习打卡
export type { CheckInRecord } from './checkin';
export {
  getCheckInRecords,
  checkIn,
  isCheckedIn,
  getMonthlyCheckInCount,
  getYearlyCheckInCount,
  getTotalCheckInCount,
  getCheckInDatesByMonth,
} from './checkin';

// 笔记
export type { HighlightColor, HighlightType, Note } from './notes';
export {
  getNotes,
  getNotesByArticle,
  addNote,
  updateNote,
  deleteNote,
} from './notes';

// 留言板
export type { GuestMessage } from './guestbook';
export {
  getMessages,
  addMessage,
  deleteMessage,
  likeMessage,
} from './guestbook';

// 书籍下载
export type { BookDownload } from './books';
export {
  getDownloadBooks,
  addDownloadBook,
  deleteDownloadBook,
  getAvailableBooks,
} from './books';

// 成就系统
export type { UnlockedAchievement, StreakData } from './achievements';
export {
  getUnlockedAchievements,
  unlockAchievement,
  isAchievementUnlocked,
  getUnlockedCount,
  getStreakData,
  updateStreakOnCheckIn,
} from './achievements';

// 错题本
export {
  getWrongWords,
  addWrongWord,
  markWrongWordMastered,
  markWrongWordNotMastered,
  deleteWrongWord,
  clearAllWrongWords,
  getUnmasteredWrongWordCount,
  getWrongWordsByType,
} from './wrongWords';

// 艾宾浩斯复习
export {
  getReviewRecords,
  addReviewRecord,
  getTodayReviewWords,
  updateReviewRecord,
  deleteReviewRecord,
  getReviewRecordCount,
  isWordInReview,
} from './review';

// 额外的工具函数（从原 storage.ts 导出，供其他模块使用）
const READ_ARTICLES_KEY = 'linguaread_read_articles_count';
const READ_ARTICLES_LEVELS_KEY = 'linguaread_read_levels';
const COMPLETED_COURSES_KEY = 'linguaread_completed_courses';
const VISITED_PATHS_KEY = 'linguaread_visited_paths';

export const getReadArticlesCount = (): number => {
  try {
    const data = localStorage.getItem(READ_ARTICLES_KEY);
    return data ? parseInt(data, 10) : 0;
  } catch (error) {
    return 0;
  }
};

export const incrementReadArticlesCount = (): number => {
  try {
    const count = getReadArticlesCount();
    const newCount = count + 1;
    localStorage.setItem(READ_ARTICLES_KEY, newCount.toString());
    return newCount;
  } catch (error) {
    console.error('Error incrementing read count:', error);
    return 0;
  }
};

export const getReadLevelsSet = (): Set<string> => {
  try {
    const data = localStorage.getItem(READ_ARTICLES_LEVELS_KEY);
    return data ? new Set(JSON.parse(data)) : new Set();
  } catch (error) {
    return new Set();
  }
};

export const addReadLevel = (level: string): void => {
  try {
    const levels = getReadLevelsSet();
    levels.add(level);
    localStorage.setItem(READ_ARTICLES_LEVELS_KEY, JSON.stringify(Array.from(levels)));
  } catch (error) {
    console.error('Error adding read level:', error);
  }
};

export const getCompletedCourses = (): string[] => {
  try {
    const data = localStorage.getItem(COMPLETED_COURSES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};

export const addCompletedCourse = (courseId: string): void => {
  try {
    const courses = getCompletedCourses();
    if (!courses.includes(courseId)) {
      courses.push(courseId);
      localStorage.setItem(COMPLETED_COURSES_KEY, JSON.stringify(courses));
    }
  } catch (error) {
    console.error('Error adding completed course:', error);
  }
};

export const getVisitedPaths = (): string[] => {
  try {
    const data = localStorage.getItem(VISITED_PATHS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};

export const addVisitedPath = (path: string): void => {
  try {
    const paths = getVisitedPaths();
    if (!paths.includes(path)) {
      paths.push(path);
      localStorage.setItem(VISITED_PATHS_KEY, JSON.stringify(paths));
    }
  } catch (error) {
    console.error('Error adding visited path:', error);
  }
};
