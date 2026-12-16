import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { Filter, Search, Clock, X, ChevronRight, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import ArticleCard from '../components/ArticleCard';
import ArticlesKit from '../components/articles/ArticlesKit';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import EmptySearch from '../components/ui/empty/EmptySearch';
import EmptyArticles from '../components/ui/empty/EmptyArticles';
import { LEVELS, CATEGORIES, type Article } from '../types';
import { articlesIndex } from '../data/generated/articlesIndex';
import { clearCorpusCache, preloadCorpus } from '../hooks/useLazyCorpus';
import { useApp } from '../context/useApp';
import { getReadingHistory, clearReadingHistory, ReadingHistoryItem } from '../utils/storage';
import Button from '../components/ui/Button';
import Pagination from '../components/ui/Pagination';
import FilterChip from '../components/visual/FilterChip';

/** Mirror of `getArticlesByCategory` for the compact index rows. */
function filterArticlesByCategory(source: Article[], category: string, level?: string): Article[] {
  let filtered = source;
  if (level && level !== 'all') {
    filtered = filtered.filter((article) => article.level === level);
  }
  if (category && category !== 'all') {
    filtered = filtered.filter((article) => article.category === category);
  }
  return filtered;
}

type ArticlesModule = {
  articles: Article[];
  getArticlesByCategory: (category: string, level?: string) => Article[];
};

const ArticlesListPage: React.FC = () => {
  const { selectedLevel, setSelectedLevel } = useApp();
  const { t } = useTranslation();
  const navigate = useNavigate();
  // 列表先用构建期生成的紧凑索引渲染（约 1 MB，而非 15 MB 全文语料）；
  // 只有当用户在正文搜索框输入时才按需升级到完整文章库。
  const [fullModule, setFullModule] = useState<ArticlesModule | null>(null);
  const [fullLoading, setFullLoading] = useState(false);
  const [fullError, setFullError] = useState<Error | null>(null);
  const fullLoadedRef = useRef(false);
  const fullInflightRef = useRef(false);

  const ensureFullArticles = useCallback(() => {
    if (fullLoadedRef.current || fullInflightRef.current) return;
    fullInflightRef.current = true;
    setFullLoading(true);
    setFullError(null);
    preloadCorpus('articles', () => import('../data/articles'))
      .then((mod) => {
        fullLoadedRef.current = true;
        setFullModule(mod);
      })
      .catch((error) => {
        clearCorpusCache('articles');
        setFullError(error instanceof Error ? error : new Error(String(error)));
      })
      .finally(() => {
        fullInflightRef.current = false;
        setFullLoading(false);
      });
  }, []);

  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(() => searchParams.get('category') || 'all');

  // 搜索状态
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
  const [searchLevel, setSearchLevel] = useState('all');
  const [searchAuthor, setSearchAuthor] = useState('');

  // 分页：列表与搜索浮层都按页挂载，避免一次渲染上千篇文章卡片
  const PAGE_SIZE = 12;
  const [page, setPage] = useState(0);
  const SEARCH_PAGE_SIZE = 24;
  const [searchPage, setSearchPage] = useState(0);

  // 浏览历史状态
  const [showHistory, setShowHistory] = useState(false);
  const [readingHistory, setReadingHistory] = useState<ReadingHistoryItem[]>([]);
  const safeReadingHistory = Array.isArray(readingHistory) ? readingHistory : [];

  // 从 URL 同步级别（首页链接 /articles?level=xxx）
  useEffect(() => {
    const urlLevel = searchParams.get('level');
    const valid = ['elementary', 'junior', 'senior', 'university'];
    if (urlLevel && valid.includes(urlLevel) && urlLevel !== selectedLevel) {
      setSelectedLevel(urlLevel as typeof selectedLevel);
    }
  }, [searchParams, setSelectedLevel, selectedLevel]);

  // 同步筛选状态到 URL（读取与写入双向）
  useEffect(() => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (selectedLevel) next.set('level', selectedLevel);
      else next.delete('level');
      if (selectedCategory && selectedCategory !== 'all') next.set('category', selectedCategory);
      else next.delete('category');
      if (searchQuery.trim()) next.set('q', searchQuery.trim());
      else next.delete('q');
      return next.toString() === prev.toString() ? prev : next;
    }, { replace: true });
  }, [selectedLevel, selectedCategory, searchQuery, setSearchParams]);

  // 筛选条件变化时重置分页
  useEffect(() => {
    setPage(0);
    setSearchPage(0);
  }, [selectedLevel, selectedCategory, searchQuery, searchAuthor, searchLevel]);

  // 搜索面板选择的难度优先于全局级别，避免二者冲突导致空结果
  const effectiveLevel = searchLevel !== 'all' ? searchLevel : selectedLevel;

  // 获取当前等级的文章（索引与完整语料字段一致、顺序一致）
  const articles = useMemo(() => {
    if (fullModule) return fullModule.getArticlesByCategory(selectedCategory, effectiveLevel);
    return filterArticlesByCategory(articlesIndex, selectedCategory, effectiveLevel);
  }, [fullModule, selectedCategory, effectiveLevel]);

  // 搜索过滤后的文章
  const filteredArticles = useMemo(() => {
    let result = articles;

    // 按文章名搜索
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(article =>
        article.title.toLowerCase().includes(query) ||
        article.titleZh.toLowerCase().includes(query)
      );
    }

    // 按作者搜索
    if (searchAuthor.trim()) {
      const authorQuery = searchAuthor.toLowerCase();
      result = result.filter(article =>
        article.author.toLowerCase().includes(authorQuery)
      );
    }

    return result;
  }, [articles, searchQuery, searchAuthor]);

  // 加载阅读历史
  const loadReadingHistory = () => {
    const history = getReadingHistory();
    setReadingHistory(Array.isArray(history) ? history : []);
    setShowHistory(true);
  };

  // 清除阅读历史
  const handleClearHistory = () => {
    clearReadingHistory();
    setReadingHistory([]);
  };

  // 关闭搜索
  const handleCloseSearch = () => {
    setShowSearch(false);
    setSearchQuery('');
    setSearchLevel('all');
    setSearchAuthor('');
  };

  // 获取唯一作者列表
  const authors = useMemo(() => {
    const authorSet = new Set(articles.map(a => a.author));
    return Array.from(authorSet).sort();
  }, [articles]);

  const currentLevel = LEVELS.find(l => l.id === selectedLevel);

  // 判断是否有搜索条件
  const hasSearchCondition = searchQuery.trim() || searchLevel !== 'all' || searchAuthor.trim();

  // 当前需要展示的文章与分页状态
  const baseArticles = hasSearchCondition ? filteredArticles : articles;
  const totalPages = Math.max(1, Math.ceil(baseArticles.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages - 1);
  const displayArticles = baseArticles.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE);

  const searchTotalPages = Math.max(1, Math.ceil(filteredArticles.length / SEARCH_PAGE_SIZE));
  const searchCurrentPage = Math.min(searchPage, searchTotalPages - 1);
  const searchPageArticles = filteredArticles.slice(
    searchCurrentPage * SEARCH_PAGE_SIZE,
    (searchCurrentPage + 1) * SEARCH_PAGE_SIZE
  );

  return (
    <div className="min-h-screen bg-surface-raised text-text-primary">
      <Header title="文章列表" />

      <PageContainer width="wide" className="section-rhythm">
        {/* 搜索和历史按钮栏 */}
        <div className="mb-4 flex items-center gap-2 rounded-card border border-subtle bg-surface p-2 shadow-e1">
          <Button
            onClick={() => setShowSearch(true)}
            variant="outline"
            className="flex-1 text-text-muted"
            icon={<Search className="w-4 h-4" />}
            aria-label={t('articles.searchArticles', '搜索文章')}
          >
            {t('articles.searchPlaceholder', '搜索文章...')}
          </Button>
          <Button
            onClick={loadReadingHistory}
            variant="outline"
            className="icon-button text-text-muted"
            icon={<Clock className="w-4 h-4" />}
            aria-label={t('articles.history', '阅读历史')}
          >
            <span className="hidden sm:inline">{t('articles.historyShort', '历史')}</span>
          </Button>
        </div>

        {/* 级别切换 */}
        <div className="mb-4">
          <div className="flex gap-2 rounded-control border border-subtle bg-surface p-1 shadow-e1">
            {LEVELS.map(level => (
              <FilterChip
                key={level.id}
                onClick={() => setSelectedLevel(level.id as typeof selectedLevel)}
                active={selectedLevel === level.id}
                shape="control"
                className="flex-1 !px-2"
                aria-label={t('articles.switchLevel', '切换到' + level.nameZh)}
              >
                <span aria-hidden="true">{level.icon}</span>
                <span>{level.nameZh}</span>
              </FilterChip>
            ))}
          </div>
        </div>

        {/* 等级标题 */}
        <PageHeader
          title={`${currentLevel?.nameZh} - ${t('articles.reading', '阅读')}`}
          subtitle={t('articles.bilingualReading', '精选双语文章，边读边学')}
          icon={<BookOpen />}
          count={t('articles.count', '共 ' + (hasSearchCondition ? filteredArticles.length : articles.length) + ' 篇')}
          className="mb-5 sm:mb-6"
        />

        {/* 分类筛选 */}
        <div className="mb-5 sm:mb-6">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-50 to-violet-100 text-indigo-600 dark:from-indigo-900/40 dark:to-violet-900/30 dark:text-indigo-300">
              <Filter className="h-3.5 w-3.5" />
            </span>
            <span className="text-sm font-semibold text-text-primary">分类筛选</span>
            <span className="text-xs text-text-muted">按主题发现文章</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
            {CATEGORIES.map((category) => (
              <FilterChip
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                active={selectedCategory === category.id}
                className="flex-shrink-0"
              >
                {category.name}
              </FilterChip>
            ))}
          </div>
        </div>

        {/* 文章列表 */}
        {baseArticles.length > 0 ? (
          <>
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
            >
              <ArticlesKit
                articles={displayArticles}
                onRequestFullCorpus={ensureFullArticles}
                fullCorpusLoading={fullLoading}
                fullCorpusError={fullError}
              />
            </motion.div>
            {totalPages > 1 && (
              <div className="mt-5 flex flex-col items-center gap-2">
                <span className="text-xs text-text-muted">
                  {t('articles.pageOf', '第 {{page}} / {{total}} 页', { page: currentPage + 1, total: totalPages })}
                </span>
                <Pagination
                  page={currentPage}
                  totalPages={totalPages}
                  onPageChange={setPage}
                  label={t('articles.pagination', '文章分页')}
                  className="flex-wrap justify-center"
                />
              </div>
            )}
          </>
        ) : hasSearchCondition ? (
          <EmptySearch query={searchQuery} onClearSearch={handleCloseSearch} />
        ) : (
          <EmptyArticles onBrowse={handleCloseSearch} />
        )}
      </PageContainer>

      {/* 搜索浮层 */}
      {showSearch && (
        <div className="fixed inset-0 z-50 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
          <div className="pt-12 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-4xl xl:max-w-6xl 2xl:max-w-[1600px] mx-auto">
            {/* 搜索头部 */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex flex-1 items-center gap-2 rounded-control border border-subtle bg-surface-raised px-4 py-2.5 shadow-e1 focus-within:ring-2 focus-within:ring-violet-400/50">
                <Search className="w-4 h-4 text-text-muted" />
                <input
                  type="text"
                  placeholder="搜索文章名.."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent text-sm outline-none"
                  autoFocus
                />
                {searchQuery && (
                  <Button
                    onClick={() => setSearchQuery('')}
                    variant="ghost"
                    size="sm"
                    className="icon-button !px-1.5"
                    aria-label={t('common.clear', '清除')}
                  >
                    <X className="w-4 h-4 text-text-muted" />
                  </Button>
                )}
              </div>
              <Button onClick={handleCloseSearch} variant="ghost" size="sm">
                {t('common.cancel', '取消')}
              </Button>
            </div>

            {/* 难度筛选 */}
            <div className="mb-4">
              <p className="text-sm text-text-muted mb-2">难度筛选</p>
              <div className="flex flex-wrap gap-2">
                <FilterChip
                  onClick={() => setSearchLevel('all')}
                  active={searchLevel === 'all'}
                  shape="control"
                >
                  {t('common.all', '全部')}
                </FilterChip>
                {LEVELS.map((level) => (
                  <FilterChip
                    key={level.id}
                    onClick={() => setSearchLevel(level.id)}
                    active={searchLevel === level.id}
                    shape="control"
                  >
                    {level.nameZh}
                  </FilterChip>
                ))}
              </div>
            </div>

            {/* 作者筛选 */}
            <div className="mb-4">
              <p className="text-sm text-text-muted mb-2">作者筛选</p>
              <div className="flex flex-wrap gap-2">
                <FilterChip
                  onClick={() => setSearchAuthor('')}
                  active={searchAuthor === ''}
                  shape="control"
                >
                  {t('common.all', '全部')}
                </FilterChip>
                {authors.slice(0, 8).map((author) => (
                  <FilterChip
                    key={author}
                    onClick={() => setSearchAuthor(author)}
                    active={searchAuthor === author}
                    shape="control"
                  >
                    {author}
                  </FilterChip>
                ))}
              </div>
            </div>

            {/* 搜索结果 */}
            <div className="mt-4">
              <p className="text-sm text-text-muted mb-2">
                找到 {filteredArticles.length} 篇文章
              </p>
              {filteredArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
                  {searchPageArticles.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                  {searchTotalPages > 1 && (
                    <div className="col-span-full mt-4 flex flex-col items-center gap-2">
                      <span className="text-xs text-text-muted">
                        {t('articles.pageOf', '第 {{page}} / {{total}} 页', { page: searchCurrentPage + 1, total: searchTotalPages })}
                      </span>
                      <Pagination
                        page={searchCurrentPage}
                        totalPages={searchTotalPages}
                        onPageChange={setSearchPage}
                        label={t('articles.searchPagination', '搜索结果分页')}
                        className="flex-wrap justify-center"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <EmptyState
                  size="sm"
                  icon={<Search />}
                  title={t('articles.noResults', '未找到相关文章')}
                  description={t('articles.tryOtherKeywords', '试试其他关键词')}
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* 阅读历史浮层 */}
      {showHistory && (
        <div className="fixed inset-0 z-50 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
          <div className="pt-12 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-4xl xl:max-w-6xl 2xl:max-w-[1600px] mx-auto">
            {/* 历史头部 */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-text-primary">阅读历史</h2>
              <div className="flex items-center gap-2">
                {safeReadingHistory.length > 0 && (
                  <Button
                    onClick={handleClearHistory}
                    variant="ghost"
                    size="sm"
                    className="!text-red-500 hover:!bg-red-50 dark:hover:!bg-red-900/20"
                  >
                    {t('common.clear', '清除')}
                  </Button>
                )}
                <Button onClick={() => setShowHistory(false)} variant="ghost" size="sm">
                  {t('common.close', '关闭')}
                </Button>
              </div>
            </div>

            {/* 历史列表 */}
            {safeReadingHistory.length > 0 ? (
              <div className="space-y-2">
                {safeReadingHistory.map((item) => (
                  <div
                    key={item.articleId}
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      navigate(`/articles/${item.articleId}`);
                      setShowHistory(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        navigate(`/articles/${item.articleId}`);
                        setShowHistory(false);
                      }
                    }}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-card cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-text-primary truncate">{item.titleZh}</h3>
                      <p className="text-sm text-text-muted truncate">{item.title}</p>
                      <p className="text-xs text-text-muted mt-1">
                        {item.author} · {new Date(item.readAt).toLocaleDateString('zh-CN')}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-text-muted flex-shrink-0" />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={<Clock />}
                title={t('articles.noHistory', '暂无阅读历史')}
                description={t('articles.historyHint', '开始阅读文章后会自动记录')}
                action={{ label: t('articles.browse', '浏览文章'), onClick: () => setShowHistory(false) }}
              />
            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default ArticlesListPage;
