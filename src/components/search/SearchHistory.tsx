import Button from '../ui/Button';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, TrendingUp, X, Search } from 'lucide-react';
import { getRecentSearches, clearRecentSearches } from '../../services/search';

interface SearchHistoryProps {
  onSearch: (query: string) => void;
}

const SearchHistory: React.FC<SearchHistoryProps> = ({ onSearch }) => {
  const { i18n } = useTranslation();
  const isZh = i18n.language.startsWith('zh');
  const recentSearches = getRecentSearches();

  const popularSearches = isZh
    ? ['现在完成时', '英语语法', '每日一词', '中考词汇', '常用习语', '被动语态']
    : ['Present Perfect', 'English Grammar', 'Word of the Day', 'Vocabulary', 'Common Idioms', 'Passive Voice'];

  const [localRecent, setLocalRecent] = React.useState(recentSearches);

  const handleClear = () => {
    clearRecentSearches();
    setLocalRecent([]);
  };

  return (
    <div className="space-y-6">
      {localRecent.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
              <Clock className="h-4 w-4" />
              {isZh ? '最近搜索' : 'Recent Searches'}
            </h3>
            <Button variant="ghost" size="sm"
              onClick={handleClear}
              className="text-xs text-gray-600 dark:text-gray-300 hover:text-red-500 transition-colors flex items-center gap-1"
            >
              <X className="h-3 w-3" />
              {isZh ? '清除全部' : 'Clear all'}
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {localRecent.map((query, index) => (
              <Button variant="ghost" size="sm"
                key={index}
                onClick={() => onSearch(query)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors group"
              >
                <Clock className="h-3 w-3 text-gray-600 dark:text-gray-300 group-hover:text-indigo-500" />
                <span>{query}</span>
                <Button variant="ghost" size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLocalRecent(prev => prev.filter((_, i) => i !== index));
                  }}
                  className="ml-1 opacity-0 group-hover:opacity-100 text-gray-600 dark:text-gray-300 hover:text-red-500 transition-opacity"
                >
                  <X className="h-3 w-3" />
                </Button>
              </Button>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          <TrendingUp className="h-4 w-4" />
          {isZh ? '热门搜索' : 'Popular Searches'}
        </h3>
        <div className="flex flex-wrap gap-2">
          {popularSearches.map((query, index) => (
            <Button variant="soft" size="sm"
              key={index}
              onClick={() => onSearch(query)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
            >
              <TrendingUp className="h-3 w-3" />
              <span>{query}</span>
            </Button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
        <Button variant="soft" size="sm"
          onClick={() => onSearch('')}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-500 transition-colors"
        >
          <Search className="h-4 w-4" />
          {isZh ? '开始新搜索' : 'Start a new search'}
        </Button>
      </div>
    </div>
  );
};

export default SearchHistory;
