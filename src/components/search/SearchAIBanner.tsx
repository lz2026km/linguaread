import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, TrendingUp, Zap } from 'lucide-react';
import { useApp } from '../../context/useApp';

interface SearchAIBannerProps {
  query: string;
  suggestions: string[];
  intent: string;
  onSuggestionClick: (suggestion: string) => void;
}

const SearchAIBanner: React.FC<SearchAIBannerProps> = ({
  query,
  suggestions,
  intent,
  onSuggestionClick,
}) => {
  const { darkMode } = useApp();
  const [visible, setVisible] = useState(false);
  const [displayedSuggestions, setDisplayedSuggestions] = useState<string[]>([]);

  useEffect(() => {
    if (suggestions.length > 0 && query.trim()) {
      setVisible(true);
      setDisplayedSuggestions(suggestions.slice(0, 4));
    } else {
      setVisible(false);
    }
  }, [suggestions, query]);

  const intentLabel = useMemo(() => {
    switch (intent) {
      case 'informational': return { text: 'Information', zh: '信息查询', color: 'text-indigo-600' };
      case 'navigational': return { text: 'Navigation', zh: '导航', color: 'text-green-600' };
      case 'transactional': return { text: 'Action', zh: '操作', color: 'text-violet-600' };
      case 'educational': return { text: 'Learning', zh: '学习', color: 'text-orange-600' };
      default: return { text: 'Search', zh: '搜索', color: 'text-gray-600' };
    }
  }, [intent]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10, height: 0 }}
        animate={{ opacity: 1, y: 0, height: 'auto' }}
        exit={{ opacity: 0, y: -10, height: 0 }}
        className={`mb-4 rounded-xl overflow-hidden ${
          darkMode ? 'bg-gray-800/80 border-gray-700' : 'bg-white/80 border-gray-200'
        } border backdrop-blur-sm`}
      >
        <div className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className={`p-1.5 rounded-lg ${darkMode ? 'bg-indigo-900/50' : 'bg-indigo-50'}`}>
              <Sparkles className={`w-4 h-4 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
            </div>
            <span className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              AI Search
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${darkMode ? 'bg-gray-700 text-gray-600 dark:text-gray-300' : 'bg-gray-100 text-gray-500'}`}>
              {intentLabel.zh}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {displayedSuggestions.map((suggestion, index) => (
              <motion.button
                key={suggestion}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onSuggestionClick(suggestion)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-all ${
                  darkMode
                    ? 'bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {index === 0 ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <Zap className="w-3 h-3" />
                )}
                {suggestion}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SearchAIBanner;

