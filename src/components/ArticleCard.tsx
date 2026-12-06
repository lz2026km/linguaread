import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Newspaper, FlaskConical, PenLine, FileText } from 'lucide-react';
import { Article } from '../types';
import { getCachedReadingProgress } from '../services/cache/articleCache';

interface ArticleCardProps {
  article: Article;
}

const getDifficultyColor = (difficulty: number): string => {
  if (difficulty <= 1) return 'bg-green-100 text-green-700';
  if (difficulty <= 2) return 'bg-indigo-100 text-indigo-700';
  if (difficulty <= 3) return 'bg-yellow-100 text-yellow-700';
  return 'bg-red-100 text-red-700';
};

const getDifficultyText = (difficulty: number): string => {
  if (difficulty <= 1) return '简单';
  if (difficulty <= 2) return '中等';
  if (difficulty <= 3) return '较难';
  return '困难';
};

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'literature': return BookOpen;
    case 'news': return Newspaper;
    case 'science': return FlaskConical;
    case 'essay': return PenLine;
    default: return FileText;
  }
};

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  const navigate = useNavigate();
  const hasNavigatedRef = useRef(false);
  const [readProgress, setReadProgress] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    void getCachedReadingProgress(article.id)
      .then((progress) => {
        if (!cancelled) {
          setReadProgress(progress && progress.readPercentage > 0.02 ? progress.readPercentage : null);
        }
      })
      .catch(() => {
        if (!cancelled) setReadProgress(null);
      });
    return () => {
      cancelled = true;
    };
  }, [article.id]);

  const handleNavigate = () => {
    if (hasNavigatedRef.current) return;
    hasNavigatedRef.current = true;
    navigate(`/articles/${article.id}`);
  };

  return (
    <div
      onClick={(e) => {
        e.preventDefault();
        handleNavigate();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNavigate();
        }
      }}
      role="button"
      tabIndex={0}
      data-article-card
      aria-label={article.title}
      onTouchEnd={(e) => {
        // 防止触摸设备上的默认行为
        e.preventDefault();
        handleNavigate();
      }}
      className="block bg-white rounded-control shadow-e1 border border-gray-100 overflow-hidden hover:shadow-lg hover:border-indigo-200 transition-all duration-300 group active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      {/* 卡片头部 */}
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between mb-2 sm:mb-3">
          <div className="flex items-center space-x-2">
            {(() => {
              const CategoryIcon = getCategoryIcon(article.category);
              return <CategoryIcon className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />;
            })()}
            <span className={`px-2 py-0.5 sm:py-1 rounded-full text-xs font-medium ${getDifficultyColor(article.difficulty)}`}>
              {getDifficultyText(article.difficulty)}
            </span>
          </div>
          {readProgress !== null && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-2xs font-medium bg-emerald-100 text-emerald-700">
              <BookOpen className="w-3 h-3" />
              已读 {Math.round(readProgress * 100)}%
            </span>
          )}
        </div>

        {/* 标题 */}
        <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1 group-hover:text-indigo-600 transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-sm text-text-muted mb-2 sm:mb-3 line-clamp-1">{article.titleZh}</p>

        {/* 作者信息 */}
        <p className="text-xs text-text-muted mb-3 sm:mb-4">作者：{article.author}</p>

        {/* 统计信息 */}
        <div className="flex items-center space-x-3 sm:space-x-4 text-xs text-text-muted">
          <div className="flex items-center space-x-1">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{article.wordCount} 词</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5" />
            <span>约 {Math.ceil(article.wordCount / 200)} 分钟</span>
          </div>
        </div>
      </div>

      {/* 阅读进度条 */}
      {readProgress !== null && (
        <div className="h-1 bg-gray-100">
          <div
            className="h-full bg-emerald-500 transition-all"
            style={{ width: `${Math.round(readProgress * 100)}%` }}
          />
        </div>
      )}

      {/* 底部箭头 */}
      <div className="px-4 sm:px-5 py-2 sm:py-3 bg-gray-50 flex items-center justify-between group-hover:bg-indigo-50 transition-colors">
        <span className="text-xs text-text-muted">点击阅读</span>
        <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
      </div>
    </div>
  );
};

export default ArticleCard;
