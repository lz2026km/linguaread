import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Clock, ChevronRight } from 'lucide-react';
import { Article } from '../../types';

interface ArticleListCardProps {
  article: Article;
  progress?: number;
  isRead?: boolean;
  onClick?: () => void;
}

const getLevelBadgeColor = (level: string): string => {
  switch (level) {
    case 'elementary':
      return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    case 'junior':
      return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400';
    case 'senior':
      return 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400';
    case 'university':
      return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
    default:
      return 'bg-gray-100 text-gray-700';
  }
};

const getCategoryEmoji = (category: string): string => {
  const map: Record<string, string> = {
    literature: '📖',
    news: '📰',
    science: '🔬',
    essay: '✍️',
    technology: '💻',
    environment: '🌍',
    culture: '🎭',
    education: '🎓',
    economy: '💰',
    society: '👥',
    history: '📜',
    health: '🏥',
  };
  return map[category] || '📄';
};

export default function ArticleListCard({
  article,
  progress = 0,
  isRead = false,
  onClick,
}: ArticleListCardProps) {
  const navigate = useNavigate();
  const readingTime = Math.ceil(article.wordCount / 200);

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(`/articles/${article.id}`);
    }
  };

  return (
    <motion.div
      whileHover={{ x: 2 }}
      onClick={handleClick}
      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-600 hover:shadow-md transition-all duration-200 cursor-pointer group"
    >
      {/* Thumbnail */}
      <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900/30 dark:to-violet-900/30 flex items-center justify-center text-lg sm:text-xl relative">
        {getCategoryEmoji(article.category)}
        {isRead && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
            <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {article.title}
          </h3>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 truncate mb-1.5">
          {article.titleZh} · {article.author}
        </p>
        <div className="flex items-center gap-3 text-xs text-gray-400 dark:text-gray-500">
          <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${getLevelBadgeColor(article.level)}`}>
            {article.level}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="w-3 h-3" />
            {article.wordCount} words
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {readingTime} min
          </span>
        </div>
      </div>

      {/* Progress & Arrow */}
      <div className="flex-shrink-0 flex items-center gap-2">
        {progress > 0 && progress < 100 && (
          <div className="hidden sm:flex flex-col items-end gap-1">
            <span className="text-[10px] text-gray-400 dark:text-gray-500">
              {Math.round(progress)}%
            </span>
            <div className="w-12 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
        <ChevronRight className="w-4 h-4 text-gray-300 dark:text-gray-600 group-hover:text-indigo-500 transition-colors" />
      </div>
    </motion.div>
  );
}
