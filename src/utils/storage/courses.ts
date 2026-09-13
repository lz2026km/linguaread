// Storage Keys
const COURSE_PROGRESS_KEY = 'linguaread_course_progress';
const COURSE_BOOKMARKS_KEY = 'linguaread_course_bookmarks';
const COURSE_STUDY_RECORD_KEY = 'linguaread_course_study_record';

// ========== 课程学习进度相关 ==========

// 获取课程学习进度列表
export const getCourseProgressList = (): import('../../types').CourseProgress[] => {
  try {
    const data = localStorage.getItem(COURSE_PROGRESS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting course progress:', error);
    return [];
  }
};

// 获取特定课程单元的进度
export const getCourseProgress = (courseId: string, unitId: string): import('../../types').CourseProgress | null => {
  try {
    const progressList = getCourseProgressList();
    return progressList.find(p => p.courseId === courseId && p.unitId === unitId) || null;
  } catch (error) {
    console.error('Error getting course progress:', error);
    return null;
  }
};

// 保存课程学习进度
export const saveCourseProgress = (progress: import('../../types').CourseProgress): void => {
  try {
    const progressList = getCourseProgressList();
    const existingIndex = progressList.findIndex(
      p => p.courseId === progress.courseId && p.unitId === progress.unitId
    );
    if (existingIndex >= 0) {
      progressList[existingIndex] = progress;
    } else {
      progressList.push(progress);
    }
    localStorage.setItem(COURSE_PROGRESS_KEY, JSON.stringify(progressList));
  } catch (error) {
    console.error('Error saving course progress:', error);
  }
};

// 获取课程总体进度（百分比）
export const getCourseOverallProgress = (courseId: string, totalUnits: number): number => {
  try {
    const progressList = getCourseProgressList();
    const courseProgress = progressList.filter(p => p.courseId === courseId);
    if (totalUnits === 0) return 0;
    const completedCount = courseProgress.filter(p => p.completed).length;
    return Math.round((completedCount / totalUnits) * 100);
  } catch (error) {
    console.error('Error getting course overall progress:', error);
    return 0;
  }
};

// ========== 课程书签相关 ==========

// 获取课程书签列表
export const getCourseBookmarks = (): import('../../types').CourseBookmark[] => {
  try {
    const data = localStorage.getItem(COURSE_BOOKMARKS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting course bookmarks:', error);
    return [];
  }
};

// 添加课程书签
export const addCourseBookmark = (bookmark: import('../../types').CourseBookmark): void => {
  try {
    const bookmarks = getCourseBookmarks();
    const exists = bookmarks.some(
      b => b.courseId === bookmark.courseId &&
           b.unitId === bookmark.unitId &&
           b.position === bookmark.position
    );
    if (!exists) {
      bookmarks.unshift(bookmark);
      localStorage.setItem(COURSE_BOOKMARKS_KEY, JSON.stringify(bookmarks));
    }
  } catch (error) {
    console.error('Error adding course bookmark:', error);
  }
};

// 删除课程书签
export const removeCourseBookmark = (bookmarkId: string): void => {
  try {
    const bookmarks = getCourseBookmarks();
    const filtered = bookmarks.filter(b => b.id !== bookmarkId);
    localStorage.setItem(COURSE_BOOKMARKS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error removing course bookmark:', error);
  }
};

// 获取课程单元的书签
export const getCourseBookmarksByUnit = (courseId: string, unitId: string): import('../../types').CourseBookmark[] => {
  try {
    const bookmarks = getCourseBookmarks();
    return bookmarks.filter(b => b.courseId === courseId && b.unitId === unitId);
  } catch (error) {
    console.error('Error getting course unit bookmarks:', error);
    return [];
  }
};

// ========== 课程学习记录相关 ==========

// 获取课程学习记录
export const getCourseStudyRecord = (): import('../../types').CourseStudyRecord[] => {
  try {
    const data = localStorage.getItem(COURSE_STUDY_RECORD_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting course study record:', error);
    return [];
  }
};

// 保存课程学习记录
export const saveCourseStudyRecord = (record: import('../../types').CourseStudyRecord): void => {
  try {
    const records = getCourseStudyRecord();
    const existingIndex = records.findIndex(r => r.courseId === record.courseId);
    if (existingIndex >= 0) {
      records[existingIndex] = record;
    } else {
      records.push(record);
    }
    localStorage.setItem(COURSE_STUDY_RECORD_KEY, JSON.stringify(records));
  } catch (error) {
    console.error('Error saving course study record:', error);
  }
};

// 获取课程最近学习的单元
export const getLastStudiedUnit = (courseId: string): string | null => {
  try {
    const records = getCourseStudyRecord();
    const record = records.find(r => r.courseId === courseId);
    return record?.lastUnitId || null;
  } catch (error) {
    console.error('Error getting last studied unit:', error);
    return null;
  }
};
