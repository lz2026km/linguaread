import Button from '../../ui/Button';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { getSearchHistory, getHistoryStats, clearHistory, removeFromHistory, type SearchHistoryEntry } from '../../../services/search/advanced/searchHistory';
import { getSearchPreferences, updateSearchPreferences, type SearchPreferences } from '../../../services/search/advanced/searchHistory';

export const SearchHistoryPanel: React.FC = () => {
  const { t } = useTranslation();
  const [history, setHistory] = useState<SearchHistoryEntry[]>([]);
  const [stats, setStats] = useState<ReturnType<typeof getHistoryStats> | null>(null);
  const [preferences, setPreferences] = useState<SearchPreferences>(getSearchPreferences());
  const [activeTab, setActiveTab] = useState<'history' | 'stats' | 'preferences'>('history');

  useEffect(() => {
    setHistory(getSearchHistory());
    setStats(getHistoryStats());
  }, []);

  const handleClearHistory = () => {
    if (window.confirm(t('searchAdvanced.history.clearConfirm', 'Clear all search history?'))) {
      clearHistory();
      setHistory([]);
      setStats(getHistoryStats());
    }
  };

  const handleRemoveEntry = (id: string) => {
    removeFromHistory(id);
    setHistory(getSearchHistory());
  };

  const handlePreferenceChange = (key: keyof SearchPreferences, value: unknown) => {
    const updated = { ...preferences, [key]: value };
    setPreferences(updated);
    updateSearchPreferences({ [key]: value });
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return t('searchAdvanced.history.today', 'Today');
    if (days === 1) return t('searchAdvanced.history.yesterday', 'Yesterday');
    if (days < 7) return t('searchAdvanced.history.daysAgo', { days, defaultValue: '{{days}} days ago' });
    return date.toLocaleDateString();
  };

  return (
    <div className="search-history-panel">
      <div className="panel-tabs">
        <Button variant="ghost" size="sm"
          className={`tab ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          {t('searchAdvanced.history.tabHistory', 'History')}
        </Button>
        <Button variant="ghost" size="sm"
          className={`tab ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          {t('searchAdvanced.history.tabStats', 'Statistics')}
        </Button>
        <Button variant="ghost" size="sm"
          className={`tab ${activeTab === 'preferences' ? 'active' : ''}`}
          onClick={() => setActiveTab('preferences')}
        >
          {t('searchAdvanced.history.tabPreferences', 'Preferences')}
        </Button>
      </div>

      {activeTab === 'history' && (
        <div className="history-list">
          <div className="history-header">
            <h3>{t('searchAdvanced.history.recentSearches', 'Recent Searches')}</h3>
            {history.length > 0 && (
              <Button variant="ghost" size="sm" className="clear-btn" onClick={handleClearHistory}>
                {t('searchAdvanced.history.clearAll', 'Clear All')}
              </Button>
            )}
          </div>
          {history.length === 0 ? (
            <p className="empty-state">{t('searchAdvanced.history.empty', 'No search history yet.')}</p>
          ) : (
            <ul>
              {history.map(entry => (
                <li key={entry.id} className="history-item">
                  <div className="item-content">
                    <span className="query">{entry.query}</span>
                    <span className="meta">
                      {formatDate(entry.timestamp)}
                      {entry.resultCount > 0 && ` · ${t('searchAdvanced.history.resultsCount', { count: entry.resultCount, defaultValue: '{{count}} results' })}`}
                    </span>
                  </div>
                  <Button variant="ghost" size="sm"
                    className="remove-btn"
                    onClick={() => handleRemoveEntry(entry.id)}
                    aria-label={t('searchAdvanced.history.remove', 'Remove')}
                  >
                    ×
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {activeTab === 'stats' && stats && (
        <div className="stats-panel">
          <div className="stat-cards">
            <div className="stat-card">
              <div className="stat-value">{stats.totalSearches}</div>
              <div className="stat-label">{t('searchAdvanced.history.totalSearches', 'Total Searches')}</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.uniqueQueries}</div>
              <div className="stat-label">{t('searchAdvanced.history.uniqueQueries', 'Unique Queries')}</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.mostSearched || 'N/A'}</div>
              <div className="stat-label">{t('searchAdvanced.history.mostSearched', 'Most Searched')}</div>
            </div>
          </div>
          {stats.recentActivity.length > 0 && (
            <div className="activity-chart">
              <h4>{t('searchAdvanced.history.recentActivity', 'Recent Activity')}</h4>
              <div className="chart-bars">
                {stats.recentActivity.map(day => (
                  <div key={day.date} className="bar-group">
                    <div
                      className="bar"
                      style={{ height: `${Math.min(day.count * 10, 100)}%` }}
                    />
                    <span className="bar-label">{day.date.slice(5)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'preferences' && (
        <div className="preferences-panel">
          <h3>{t('searchAdvanced.history.preferencesTitle', 'Search Preferences')}</h3>
          <div className="preference-item">
            <label>{t('searchAdvanced.history.preferredLanguage', 'Preferred Language')}</label>
            <select
              value={preferences.preferredLanguage}
              onChange={e => handlePreferenceChange('preferredLanguage', e.target.value)}
            >
              <option value="en">English</option>
              <option value="zh">中文</option>
              <option value="mixed">{t('searchAdvanced.history.mixed', 'Mixed')}</option>
            </select>
          </div>
          <div className="preference-item">
            <label>{t('searchAdvanced.history.resultsPerPage', 'Results per Page')}</label>
            <select
              value={preferences.defaultResultsPerPage}
              onChange={e => handlePreferenceChange('defaultResultsPerPage', parseInt(e.target.value))}
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>
          <div className="preference-item">
            <label>
              <input
                type="checkbox"
                checked={preferences.enableAutocomplete}
                onChange={e => handlePreferenceChange('enableAutocomplete', e.target.checked)}
              />
              {t('searchAdvanced.history.enableAutocomplete', 'Enable Autocomplete')}
            </label>
          </div>
          <div className="preference-item">
            <label>
              <input
                type="checkbox"
                checked={preferences.trackHistory}
                onChange={e => handlePreferenceChange('trackHistory', e.target.checked)}
              />
              {t('searchAdvanced.history.trackHistory', 'Track Search History')}
            </label>
          </div>
        </div>
      )}
    </div>
  );
};
