import { Bookmark } from '../../types';

// Storage Keys
const BOOKMARKS_KEY = 'linguaread_bookmarks';

// ========== 书签相关 ==========

// 获取书签列表
export const getBookmarks = (): Bookmark[] => {
  try {
    const data = localStorage.getItem(BOOKMARKS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting bookmarks:', error);
    return [];
  }
};

// 添加书签
export const addBookmark = (bookmark: Bookmark): void => {
  try {
    const bookmarks = getBookmarks();
    const exists = bookmarks.some(
      b => b.articleId === bookmark.articleId && b.position === bookmark.position
    );
    if (!exists) {
      bookmarks.unshift(bookmark);
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    }
  } catch (error) {
    console.error('Error adding bookmark:', error);
  }
};

// 删除书签
export const removeBookmark = (bookmarkId: string): void => {
  try {
    const bookmarks = getBookmarks();
    const filtered = bookmarks.filter(b => b.id !== bookmarkId);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error removing bookmark:', error);
  }
};

// 获取文章的书签
export const getBookmarksByArticle = (articleId: string): Bookmark[] => {
  try {
    const bookmarks = getBookmarks();
    return bookmarks.filter(b => b.articleId === articleId);
  } catch (error) {
    console.error('Error getting article bookmarks:', error);
    return [];
  }
};

// 检查文章是否有书签
export const hasBookmark = (articleId: string): boolean => {
  try {
    const bookmarks = getBookmarks();
    return bookmarks.some(b => b.articleId === articleId);
  } catch (error) {
    console.error('Error checking bookmark:', error);
    return false;
  }
};

// 获取书签数量
export const getBookmarkCount = (): number => {
  return getBookmarks().length;
};
