import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Moon, Sun, Settings, Download, Home, BookOpen, GraduationCap, Brain, Bookmark, Clock, ArrowRight, Hash, Sparkles, FileText } from 'lucide-react';
import { Command } from 'cmdk';
import { useApp } from '../context/useApp';
import { lazyImport } from '../utils/dedupe';
import type { SearchResult } from '../services/search';
import Button from './ui/Button';

// Load the search engine (and its corpus) only when the palette is actually
// used, rather than pulling it into the initial bundle through Layout.
const loadSearchService = lazyImport(() => import('../services/search'));
const loadCorpusModule = lazyImport(() => import('../services/search/corpus'));

// Build the corpus off the critical path via the async API. The corpus module
// (and the ~30MB of data it imports) is a separate dynamic chunk, and
// `buildCorpusAsync()` memoizes the load, so repeated opens are free.
let corpusReady: Promise<unknown> | null = null;
function ensureCorpusReady(): Promise<unknown> {
  if (!corpusReady) {
    corpusReady = loadCorpusModule()
      .then((corpus) => corpus.buildCorpusAsync())
      .catch((error) => {
        // Allow a later attempt after a failed chunk load.
        corpusReady = null;
        throw error;
      });
  }
  return corpusReady;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PageRoute {
  path: string;
  labelEn: string;
  labelZh: string;
  icon: React.FC<{ className?: string }>;
  keywords: string;
}

const PAGES: PageRoute[] = [
  { path: '/', labelEn: 'Home', labelZh: '首页', icon: Home, keywords: 'home main start' },
  { path: '/articles', labelEn: 'Articles', labelZh: '文章', icon: BookOpen, keywords: 'articles reading' },
  { path: '/grammar', labelEn: 'Grammar', labelZh: '语法', icon: GraduationCap, keywords: 'grammar rules' },
  { path: '/quiz', labelEn: 'Quiz', labelZh: '词汇测试', icon: Brain, keywords: 'quiz test exam' },
  { path: '/courses', labelEn: 'Courses', labelZh: '课程', icon: BookOpen, keywords: 'courses lessons' },
  { path: '/vocabulary', labelEn: 'Vocabulary', labelZh: '词汇', icon: Bookmark, keywords: 'vocabulary words' },
  { path: '/new-words', labelEn: 'New Words', labelZh: '生词本', icon: Sparkles, keywords: 'new words' },
  { path: '/review', labelEn: 'Review', labelZh: '复习中心', icon: Clock, keywords: 'review revise' },
  { path: '/wrong-answers', labelEn: 'Wrong Book', labelZh: '错题本', icon: Hash, keywords: 'wrong answers mistakes' },
  { path: '/notes', labelEn: 'Notes', labelZh: '我的笔记', icon: FileText, keywords: 'notes memo notebook' },
  { path: '/word-game', labelEn: 'Word Game', labelZh: '单词游戏', icon: Sparkles, keywords: 'game play' },
  { path: '/video-learning', labelEn: 'Video', labelZh: '视频学习', icon: BookOpen, keywords: 'video watch' },
  { path: '/learning-methods', labelEn: 'Methods', labelZh: '学习方法', icon: BookOpen, keywords: 'methods tips' },
  { path: '/ai-assistant', labelEn: 'AI Assistant', labelZh: 'AI助手', icon: Sparkles, keywords: 'ai assistant chat' },
  { path: '/daily-quote', labelEn: 'Daily Quote', labelZh: '每日一句', icon: BookOpen, keywords: 'quote daily' },
  { path: '/idioms', labelEn: 'Idioms', labelZh: '习语专题', icon: BookOpen, keywords: 'idioms phrases' },
  { path: '/stats', labelEn: 'Stats', labelZh: '统计数据', icon: Hash, keywords: 'stats analytics' },
  { path: '/achievements', labelEn: 'Achievements', labelZh: '成就中心', icon: Sparkles, keywords: 'achievements badges' },
  { path: '/leaderboard', labelEn: 'Leaderboard', labelZh: '排行榜', icon: Hash, keywords: 'leaderboard rank' },
  { path: '/report', labelEn: 'Report', labelZh: '学习报告', icon: Hash, keywords: 'report progress' },
  { path: '/books', labelEn: 'Books', labelZh: '书籍中心', icon: BookOpen, keywords: 'books library' },
  { path: '/download', labelEn: 'Download', labelZh: '下载中心', icon: Download, keywords: 'download offline' },
  { path: '/guestbook', labelEn: 'Guestbook', labelZh: '留言板', icon: Hash, keywords: 'guestbook message' },
  { path: '/search', labelEn: 'Search', labelZh: '搜索', icon: Search, keywords: 'search find' },
  { path: '/settings', labelEn: 'Settings', labelZh: '设置', icon: Settings, keywords: 'settings config' },
  { path: '/exam-papers', labelEn: 'Exams', labelZh: '考试中心', icon: Hash, keywords: 'exams papers' },
  { path: '/exams', labelEn: 'Online Exams', labelZh: '在线考试', icon: Hash, keywords: 'online exams' },
];

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const contentVariants = {
  hidden: { opacity: 0, scale: 0.95, y: -10 },
  visible: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.95, y: -10 },
};

const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useApp();
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const isZh = i18n?.language?.startsWith('zh') ?? true;

  useEffect(() => {
    let cancelled = false;
    if (open) {
      // Warm the async corpus in the background; it never blocks the palette.
      void ensureCorpusReady().catch(() => { /* corpus is optional for Fuse search */ });
      void loadSearchService()
        .then(({ getRecentSearches }) => {
          if (!cancelled) setRecentSearches(getRecentSearches());
        })
        .catch(() => { if (!cancelled) setRecentSearches([]); });
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
    return () => { cancelled = true; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  useEffect(() => {
    const term = query.trim();
    if (!term) {
      setSearchResults([]);
      return;
    }
    let cancelled = false;
    void loadSearchService()
      .then(({ search }) => search({ query: term, limit: 12 }))
      .then((results) => { if (!cancelled) setSearchResults(results); })
      .catch(() => { if (!cancelled) setSearchResults([]); });
    return () => { cancelled = true; };
  }, [query]);

  const filteredPages = useMemo(() => {
    if (!query.trim()) return PAGES.slice(0, 8);
    const q = query.toLowerCase();
    return PAGES.filter(p =>
      p.labelEn.toLowerCase().includes(q) ||
      p.labelZh.includes(q) ||
      p.keywords.includes(q)
    ).slice(0, 8);
  }, [query]);

  const handleSelectPage = (path: string) => {
    onClose();
    navigate(path);
  };

  const handleSelectResult = (result: SearchResult) => {
    if (query.trim()) {
      void loadSearchService()
        .then(({ addRecentSearch }) => addRecentSearch(query))
        .catch(() => { /* recent searches are optional */ });
    }
    onClose();
    if (result.type === 'article') navigate(`/articles/${result.id}`);
    else if (result.type === 'grammar') navigate('/grammar');
    else if (result.type === 'course') navigate(`/courses/${result.id}`);
    else if (result.type === 'quiz') navigate('/quiz');
  };

  const handleSelectRecent = (term: string) => {
    setQuery(term);
    inputRef.current?.focus();
  };

  const handleClearRecent = () => {
    void loadSearchService()
      .then(({ clearRecentSearches }) => clearRecentSearches())
      .catch(() => { /* recent searches are optional */ });
    setRecentSearches([]);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'article': return <BookOpen className="w-4 h-4" />;
      case 'grammar': return <GraduationCap className="w-4 h-4" />;
      case 'quiz': return <Brain className="w-4 h-4" />;
      case 'course': return <BookOpen className="w-4 h-4" />;
      default: return <Hash className="w-4 h-4" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]" role="dialog" aria-modal="true" aria-label="命令面板">
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-50 w-full max-w-xl mx-4 rounded-card surface shadow-e3 overflow-hidden border border-default"
          >
            <Command loop shouldFilter={false}>
              <div className="flex items-center gap-3 px-4 border-b border-default">
                <Search className="w-5 h-5 shrink-0 text-muted" />
                <Command.Input
                  ref={inputRef}
                  value={query}
                  onValueChange={setQuery}
                  placeholder={t('commandPalette.placeholder')}
                  className="flex-1 h-12 bg-transparent text-sm outline-none text-text-primary placeholder:text-muted"
                />
                <Button variant="outline"
                  onClick={onClose}
                  className="shrink-0 p-1 rounded-control text-xs text-muted hover:bg-surface-raised"
                >
                  <kbd className="px-1.5 py-0.5 rounded bg-gray-200 dark:bg-gray-600 font-mono text-2xs">ESC</kbd>
                </Button>
              </div>

              <Command.List className={`max-h-[50vh] overflow-y-auto p-2 ${
                darkMode ? 'scrollbar-thin scrollbar-thumb-gray-600' : ''
              }`}>
                <Command.Empty className={`py-8 text-center text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                  {t('commandPalette.noResults')}
                </Command.Empty>

                {!query.trim() && recentSearches.length > 0 && (
                  <Command.Group heading={t('commandPalette.recentSearches')}>
                    <div className="flex items-center justify-between px-2 mb-1">
                      <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`} />
                      <Button variant="ghost"
                        onClick={handleClearRecent}
                        className="text-xs text-red-400 hover:text-red-500"
                      >
                        {t('search.clearHistory')}
                      </Button>
                    </div>
                    {recentSearches.slice(0, 5).map(term => (
                      <Command.Item
                        key={term}
                        value={`recent-${term}`}
                        onSelect={() => handleSelectRecent(term)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                          darkMode
                            ? 'text-text-muted hover:bg-gray-700'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <Clock className="w-4 h-4 opacity-50" />
                        <span>{term}</span>
                      </Command.Item>
                    ))}
                  </Command.Group>
                )}

                {!query.trim() && (
                  <Command.Group heading={t('commandPalette.actions')}>
                    <Command.Item
                      value="toggle-dark"
                      onSelect={() => { toggleDarkMode(); onClose(); }}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                        darkMode
                          ? 'text-text-muted hover:bg-gray-700'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                      <span>{t('commandPalette.toggleDarkMode')}</span>
                    </Command.Item>
                    <Command.Item
                      value="go-settings"
                      onSelect={() => handleSelectPage('/settings')}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                        darkMode
                          ? 'text-text-muted hover:bg-gray-700'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Settings className="w-4 h-4" />
                      <span>{t('commandPalette.goToSettings')}</span>
                    </Command.Item>
                    <Command.Item
                      value="export-data"
                      onSelect={onClose}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                        darkMode
                          ? 'text-text-muted hover:bg-gray-700'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Download className="w-4 h-4" />
                      <span>{t('commandPalette.exportData')}</span>
                    </Command.Item>
                  </Command.Group>
                )}

                {query.trim() && searchResults.length > 0 && (
                  <Command.Group heading={t('commandPalette.articles')}>
                    {searchResults.map(result => (
                      <Command.Item
                        key={`${result.type}-${result.id}`}
                        value={`${result.type}-${result.id}`}
                        onSelect={() => handleSelectResult(result)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer text-sm transition-colors ${
                          darkMode
                            ? 'text-text-muted hover:bg-gray-700'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <div className={`p-1.5 rounded-md ${
                          darkMode ? 'bg-gray-700 text-text-muted' : 'bg-gray-100 text-text-muted'
                        }`}>
                          {getIcon(result.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`font-medium truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              {isZh ? result.titleZh : result.title}
                            </span>
                            <span className={`text-2xs px-1.5 py-0.5 rounded-full ${
                              darkMode ? 'bg-gray-700 text-text-muted' : 'bg-gray-100 text-text-muted'
                            }`}>
                              {t(`commandPalette.${result.type === 'quiz' ? 'vocabulary' : result.type}`)}
                            </span>
                          </div>
                          <p className={`text-xs truncate mt-0.5 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                            {result.excerpt}
                          </p>
                        </div>
                        <ArrowRight className={`w-4 h-4 shrink-0 opacity-0 group-hover:opacity-100 ${
                          darkMode ? 'text-text-muted' : 'text-text-muted'
                        }`} />
                      </Command.Item>
                    ))}
                  </Command.Group>
                )}

                {query.trim() && filteredPages.length > 0 && (
                  <Command.Group heading={t('commandPalette.pages')}>
                    {filteredPages.map(page => {
                      const PageIcon = page.icon;
                      return (
                        <Command.Item
                          key={page.path}
                          value={`page-${page.path}`}
                          onSelect={() => handleSelectPage(page.path)}
                          className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                            darkMode
                              ? 'text-text-muted hover:bg-gray-700'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          <PageIcon className="w-4 h-4 opacity-60" />
                          <span>{isZh ? page.labelZh : page.labelEn}</span>
                          <span className={`text-xs ml-auto ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                            {page.path}
                          </span>
                        </Command.Item>
                      );
                    })}
                  </Command.Group>
                )}

                {!query.trim() && (
                  <Command.Group heading={t('commandPalette.pages')}>
                    {filteredPages.map(page => {
                      const PageIcon = page.icon;
                      return (
                        <Command.Item
                          key={page.path}
                          value={`page-${page.path}`}
                          onSelect={() => handleSelectPage(page.path)}
                          className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                            darkMode
                              ? 'text-text-muted hover:bg-gray-700'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          <PageIcon className="w-4 h-4 opacity-60" />
                          <span>{isZh ? page.labelZh : page.labelEn}</span>
                          <span className={`text-xs ml-auto ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                            {page.path}
                          </span>
                        </Command.Item>
                      );
                    })}
                  </Command.Group>
                )}
              </Command.List>

              <div className={`flex items-center justify-between px-4 py-2 border-t text-2xs ${
                darkMode
                  ? 'border-gray-700 text-text-muted'
                  : 'border-gray-200 text-text-muted'
              }`}>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 py-0.5 rounded bg-gray-200 dark:bg-gray-600 font-mono text-2xs">←→</kbd>
                    navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 py-0.5 rounded bg-gray-200 dark:bg-gray-600 font-mono text-2xs">↵</kbd>
                    select
                  </span>
                </div>
                <span>ESC</span>
              </div>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;

