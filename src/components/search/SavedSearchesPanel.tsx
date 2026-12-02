import Button from '../ui/Button';
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Trash2, Clock, ArrowRight } from 'lucide-react';
import {
  loadSavedSearches,
  saveSavedSearches,
  MAX_SAVED,
  type SavedSearch,
} from './savedSearchStorage';

interface SavedSearchesPanelProps {
  onSearchSelect: (query: string) => void;
  isZh?: boolean;
}

const SavedSearchesPanel: React.FC<SavedSearchesPanelProps> = ({
  onSearchSelect,
  isZh = false,
}) => {
  const [searches, setSearches] = useState<SavedSearch[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  useEffect(() => {
    setSearches(loadSavedSearches());
  }, []);

  const handleDelete = useCallback((id: string) => {
    const updated = searches.filter(s => s.id !== id);
    setSearches(updated);
    saveSavedSearches(updated);
  }, [searches]);

  const handleRename = useCallback((id: string) => {
    if (!editName.trim()) return;
    const updated = searches.map(s =>
      s.id === id ? { ...s, name: editName.trim() } : s
    );
    setSearches(updated);
    saveSavedSearches(updated);
    setEditingId(null);
    setEditName('');
  }, [searches, editName]);

  const handleReExecute = useCallback((search: SavedSearch) => {
    const updated = searches.map(s =>
      s.id === search.id ? { ...s, lastUsed: new Date().toISOString() } : s
    );
    setSearches(updated);
    saveSavedSearches(updated);
    onSearchSelect(search.query);
  }, [searches, onSearchSelect]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return isZh ? '刚刚' : 'Just now';
    if (diffMins < 60) return isZh ? `${diffMins}分钟前` : `${diffMins}m ago`;
    if (diffHours < 24) return isZh ? `${diffHours}小时前` : `${diffHours}h ago`;
    if (diffDays < 7) return isZh ? `${diffDays}天前` : `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (searches.length === 0) {
    return (
      <div className="text-center py-8 px-4">
        <Clock className="h-10 w-10 mx-auto mb-3 text-gray-600 dark:text-gray-300 dark:text-gray-600" />
        <p className="text-sm text-gray-500 dark:text-gray-300">
          {isZh ? '暂无保存的搜索' : 'No saved searches yet'}
        </p>
        <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500 mt-1">
          {isZh ? '保存常用搜索以便快速访问' : 'Save frequent searches for quick access'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-1 mb-3">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {isZh ? '保存的搜索' : 'Saved Searches'}
        </h3>
        <span className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">
          {searches.length}/{MAX_SAVED}
        </span>
      </div>

      <AnimatePresence mode="popLayout">
        {searches.map((search) => (
          <motion.div
            key={search.id}
            layout
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="group bg-gray-50 dark:bg-gray-800/50 rounded-lg p-3 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors"
          >
            {editingId === search.id ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleRename(search.id);
                    if (e.key === 'Escape') setEditingId(null);
                  }}
                  className="flex-1 text-sm px-2 py-1 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  autoFocus
                />
                <Button variant="soft" size="sm"
                  onClick={() => handleRename(search.id)}
                  className="text-xs text-indigo-500 hover:text-indigo-700"
                >
                  {isZh ? '保存' : 'Save'}
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-1">
                  <Search className="h-3 w-3 text-gray-600 dark:text-gray-300 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                    {search.name}
                  </span>
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-300 truncate ml-5 mb-2">
                  "{search.query}"
                </p>

                <div className="flex items-center justify-between ml-5">
                  <span className="text-[10px] text-gray-600 dark:text-gray-300 dark:text-gray-500">
                    {formatDate(search.createdAt)}
                  </span>

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="sm"
                      onClick={() => {
                        setEditingId(search.id);
                        setEditName(search.name);
                      }}
                      className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-gray-600 dark:text-gray-300 hover:text-gray-600 dark:hover:text-gray-600"
                      title={isZh ? '重命名' : 'Rename'}
                    >
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </Button>
                    <Button variant="ghost" size="sm"
                      onClick={() => handleDelete(search.id)}
                      className="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded text-gray-600 dark:text-gray-300 hover:text-red-500"
                      title={isZh ? '删除' : 'Delete'}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                    <Button variant="soft" size="sm"
                      onClick={() => handleReExecute(search)}
                      className="p-1 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 rounded text-gray-600 dark:text-gray-300 hover:text-indigo-500"
                      title={isZh ? '重新搜索' : 'Re-search'}
                    >
                      <ArrowRight className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default SavedSearchesPanel;
