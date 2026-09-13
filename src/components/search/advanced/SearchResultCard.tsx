import React from 'react';

interface SearchResultCardProps {
  id: string;
  title: string;
  titleZh?: string;
  snippet: string;
  snippetZh?: string;
  level?: string;
  category?: string;
  relevanceScore?: number;
  source?: string;
  onClick?: (id: string) => void;
}

export const SearchResultCard: React.FC<SearchResultCardProps> = ({
  id,
  title,
  titleZh,
  snippet,
  snippetZh,
  level,
  category,
  relevanceScore,
  source,
  onClick,
}) => {
  const getLevelBadgeClass = (level?: string) => {
    switch (level?.toLowerCase()) {
      case 'a1': return 'level-a1';
      case 'a2': return 'level-a2';
      case 'b1': return 'level-b1';
      case 'b2': return 'level-b2';
      case 'c1': return 'level-c1';
      case 'c2': return 'level-c2';
      case 'beginner': return 'level-beginner';
      case 'intermediate': return 'level-intermediate';
      case 'advanced': return 'level-advanced';
      default: return 'level-default';
    }
  };

  const formatScore = (score?: number) => {
    if (score === undefined) return null;
    return `${(score * 100).toFixed(0)}%`;
  };

  return (
    <div className="search-result-card" onClick={() => onClick?.(id)} role="button" tabIndex={0}>
      <div className="result-header">
        <h3 className="result-title">{title}</h3>
        {titleZh && <span className="result-title-zh">{titleZh}</span>}
      </div>

      <div className="result-badges">
        {level && (
          <span className={`level-badge ${getLevelBadgeClass(level)}`}>
            {level.toUpperCase()}
          </span>
        )}
        {category && (
          <span className="category-badge">{category}</span>
        )}
        {relevanceScore !== undefined && (
          <span className="relevance-badge">
            {formatScore(relevanceScore)} match
          </span>
        )}
      </div>

      <div className="result-snippet">
        <p>{snippet}</p>
        {snippetZh && <p className="snippet-zh">{snippetZh}</p>}
      </div>

      {source && (
        <div className="result-source">
          <span>Source: {source}</span>
        </div>
      )}

      <div className="result-actions">
        <button className="action-btn" title="Add to favorites">★</button>
        <button className="action-btn" title="Add to flashcards">📋</button>
        <button className="action-btn" title="Share">↗</button>
      </div>
    </div>
  );
};
