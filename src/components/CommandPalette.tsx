import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Moon, Sun, Settings, Download, Home, BookOpen, GraduationCap, Brain, Bookmark, Clock, ArrowRight, Hash, Sparkles, X, ChevronDown } from 'lucide-react';
import { Command } from 'cmdk';
import { useApp } from '../context/useApp';
import { search, addRecentSearch, getRecentSearches, clearRecentSearches } from '../services/search';
import { SearchResult } from '../services/search';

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
  const inputRef = useRef<HTMLInputElement>(null);
  const isZh = i18n?.language?.startsWith('zh') ?? true;

  const trendingSearches = useMemo(() => isZh
    ? ['现在完成时', '英语语法', '每日一句', '高考词汇']
    : ['Present Perfect', 'English Grammar', 'Word of the Day', 'Vocabulary']
  , [isZh]);

  useEffect(() => {
    if (open) {
      setRecentSearches(getRecentSearches());
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    return search({ query, limit: 12 });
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
    if (query.trim()) addRecentSearch(query);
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
    clearRecentSearches();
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
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`relative z-50 w-full max-w-xl mx-4 rounded-2xl shadow-2xl overflow-hidden border ${
              darkMode
                ? 'bg-gray-800 border-gray-700 shadow-black/50'
                : 'bg-white border-gray-200 shadow-gray-300/30'
            }`}
          >
            <Command loop shouldFilter={false}>
              <div className={`flex items-center gap-3 px-4 border-b ${
                darkMode ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <Search className={`w-5 h-5 shrink-0 ${darkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                <Command.Input
                  ref={inputRef}
                  value={query}
                  onValueChange={setQuery}
                  placeholder={t('commandPalette.placeholder')}
                  className={`flex-1 h-12 bg-transparent text-sm outline-none placeholder-gray-400 ${
                    darkMode ? 'text-white' : 'text-gray-800'
                  }`}
                />
                <button
                  onClick={onClose}
                  className={`shrink-0 p-1 rounded-md text-xs ${
                    darkMode ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-400 hover:bg-gray-100'
                  }`}
                >
                  <kbd className="px-1.5 py-0.5 rounded bg-gray-200 dark:bg-gray-600 font-mono text-[10px]">ESC</kbd>
                </button>
              </div>

              <Command.List className={`max-h-[50vh] overflow-y-auto p-2 ${
                darkMode ? 'scrollbar-thin scrollbar-thumb-gray-600' : ''
              }`}>
                <Command.Empty className={`py-8 text-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {t('commandPalette.noResults')}
                </Command.Empty>

                {!query.trim() && recentSearches.length > 0 && (
                  <Command.Group heading={t('commandPalette.recentSearches')}>
                    <div className="flex items-center justify-between px-2 mb-1">
                      <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                      <button
                        onClick={handleClearRecent}
                        className="text-xs text-red-400 hover:text-red-500"
                      >
                        {t('search.clearHistory')}
                      </button>
                    </div>
                    {recentSearches.slice(0, 5).map(term => (
                      <Command.Item
                        key={term}
                        value={`recent-${term}`}
                        onSelect={() => handleSelectRecent(term)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                          darkMode
                            ? 'text-gray-300 hover:bg-gray-700'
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
                          ? 'text-gray-300 hover:bg-gray-700'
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
                          ? 'text-gray-300 hover:bg-gray-700'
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
                          ? 'text-gray-300 hover:bg-gray-700'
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
                            ? 'text-gray-300 hover:bg-gray-700'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <div className={`p-1.5 rounded-md ${
                          darkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'
                        }`}>
                          {getIcon(result.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`font-medium truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              {isZh ? result.titleZh : result.title}
                            </span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                              darkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'
                            }`}>
                              {t(`commandPalette.${result.type === 'quiz' ? 'vocabulary' : result.type}`)}
                            </span>
                          </div>
                          <p className={`text-xs truncate mt-0.5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                            {result.excerpt}
                          </p>
                        </div>
                        <ArrowRight className={`w-4 h-4 shrink-0 opacity-0 group-hover:opacity-100 ${
                          darkMode ? 'text-gray-500' : 'text-gray-400'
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
                              ? 'text-gray-300 hover:bg-gray-700'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          <PageIcon className="w-4 h-4 opacity-60" />
                          <span>{isZh ? page.labelZh : page.labelEn}</span>
                          <span className={`text-xs ml-auto ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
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
                              ? 'text-gray-300 hover:bg-gray-700'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          <PageIcon className="w-4 h-4 opacity-60" />
                          <span>{isZh ? page.labelZh : page.labelEn}</span>
                          <span className={`text-xs ml-auto ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                            {page.path}
                          </span>
                        </Command.Item>
                      );
                    })}
                  </Command.Group>
                )}
              </Command.List>

              <div className={`flex items-center justify-between px-4 py-2 border-t text-[11px] ${
                darkMode
                  ? 'border-gray-700 text-gray-500'
                  : 'border-gray-200 text-gray-400'
              }`}>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 py-0.5 rounded bg-gray-200 dark:bg-gray-600 font-mono text-[10px]">←→</kbd>
                    navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 py-0.5 rounded bg-gray-200 dark:bg-gray-600 font-mono text-[10px]">↵</kbd>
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

