import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Clock } from 'lucide-react';
import { Article } from '../../types';

interface ArticleGridCardProps {
  article: Article;
  progress?: number;
  isRead?: boolean;
  onClick?: () => void;
}

const getLevelBadge = (level: string) => {
  switch (level) {
    case 'elementary':
      return { bg: 'bg-green-500', text: 'Elementary' };
    case 'junior':
      return { bg: 'bg-indigo-500', text: 'Junior' };
    case 'senior':
      return { bg: 'bg-violet-500', text: 'Senior' };
    case 'university':
      return { bg: 'bg-amber-500', text: 'University' };
    default:
      return { bg: 'bg-gray-500', text: level };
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

export default function ArticleGridCard({
  article,
  progress = 0,
  isRead = false,
  onClick,
}: ArticleGridCardProps) {
  const navigate = useNavigate();
  const readingTime = Math.ceil(article.wordCount / 200);
  const levelBadge = getLevelBadge(article.level);

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(`/articles/${article.id}`);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 12px 24px -8px rgba(0,0,0,0.15)' }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      className="relative flex flex-col bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden cursor-pointer group"
    >
      {/* Thumbnail */}
      <div className="relative h-32 bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900/30 dark:to-violet-900/30 flex items-center justify-center">
        <span className="text-4xl opacity-60">{getCategoryEmoji(article.category)}</span>

        {/* Level Badge */}
        <div
          className={`absolute top-2 left-2 px-2 py-0.5 text-[10px] font-bold text-white rounded-full ${levelBadge.bg}`}
        >
          {levelBadge.text}
        </div>

        {/* Read Badge */}
        {isRead && (
          <div className="absolute top-2 right-2 px-1.5 py-0.5 text-[10px] font-medium bg-green-500 text-white rounded-full">
            READ
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 p-3 space-y-2">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          {article.title}
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
          {article.author}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-3 text-[11px] text-gray-400 dark:text-gray-500">
          <span className="flex items-center gap-1">
            <BookOpen className="w-3 h-3" />
            {article.wordCount}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {readingTime}m
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      {progress > 0 && (
        <div className="px-3 pb-3">
          <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
}
