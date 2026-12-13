import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Play, BookOpen, Clock } from 'lucide-react';
import { useApp } from '../../context/useApp';
import Button from '../ui/Button';


interface ContinueItem {
  id: string;
  title: string;
  type: 'article' | 'course';
  progress: number;
  lastAccessed: string;
}

interface ContinueLearningStripProps {
  items: ContinueItem[];
  /** Tighter row for the compact dashboard hub; default layout unchanged. */
  compact?: boolean;
}

const formatTimeAgo = (dateStr: string, lang: string): string => {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (lang === 'zh-CN') {
    if (diffMin < 1) return '刚刚';
    if (diffMin < 60) return `${diffMin}分钟前`;
    if (diffHr < 24) return `${diffHr}小时前`;
    return `${diffDay}天前`;
  }
  if (diffMin < 1) return 'just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  return `${diffDay}d ago`;
};

const ContinueLearningStrip: React.FC<ContinueLearningStripProps> = ({ items, compact = false }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { darkMode } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);
  const lang = i18n.language;

  const handleContinue = (item: ContinueItem) => {
    if (item.type === 'course') {
      navigate(`/courses/${item.id}`);
    } else {
      navigate(`/articles/${item.id}`);
    }
  };

  const handleSeeAll = () => {
    navigate('/articles');
  };

  if (!items || items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`p-6 rounded-card text-center ${
          darkMode ? 'bg-gray-800' : 'bg-white'
        } shadow-e1 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}
      >
        <BookOpen className={`w-10 h-10 mx-auto mb-3 ${darkMode ? 'text-gray-600' : 'text-text-muted'}`} />
        <p className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
          {t('home.continueLearning')}
        </p>
        <p className={`text-xs mt-1 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
          {lang === 'zh-CN' ? '开始阅读以查看历史记录' : 'Start reading to see your history'}
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className={`flex items-center justify-between ${compact ? 'mb-2' : 'mb-3'} px-1`}>
        <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          {t('home.continueLearning')}
        </h2>
        <Button variant="ghost"
          onClick={handleSeeAll}
          className={`flex items-center gap-0.5 text-sm font-medium transition-colors ${
            darkMode
              ? 'text-indigo-400 hover:text-indigo-300'
              : 'text-indigo-600 hover:text-indigo-700'
          }`}
        >
          {lang === 'zh-CN' ? '查看全部' : 'See All'}
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {items.slice(0, 8).map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + idx * 0.05 }}
            className={`flex-shrink-0 w-56 snap-start rounded-control overflow-hidden border transition-all hover:shadow-md active:scale-[0.98] cursor-pointer ${
              darkMode
                ? 'bg-gray-800 border-gray-700 hover:border-indigo-500/50'
                : 'bg-white border-gray-100 hover:border-indigo-200'
            }`}
            onClick={() => handleContinue(item)}
          >
            <div className={compact ? 'p-3' : 'p-3.5'}>
              <div className={`flex items-center gap-2 ${compact ? 'mb-1' : 'mb-2'}`}>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  item.type === 'course'
                    ? 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400'
                    : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400'
                }`}>
                  {item.type === 'course' ? (lang === 'zh-CN' ? '课程' : 'Course') : (lang === 'zh-CN' ? '文章' : 'Article')}
                </span>
              </div>

              <h3 className={`text-sm font-semibold line-clamp-2 ${compact ? 'mb-1' : 'mb-2'} ${compact ? 'min-h-0' : 'min-h-[2.5rem]'} ${
                darkMode ? 'text-gray-100' : 'text-gray-800'
              }`}>
                {item.title}
              </h3>

              <div className={`rounded-full h-1.5 overflow-hidden ${compact ? 'mb-1.5' : 'mb-2'} ${
                darkMode ? 'bg-gray-700' : 'bg-gray-100'
              }`}>
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
                  style={{ width: `${item.progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between">
                <span className={`text-xs flex items-center gap-1 ${
                  darkMode ? 'text-text-muted' : 'text-text-muted'
                }`}>
                  <Clock className="w-3 h-3" />
                  {formatTimeAgo(item.lastAccessed, lang)}
                </span>
                <span className={`text-xs font-medium ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
                  {item.progress}%
                </span>
              </div>
            </div>

            <div className={`px-3.5 ${compact ? 'py-2' : 'py-2.5'} flex items-center justify-center gap-1.5 text-xs font-medium border-t ${
              darkMode
                ? 'bg-gray-750 border-gray-700 text-indigo-400 hover:bg-gray-700'
                : 'bg-gray-50 border-gray-100 text-indigo-600 hover:bg-indigo-50'
            }`}>
              <Play className="w-3 h-3" fill="currentColor" />
              {lang === 'zh-CN' ? '继续' : 'Continue'}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ContinueLearningStrip;

