import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, RotateCcw, GripVertical } from 'lucide-react';
import Button from '../ui/Button';
import { useTranslation } from 'react-i18next';


interface SortingCategory {
  id: string;
  name: string;
  nameZh: string;
  color: string;
}

interface SortingItem {
  id: string;
  word: string;
  wordZh: string;
  categoryId: string;
}

interface SortingExerciseProps {
  categories: SortingCategory[];
  items: SortingItem[];
  darkMode?: boolean;
  onComplete?: (score: number) => void;
}

const SortingExercise: React.FC<SortingExerciseProps> = ({
  categories,
  items,
  darkMode = false,
  onComplete,
}) => {
  const { t } = useTranslation();
  const [sortedItems, setSortedItems] = useState<Record<string, string[]>>(() => {
    const initial: Record<string, string[]> = {};
    categories.forEach(c => { initial[c.id] = []; });
    return initial;
  });
  const [draggedItem, setDraggedItem] = useState<SortingItem | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const completeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (completeTimerRef.current) clearTimeout(completeTimerRef.current);
  }, []);

  const unsortedItems = useMemo(() => {
    const sortedIds = Object.values(sortedItems).flat();
    return items.filter(item => !sortedIds.includes(item.id));
  }, [items, sortedItems]);

  const handleDragStart = (item: SortingItem) => {
    setDraggedItem(item);
  };

  const handleDrop = (categoryId: string) => {
    if (!draggedItem) return;
    setSortedItems(prev => ({
      ...prev,
      [categoryId]: [...prev[categoryId], draggedItem.id],
    }));
    setDraggedItem(null);

    const totalSorted = Object.values(sortedItems).flat().length + 1;
    if (totalSorted === items.length) {
      if (completeTimerRef.current) clearTimeout(completeTimerRef.current);
      completeTimerRef.current = setTimeout(() => {
        completeTimerRef.current = null;
        const correctCount = Object.entries(sortedItems).reduce((count, [catId, itemIds]) => {
          return count + itemIds.filter(id => {
            const item = items.find(i => i.id === id);
            return item?.categoryId === catId;
          }).length;
        }, 0);
        const score = Math.round((correctCount / items.length) * 100);
        setIsComplete(true);
        onComplete?.(score);
      }, 300);
    }
  };

  const handleItemClick = (item: SortingItem) => {
    setDraggedItem(draggedItem?.id === item.id ? null : item);
  };

  const handleReset = () => {
    setSortedItems(() => {
      const initial: Record<string, string[]> = {};
      categories.forEach(c => { initial[c.id] = []; });
      return initial;
    });
    setDraggedItem(null);
    setIsComplete(false);
  };

  const bgClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-text-muted' : 'text-text-muted';

  return (
    <div className={`${bgClass} rounded-control p-4 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
      <p className={`text-sm ${textSecondary} mb-3`}>{t('exercisePrompts.dragItems', 'Drag items to the correct category')}</p>

      {/* Unsorted items */}
      <div className="flex flex-wrap gap-2 mb-4 min-h-[40px]">
        {unsortedItems.map(item => (
          <div
            key={item.id}
            draggable
            onDragStart={() => handleDragStart(item)}
            onClick={() => handleItemClick(item)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm cursor-grab active:cursor-grabbing transition-all ${
              draggedItem?.id === item.id
                ? 'bg-indigo-500 text-white shadow-md scale-105'
                : `${darkMode ? 'bg-gray-700 text-text-muted hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`
            }`}
          >
            <GripVertical className="w-3 h-3 opacity-50" />
            {item.word}
          </div>
        ))}
        {unsortedItems.length === 0 && !isComplete && (
          <span className="text-xs text-text-muted">{t('exercisePrompts.allSorted', 'All items sorted!')}</span>
        )}
      </div>

      {/* Category drop zones */}
      <div className="grid grid-cols-2 gap-3">
        {categories.map(category => (
          <div
            key={category.id}
            onDragOver={e => e.preventDefault()}
            onDrop={() => handleDrop(category.id)}
            className={`p-3 rounded-control border-2 border-dashed min-h-[80px] transition-all ${
              draggedItem ? 'border-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/10' : 'border-gray-200 dark:border-gray-700'
            }`}
          >
            <div className={`text-xs font-semibold ${category.color} mb-2`}>{category.name}</div>
            <div className="flex flex-wrap gap-1">
              {(sortedItems[category.id] || []).map(itemId => {
                const item = items.find(i => i.id === itemId);
                if (!item) return null;
                const isCorrect = item.categoryId === category.id;
                return (
                  <span
                    key={itemId}
                    className={`px-2 py-0.5 text-xs rounded ${
                      isCorrect
                        ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                        : 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                    }`}
                  >
                    {item.word}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {isComplete && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-center"
        >
          <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
          <p className={`text-sm font-medium ${textPrimary}`}>{t('exercisePrompts.sortingComplete', 'Sorting complete!')}</p>
          <Button variant="ghost"
            onClick={handleReset}
            className="mt-2 flex items-center gap-1 mx-auto text-xs text-indigo-500"
          >
            <RotateCcw className="w-3 h-3" /> Try again
          </Button>
        </motion.div>
      )}
    </div>
  );
};

export default SortingExercise;
