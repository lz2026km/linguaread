import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Clock, ChevronRight, Check, Star } from 'lucide-react';
import { Article } from '../../types';
import { getCategoryIcon } from './categoryIcons';

interface ArticleListCardProps {
  article: Article;
  progress?: number;
  isRead?: boolean;
  isFavorite?: boolean;
  snippet?: string;
  onClick?: () => void;
  onToggleFavorite?: (article: Article) => void;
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

export default function ArticleListCard({
  article,
  progress = 0,
  isRead = false,
  isFavorite = false,
  snippet,
  onClick,
  onToggleFavorite,
}: ArticleListCardProps) {
  const navigate = useNavigate();
  const readingTime = Math.ceil(article.wordCount / 200);
  const CategoryIcon = getCategoryIcon(article.category);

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
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          handleClick();
        }
      }}
      aria-label={`${article.title} · ${article.author}`}
      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-600 hover:shadow-md transition-all duration-200 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      {/* Thumbnail */}
      <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900/30 dark:to-violet-900/30 flex items-center justify-center text-lg sm:text-xl relative">
        <CategoryIcon className="w-6 h-6 text-indigo-500 dark:text-indigo-300" />
        {isRead && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
            <Check className="w-2.5 h-2.5 text-white" />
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
        <p className="text-xs text-text-muted truncate mb-1.5">
          {article.titleZh} · {article.author}
        </p>
        {snippet && (
          <p className="mb-1.5 text-2xs text-text-muted line-clamp-2">{snippet}</p>
        )}
        <div className="flex items-center gap-3 text-xs text-text-muted">
          <span className={`px-1.5 py-0.5 rounded text-2xs font-medium ${getLevelBadgeColor(article.level)}`}>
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
        {onToggleFavorite && (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onToggleFavorite(article);
            }}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              isFavorite ? 'bg-amber-100 text-amber-600' : 'text-text-muted hover:bg-gray-100 hover:text-amber-500 dark:hover:bg-gray-700'
            }`}
            aria-label={isFavorite ? `取消收藏 ${article.title}` : `收藏 ${article.title}`}
            aria-pressed={isFavorite}
          >
            <Star className="h-4 w-4" fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        )}
        {progress > 0 && progress < 100 && (
          <div className="hidden sm:flex flex-col items-end gap-1">
            <span className="text-2xs text-text-muted">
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
        <ChevronRight className="w-4 h-4 text-text-muted dark:text-gray-600 group-hover:text-indigo-500 transition-colors" />
      </div>
    </motion.div>
  );
}
