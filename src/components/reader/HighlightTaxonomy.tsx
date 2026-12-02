import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { safeGet, safeSet } from '../../utils/storage';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import Button from '../ui/Button';


export interface Category {
  id: string;
  label: string;
  color: string;
  icon: string;
  isDefault?: boolean;
}

interface HighlightTaxonomyProps {
  onCategorySelect: (category: string) => void;
  selectedCategory?: string;
  /** 自定义基础分类（默认使用内置英文分类） */
  categories?: Category[];
}

const DEFAULT_CATEGORIES: Category[] = [
  { id: 'vocab', label: 'Vocab', color: 'var(--brand-indigo)', icon: '📖', isDefault: true },
  { id: 'grammar', label: 'Grammar', color: 'var(--chart-emerald)', icon: '✏️', isDefault: true },
  { id: 'quote', label: 'Quote', color: 'var(--brand-violet)', icon: '💬', isDefault: true },
  { id: 'question', label: 'Question', color: 'var(--color-warning)', icon: '❓', isDefault: true },
  { id: 'important', label: 'Important', color: 'var(--color-danger)', icon: '⭐', isDefault: true },
];

const COLOR_OPTIONS = [
  'var(--brand-indigo)', 'var(--chart-emerald)', 'var(--brand-violet)', 'var(--color-warning)', 'var(--color-danger)',
  'var(--chart-pink)', 'var(--chart-cyan)', 'var(--chart-lime)', 'var(--chart-orange)', 'var(--chart-indigo)',
];

const ICON_OPTIONS = ['📖', '✏️', '💬', '❓', '⭐', '📝', '💡', '🎯', '📚', '🔑'];

const STORAGE_KEY = 'linguaread-highlight-categories';

export const HighlightTaxonomy: React.FC<HighlightTaxonomyProps> = ({
  onCategorySelect,
  selectedCategory,
  categories: baseCategories = DEFAULT_CATEGORIES,
}) => {
  const { t } = useTranslation();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [categories, setCategories] = useState<Category[]>(baseCategories);
  const [isAdding, setIsAdding] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [newCategory, setNewCategory] = useState({ label: '', color: COLOR_OPTIONS[0], icon: ICON_OPTIONS[0] });

  const loadCategories = useCallback(() => {
    const parsed = safeGet<Category[]>(STORAGE_KEY, []);
    if (parsed && parsed.length > 0) {
      const merged = baseCategories.map((dc) => {
        const found = parsed.find((c: Category) => c.id === dc.id);
        return found ? { ...found, label: dc.label, color: dc.color, icon: dc.icon } : dc;
      });
      const custom = parsed.filter(
        (c: Category) => !baseCategories.some((dc) => dc.id === c.id)
      );
      setCategories([...merged, ...custom]);
    } else {
      setCategories(baseCategories);
    }
  }, [baseCategories]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    saveCategories(categories);
  }, [categories]);

  const saveCategories = (cats: Category[]) => {
    safeSet(STORAGE_KEY, cats);
  };

  const handleAddCategory = () => {
    if (!newCategory.label.trim()) return;

    const category: Category = {
      id: `custom-${Date.now()}`,
      label: newCategory.label.trim(),
      color: newCategory.color,
      icon: newCategory.icon,
    };

    setCategories((prev) => [...prev, category]);
    setNewCategory({ label: '', color: COLOR_OPTIONS[0], icon: ICON_OPTIONS[0] });
    setIsAdding(false);
  };

  const handleUpdateCategory = (category: Category) => {
    if (!editingCategory) return;
    
    setCategories((prev) =>
      prev.map((c) =>
        c.id === category.id
          ? { ...c, label: newCategory.label || c.label, color: newCategory.color, icon: newCategory.icon }
          : c
      )
    );
    setEditingCategory(null);
    setNewCategory({ label: '', color: COLOR_OPTIONS[0], icon: ICON_OPTIONS[0] });
  };

  const handleDeleteCategory = (categoryId: string) => {
    const category = categories.find((c) => c.id === categoryId);
    if (category?.isDefault) return;

    setCategories((prev) => prev.filter((c) => c.id !== categoryId));
    if (selectedCategory === category?.label) {
      onCategorySelect('');
    }
  };

  const startEditing = (category: Category) => {
    setEditingCategory(category);
    setNewCategory({
      label: category.label,
      color: category.color,
      icon: category.icon,
    });
    setIsAdding(true);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
          {t('reader.highlightCategories')}
        </h3>
        <Button variant="ghost"
          onClick={() => {
            setIsAdding(true);
            setEditingCategory(null);
            setNewCategory({ label: '', color: COLOR_OPTIONS[0], icon: ICON_OPTIONS[0] });
          }}
          className="p-1.5 rounded-lg text-gray-600 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          aria-label={t('reader.addCategory')}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </Button>
      </div>

      {/* Category List */}
      <div className="space-y-2">
        {categories.map((category) => (
          <motion.div
            key={category.id}
            layout={!prefersReducedMotion}
            initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          >
            <div
              className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                selectedCategory === category.label
                  ? 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-700'
                  : 'hover:bg-gray-50 dark:hover:bg-gray-800 border border-transparent'
              }`}
              onClick={() => onCategorySelect(category.label)}
            >
              <div
                className="w-4 h-4 rounded-full flex-shrink-0"
                style={{ backgroundColor: category.color }}
              />
              <span className="text-lg">{category.icon}</span>
              <span className="flex-1 text-sm font-medium text-gray-700 dark:text-text-muted">
                {category.label}
              </span>
              {!category.isDefault && (
                <div className="flex items-center gap-1">
                  <Button variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      startEditing(category);
                    }}
                    className="p-1 rounded text-text-muted hover:text-gray-600 dark:hover:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    aria-label={t('reader.editCategory')}
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </Button>
                  <Button variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteCategory(category.id);
                    }}
                    className="p-1 rounded text-text-muted hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    aria-label={t('reader.deleteCategory')}
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add/Edit Form */}
      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="overflow-hidden"
          >
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-text-muted mb-1">
                  {t('reader.categoryLabel')}
                </label>
                <input
                  type="text"
                  value={newCategory.label}
                  onChange={(e) => setNewCategory((prev) => ({ ...prev, label: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder={t('reader.enterCategoryName')}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-text-muted mb-2">
                  {t('reader.color')}
                </label>
                <div className="flex flex-wrap gap-2">
                  {COLOR_OPTIONS.map((color) => (
                    <Button variant="ghost"
                      key={color}
                      onClick={() => setNewCategory((prev) => ({ ...prev, color }))}
                      className={`w-6 h-6 rounded-full transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        newCategory.color === color ? 'ring-2 ring-offset-2 ring-indigo-500 scale-110' : 'hover:scale-110'
                      }`}
                      style={{ backgroundColor: color }}
                      aria-label={color}
                     />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-text-muted mb-2">
                  {t('reader.icon')}
                </label>
                <div className="flex flex-wrap gap-2">
                  {ICON_OPTIONS.map((icon) => (
                    <Button variant="ghost"
                      key={icon}
                      onClick={() => setNewCategory((prev) => ({ ...prev, icon }))}
                      className={`w-8 h-8 rounded-lg text-lg flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        newCategory.icon === icon
                          ? 'bg-indigo-100 dark:bg-indigo-900 ring-2 ring-indigo-500'
                          : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {icon}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="ghost"
                  onClick={editingCategory ? () => handleUpdateCategory(editingCategory) : handleAddCategory}
                  disabled={!newCategory.label.trim()}
                  className="flex-1 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                  {editingCategory ? t('reader.update') : t('reader.add')}
                </Button>
                <Button variant="ghost"
                  onClick={() => {
                    setIsAdding(false);
                    setEditingCategory(null);
                  }}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-text-muted rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-500"
                >
                  {t('reader.cancel')}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HighlightTaxonomy;