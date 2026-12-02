import { getSearchCategoryIcon as getIcon } from './categoryIcons';
import Button from '../ui/Button';
import React from 'react';
import { RotateCcw } from 'lucide-react';

interface SearchFiltersProps {
  selectedTypes: string[];
  onTypesChange: (types: string[]) => void;
  selectedLevels: string[];
  onLevelsChange: (levels: string[]) => void;
  sortBy: 'relevance' | 'date' | 'title';
  onSortChange: (sort: 'relevance' | 'date' | 'title') => void;
  onClear: () => void;
  isZh: boolean;
}

const SearchTypeIcon: React.FC<{ type: string }> = ({ type }) => {
  const Icon = getIcon(type);
  return <Icon className="w-4 h-4" />;
};

const TYPES = [
  { id: 'article', labelEn: 'Articles', labelZh: '文章' },
  { id: 'grammar', labelEn: 'Grammar', labelZh: '语法' },
  { id: 'quiz', labelEn: 'Quiz', labelZh: '测试' },
  { id: 'exam', labelEn: 'Exams', labelZh: '考试' },
  { id: 'vocabulary', labelEn: 'Vocabulary', labelZh: '词汇' },
  { id: 'idiom', labelEn: 'Idioms', labelZh: '习语' },
  { id: 'quote', labelEn: 'Quotes', labelZh: '名言' },
  { id: 'course', labelEn: 'Courses', labelZh: '课程' },
  { id: 'listening', labelEn: 'Listening', labelZh: '听力' },
  { id: 'reading', labelEn: 'Reading', labelZh: '阅读' },
  { id: 'blog', labelEn: 'Blog', labelZh: '博客' },
  { id: 'tutor', labelEn: 'Tutors', labelZh: '导师' },
];

const LEVELS = [
  { id: 'elementary', labelEn: 'Elementary', labelZh: '小学', color: 'green' },
  { id: 'junior', labelEn: 'Junior High', labelZh: '初中', color: 'blue' },
  { id: 'senior', labelEn: 'Senior High', labelZh: '高中', color: 'purple' },
  { id: 'university', labelEn: 'University', labelZh: '大学', color: 'orange' },
];

const SORT_OPTIONS = [
  { id: 'relevance', labelEn: 'Relevance', labelZh: '相关性' },
  { id: 'date', labelEn: 'Date', labelZh: '日期' },
  { id: 'title', labelEn: 'Title', labelZh: '标题' },
];

const SearchFilters: React.FC<SearchFiltersProps> = ({
  selectedTypes,
  onTypesChange,
  selectedLevels,
  onLevelsChange,
  sortBy,
  onSortChange,
  onClear,
  isZh,
}) => {
  const hasFilters = selectedTypes.length > 0 || selectedLevels.length > 0 || sortBy !== 'relevance';

  const toggleType = (typeId: string) => {
    if (selectedTypes.includes(typeId)) {
      onTypesChange(selectedTypes.filter(t => t !== typeId));
    } else {
      onTypesChange([...selectedTypes, typeId]);
    }
  };

  const toggleLevel = (levelId: string) => {
    if (selectedLevels.includes(levelId)) {
      onLevelsChange(selectedLevels.filter(l => l !== levelId));
    } else {
      onLevelsChange([...selectedLevels, levelId]);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sticky top-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100">
          {isZh ? '筛选' : 'Filters'}
        </h3>
        {hasFilters && (
          <Button variant="soft" size="sm"
            onClick={onClear}
            className="flex items-center gap-1 text-sm text-indigo-500 hover:text-indigo-700 dark:text-indigo-400"
          >
            <RotateCcw className="h-3 w-3" />
            {isZh ? '重置' : 'Reset'}
          </Button>
        )}
      </div>

      <div className="space-y-5">
        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {isZh ? '内容类型' : 'Content Type'}
          </h4>
          <div className="space-y-1">
            {TYPES.map(type => (
              <label
                key={type.id}
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(type.id)}
                  onChange={() => toggleType(type.id)}
                  className="w-4 h-4 rounded border-gray-300 text-indigo-500 focus:ring-indigo-500"
                />
                <span className="text-sm"><SearchTypeIcon type={type.id} /></span>
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {isZh ? type.labelZh : type.labelEn}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100 dark:border-gray-700 pt-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {isZh ? '难度等级' : 'Level'}
          </h4>
          <div className="space-y-1">
            {LEVELS.map(level => (
              <label
                key={level.id}
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  name="level"
                  checked={selectedLevels.includes(level.id)}
                  onChange={() => toggleLevel(level.id)}
                  className="w-4 h-4 border-gray-300 text-indigo-500 focus:ring-indigo-500"
                />
                <span className={`w-2 h-2 rounded-full bg-${level.color}-500`} />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {isZh ? level.labelZh : level.labelEn}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100 dark:border-gray-700 pt-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {isZh ? '排序方式' : 'Sort By'}
          </h4>
          <div className="space-y-1">
            {SORT_OPTIONS.map(option => (
              <label
                key={option.id}
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  name="sort"
                  checked={sortBy === option.id}
                  onChange={() => onSortChange(option.id as typeof sortBy)}
                  className="w-4 h-4 border-gray-300 text-indigo-500 focus:ring-indigo-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {isZh ? option.labelZh : option.labelEn}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;
