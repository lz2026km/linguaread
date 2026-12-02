import Button from '../ui/Button';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, X, Check } from 'lucide-react';
import type { Facet, FacetFilter } from '../../services/search/facetedSearch';

interface SearchFacetsPanelProps {
  facets: Facet[];
  onFacetChange: (filters: FacetFilter[]) => void;
  isZh?: boolean;
}

const SearchFacetsPanel: React.FC<SearchFacetsPanelProps> = ({
  facets,
  onFacetChange,
  isZh = false,
}) => {
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());
  const [localFacets, setLocalFacets] = useState<Facet[]>(facets);

  useMemo(() => {
    setLocalFacets(facets);
  }, [facets]);

  const toggleGroup = (field: string) => {
    setCollapsedGroups(prev => {
      const next = new Set(prev);
      if (next.has(field)) next.delete(field);
      else next.add(field);
      return next;
    });
  };

  const toggleValue = (field: string, value: string) => {
    const updated = localFacets.map(facet => {
      if (facet.field !== field) return facet;
      return {
        ...facet,
        values: facet.values.map(v =>
          v.value === value ? { ...v, selected: !v.selected } : v
        ),
      };
    });
    setLocalFacets(updated);

    const filters: FacetFilter[] = updated
      .filter(f => f.values.some(v => v.selected))
      .map(f => ({
        field: f.field,
        values: f.values.filter(v => v.selected).map(v => v.value),
      }));
    onFacetChange(filters);
  };

  const clearField = (field: string) => {
    const updated = localFacets.map(facet => {
      if (facet.field !== field) return facet;
      return {
        ...facet,
        values: facet.values.map(v => ({ ...v, selected: false })),
      };
    });
    setLocalFacets(updated);

    const filters: FacetFilter[] = updated
      .filter(f => f.values.some(v => v.selected))
      .map(f => ({
        field: f.field,
        values: f.values.filter(v => v.selected).map(v => v.value),
      }));
    onFacetChange(filters);
  };

  const clearAll = () => {
    const updated = localFacets.map(facet => ({
      ...facet,
      values: facet.values.map(v => ({ ...v, selected: false })),
    }));
    setLocalFacets(updated);
    onFacetChange([]);
  };

  const totalSelected = localFacets.reduce(
    (sum, f) => sum + f.values.filter(v => v.selected).length,
    0
  );

  if (localFacets.length === 0) {
    return (
      <div className="text-center py-6">
        <p className="text-sm text-gray-500 dark:text-gray-300">
          {isZh ? '暂无可用筛选项' : 'No facets available'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between px-1 mb-3">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {isZh ? '筛选' : 'Filters'}
        </h3>
        {totalSelected > 0 && (
          <Button variant="soft" size="sm"
            onClick={clearAll}
            className="flex items-center gap-1 text-xs text-indigo-500 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            <X className="h-3 w-3" />
            {isZh ? '清除全部' : 'Clear all'}
          </Button>
        )}
      </div>

      {totalSelected > 0 && (
        <div className="flex flex-wrap gap-1 px-1 mb-2">
          {localFacets.map(facet =>
            facet.values
              .filter(v => v.selected)
              .map(v => (
                <motion.button
                  key={`${facet.field}-${v.value}`}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  onClick={() => toggleValue(facet.field, v.value)}
                  className="flex items-center gap-1 px-2 py-0.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-xs hover:bg-indigo-100 dark:hover:bg-indigo-900/50"
                >
                  {isZh ? v.labelZh : v.label}
                  <X className="h-2.5 w-2.5" />
                </motion.button>
              ))
          )}
        </div>
      )}

      {localFacets.map(facet => {
        const isCollapsed = collapsedGroups.has(facet.field);
        const hasSelected = facet.values.some(v => v.selected);
        const selectedCount = facet.values.filter(v => v.selected).length;

        return (
          <div
            key={facet.field}
            className="border-b border-gray-100 dark:border-gray-700/50 last:border-0"
          >
            <div className="flex items-center justify-between px-1 py-2">
              <Button variant="ghost" size="sm"
                onClick={() => toggleGroup(facet.field)}
                className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100"
              >
                {isCollapsed ? (
                  <ChevronRight className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
                {isZh ? facet.labelZh : facet.label}
                {hasSelected && (
                  <span className="ml-1 px-1.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded text-[10px]">
                    {selectedCount}
                  </span>
                )}
              </Button>

              {hasSelected && (
                <Button variant="ghost" size="sm"
                  onClick={() => clearField(facet.field)}
                  className="text-[10px] text-gray-600 dark:text-gray-300 hover:text-gray-600 dark:hover:text-gray-600"
                >
                  {isZh ? '重置' : 'Reset'}
                </Button>
              )}
            </div>

            <AnimatePresence>
              {!isCollapsed && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="pb-2 pl-4 space-y-0.5">
                    {facet.values.map(value => (
                      <label
                        key={value.value}
                        className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer transition-colors group"
                      >
                        <div
                          className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                            value.selected
                              ? 'bg-indigo-500 border-indigo-500'
                              : 'border-gray-300 dark:border-gray-600 group-hover:border-indigo-400'
                          }`}
                        >
                          {value.selected && (
                            <Check className="h-3 w-3 text-white" />
                          )}
                        </div>
                        <input
                          type="checkbox"
                          checked={value.selected}
                          onChange={() => toggleValue(facet.field, value.value)}
                          className="sr-only"
                        />
                        <span className="flex-1 text-sm text-gray-600 dark:text-gray-300 truncate">
                          {isZh ? value.labelZh : value.label}
                        </span>
                        <span className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500 tabular-nums">
                          {value.count}
                        </span>
                      </label>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

export default SearchFacetsPanel;
