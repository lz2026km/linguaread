import React, { useState, useMemo, useCallback, useEffect, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Trash2,
  BookOpen,
  Clock,
  Download,
  Repeat2,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { downloadFile } from '../../services/annotations';
import { getTodayDeck } from '../../services/srs/scheduler';
import Button from '../ui/Button';

export interface WordLookupItem {
  id: string;
  word: string;
  phonetic?: string;
  meaning: string;
  partOfSpeech?: string;
  timestamp: string;
}

interface WordLookupHistoryProps {
  history: WordLookupItem[];
  onSelectWord?: (word: string) => void;
  onClearHistory?: () => void;
}

export default function WordLookupHistory({
  history,
  onSelectWord,
  onClearHistory,
}: WordLookupHistoryProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  // Unique per instance so multiple histories can coexist without duplicate ids.
  const clearTitleId = useId();
  const [searchQuery, setSearchQuery] = useState('');
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const dueCards = useMemo(() => (showReview ? getTodayDeck(20) : []), [showReview]);

  const filteredHistory = useMemo(() => {
    if (!searchQuery) return history;
    const query = searchQuery.toLowerCase();
    return history.filter(
      (h) =>
        h.word.toLowerCase().includes(query) ||
        h.meaning.toLowerCase().includes(query)
    );
  }, [history, searchQuery]);

  const groupedHistory = useMemo(() => {
    const groups: Record<string, WordLookupItem[]> = {};
    for (const item of filteredHistory) {
      const date = new Date(item.timestamp).toLocaleDateString();
      if (!groups[date]) groups[date] = [];
      groups[date].push(item);
    }
    return groups;
  }, [filteredHistory]);

  const handleClear = useCallback(() => {
    onClearHistory?.();
    setShowClearConfirm(false);
  }, [onClearHistory]);

  useEffect(() => {
    if (!showClearConfirm) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowClearConfirm(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showClearConfirm]);

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="flex flex-col h-full" role="dialog" aria-modal="false" aria-label="查词历史与复习队列">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-500" />
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
            查词历史
          </h2>
          <span className="px-1.5 py-0.5 text-2xs font-medium bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 rounded-full">
            {history.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost"
            onClick={() => setShowReview((prev) => !prev)}
            className="flex items-center gap-1 rounded-lg px-1.5 py-1 text-2xs font-medium text-indigo-500 hover:bg-indigo-50 dark:hover:bg-gray-700"
            title="查看今日复习队列"
            aria-label="查看今日复习队列"
          >
            <Repeat2 className="h-3.5 w-3.5" /> 复习
          </Button>
          {history.length > 0 && (
            <Button variant="ghost"
              onClick={() => downloadFile(JSON.stringify(history, null, 2), 'linguaread-lookup-history.json', 'application/json')}
              className="p-1.5 text-text-muted hover:text-indigo-500 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              title="导出查词历史"
              aria-label="导出查词历史"
            >
              <Download className="w-3.5 h-3.5" />
            </Button>
          )}
          {history.length > 0 && (
            <Button variant="ghost"
              onClick={() => setShowClearConfirm(true)}
              className="p-1.5 text-text-muted hover:text-red-500 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="清空查词历史"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          )}
        </div>
      </div>

      {/* Search */}
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700/50">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted" />
          <input
            type="text"
            placeholder="搜索单词..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="搜索查词历史"
            className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 dark:text-white placeholder-text-muted"
          />
        </div>
      </div>

      {/* FSRS 今日复习队列 */}
      {showReview && (
        <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-700/50">
          <p className="mb-2 text-2xs font-medium uppercase tracking-wider text-text-muted">
            今日待复习（{dueCards.length}）
          </p>
          {dueCards.length === 0 ? (
            <p className="text-xs text-text-muted">今日暂无到期卡片</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {dueCards.map((card) => (
                <Button variant="ghost"
                  key={card.id}
                  onClick={() => onSelectWord?.(card.word)}
                  className="rounded-full bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300"
                >
                  {card.word}
                </Button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* History List */}
      <div className="flex-1 overflow-y-auto">
        {filteredHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-text-muted">
            <BookOpen className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-sm">暂无查词记录</p>
          </div>
        ) : (
          <div className="p-2 space-y-4">
            {Object.entries(groupedHistory).map(([date, items]) => (
              <div key={date}>
                <div className="flex items-center gap-2 px-2 mb-2">
                  <Clock className="w-3 h-3 text-text-muted" />
                  <span className="text-2xs font-medium text-text-muted uppercase tracking-wider">
                    {date}
                  </span>
                </div>
                <div className="space-y-1">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.button
                        key={item.id}
                        layout={!prefersReducedMotion}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                        onClick={() => onSelectWord?.(item.word)}
                        className="w-full flex items-start gap-3 p-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors text-left"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-gray-900 dark:text-white">
                              {item.word}
                            </span>
                            {item.phonetic && (
                              <span className="text-2xs text-text-muted">
                                {item.phonetic}
                              </span>
                            )}
                            {item.partOfSpeech && (
                              <span className="px-1.5 py-0.5 text-[9px] font-medium bg-gray-100 dark:bg-gray-700 text-text-muted rounded">
                                {item.partOfSpeech}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-text-muted mt-0.5 line-clamp-2">
                            {item.meaning}
                          </p>
                        </div>
                        <span className="text-2xs text-text-muted shrink-0">
                          {formatTime(item.timestamp)}
                        </span>
                      </motion.button>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Clear Confirm */}
      <AnimatePresence>
        {showClearConfirm && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setShowClearConfirm(false)}
            />
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby={clearTitleId}
              className="relative z-10 w-full max-w-sm bg-white dark:bg-gray-800 rounded-card p-6 shadow-xl"
            >
              <h3 id={clearTitleId} className="text-lg font-semibold text-gray-900 dark:text-white">
                清空查词历史？
              </h3>
              <p className="text-sm text-text-muted mt-2">
                此操作将永久删除全部查词记录。
              </p>
              <div className="flex gap-3 mt-6">
                <Button variant="ghost"
                  onClick={() => setShowClearConfirm(false)}
                  className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-600 dark:text-text-muted bg-gray-100 dark:bg-gray-700 rounded-control hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  取消
                </Button>
                <Button variant="danger"
                  onClick={handleClear}
                  className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-control transition-colors"
                >
                  清空
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
