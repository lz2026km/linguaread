import PageContainer from '../components/ui/PageContainer';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import SavedSearchesPanel from '../components/search/SavedSearchesPanel';
import { getSearchAnalyticsSummary, trackSearch } from '../services/search/searchAnalytics';
import { useTranslation } from 'react-i18next';

const SavedSearchesPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const useSearch = (query: string) => {
    trackSearch(query, 0);
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };
  const analytics = getSearchAnalyticsSummary();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header showBack title="已保存的搜索" />
      <PageContainer width="default">
        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg bg-white dark:bg-gray-800 p-3 text-sm border border-gray-100 dark:border-gray-700">
            <span className="text-text-muted">{t('savedSearches.searches', 'Searches')}</span>
            <strong className="ml-2">{analytics.totalSearches}</strong>
          </div>
          <div className="rounded-lg bg-white dark:bg-gray-800 p-3 text-sm border border-gray-100 dark:border-gray-700">
            <span className="text-text-muted">CTR</span>
            <strong className="ml-2">{Math.round(analytics.ctr * 100)}%</strong>
          </div>
        </div>
        <SavedSearchesPanel onSearchSelect={useSearch} isZh />
      </PageContainer>
    </div>
  );
};

export default SavedSearchesPage;
