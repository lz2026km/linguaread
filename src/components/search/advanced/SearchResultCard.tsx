import Button from '../../ui/Button';
import React, { useState } from 'react';
import { useToast } from '../../ui/useToast';
import { useShare } from '../../../hooks/useShare';
import { useTranslation } from 'react-i18next';
import { addFavoriteWord, getFavoriteWords, removeFavoriteWord } from '../../../utils/storage';
import { addCardsToSchedule, loadSchedule } from '../../../services/srs/scheduler';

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
  const { toast } = useToast();
  const { t } = useTranslation();
  const { share, isSupported } = useShare();
  const [isFavorite, setIsFavorite] = useState(() =>
    getFavoriteWords().some((word) => word.id === id || word.word.toLowerCase() === title.toLowerCase())
  );
  const [isSavingCard, setIsSavingCard] = useState(false);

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

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      if (isFavorite) {
        removeFavoriteWord(id);
        setIsFavorite(false);
        toast({ description: 'Removed from favorites', variant: 'success' });
      } else {
        addFavoriteWord({
          id,
          word: title,
          definition: snippet,
          partOfSpeech: category || 'search result',
          exampleSentence: '',
          articleTitle: title,
          createdAt: new Date().toISOString(),
        });
        setIsFavorite(true);
        toast({ description: 'Added to favorites', variant: 'success' });
      }
    } catch {
      toast({ description: 'Could not update favorites', variant: 'error' });
    }
  };

  const handleFlashcard = (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      setIsSavingCard(true);
      const exists = loadSchedule().some((card) => card.word.toLowerCase() === title.toLowerCase());
      if (exists) {
        toast({ description: 'Already in your flashcard deck', variant: 'info' });
        return;
      }
      addCardsToSchedule([{ word: title, definition: snippet }]);
      toast({ description: 'Added to flashcards', variant: 'success' });
    } catch {
      toast({ description: 'Could not add to flashcards', variant: 'error' });
    } finally {
      setIsSavingCard(false);
    }
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `${window.location.origin}/search?q=${encodeURIComponent(title)}`;
    try {
      if (isSupported) {
        const ok = await share({ title, text: snippet.slice(0, 160), url });
        if (ok) return;
      }
      await navigator.clipboard.writeText(url);
      toast({ description: 'Link copied to clipboard', variant: 'success' });
    } catch {
      toast({ description: 'Sharing is unavailable in this browser', variant: 'error' });
    }
  };

  return (
    <div
      className="search-result-card"
      onClick={() => onClick?.(id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.(id);
        }
      }}
      role="button"
      tabIndex={0}
    >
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
        <Button variant="ghost" size="sm"
          type="button"
          className="action-btn"
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-pressed={isFavorite}
          onClick={handleFavorite}
        >
          {isFavorite ? '★' : '☆'}
        </Button>
        <Button variant="ghost" size="sm"
          type="button"
          className="action-btn"
          title={t('searchAdvanced.resultCard.addToFlashcards', 'Add to flashcards')}
          onClick={handleFlashcard}
          disabled={isSavingCard}
        >
          📋
        </Button>
        <Button variant="ghost" size="sm"
          type="button"
          className="action-btn"
          title={t('searchAdvanced.resultCard.share', 'Share')}
          onClick={(e) => void handleShare(e)}
        >
          ↗
        </Button>
      </div>
    </div>
  );
};
