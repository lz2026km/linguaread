import { FavoriteArticle } from '../../types';

// Storage Keys
const FAVORITE_ARTICLES_KEY = 'linguaread_favorite_articles';

// ========== 文章收藏相关 ==========

// 获取收藏的文章列表
export const getFavoriteArticles = (): FavoriteArticle[] => {
  try {
    const data = localStorage.getItem(FAVORITE_ARTICLES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting favorite articles:', error);
    return [];
  }
};

// 收藏文章
export const addFavoriteArticle = (article: FavoriteArticle): void => {
  try {
    const favorites = getFavoriteArticles();
    const exists = favorites.some(f => f.articleId === article.articleId);
    if (!exists) {
      favorites.unshift(article);
      localStorage.setItem(FAVORITE_ARTICLES_KEY, JSON.stringify(favorites));
    }
  } catch (error) {
    console.error('Error adding favorite article:', error);
  }
};

// 取消收藏文章
export const removeFavoriteArticle = (articleId: string): void => {
  try {
    const favorites = getFavoriteArticles();
    const filtered = favorites.filter(f => f.articleId !== articleId);
    localStorage.setItem(FAVORITE_ARTICLES_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error removing favorite article:', error);
  }
};

// 检查文章是否已收藏
export const isArticleFavorited = (articleId: string): boolean => {
  try {
    const favorites = getFavoriteArticles();
    return favorites.some(f => f.articleId === articleId);
  } catch (error) {
    console.error('Error checking article favorite status:', error);
    return false;
  }
};

// 获取收藏文章的数量
export const getFavoriteArticleCount = (): number => {
  return getFavoriteArticles().length;
};
