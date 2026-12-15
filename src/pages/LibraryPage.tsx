import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { LayoutGrid, List, BookOpen, Star } from 'lucide-react';
import { collections } from '../data/collections/collections';
import Header from '../components/Header';
import EmptyState from '../components/ui/EmptyState';
import StickyToolbar from '../components/ui/StickyToolbar';

type ViewMode = 'grid' | 'list';
type SortOption = 'newest' | 'popular' | 'difficulty';

export default function LibraryPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const collectionParam = searchParams.get('collection');

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [expandedCollection, setExpandedCollection] = useState<string | null>(null);

  // Deep link: /library?collection=<id> opens that collection's detail view.
  useEffect(() => {
    if (collectionParam && collections.some((c) => c.id === collectionParam)) {
      setExpandedCollection(collectionParam);
    }
  }, [collectionParam]);

  const openCollection = (id: string) => {
    setExpandedCollection(id);
    navigate(`/library?collection=${encodeURIComponent(id)}`);
  };

  const openItem = (itemId: string, type: string) => {
    if (type === 'video') navigate('/video-learning');
    else if (type === 'quiz') navigate(`/quiz?id=${encodeURIComponent(itemId)}`);
    else if (type === 'exercise') navigate('/reading-comp');
    else if (type === 'podcast') navigate('/podcasts');
    else navigate(`/articles/${itemId}`);
  };

  const categories = useMemo(() => {
    const cats = new Set(collections.map(c => c.category));
    return ['all', ...Array.from(cats)];
  }, []);

  const filteredCollections = useMemo(() => {
    const result = collections.filter(c => {
      const matchesCategory = selectedCategory === 'all' || c.category === selectedCategory;
      const matchesDifficulty = selectedDifficulty === 'all' || c.difficulty === selectedDifficulty;
      const matchesSearch = !searchQuery || c.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesDifficulty && matchesSearch;
    });

    result.sort((a, b) => {
      switch (sortBy) {
        case 'newest': return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'popular': return b.bookmarkCount - a.bookmarkCount;
        case 'difficulty': {
          const diff = { beginner: 0, intermediate: 1, advanced: 2 };
          return diff[a.difficulty] - diff[b.difficulty];
        }
        default: return 0;
      }
    });

    return result;
  }, [selectedCategory, selectedDifficulty, searchQuery, sortBy]);

  const difficultyColors = {
    beginner: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    intermediate: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    advanced: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <Header title={t('library.pageTitle', '资源库')} />
      {/* Header */}
      <StickyToolbar label="资源库工具栏" className="pt-20 py-4">
        <div className="max-w-6xl 2xl:max-w-[1600px] mx-auto w-full">
          <PageHeader
            title={t('library.title', 'Library')}
            subtitle={t('library.subtitle', 'Curated collections for your learning journey')}
            icon={<BookOpen className="w-5 h-5" />}
            actions={
              <>
                <Button
                  onClick={() => setViewMode('grid')}
                  aria-label={t('library.gridView', '网格视图')}
                  aria-pressed={viewMode === 'grid'}
                  variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                  size="sm"
                  className="!px-2"
                  icon={<LayoutGrid className="w-4 h-4" />}
                />
                <Button
                  onClick={() => setViewMode('list')}
                  aria-label={t('library.listView', '列表视图')}
                  aria-pressed={viewMode === 'list'}
                  variant={viewMode === 'list' ? 'primary' : 'ghost'}
                  size="sm"
                  className="!px-2"
                  icon={<List className="w-4 h-4" />}
                />
              </>
            }
          />

          {/* Search & Filters */}
          <div className="flex flex-col md:flex-row gap-3">
            <input
              type="text"
              placeholder={t('library.search', 'Search collections...')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white focus:outline-none"
            >
              <option value="popular">{t('library.sortOptions.popular', 'Most Popular')}</option>
              <option value="newest">{t('library.sortOptions.newest', 'Newest')}</option>
              <option value="difficulty">{t('library.sortOptions.difficulty', 'By Difficulty')}</option>
            </select>
          </div>
        </div>
      </StickyToolbar>

      <PageContainer width="wide">
        
        {/* Category Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map(cat => (
            <Button variant="soft"
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-50 dark:bg-gray-800/50 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {cat === 'all' ? t('library.all', 'All') : cat}
            </Button>
          ))}
        </div>

        {/* Difficulty Filter */}
        <div className="flex gap-2 mb-6">
          {['all', 'beginner', 'intermediate', 'advanced'].map(diff => (
            <Button variant="ghost"
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedDifficulty === diff
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-50 dark:bg-gray-800/50 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {diff === 'all' ? t('library.allDifficulties', 'All Levels') : t(`difficulty.${diff}`, diff)}
            </Button>
          ))}
        </div>

        {/* Results */}
        <p className="text-sm text-gray-500 dark:text-gray-300 mb-4">
          {filteredCollections.length} {t('library.collections', 'collections')}
        </p>

        {/* Collections Grid/List */}
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4' : 'space-y-3'}>
          {filteredCollections.map((col) => (
            <motion.div
              key={col.id}
              layout
              whileHover={{ y: viewMode === 'grid' ? -4 : 0 }}
              className={`bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden ${
                viewMode === 'list' ? 'flex' : ''
              }`}
            >
              {/* Cover */}
              <div
                className={`${viewMode === 'list' ? 'w-32' : 'h-32'} bg-gradient-to-br flex items-center justify-center text-4xl`}
                style={{ backgroundImage: `linear-gradient(135deg, ${col.color}40, ${col.color}10)` }}
              >
                {col.icon}
              </div>

              <div className="p-4 flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-800 dark:text-white">{col.title}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${difficultyColors[col.difficulty]}`}>
                    {t(`difficulty.${col.difficulty}`, col.difficulty)}
                  </span>
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-300 line-clamp-2 mb-3">{col.description}</p>

                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" />{col.itemCount} items</span>
                    <span className="inline-flex items-center gap-1"><Star className="w-3.5 h-3.5" />{col.bookmarkCount}</span>
                  </div>
                  <span>{col.estimatedHours}h</span>
                </div>

                <div className="flex flex-wrap gap-1 mt-2">
                  {col.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-gray-50 dark:bg-gray-800/50 rounded text-[10px] text-gray-500 dark:text-gray-300">
                      #{tag}
                    </span>
                  ))}
                </div>

                {expandedCollection === col.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700"
                  >
                    <p className="text-xs text-gray-600 dark:text-gray-300 mb-2">{col.description}</p>
                    <div className="max-h-40 overflow-y-auto mb-3 space-y-1">
                      {col.items.map((item) => (
                        <Button variant="ghost" size="sm"
                          key={item.id}
                          onClick={() => openItem(item.id, item.type)}
                          className="w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-left text-xs bg-gray-50 dark:bg-gray-900/50 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 text-gray-700 dark:text-gray-300"
                        >
                          <span className="truncate">{item.title}</span>
                          <span className="ml-2 shrink-0 text-indigo-500">{item.type}</span>
                        </Button>
                      ))}
                    </div>
                    <Button variant="ghost"
                      onClick={() => col.items[0] && openItem(col.items[0].id, col.items[0].type)}
                      className="w-full py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-500 transition-colors"
                    >
                      {t('library.startCollection', 'Start Collection')}
                    </Button>
                  </motion.div>
                )}

                <Button variant="soft"
                  onClick={() => {
                    if (expandedCollection === col.id) setExpandedCollection(null);
                    else openCollection(col.id);
                  }}
                  className="mt-2 text-xs text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
                >
                  {expandedCollection === col.id ? t('library.showLess', 'Show less') : t('library.showMore', 'Show more')}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredCollections.length === 0 && (
          <EmptyState
            icon={<BookOpen className="w-12 h-12" />}
            title={t('library.noResults', 'No collections found')}
            description={t('library.noResultsDesc', 'Try a different keyword or filter')}
            action={{ label: t('library.reset', 'Reset filters'), onClick: () => { setSearchQuery(''); setSelectedCategory('all'); setSelectedDifficulty('all'); } }}
          />
        )}
      </PageContainer>
    </div>
  );
}
