import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Clock, TrendingUp, ArrowRight, BookOpen, GraduationCap, Hash } from 'lucide-react';
import { useApp } from '../context/useApp';
import { safeGet } from '../utils/storage';
import {

  getRealtimeSuggestions,
  recordSuggestionClick,
  type RealtimeSuggestion,
  type SuggestionType,
} from '../services/search/advanced/realtimeSuggestions';
import Button from './ui/Button';

// PERF: this component deliberately does NOT import `services/search/corpus`
// (or call `buildCorpusAsync`). It uses the standalone realtime suggestion
// engine only, so typing in the header never downloads the ~30MB content
// corpus. Corpus-backed async search lives in CommandPalette/SearchModal.

interface HeaderSearchSuggestionsProps {
  query: string;
  visible: boolean;
  onSelect: (value: string) => void;
  onClose: () => void;
}

interface SuggestionItem {
  id: string;
  text: string;
  type: 'recent' | 'trending' | 'page' | 'realtime';
  icon: React.FC<{ className?: string }>;
  action: () => void;
}

function realtimeIcon(type: SuggestionType): React.FC<{ className?: string }> {
  switch (type) {
    case 'trending':
      return TrendingUp;
    case 'history':
      return Clock;
    case 'related':
    case 'semantic':
    case 'multimodal':
      return ArrowRight;
    default:
      return Search;
  }
}

const TRENDING = {
  zh: ['现在完成时', '英语语法入门', '每日一句', '中考阅读理解', '常用口语'],
  en: ['Present Perfect', 'Grammar Basics', 'Word of the Day', 'Reading Comprehension', 'Daily Idioms'],
};

const QUICK_PAGES_ZH = [
  { path: '/articles', label: '文章列表', icon: BookOpen },
  { path: '/grammar', label: '语法学习', icon: GraduationCap },
  { path: '/quiz', label: '词汇测验', icon: Hash },
  { path: '/courses', label: '课程中心', icon: BookOpen },
  { path: '/vocabulary', label: '词汇', icon: BookOpen },
  { path: '/review', label: '复习中心', icon: BookOpen },
];

const QUICK_PAGES_EN = [
  { path: '/articles', label: 'Articles', icon: BookOpen },
  { path: '/grammar', label: 'Grammar', icon: GraduationCap },
  { path: '/quiz', label: 'Quiz', icon: Hash },
  { path: '/courses', label: 'Courses', icon: BookOpen },
  { path: '/vocabulary', label: 'Vocabulary', icon: BookOpen },
  { path: '/review', label: 'Review', icon: BookOpen },
];

const HeaderSearchSuggestions: React.FC<HeaderSearchSuggestionsProps> = ({
  query,
  visible,
  onSelect,
  onClose,
}) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { darkMode } = useApp();
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [realtimeItems, setRealtimeItems] = useState<RealtimeSuggestion[]>([]);
  const [selectedIdx, setSelectedIdx] = useState(-1);
  const listRef = useRef<HTMLDivElement>(null);

  const isZh = (i18n.language || 'zh-CN').startsWith('zh');
  const trending = isZh ? TRENDING.zh : TRENDING.en;
  const quickPages = isZh ? QUICK_PAGES_ZH : QUICK_PAGES_EN;

  useEffect(() => {
    setRecentSearches(safeGet<string[]>('linguaread_recent_searches', []));
  }, []);

  // 实时建议：输入时请求 realtimeSuggestions 服务，失败或为空时回退到原有行为
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setRealtimeItems([]);
      return;
    }
    let cancelled = false;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      getRealtimeSuggestions({ query: trimmed, maxResults: 6, signal: controller.signal })
        .then(response => {
          if (!cancelled) setRealtimeItems(response.suggestions);
        })
        .catch(() => {
          if (!cancelled) setRealtimeItems([]);
        });
    }, 200);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  useEffect(() => { setSelectedIdx(-1); }, [query]);

  const suggestions: SuggestionItem[] = useMemo(() => {
    const items: SuggestionItem[] = [];

    if (query.trim()) {
      const q = query.toLowerCase();
      const matchedPages = quickPages.filter(p =>
        p.label.toLowerCase().includes(q) || p.path.includes(q)
      ).slice(0, 3);
      for (const p of matchedPages) {
        items.push({
          id: `page-${p.path}`,
          text: p.label,
          type: 'page',
          icon: p.icon,
          action: () => { onSelect(query); navigate(p.path); onClose(); },
        });
      }

      for (const suggestion of realtimeItems) {
        const label = isZh ? (suggestion.textZh || suggestion.text) : suggestion.text;
        if (!label) continue;
        items.push({
          id: `realtime-${suggestion.id}`,
          text: label,
          type: 'realtime',
          icon: realtimeIcon(suggestion.type),
          action: () => { recordSuggestionClick(suggestion); onSelect(label); onClose(); },
        });
      }
    } else {
      for (const term of recentSearches.slice(0, 3)) {
        items.push({
          id: `recent-${term}`,
          text: term,
          type: 'recent',
          icon: Clock,
          action: () => { onSelect(term); onClose(); },
        });
      }
      for (const term of trending.slice(0, 3)) {
        items.push({
          id: `trending-${term}`,
          text: term,
          type: 'trending',
          icon: TrendingUp,
          action: () => { onSelect(term); onClose(); },
        });
      }
    }

    return items;
  }, [query, recentSearches, trending, quickPages, realtimeItems, isZh, onSelect, navigate, onClose]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx(prev => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx(prev => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === 'Enter' && selectedIdx >= 0) {
      e.preventDefault();
      suggestions[selectedIdx]?.action();
    } else if (e.key === 'Escape') {
      onClose();
    }
  }, [suggestions, selectedIdx, onClose]);

  if (!visible || suggestions.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.12 }}
        className={`absolute top-full left-0 right-0 mt-1 rounded-control shadow-xl border overflow-hidden z-50 ${
          darkMode
            ? 'bg-gray-800 border-gray-700 shadow-black/40'
            : 'bg-white border-gray-200 shadow-gray-200/60'
        }`}
        onKeyDown={handleKeyDown}
      >
        <div ref={listRef} className="max-h-72 overflow-y-auto py-1">
          {query.trim() ? (
            <div>
              {suggestions.some(s => s.type === 'page') && (
                <>
                  <div className={`px-3 py-1.5 text-2xs font-semibold uppercase tracking-wider ${
                    darkMode ? 'text-text-muted' : 'text-text-muted'
                  }`}>
                    {t('commandPalette.pages')}
                  </div>
                  {suggestions.filter(s => s.type === 'page').map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <Button variant="ghost"
                        key={item.id}
                        onClick={item.action}
                        className={`w-full flex items-center gap-3 px-3 py-2 text-sm transition-colors ${
                          idx === selectedIdx
                            ? darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'
                            : darkMode ? 'text-text-muted hover:bg-gray-700/50' : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <Icon className="w-4 h-4 opacity-50" />
                        <span className="flex-1 text-left">{item.text}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-30" />
                      </Button>
                    );
                  })}
                </>
              )}

              {suggestions.some(s => s.type === 'realtime') && (
                <>
                  <div className={`px-3 py-1.5 text-2xs font-semibold uppercase tracking-wider ${
                    darkMode ? 'text-text-muted' : 'text-text-muted'
                  }`}>
                    {isZh ? '实时建议' : 'Live Suggestions'}
                  </div>
                  {suggestions.filter(s => s.type === 'realtime').map((item, idx) => {
                    const Icon = item.icon;
                    const offset = suggestions.filter(s => s.type === 'page').length;
                    return (
                      <Button variant="ghost"
                        key={item.id}
                        onClick={item.action}
                        className={`w-full flex items-center gap-3 px-3 py-2 text-sm transition-colors ${
                          idx + offset === selectedIdx
                            ? darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'
                            : darkMode ? 'text-text-muted hover:bg-gray-700/50' : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <Icon className="w-4 h-4 opacity-50" />
                        <span className="flex-1 text-left">{item.text}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-30" />
                      </Button>
                    );
                  })}
                </>
              )}
            </div>
          ) : (
            <>
              {recentSearches.length > 0 && (
                <div>
                  <div className={`px-3 py-1.5 text-2xs font-semibold uppercase tracking-wider ${
                    darkMode ? 'text-text-muted' : 'text-text-muted'
                  }`}>
                    {t('search.recent')}
                  </div>
                  {suggestions.filter(s => s.type === 'recent').map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <Button variant="ghost"
                        key={item.id}
                        onClick={item.action}
                        className={`w-full flex items-center gap-3 px-3 py-2 text-sm transition-colors ${
                          idx === selectedIdx
                            ? darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'
                            : darkMode ? 'text-text-muted hover:bg-gray-700/50' : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <Icon className="w-4 h-4 opacity-50" />
                        <span className="flex-1 text-left">{item.text}</span>
                      </Button>
                    );
                  })}
                </div>
              )}

              <div>
                <div className={`px-3 py-1.5 text-2xs font-semibold uppercase tracking-wider ${
                  darkMode ? 'text-text-muted' : 'text-text-muted'
                }`}>
                  {t('search.trending')}
                </div>
                {suggestions.filter(s => s.type === 'trending').map((item, idx) => {
                  const Icon = item.icon;
                  const offset = recentSearches.slice(0, 3).length;
                  return (
                    <Button variant="ghost"
                      key={item.id}
                      onClick={item.action}
                      className={`w-full flex items-center gap-3 px-3 py-2 text-sm transition-colors ${
                        idx + offset === selectedIdx
                          ? darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'
                          : darkMode ? 'text-text-muted hover:bg-gray-700/50' : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-4 h-4 opacity-50" />
                      <span className="flex-1 text-left">{item.text}</span>
                    </Button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default HeaderSearchSuggestions;
