import Button from '../ui/Button';
import React, { useState, useEffect } from 'react';
import { Clock, TrendingUp, Trash2, BarChart3 } from 'lucide-react';
import { useApp } from '../../context/useApp';
import { safeGet } from '../../utils/storage';
import { useTranslation } from 'react-i18next';

interface SearchHistoryEntry {
  query: string;
  timestamp: number;
  resultCount: number;
}

interface SearchHistoryVizProps {
  onSelect: (query: string) => void;
  onClear: () => void;
}

const SearchHistoryViz: React.FC<SearchHistoryVizProps> = ({ onSelect, onClear }) => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const [history, setHistory] = useState<SearchHistoryEntry[]>([]);
  const [showChart, setShowChart] = useState(false);

  useEffect(() => {
    const raw = safeGet<SearchHistoryEntry[]>('linguaread_search_history', []);
    if (raw.length > 0) setHistory(raw);
  }, []);

  const getDayOfWeek = (timestamp: number): string => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[new Date(timestamp).getDay()];
  };

  const getSearchFrequency = (): Record<string, number> => {
    const freq: Record<string, number> = {};
    for (const entry of history) {
      const day = getDayOfWeek(entry.timestamp);
      freq[day] = (freq[day] || 0) + 1;
    }
    return freq;
  };

  const getTopQueries = (): Array<{ query: string; count: number }> => {
    const counts: Record<string, number> = {};
    for (const entry of history) {
      counts[entry.query] = (counts[entry.query] || 0) + 1;
    }
    return Object.entries(counts)
      .map(([query, count]) => ({ query, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  };

  const formatTime = (timestamp: number): string => {
    const diff = Date.now() - timestamp;
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return `${Math.floor(diff / 86400000)}d ago`;
  };

  const frequency = getSearchFrequency();
  const maxFreq = Math.max(...Object.values(frequency), 1);
  const topQueries = getTopQueries();

  if (history.length === 0) return null;

  return (
    <div className={`rounded-xl border overflow-hidden ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Clock className={`w-4 h-4 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`} />
            <h3 className={`text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              Search History
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm"
              onClick={() => setShowChart(!showChart)}
              className={`p-1.5 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-gray-700 text-gray-600 dark:text-gray-300' : 'hover:bg-gray-100 text-gray-500'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm"
              onClick={onClear}
              aria-label={t('search.clearHistory')}
              className={`p-1.5 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-gray-700 text-gray-600 dark:text-gray-300' : 'hover:bg-gray-100 text-gray-500'
              }`}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {showChart && (
          <div className="mb-4">
            <div className="flex items-end gap-2 h-20">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => {
                const count = frequency[day] || 0;
                const height = maxFreq > 0 ? (count / maxFreq) * 100 : 0;
                return (
                  <div key={day} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className={`w-full rounded-t ${
                        darkMode ? 'bg-indigo-600' : 'bg-indigo-500'
                      } transition-all`}
                      style={{ height: `${Math.max(height, 4)}%` }}
                    />
                    <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>
                      {day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {topQueries.length > 0 && (
          <div className="mb-3">
            <div className="flex items-center gap-1 mb-2">
              <TrendingUp className={`w-3 h-3 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`} />
              <span className={`text-xs ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>{t('searchAdvanced.topSearches', 'Top Searches')}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {topQueries.map(({ query, count }) => (
                <Button variant="ghost" size="sm"
                  key={query}
                  onClick={() => onSelect(query)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs transition-colors ${
                    darkMode
                      ? 'bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {query}
                  <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>{count}</span>
                </Button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          {history.slice(0, 5).map((entry, index) => (
            <Button variant="ghost" size="sm"
              key={`${entry.query}-${index}`}
              onClick={() => onSelect(entry.query)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm ${
                darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
              }`}
            >
              <span className={`truncate ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>
                {entry.query}
              </span>
              <span className={`text-xs ml-2 flex-shrink-0 ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>
                {formatTime(entry.timestamp)}
              </span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchHistoryViz;

