import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Trash2,
  BookOpen,
  Clock,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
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
  const [searchQuery, setSearchQuery] = useState('');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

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

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-500" />
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
            查词历史
          </h2>
          <span className="px-1.5 py-0.5 text-[10px] font-medium bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 rounded-full">
            {history.length}
          </span>
        </div>
        {history.length > 0 && (
          <button
            onClick={() => setShowClearConfirm(true)}
            className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Search */}
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700/50">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索单词..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 dark:text-white placeholder-gray-400"
          />
        </div>
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto">
        {filteredHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-gray-400">
            <BookOpen className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-sm">暂无查词记录</p>
          </div>
        ) : (
          <div className="p-2 space-y-4">
            {Object.entries(groupedHistory).map(([date, items]) => (
              <div key={date}>
                <div className="flex items-center gap-2 px-2 mb-2">
                  <Clock className="w-3 h-3 text-gray-400" />
                  <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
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
                              <span className="text-[11px] text-gray-400 dark:text-gray-500">
                                {item.phonetic}
                              </span>
                            )}
                            {item.partOfSpeech && (
                              <span className="px-1.5 py-0.5 text-[9px] font-medium bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded">
                                {item.partOfSpeech}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">
                            {item.meaning}
                          </p>
                        </div>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 shrink-0">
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
              className="relative z-10 w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                清空查词历史？
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                此操作将永久删除全部查词记录。
              </p>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleClear}
                  className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-xl transition-colors"
                >
                  清空
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
