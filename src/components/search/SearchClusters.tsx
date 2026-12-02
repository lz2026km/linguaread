import Button from '../ui/Button';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, BookOpen, FileText, GraduationCap, HelpCircle } from 'lucide-react';
import { useApp } from '../../context/useApp';

interface Cluster {
  category: string;
  label: string;
  labelZh: string;
  count: number;
  items: Array<{ entry: { id: string; title: string; titleZh: string }; score: number }>;
}

interface SearchClustersProps {
  clusters: Cluster[];
  onItemSelect: (entryId: string) => void;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  article: <BookOpen className="w-4 h-4" />,
  grammar: <FileText className="w-4 h-4" />,
  course: <GraduationCap className="w-4 h-4" />,
  quiz: <HelpCircle className="w-4 h-4" />,
  vocabulary: <BookOpen className="w-4 h-4" />,
  default: <FileText className="w-4 h-4" />,
};

const CATEGORY_COLORS: Record<string, { light: string; dark: string }> = {
  article: { light: 'bg-indigo-100 text-indigo-700', dark: 'bg-indigo-900/30 text-indigo-400' },
  grammar: { light: 'bg-green-100 text-green-700', dark: 'bg-green-900/30 text-green-400' },
  course: { light: 'bg-violet-100 text-violet-700', dark: 'bg-violet-900/30 text-violet-400' },
  quiz: { light: 'bg-orange-100 text-orange-700', dark: 'bg-orange-900/30 text-orange-400' },
  vocabulary: { light: 'bg-pink-100 text-pink-700', dark: 'bg-pink-900/30 text-pink-400' },
  default: { light: 'bg-gray-100 text-gray-700', dark: 'bg-gray-700 text-gray-600 dark:text-gray-300' },
};

const SearchClusters: React.FC<SearchClustersProps> = ({ clusters, onItemSelect }) => {
  const { darkMode } = useApp();
  const [expandedClusters, setExpandedClusters] = useState<Set<string>>(new Set());

  const toggleCluster = (category: string) => {
    setExpandedClusters(prev => {
      const next = new Set(prev);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      return next;
    });
  };

  if (!clusters.length) return null;

  return (
    <div className="space-y-3">
      <h3 className={`text-sm font-semibold ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>
        Result Categories
      </h3>

      {clusters.map((cluster) => {
        const isExpanded = expandedClusters.has(cluster.category);
        const colors = CATEGORY_COLORS[cluster.category] || CATEGORY_COLORS.default;
        const icon = CATEGORY_ICONS[cluster.category] || CATEGORY_ICONS.default;

        return (
          <motion.div
            key={cluster.category}
            layout
            className={`rounded-xl overflow-hidden border ${
              darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}
          >
            <Button variant="ghost" size="sm"
              onClick={() => toggleCluster(cluster.category)}
              className={`w-full flex items-center justify-between p-3 ${
                darkMode ? 'hover:bg-gray-750' : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${darkMode ? colors.dark : colors.light}`}>
                  {icon}
                </div>
                <div className="text-left">
                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                    {cluster.labelZh}
                  </span>
                  <span className={`ml-2 text-xs ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
                    {cluster.label}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  darkMode ? 'bg-gray-700 text-gray-600 dark:text-gray-300' : 'bg-gray-100 text-gray-500'
                }`}>
                  {cluster.count}
                </span>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                )}
              </div>
            </Button>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className={`border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                    {cluster.items.map((item, idx) => (
                      <Button variant="ghost" size="sm"
                        key={`${item.entry.id}-${idx}`}
                        onClick={() => onItemSelect(item.entry.id)}
                        className={`w-full text-left px-4 py-2.5 flex items-center justify-between ${
                          darkMode ? 'hover:bg-gray-750' : 'hover:bg-gray-50'
                        } ${idx < cluster.items.length - 1 ? `border-b ${darkMode ? 'border-gray-700/50' : 'border-gray-50'}` : ''}`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className={`text-sm truncate ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                            {item.entry.titleZh || item.entry.title}
                          </p>
                          {item.entry.titleZh && (
                            <p className={`text-xs truncate ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
                              {item.entry.title}
                            </p>
                          )}
                        </div>
                        <span className={`text-xs ml-2 ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>
                          {(item.score * 100).toFixed(0)}%
                        </span>
                      </Button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
};

export default SearchClusters;

