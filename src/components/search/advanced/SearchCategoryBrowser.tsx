import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface Category {
  id: string;
  name: string;
  nameZh: string;
  count: number;
  icon: string;
  subcategories?: Category[];
}

const CATEGORIES: Category[] = [
  { id: 'vocabulary', name: 'Vocabulary', nameZh: '词汇', count: 3000, icon: '📚', subcategories: [
    { id: 'sat', name: 'SAT Essential', nameZh: 'SAT核心词汇', count: 200, icon: '📝' },
    { id: 'gre', name: 'GRE Essential', nameZh: 'GRE核心词汇', count: 200, icon: '🎓' },
    { id: 'medical', name: 'Medical Advanced', nameZh: '医学高级词汇', count: 100, icon: '🏥' },
    { id: 'legal', name: 'Legal Advanced', nameZh: '法律高级词汇', count: 100, icon: '⚖️' },
  ]},
  { id: 'idioms', name: 'Idioms', nameZh: '习语', count: 600, icon: '💬', subcategories: [
    { id: 'everyday', name: 'Everyday Idioms', nameZh: '日常习语', count: 100, icon: '🗣️' },
    { id: 'academic', name: 'Academic Idioms', nameZh: '学术习语', count: 80, icon: '📖' },
  ]},
  { id: 'grammar', name: 'Grammar', nameZh: '语法', count: 200, icon: '📐', subcategories: [
    { id: 'contrastive', name: 'Contrastive Grammar', nameZh: '对比语法', count: 30, icon: '🔍' },
    { id: 'academic-writing', name: 'Academic Grammar', nameZh: '学术语法', count: 20, icon: '✍️' },
  ]},
  { id: 'collocations', name: 'Collocations', nameZh: '搭配', count: 1900, icon: '🔗' },
  { id: 'listening', name: 'Listening', nameZh: '听力', count: 130, icon: '🎧', subcategories: [
    { id: 'beginner', name: 'Beginner', nameZh: '初级', count: 30, icon: '🌱' },
    { id: 'intermediate', name: 'Intermediate', nameZh: '中级', count: 30, icon: '🌿' },
    { id: 'advanced', name: 'Advanced', nameZh: '高级', count: 20, icon: '🌳' },
    { id: 'ia30', name: 'Intermediate-Advanced', nameZh: '中高级', count: 30, icon: '🏔️' },
  ]},
];

interface SearchCategoryBrowserProps {
  onCategorySelect?: (categoryId: string) => void;
}

export const SearchCategoryBrowser: React.FC<SearchCategoryBrowserProps> = ({ onCategorySelect }) => {
  const { t } = useTranslation();
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(prev => prev === categoryId ? null : categoryId);
  };

  const handleCategoryClick = (categoryId: string) => {
    onCategorySelect?.(categoryId);
  };

  return (
    <div className="category-browser">
      <h3 className="browser-title">{t('searchAdvanced.categoryBrowser.title', 'Browse by Category')}</h3>
      <div className="category-list">
        {CATEGORIES.map(category => (
          <div key={category.id} className="category-group">
            <div
              className={`category-item ${expandedCategory === category.id ? 'expanded' : ''}`}
              onClick={() => toggleCategory(category.id)}
              role="button"
              tabIndex={0}
            >
              <span className="category-icon">{category.icon}</span>
              <div className="category-info">
                <span className="category-name">{category.name}</span>
                <span className="category-name-zh">{category.nameZh}</span>
              </div>
              <span className="category-count">{category.count}</span>
              {category.subcategories && (
                <span className="expand-arrow">{expandedCategory === category.id ? '▼' : '▶'}</span>
              )}
            </div>

            {expandedCategory === category.id && category.subcategories && (
              <div className="subcategory-list">
                {category.subcategories.map(sub => (
                  <div
                    key={sub.id}
                    className="subcategory-item"
                    onClick={() => handleCategoryClick(sub.id)}
                    role="button"
                    tabIndex={0}
                  >
                    <span className="subcategory-icon">{sub.icon}</span>
                    <div className="subcategory-info">
                      <span className="subcategory-name">{sub.name}</span>
                      <span className="subcategory-name-zh">{sub.nameZh}</span>
                    </div>
                    <span className="subcategory-count">{sub.count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
