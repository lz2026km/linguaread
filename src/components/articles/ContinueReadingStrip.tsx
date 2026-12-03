import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Article } from '../../types';
import Button from '../ui/Button';


interface ContinueReadingItem {
  articleId: string;
  title: string;
  titleZh: string;
  progress: number;
  lastReadAt: string;
}

interface ContinueReadingStripProps {
  articles: ContinueReadingItem[];
  allArticles: Article[];
  maxItems?: number;
}

const ContinueReadingStrip: React.FC<ContinueReadingStripProps> = ({
  articles,
  allArticles: _allArticles,
  maxItems = 6,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const displayItems = useMemo(() => {
    return articles
      .sort((a, b) => new Date(b.lastReadAt).getTime() - new Date(a.lastReadAt).getTime())
      .slice(0, maxItems);
  }, [articles, maxItems]);

  const formatTimeAgo = (dateStr: string): string => {
    const now = new Date();
    const date = new Date(dateStr);
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  if (displayItems.length === 0) return null;

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          {t('home.continueLearning')}
        </h2>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-1 px-1">
        {displayItems.map((item) => (
          <div
            key={item.articleId}
            onClick={() => navigate(`/articles/${item.articleId}`)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                navigate(`/articles/${item.articleId}`);
              }
            }}
            aria-label={`继续阅读 ${item.title}`}
            className="flex-shrink-0 w-56 p-3 bg-white dark:bg-gray-800 rounded-control border border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-600 hover:shadow-md transition-all cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate mb-0.5 group-hover:text-indigo-600 transition-colors">
              {item.title}
            </h3>
            <p className="text-xs text-text-muted truncate mb-2">{item.titleZh}</p>

            <div className="flex items-center gap-2 mb-2">
              <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500 rounded-full transition-all"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
              <span className="text-2xs font-medium text-indigo-500">{item.progress}%</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-2xs text-text-muted">
                <Clock className="w-3 h-3" />
                {formatTimeAgo(item.lastReadAt)}
              </span>
              <Button variant="ghost"
                onClick={(e) => { e.stopPropagation(); navigate(`/articles/${item.articleId}`); }}
                className="flex items-center gap-1 px-2 py-0.5 text-2xs font-medium text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 rounded-full group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/40 transition-colors">
                <Play className="w-2.5 h-2.5" />
                {item.progress > 0 ? 'Continue' : 'Start'}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContinueReadingStrip;
