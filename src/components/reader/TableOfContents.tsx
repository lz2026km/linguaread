import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import Button from '../ui/Button';


export interface TOCItem {
  id: string;
  label: string;
  level: number;
}

interface TableOfContentsProps {
  items: TOCItem[];
  activeId?: string;
  onItemClick?: (id: string) => void;
  /** IDs of paragraphs that have been visited; rendered with a visited dot. */
  visitedIds?: string[];
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  items,
  activeId,
  onItemClick,
  visitedIds,
}) => {
  const visited = new Set(visitedIds ?? []);
  const { t } = useTranslation();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setIsCollapsed(true);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleItemClick = useCallback((id: string) => {
    onItemClick?.(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (isMobile) {
        setIsCollapsed(true);
      }
    } else if (isMobile) {
      setIsCollapsed(true);
    }
  }, [isMobile, onItemClick]);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="relative">
      {/* Toggle Button for Mobile */}
      <Button variant="ghost"
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 dark:text-text-muted hover:text-gray-900 dark:hover:text-gray-100 bg-white dark:bg-gray-800 rounded-lg shadow-e1 border border-gray-200 dark:border-gray-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 md:hidden"
        aria-expanded={!isCollapsed}
        aria-label={t('reader.toggleTableOfContents')}
      >
        <svg
          className={`w-4 h-4 transition-transform ${isCollapsed ? '' : 'rotate-90'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        {t('reader.tableOfContents')}
      </Button>

      {/* TOC Content */}
      <AnimatePresence>
        {!isCollapsed && (
          <motion.nav
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className={`${isMobile ? 'absolute top-full left-0 right-0 mt-2 z-20' : ''}`}
            aria-label={t('reader.tableOfContents')}
          >
            <div className="bg-white dark:bg-gray-800 rounded-control shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                  {t('reader.tableOfContents')}
                </h3>
                <Button variant="ghost"
                  onClick={() => setIsCollapsed(true)}
                  className="p-1 rounded text-text-muted hover:text-gray-600 dark:hover:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  aria-label={t('reader.closeTableOfContents')}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </Button>
              </div>

              {/* Items List */}
              <div className="max-h-96 overflow-y-auto py-2">
                {items.map((item) => (
                  <Button variant="ghost"
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`w-full text-left px-4 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset ${
                      activeId === item.id
                        ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 border-l-2 border-indigo-500'
                        : 'text-gray-700 dark:text-text-muted hover:bg-gray-50 dark:hover:bg-gray-750'
                    }`}
                    style={{ paddingLeft: `${(item.level - 1) * 16 + 16}px` }}
                  >
                    <span className={`${item.level === 1 ? 'font-semibold' : ''}`}>
                      {item.label}
                    </span>
                    {visited.has(item.id) && (
                      <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" title="已阅读" aria-label="已阅读" />
                    )}
                  </Button>
                ))}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TableOfContents;