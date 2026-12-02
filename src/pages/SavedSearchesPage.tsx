import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import SavedSearchesPanel from '../components/search/SavedSearchesPanel';

const SavedSearchesPage: React.FC = () => {
  const navigate = useNavigate();
  const useSearch = (query: string) => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header showBack title="已保存的搜索" />
      <div className="pt-20 px-3 sm:px-4 max-w-3xl mx-auto">
        <SavedSearchesPanel onSearchSelect={useSearch} isZh />
      </div>
    </div>
  );
};

export default SavedSearchesPage;
