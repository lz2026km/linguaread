import React from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from '../Button';


interface EmptySearchProps {
  query?: string;
  onClearSearch?: () => void;
}

const EmptySearch: React.FC<EmptySearchProps> = ({ query, onClearSearch }) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
        <Search className="w-10 h-10 text-text-muted dark:text-gray-600" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
        {query ? t('miscUi.emptySearchNoResultsFor', { query, defaultValue: 'No results for "{{query}}"' }) : t('miscUi.emptySearchNoResults', 'No results found')}
      </h3>
      <p className="text-sm text-text-muted max-w-sm mb-2">
        {t('miscUi.emptySearchHint', "We couldn't find anything matching your search. Try:")}
      </p>
      <ul className="text-sm text-text-muted mb-4 space-y-1">
        <li>{t('miscUi.emptySearchSpellCheck', 'Check your spelling')}</li>
        <li>{t('miscUi.emptySearchDifferentKeywords', 'Try different keywords')}</li>
        <li>{t('miscUi.emptySearchGeneralTerms', 'Use more general terms')}</li>
      </ul>
      {onClearSearch && (
        <Button variant="ghost"
          onClick={onClearSearch}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/30 transition-colors"
        >
          {t('miscUi.emptySearchClear', 'Clear search')}
          <ArrowRight className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
};

export default EmptySearch;
