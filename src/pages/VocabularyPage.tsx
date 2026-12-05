import React, { useEffect, useState } from 'react';
import { Trash2, BookOpen, Heart, Bookmark, Lightbulb, Library } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import { VocabularySkeletonFrame } from '../components/ui/Skeletons';
import VocabularyList from '../components/VocabularyList';
import { useApp } from '../context/useApp';
import Button from '../components/ui/Button';

type TabType = 'words' | 'articles' | 'bookmarks';

const VocabularyPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('words');
  // Favourites hydrate from storage on the first effect pass; show the shared
  // skeleton frame for that single frame instead of flashing the empty state.
  const [isHydrating, setIsHydrating] = useState(true);
  useEffect(() => {
    const id = requestAnimationFrame(() => setIsHydrating(false));
    return () => cancelAnimationFrame(id);
  }, []);
  const {
    favorites,
    removeFromFavorites,
    favoriteArticles,
    removeFromFavoriteArticles,
    bookmarks,
    removeFromBookmarks,
  } = useApp();

  // AppContext hydrates these from localStorage; tolerate a stale/corrupt shape.
  const safeFavorites = Array.isArray(favorites) ? favorites : [];
  const safeFavoriteArticles = Array.isArray(favoriteArticles) ? favoriteArticles : [];
  const safeBookmarks = Array.isArray(bookmarks) ? bookmarks : [];

  // 今日新增单词
  const todayCount = safeFavorites.filter(f => {
    const today = new Date().toDateString();
    return new Date(f.createdAt).toDateString() === today;
  }).length;

  const handleDeleteWord = (wordId: string) => {
    removeFromFavorites(wordId);
  };

  const handleDeleteArticle = (articleId: string) => {
    removeFromFavoriteArticles(articleId);
  };

  const handleDeleteBookmark = (bookmarkId: string) => {
    removeFromBookmarks(bookmarkId);
  };

  const tabs: { id: TabType; label: string; count: number; icon: typeof BookOpen }[] = [
    { id: 'words', label: t('vocab.tabWords', '单词'), count: safeFavorites.length, icon: BookOpen },
    { id: 'articles', label: t('vocab.tabArticles', '文章'), count: safeFavoriteArticles.length, icon: Heart },
    { id: 'bookmarks', label: t('vocab.tabBookmarks', '书签'), count: safeBookmarks.length, icon: Bookmark },
  ];

  const cardClass = 'bg-white dark:bg-gray-800 rounded-card p-3 sm:p-4 shadow-e1 border border-gray-100 dark:border-gray-700 transition-shadow hover:shadow-md';

  const openArticle = (id: string) => navigate(`/articles/${id}`);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title={t('vocab.title', '我的收藏')} />

      <PageContainer width="wide">
        <PageHeader
          title={t('vocab.title', '我的收藏')}
          subtitle={t('vocab.subtitle', '共 {{count}} 个收藏 · 今日新增 {{today}} 个单词', { count: safeFavorites.length + safeFavoriteArticles.length + safeBookmarks.length, today: todayCount })}
          icon={<Library className="w-5 h-5" />}
        />

        {/* 统计卡片 */}
        <div className="grid grid-cols-3 gap-3 mb-5 sm:mb-6">
          <div className={cardClass}>
            <div className="flex items-center space-x-2 mb-1 sm:mb-2">
              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <BookOpen className="w-3 sm:w-4 h-3 sm:h-4 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">{safeFavorites.length}</p>
            <p className="text-xs text-text-muted">{t('vocab.tabWords', '单词')}</p>
          </div>
          <div className={cardClass}>
            <div className="flex items-center space-x-2 mb-1 sm:mb-2">
              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                <Heart className="w-3 sm:w-4 h-3 sm:h-4 text-red-600 dark:text-red-400" />
              </div>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">{safeFavoriteArticles.length}</p>
            <p className="text-xs text-text-muted">{t('vocab.tabArticles', '文章')}</p>
          </div>
          <div className={cardClass}>
            <div className="flex items-center space-x-2 mb-1 sm:mb-2">
              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <Bookmark className="w-3 sm:w-4 h-3 sm:h-4 text-indigo-600 dark:text-indigo-400" />
              </div>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">{safeBookmarks.length}</p>
            <p className="text-xs text-text-muted">{t('vocab.tabBookmarks', '书签')}</p>
          </div>
        </div>

        {/* 标签切换 */}
        <div className="flex space-x-2 mb-4 overflow-x-auto pb-2 scrollbar-hide" role="tablist" aria-label={t('vocab.tabsLabel', '收藏分类')}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <Button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                variant={activeTab === tab.id ? 'primary' : 'outline'}
                size="sm"
                icon={<Icon className="w-4 h-4" />}
                className={`whitespace-nowrap flex-shrink-0 ${activeTab === tab.id ? 'shadow-md' : ''}`}
              >
                {tab.label}
                <span className={`px-1.5 py-0.5 rounded-full text-xs ${activeTab === tab.id ? 'bg-white/20' : 'bg-gray-100 dark:bg-gray-700'}`}>
                  {tab.count}
                </span>
              </Button>
            );
          })}
        </div>

        {/* 单词收藏 */}
        {activeTab === 'words' && (
          <>
            {safeFavorites.length > 0 && (
              <div className="mb-4 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900/40 rounded-control">
                <p className="text-sm text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 shrink-0" />{t('vocab.wordsTip', '点击单词可听发音，点击删除按钮可移除生词')}
                </p>
              </div>
            )}
            {isHydrating ? (
              <VocabularySkeletonFrame />
            ) : safeFavorites.length > 0 ? (
              <VocabularyList favorites={safeFavorites} onDelete={handleDeleteWord} />
            ) : (
              <EmptyState
                icon={<BookOpen className="w-12 h-12" />}
                title={t('vocab.emptyWords', '暂无收藏单词')}
                description={t('vocab.emptyWordsDesc', '在阅读文章时点击单词收藏，即可在这里集中复习')}
                action={{ label: t('vocab.goRead', '去阅读'), onClick: () => navigate('/articles') }}
              />
            )}
          </>
        )}

        {/* 文章收藏 */}
        {activeTab === 'articles' && (
          <>
            {safeFavoriteArticles.length > 0 ? (
              <>
                <div className="mb-4 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900/40 rounded-control">
                  <p className="text-sm text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 shrink-0" />{t('vocab.articleTip', '点击收藏文章可快速继续阅读')}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
                  {safeFavoriteArticles.map((article) => (
                    <div key={article.id} className={`${cardClass} flex items-center justify-between`}>
                      <div
                        className="flex-1 cursor-pointer rounded-lg"
                        role="button"
                        tabIndex={0}
                        onClick={() => openArticle(article.articleId)}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openArticle(article.articleId); } }}
                      >
                        <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-1">{article.title}</h3>
                        <p className="text-sm text-text-muted mb-1">{article.titleZh}</p>
                        <p className="text-xs text-text-muted">{t('vocab.author', '作者')}：{article.author}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteArticle(article.articleId)}
                        aria-label={t('vocab.removeArticle', '移除收藏文章')}
                        icon={<Trash2 className="w-4 h-4" />}
                        className="text-text-muted hover:text-red-500"
                      />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <EmptyState
                icon={<BookOpen className="w-12 h-12" />}
                title={t('vocab.emptyArticles', '暂无收藏文章')}
                description={t('vocab.emptyArticlesDesc', '在阅读文章时点击收藏按钮，喜欢的文章会出现在这里')}
                action={{ label: t('vocab.goRead', '去阅读'), onClick: () => navigate('/articles') }}
              />
            )}
          </>
        )}

        {/* 书签 */}
        {activeTab === 'bookmarks' && (
          <>
            {safeBookmarks.length > 0 ? (
              <>
                <div className="mb-4 p-3 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/40 rounded-control">
                  <p className="text-sm text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 shrink-0" />{t('vocab.bookmarkTip', '点击书签可快速跳转到文章')}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
                  {safeBookmarks.map((bookmark) => (
                    <div key={bookmark.id} className={`${cardClass} flex items-center justify-between`}>
                      <div
                        className="flex-1 cursor-pointer rounded-lg"
                        role="button"
                        tabIndex={0}
                        onClick={() => openArticle(bookmark.articleId)}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openArticle(bookmark.articleId); } }}
                      >
                        <div className="flex items-center space-x-2 mb-1">
                          <Bookmark className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                          <h3 className="font-semibold text-gray-800 dark:text-gray-100">{bookmark.articleTitleZh}</h3>
                        </div>
                        <p className="text-sm text-text-muted mb-1">{bookmark.articleTitle}</p>
                        <p className="text-xs text-text-muted">
                          {t('vocab.addedAt', '添加于')}：{new Date(bookmark.createdAt).toLocaleDateString('zh-CN')}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteBookmark(bookmark.id)}
                        aria-label={t('vocab.removeBookmark', '移除书签')}
                        icon={<Trash2 className="w-4 h-4" />}
                        className="text-text-muted hover:text-red-500"
                      />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <EmptyState
                icon={<Bookmark className="w-12 h-12" />}
                title={t('vocab.emptyBookmarks', '暂无书签')}
                description={t('vocab.emptyBookmarksDesc', '在阅读文章时点击书签按钮，可快速标记重要位置')}
                action={{ label: t('vocab.goRead', '去阅读'), onClick: () => navigate('/articles') }}
              />
            )}
          </>
        )}
      </PageContainer>
    </div>
  );
};

export default VocabularyPage;
