import Button from '../ui/Button';
import { useState, useCallback, useEffect, useId, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useDialogFocus } from '../../hooks/useDialogFocus';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import {
  BookMarked,
  Plus,
  Search,
  Share2,
  Heart,
  Eye,
  X,
  ExternalLink,
} from 'lucide-react';

interface ReadingList {
  id: string;
  name: string;
  description: string;
  articleCount: number;
  author: string;
  followers: number;
  isPublic: boolean;
  isFollowed: boolean;
  createdAt: string;
  articles: Array<{
    id: string;
    title: string;
    level: string;
  }>;
}

const MOCK_LISTS: ReadingList[] = [
  {
    id: 'l1',
    name: 'Beginner Friendly',
    description: 'Best articles for beginners starting to learn English',
    articleCount: 15,
    author: 'LinguaRead Team',
    followers: 234,
    isPublic: true,
    isFollowed: false,
    createdAt: '2024-01-10',
    articles: [
      { id: 'a1', title: 'The Power of Daily Habits', level: 'elementary' },
      { id: 'a2', title: 'A Day at the Beach', level: 'elementary' },
      { id: 'a3', title: 'Learning to Cook', level: 'elementary' },
    ],
  },
  {
    id: 'l2',
    name: 'Classic Literature',
    description: 'Timeless English literature pieces',
    articleCount: 28,
    author: 'BookClub42',
    followers: 567,
    isPublic: true,
    isFollowed: true,
    createdAt: '2024-02-05',
    articles: [
      { id: 'a4', title: 'The Great Gatsby (Excerpt)', level: 'university' },
      { id: 'a5', title: 'Pride and Prejudice (Ch.1)', level: 'senior' },
    ],
  },
  {
    id: 'l3',
    name: 'My Reading List',
    description: 'Personal collection of interesting articles',
    articleCount: 8,
    author: 'Me',
    followers: 0,
    isPublic: false,
    isFollowed: false,
    createdAt: '2024-03-20',
    articles: [
      { id: 'a6', title: 'AI in Education', level: 'university' },
    ],
  },
];

export default function ReadingListsWidget() {
  const { t } = useTranslation();
  const [lists, setLists] = useState(MOCK_LISTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedList, setSelectedList] = useState<ReadingList | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'discover' | 'my'>('discover');
  const [newListName, setNewListName] = useState('');
  const [newListDescription, setNewListDescription] = useState('');
  const [newListPublic, setNewListPublic] = useState(true);
  const [shareFeedback, setShareFeedback] = useState('');
  const shareTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const publicCheckboxId = useId();
  const nameInputId = useId();
  const descriptionInputId = useId();
  const detailTitleId = useId();
  const createTitleId = useId();
  const prefersReducedMotion = usePrefersReducedMotion();
  const detailDialog = useDialogFocus(selectedList !== null, () => setSelectedList(null), {
    labelledBy: detailTitleId,
  });
  const createDialog = useDialogFocus(showCreateModal, () => setShowCreateModal(false), {
    labelledBy: createTitleId,
  });

  useEffect(() => () => {
    if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
  }, []);

  const filteredLists = lists.filter((list) => {
    const matchesSearch = list.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === 'my') return matchesSearch && list.author === 'Me';
    return matchesSearch;
  });

  const handleFollow = useCallback((listId: string) => {
    setLists((prev) =>
      prev.map((l) =>
        l.id === listId
          ? { ...l, isFollowed: !l.isFollowed, followers: l.isFollowed ? l.followers - 1 : l.followers + 1 }
          : l
      )
    );
  }, []);

  const flashShareFeedback = useCallback((message: string) => {
    setShareFeedback(message);
    if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
    shareTimerRef.current = setTimeout(() => setShareFeedback(''), 2000);
  }, []);

  const handleShare = useCallback((listId: string) => {
    const shareUrl = `${window.location.origin}/reading-lists/${listId}`;
    navigator.clipboard?.writeText(shareUrl)
      .then(() => flashShareFeedback('链接已复制'))
      .catch(() => flashShareFeedback('复制失败，请手动复制链接'));
  }, [flashShareFeedback]);

  const handleCreateList = useCallback(() => {
    const name = newListName.trim();
    if (!name) return;
    const list: ReadingList = {
      id: `l_${Date.now()}`,
      name,
      description: newListDescription.trim(),
      articleCount: 0,
      author: 'Me',
      followers: 0,
      isPublic: newListPublic,
      isFollowed: false,
      createdAt: new Date().toISOString().slice(0, 10),
      articles: [],
    };
    setLists((prev) => [list, ...prev]);
    setActiveTab('my');
    setShowCreateModal(false);
    setNewListName('');
    setNewListDescription('');
    setNewListPublic(true);
  }, [newListName, newListDescription, newListPublic]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookMarked className="w-5 h-5 text-indigo-500" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{t('socialWidgets.readingLists.title', 'Reading Lists')}</h2>
        </div>
        <Button variant="ghost" size="sm"
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-white dark:text-white bg-indigo-500 hover:bg-indigo-600 rounded-xl transition-colors"
        >
          <Plus className="w-4 h-4" />
          New List
        </Button>
      </div>

      {shareFeedback && (
        <p role="status" className="text-xs text-indigo-600 dark:text-indigo-400">{shareFeedback}</p>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
        <Button variant="soft" size="sm"
          onClick={() => setActiveTab('discover')}
          className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
            activeTab === 'discover'
              ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
              : 'text-gray-500 dark:text-gray-300'
          }`}
        >
          Discover
        </Button>
        <Button variant="soft" size="sm"
          onClick={() => setActiveTab('my')}
          className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
            activeTab === 'my'
              ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
              : 'text-gray-500 dark:text-gray-300'
          }`}
        >
          My Lists
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 dark:text-gray-300" />
        <input
          type="text"
          placeholder={t('socialWidgets.readingLists.searchPlaceholder', 'Search reading lists...')}
          aria-label={t('socialWidgets.readingLists.searchPlaceholder', 'Search reading lists...')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 dark:text-white"
        />
      </div>

      {/* Lists */}
      <div className="space-y-3">
        {filteredLists.map((list) => (
          <motion.div
            key={list.id}
            layout
            className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-600/50 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-2">
              <div
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                className="flex-1 min-w-0 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                onClick={() => setSelectedList(list)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedList(list);
                  }
                }}
              >
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                  {list.name}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-300 mt-0.5 truncate">
                  {list.description}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  {list.articleCount} articles
                </span>
                {list.isPublic && (
                  <span className="flex items-center gap-1">
                    <Heart className="w-3 h-3" />
                    {list.followers}
                  </span>
                )}
                <span>by {list.author}</span>
              </div>

              <div className="flex items-center gap-1">
                {list.isPublic && list.author !== 'Me' && (
                  <Button variant="soft" size="sm"
                    onClick={() => handleFollow(list.id)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-lg transition-colors ${
                      list.isFollowed
                        ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {list.isFollowed ? 'Following' : 'Follow'}
                  </Button>
                )}
                <Button variant="soft" size="sm"
                  onClick={() => handleShare(list.id)}
                  aria-label={t('socialWidgets.readingLists.share', 'Share reading list')}
                  className="p-1.5 text-gray-600 dark:text-gray-300 hover:text-indigo-500 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                </Button>
              </div>
            </div>

            {/* Article Preview */}
            {list.articles.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700/50">
                <div className="space-y-1">
                  {list.articles.slice(0, 3).map((article) => (
                    <div
                      key={article.id}
                      className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-300"
                    >
                      <ExternalLink className="w-3 h-3 shrink-0" />
                      <span className="truncate">{article.title}</span>
                      <span className="shrink-0 px-1 py-0.5 text-[9px] font-medium bg-gray-100 dark:bg-gray-700 rounded">
                        {article.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* List Detail Modal */}
      <AnimatePresence>
        {selectedList && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setSelectedList(null)}
              aria-hidden="true"
            />
            <motion.div
              ref={detailDialog.ref}
              {...detailDialog.dialogProps}
              initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.9, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="relative z-10 w-full max-w-md bg-white dark:bg-gray-800 rounded-card p-6 shadow-xl outline-none"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 id={detailTitleId} className="text-lg font-semibold text-gray-900 dark:text-white">{selectedList.name}</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-300">{selectedList.description}</p>
                </div>
                <Button variant="ghost" size="sm"
                  onClick={() => setSelectedList(null)}
                  aria-label="关闭"
                  className="p-1 text-gray-600 dark:text-gray-300 hover:text-gray-600 dark:hover:text-gray-600"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </Button>
              </div>
              <p className="mt-3 text-xs text-gray-600 dark:text-gray-300">
                {selectedList.articleCount} articles · {selectedList.followers} followers
              </p>
              {selectedList.articles.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-gray-100 dark:border-gray-700 pt-3">
                  {selectedList.articles.map((article) => (
                    <li key={article.id} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300">
                      <ExternalLink className="w-3 h-3 shrink-0" />
                      <span className="truncate">{article.title}</span>
                    </li>
                  ))}
                </ul>
              )}
              {selectedList.author === 'Me' && (
                <Button variant="ghost" size="sm"
                  onClick={() => {
                    setLists((prev) => prev.filter((l) => l.id !== selectedList.id));
                    setSelectedList(null);
                  }}
                  className="mt-5 w-full px-4 py-2 text-sm font-medium text-red-600 bg-red-50 dark:bg-red-900/20 rounded-xl"
                >
                  删除书单
                </Button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setShowCreateModal(false)}
              aria-hidden="true"
            />
            <motion.div
              ref={createDialog.ref}
              {...createDialog.dialogProps}
              initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.9, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="relative z-10 w-full max-w-md bg-white dark:bg-gray-800 rounded-card p-6 shadow-xl outline-none"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 id={createTitleId} className="text-lg font-semibold text-gray-900 dark:text-white">
                  {t('socialWidgets.readingLists.createTitle', 'Create Reading List')}
                </h3>
                <Button variant="ghost" size="sm"
                  onClick={() => setShowCreateModal(false)}
                  aria-label={t('socialWidgets.readingLists.closeCreate', 'Close create reading list dialog')}
                  className="p-1 text-gray-600 dark:text-gray-300 hover:text-gray-600 dark:hover:text-gray-600"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </Button>
              </div>
              <div className="space-y-4">
                <div>
                  <label htmlFor={nameInputId} className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    {t('socialWidgets.readingLists.listName', 'List Name')}
                  </label>
                  <input
                    id={nameInputId}
                    type="text"
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    placeholder={t('socialWidgets.readingLists.namePlaceholder', 'Enter list name...')}
                    className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>
                <div>
                  <label htmlFor={descriptionInputId} className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    {t('socialWidgets.readingLists.description', 'Description')}
                  </label>
                  <textarea
                    id={descriptionInputId}
                    value={newListDescription}
                    onChange={(e) => setNewListDescription(e.target.value)}
                    placeholder={t('socialWidgets.readingLists.descPlaceholder', 'Describe your list...')}
                    rows={3}
                    className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={publicCheckboxId}
                    checked={newListPublic}
                    onChange={(e) => setNewListPublic(e.target.checked)}
                    className="rounded"
                  />
                  <label htmlFor={publicCheckboxId} className="text-sm text-gray-600 dark:text-gray-300">
                    {t('socialWidgets.readingLists.makePublic', 'Make this list public')}
                  </label>
                </div>
                <div className="flex gap-3">
                  <Button variant="ghost" size="sm"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    {t('common.cancel', 'Cancel')}
                  </Button>
                  <Button variant="ghost" size="sm"
                    onClick={handleCreateList}
                    disabled={!newListName.trim()}
                    className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 rounded-xl transition-colors"
                  >
                    {t('socialWidgets.readingLists.create', 'Create')}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
