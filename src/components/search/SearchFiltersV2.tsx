import Button from '../ui/Button';
import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { useApp } from '../../context/useApp';

interface FilterOption {
  value: string;
  label: string;
  labelZh: string;
  count?: number;
}

interface FilterGroup {
  id: string;
  label: string;
  labelZh: string;
  options: FilterOption[];
  multiSelect: boolean;
}

interface SearchFiltersV2Props {
  filters: FilterGroup[];
  activeFilters: Record<string, string[]>;
  onFilterChange: (filterId: string, values: string[]) => void;
  onClearAll: () => void;
}

const SearchFiltersV2: React.FC<SearchFiltersV2Props> = ({
  filters,
  activeFilters,
  onFilterChange,
  onClearAll,
}) => {
  const { darkMode } = useApp();
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  const activeCount = Object.values(activeFilters).reduce((sum, arr) => sum + arr.length, 0);

  const toggleOption = useCallback((filterId: string, value: string, multiSelect: boolean) => {
    const current = activeFilters[filterId] || [];
    let newValues: string[];

    if (multiSelect) {
      newValues = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
    } else {
      newValues = current.includes(value) ? [] : [value];
    }

    onFilterChange(filterId, newValues);
  }, [activeFilters, onFilterChange]);

  const toggleGroup = (groupId: string) => {
    setExpandedGroup(prev => prev === groupId ? null : groupId);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Button variant="soft" size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeCount > 0
              ? darkMode
                ? 'bg-indigo-900/30 text-indigo-400'
                : 'bg-indigo-50 text-indigo-600'
              : darkMode
                ? 'bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          {activeCount > 0 && (
            <span className={`px-1.5 py-0.5 rounded-full text-xs ${
              darkMode ? 'bg-indigo-800 text-indigo-300' : 'bg-indigo-100 text-indigo-600'
            }`}>
              {activeCount}
            </span>
          )}
          <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
        </Button>

        {activeCount > 0 && (
          <Button variant="ghost" size="sm"
            onClick={onClearAll}
            className={`text-xs ${darkMode ? 'text-gray-600 dark:text-gray-300 hover:text-gray-600' : 'text-gray-500 hover:text-gray-600'}`}
          >
            Clear all
          </Button>
        )}
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={`rounded-xl border overflow-hidden ${
              darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}
          >
            <div className="p-3 space-y-2">
              {filters.map((group) => {
                const isGroupExpanded = expandedGroup === group.id;
                const selectedCount = (activeFilters[group.id] || []).length;

                return (
                  <div key={group.id}>
                    <Button variant="ghost" size="sm"
                      onClick={() => toggleGroup(group.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm ${
                        darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                      }`}
                    >
                      <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                        {group.labelZh}
                      </span>
                      <div className="flex items-center gap-2">
                        {selectedCount > 0 && (
                          <span className={`text-xs px-1.5 py-0.5 rounded ${
                            darkMode ? 'bg-gray-600 text-gray-600 dark:text-gray-300' : 'bg-gray-100 text-gray-600'
                          }`}>
                            {selectedCount}
                          </span>
                        )}
                        <ChevronDown className={`w-4 h-4 text-gray-600 dark:text-gray-300 transition-transform ${
                          isGroupExpanded ? 'rotate-180' : ''
                        }`} />
                      </div>
                    </Button>

                    <AnimatePresence>
                      {isGroupExpanded && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: 'auto' }}
                          exit={{ height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-wrap gap-2 px-3 pb-2">
                            {group.options.map((option) => {
                              const isSelected = (activeFilters[group.id] || []).includes(option.value);
                              return (
                                <Button variant="outline" size="sm"
                                  key={option.value}
                                  onClick={() => toggleOption(group.id, option.value, group.multiSelect)}
                                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-all ${
                                    isSelected
                                      ? darkMode
                                        ? 'bg-indigo-900/50 text-indigo-300 border border-indigo-700'
                                        : 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                                      : darkMode
                                        ? 'bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-600 border border-transparent'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-transparent'
                                  }`}
                                >
                                  {option.labelZh}
                                  {option.count !== undefined && (
                                    <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>
                                      ({option.count})
                                    </span>
                                  )}
                                  {isSelected && <X className="w-3 h-3" />}
                                </Button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchFiltersV2;

