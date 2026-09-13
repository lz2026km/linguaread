// Storage Keys
const READING_HISTORY_KEY = 'linguaread_reading_history';
const READING_TIME_KEY = 'linguaread_reading_time';

export interface ReadingHistoryItem {
  articleId: string;
  title: string;
  titleZh: string;
  author: string;
  level: string;
  readAt: string;
}

// ========== 阅读历史相关 ==========

// 获取阅读历史
export const getReadingHistory = (): ReadingHistoryItem[] => {
  try {
    const data = localStorage.getItem(READING_HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting reading history:', error);
    return [];
  }
};

// 添加阅读历史
export const addReadingHistory = (item: ReadingHistoryItem): void => {
  try {
    const history = getReadingHistory();
    // 移除已存在的相同文章记录
    const filtered = history.filter(h => h.articleId !== item.articleId);
    // 添加到最前面
    filtered.unshift(item);
    // 保留最近20条
    const trimmed = filtered.slice(0, 20);
    localStorage.setItem(READING_HISTORY_KEY, JSON.stringify(trimmed));
  } catch (error) {
    console.error('Error adding reading history:', error);
  }
};

// 清除阅读历史
export const clearReadingHistory = (): void => {
  try {
    localStorage.removeItem(READING_HISTORY_KEY);
  } catch (error) {
    console.error('Error clearing reading history:', error);
  }
};

// ========== 阅读时长相关 ==========

// 获取累计阅读时长（秒）
export const getReadingTime = (): number => {
  try {
    const data = localStorage.getItem(READING_TIME_KEY);
    return data ? parseInt(data, 10) : 0;
  } catch (error) {
    console.error('Error getting reading time:', error);
    return 0;
  }
};

// 增加阅读时长（秒）
export const addReadingTime = (seconds: number): void => {
  try {
    const currentTime = getReadingTime();
    const newTime = currentTime + seconds;
    localStorage.setItem(READING_TIME_KEY, newTime.toString());
  } catch (error) {
    console.error('Error adding reading time:', error);
  }
};

// 格式化阅读时长
export const formatReadingTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  if (hours > 0) {
    return `${hours}小时${minutes}分钟`;
  }
  return `${minutes}分钟`;
};
