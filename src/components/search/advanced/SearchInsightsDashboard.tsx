import Button from '../../ui/Button';
import React, { useState, useEffect } from 'react';
import { getSearchHistory, getHistoryStats, type SearchHistoryEntry } from '../../../services/search/advanced/searchHistory';

interface SearchInsightsDashboardProps {
  totalSearches?: number;
  totalResults?: number;
  avgResponseTime?: number;
}

export const SearchInsightsDashboard: React.FC<SearchInsightsDashboardProps> = ({
  totalSearches: propSearches,
  totalResults: propResults,
  avgResponseTime: propTime,
}) => {
  const [history, setHistory] = useState<SearchHistoryEntry[]>([]);
  const [stats, setStats] = useState<ReturnType<typeof getHistoryStats> | null>(null);
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'all'>('week');

  useEffect(() => {
    setHistory(getSearchHistory());
    setStats(getHistoryStats());
  }, []);

  const getFilteredHistory = () => {
    const now = Date.now();
    const ranges = { week: 7 * 24 * 60 * 60 * 1000, month: 30 * 24 * 60 * 60 * 1000, all: Infinity };
    return history.filter(h => now - h.timestamp < ranges[timeRange]);
  };

  const filteredHistory = getFilteredHistory();

  const getTopQueries = () => {
    const queryCounts = new Map<string, number>();
    filteredHistory.forEach(h => {
      queryCounts.set(h.query, (queryCounts.get(h.query) || 0) + 1);
    });
    return Array.from(queryCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  };

  const getSearchesByDay = () => {
    const dayCounts = new Map<string, number>();
    filteredHistory.forEach(h => {
      const day = new Date(h.timestamp).toLocaleDateString('en', { weekday: 'short' });
      dayCounts.set(day, (dayCounts.get(day) || 0) + 1);
    });
    return Array.from(dayCounts.entries());
  };

  const topQueries = getTopQueries();
  const searchesByDay = getSearchesByDay();
  const maxDayCount = Math.max(...searchesByDay.map(([, count]) => count), 1);

  return (
    <div className="search-insights-dashboard">
      <div className="dashboard-header">
        <h2>Search Insights</h2>
        <div className="time-range-selector">
          {(['week', 'month', 'all'] as const).map(range => (
            <Button variant="ghost" size="sm"
              key={range}
              className={`range-btn ${timeRange === range ? 'active' : ''}`}
              onClick={() => setTimeRange(range)}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon">🔍</div>
          <div className="metric-value">{propSearches ?? filteredHistory.length}</div>
          <div className="metric-label">Total Searches</div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">📊</div>
          <div className="metric-value">{stats?.uniqueQueries ?? 0}</div>
          <div className="metric-label">Unique Queries</div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">⏱️</div>
          <div className="metric-value">{propTime ? `${propTime}ms` : 'N/A'}</div>
          <div className="metric-label">Avg Response Time</div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">🎯</div>
          <div className="metric-value">{stats?.mostSearched || 'N/A'}</div>
          <div className="metric-label">Top Query</div>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-container">
          <h3>Searches by Day</h3>
          <div className="bar-chart">
            {searchesByDay.map(([day, count]) => (
              <div key={day} className="bar-item">
                <div
                  className="bar"
                  style={{ height: `${(count / maxDayCount) * 100}%` }}
                  title={`${count} searches`}
                />
                <span className="bar-label">{day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-container">
          <h3>Top Queries</h3>
          <div className="top-queries-list">
            {topQueries.length === 0 ? (
              <p className="empty-state">No data available</p>
            ) : (
              topQueries.map(([query, count], index) => (
                <div key={query} className="query-item">
                  <span className="query-rank">#{index + 1}</span>
                  <span className="query-text">{query}</span>
                  <span className="query-count">{count}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
