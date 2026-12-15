import Button from '../../ui/Button';
import React, { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { searchMultilingual, detectLanguage, getLanguageLabel, type MultilingualResult } from '../../../services/search/advanced/multilingualSearch';

const MOCK_DATA = [
  { id: '1', title: 'English Vocabulary Basics', titleZh: '英语词汇基础', content: 'Learn fundamental English vocabulary for everyday use.' },
  { id: '2', title: 'GRE Word List', titleZh: 'GRE词汇表', content: 'Essential vocabulary for GRE examination preparation.' },
  { id: '3', title: 'Medical Terminology Guide', titleZh: '医学术语指南', content: 'Comprehensive guide to medical terminology in English and Chinese.' },
  { id: '4', title: 'Business English Phrases', titleZh: '商务英语短语', content: 'Common phrases used in business English communication.' },
  { id: '5', title: 'Grammar Reference', titleZh: '语法参考', content: 'Complete grammar reference for English learners.' },
];

export const MultilingualSearch: React.FC = () => {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<MultilingualResult[]>([]);
  const [detectedLang, setDetectedLang] = useState<string>('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = useCallback(() => {
    if (!query.trim()) {
      setResults([]);
      setDetectedLang('');
      return;
    }

    setIsSearching(true);
    const lang = detectLanguage(query);
    setDetectedLang(lang);

    const searchResults = searchMultilingual(query, MOCK_DATA);
    setResults(searchResults);
    setIsSearching(false);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="multilingual-search">
      <p role="note" className="rounded bg-amber-50 px-2 py-1 text-xs text-amber-700 dark:bg-amber-900/20 dark:text-amber-300">
        演示数据：结果基于内置 MOCK_DATA，不会检索真实内容库。
      </p>
      <div className="search-input-container">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t('searchAdvanced.multilingual.placeholder', 'Search in English or Chinese...')}
          aria-label={t('searchAdvanced.multilingual.placeholder', 'Search in English or Chinese...')}
          className="search-input"
        />
        <Button variant="ghost" size="sm" onClick={handleSearch} className="search-button" disabled={isSearching}>
          {isSearching ? t('searchAdvanced.multilingual.searching', 'Searching...') : t('searchAdvanced.multilingual.search', 'Search')}
        </Button>
      </div>

      {detectedLang && (
        <div className="language-indicator">
          {t('searchAdvanced.multilingual.detectedLanguage', 'Detected language: ')}<strong>{getLanguageLabel(detectedLang as 'zh' | 'en' | 'mixed')}</strong>
        </div>
      )}

      {results.length > 0 && (
        <div className="results-list">
          <h3>{t('searchAdvanced.multilingual.resultsCount', { count: results.length, defaultValue: 'Results ({{count}})' })}</h3>
          {results.map(result => (
            <div key={result.id} className="result-item">
              <div className="result-header">
                <h4>{result.title}</h4>
                <span className="result-title-zh">{result.titleZh}</span>
              </div>
              <p className="result-content">{result.content}</p>
              <div className="result-meta">
                <span className="language-badge">{result.language}</span>
                <span className="relevance-score">
                  {t('searchAdvanced.multilingual.relevance', { score: (result.relevanceScore * 100).toFixed(0), defaultValue: 'Relevance: {{score}}%' })}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {query && results.length === 0 && !isSearching && (
        <div className="no-results">
          <p>{t('searchAdvanced.multilingual.noResults', { query, defaultValue: 'No results found for "{{query}}"' })}</p>
          <p className="suggestion">{t('searchAdvanced.multilingual.suggestion', 'Try searching in a different language or with different keywords.')}</p>
        </div>
      )}
    </div>
  );
};
