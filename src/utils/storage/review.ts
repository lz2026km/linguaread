import { EBBINGHAUS_INTERVALS } from '../../types';

// Storage Keys
const REVIEW_RECORDS_KEY = 'linguaread_review_records';

// ========== 艾宾浩斯复习相关 ==========

// 获取复习记录列表
export const getReviewRecords = (): import('../../types').ReviewRecord[] => {
  try {
    const data = localStorage.getItem(REVIEW_RECORDS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting review records:', error);
    return [];
  }
};

// 添加复习记录
export const addReviewRecord = (record: Omit<import('../../types').ReviewRecord, 'id' | 'createdAt'>): import('../../types').ReviewRecord => {
  try {
    const records = getReviewRecords();
    // 检查是否已存在
    const exists = records.some(r => r.word === record.word);
    if (exists) {
      // 更新已存在的记录
      const existing = records.find(r => r.word === record.word);
      if (existing) {
        Object.assign(existing, record);
        existing.lastReviewedAt = new Date().toISOString();
        localStorage.setItem(REVIEW_RECORDS_KEY, JSON.stringify(records));
        return existing;
      }
    }
    const newRecord: import('../../types').ReviewRecord = {
      ...record,
      id: `review_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    };
    records.unshift(newRecord);
    localStorage.setItem(REVIEW_RECORDS_KEY, JSON.stringify(records));
    return newRecord;
  } catch (error) {
    console.error('Error adding review record:', error);
    throw error;
  }
};

// 获取当天需要复习的单词
export const getTodayReviewWords = (): import('../../types').ReviewRecord[] => {
  try {
    const records = getReviewRecords();
    const today = new Date().toISOString().split('T')[0];
    return records.filter(r => r.nextReviewDate <= today);
  } catch (error) {
    console.error('Error getting today review words:', error);
    return [];
  }
};

// 更新复习记录（复习完成后）
export const updateReviewRecord = (recordId: string, remembered: boolean): boolean => {
  try {
    const records = getReviewRecords();
    const record = records.find(r => r.id === recordId);
    if (record) {
      // 根据是否记住更新间隔
      if (remembered) {
        // 前进到下一个复习阶段
        if (record.reviewStage < 5) {
          record.reviewStage += 1;
        }
        record.interval = EBBINGHAUS_INTERVALS[record.reviewStage - 1] || 15;
        record.easeFactor = Math.min(record.easeFactor + 0.1, 2.5);
      } else {
        // 退回到上一个复习阶段
        record.reviewStage = Math.max(1, record.reviewStage - 1);
        record.interval = EBBINGHAUS_INTERVALS[record.reviewStage - 1] || 1;
        record.easeFactor = Math.max(record.easeFactor - 0.2, 1.3);
      }
      // 计算下次复习日期
      const nextDate = new Date();
      nextDate.setDate(nextDate.getDate() + record.interval);
      record.nextReviewDate = nextDate.toISOString().split('T')[0];
      record.lastReviewedAt = new Date().toISOString();
      localStorage.setItem(REVIEW_RECORDS_KEY, JSON.stringify(records));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error updating review record:', error);
    return false;
  }
};

// 删除复习记录
export const deleteReviewRecord = (recordId: string): boolean => {
  try {
    const records = getReviewRecords();
    const filtered = records.filter(r => r.id !== recordId);
    localStorage.setItem(REVIEW_RECORDS_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting review record:', error);
    return false;
  }
};

// 获取复习记录数量
export const getReviewRecordCount = (): number => {
  return getReviewRecords().length;
};

// 检查单词是否在复习计划中
export const isWordInReview = (word: string): boolean => {
  try {
    const records = getReviewRecords();
    return records.some(r => r.word.toLowerCase() === word.toLowerCase());
  } catch (error) {
    console.error('Error checking if word is in review:', error);
    return false;
  }
};
