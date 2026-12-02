import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from '../Button';


interface EmptyArticlesProps {
  onBrowse?: () => void;
}

const EmptyArticles: React.FC<EmptyArticlesProps> = ({ onBrowse }) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 rounded-full bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mb-4">
        <BookOpen className="w-10 h-10 text-indigo-500 dark:text-indigo-600" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
        No articles found
      </h3>
      <p className="text-sm text-text-muted max-w-sm mb-4">
        We couldn't find any articles matching your criteria. Try adjusting your filters or browse all articles.
      </p>
      {onBrowse ? (
        <Button variant="primary"
          onClick={onBrowse}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Browse all articles
          <ArrowRight className="w-4 h-4" />
        </Button>
      ) : (
        <Link
          to="/articles"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Browse all articles
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
};

export default EmptyArticles;
