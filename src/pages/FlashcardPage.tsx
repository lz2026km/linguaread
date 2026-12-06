import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Trophy, Target, PartyPopper, Layers3 } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/skeletons/Skeleton';
import Flashcard from '../components/flashcard/Flashcard';
import ReviewSession from '../components/flashcard/ReviewSession';
import StatsPanel from '../components/flashcard/StatsPanel';
import { Card, Grade } from '../services/srs/fsrs';
import { getTodayDeck, recordReview, getDeckStats } from '../services/srs/scheduler';
import {
  getDueCards as getUnifiedDueCards,
  getStats as getUnifiedStats,
  gradeCard as gradeUnifiedCard,
  loadUnifiedDeck,
} from '../services/srs/unifiedDeck';
import ConfettiEffect from '../components/ui/ConfettiEffect';
import Button from '../components/ui/Button';

type DeckSource = 'classic' | 'unified';

interface SessionRecord {
  cardId: string;
  grade: Grade;
  timeSpent: number;
}

const FlashcardPage: React.FC = () => {
  const { t } = useTranslation();
  const [cards, setCards] = useState<Card[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [sessionRecords, setSessionRecords] = useState<SessionRecord[]>([]);
  const [sessionStartTime, setSessionStartTime] = useState<number>(0);
  const [cardStartTime, setCardStartTime] = useState<number>(0);
  const [refreshKey, setRefreshKey] = useState(0);
  const [deckSource, setDeckSource] = useState<DeckSource>('classic');
  const [sessionSource, setSessionSource] = useState<DeckSource>('classic');

  const deckStats = useMemo(() => {
    void refreshKey;
    if (deckSource === 'unified') {
      const unified = getUnifiedStats();
      const mastered = loadUnifiedDeck().filter(
        (card) => card.fsrsState.state === 'review' && card.fsrsState.stability > 21
      ).length;
      return {
        due: unified.due,
        newCards: unified.newCards,
        learning: unified.learning,
        review: unified.review,
        total: unified.total,
        mastered,
      };
    }
    return getDeckStats();
  }, [refreshKey, deckSource]);

  const currentCard = cards[currentIndex];
  const progress = cards.length > 0 ? ((currentIndex + 1) / cards.length) * 100 : 0;
  const sessionTime = sessionStartTime > 0 ? Math.floor((Date.now() - sessionStartTime) / 1000) : 0;

  const loadDueCards = useCallback((source: DeckSource) => {
    if (source === 'unified') {
      return getUnifiedDueCards(20).map((card) => card.fsrsState);
    }
    return getTodayDeck(20);
  }, []);

  useEffect(() => {
    if (!sessionStarted) {
      setCards(loadDueCards(deckSource));
    }
  }, [sessionStarted, deckSource, loadDueCards]);

  const handleStartSession = () => {
    const dueCards = loadDueCards(deckSource);
    setCards(dueCards);
    setSessionSource(deckSource);
    setCurrentIndex(0);
    setIsFlipped(false);
    setSessionStarted(true);
    setSessionComplete(false);
    setSessionRecords([]);
    setSessionStartTime(Date.now());
    setCardStartTime(Date.now());
    setRefreshKey((k) => k + 1);
  };

  const handleRate = useCallback(
    (grade: Grade) => {
      if (!currentCard) return;
      const timeSpent = Date.now() - cardStartTime;
      if (sessionSource === 'unified') {
        gradeUnifiedCard(currentCard.id, grade);
      } else {
        recordReview(currentCard.id, grade);
      }
      const newRecord: SessionRecord = {
        cardId: currentCard.id,
        grade,
        timeSpent,
      };
      setSessionRecords((prev) => [...prev, newRecord]);

      if (currentIndex >= cards.length - 1) {
        setSessionComplete(true);
        setShowConfetti(true);
      } else {
        setCurrentIndex((prev) => prev + 1);
        setIsFlipped(false);
        setCardStartTime(Date.now());
      }
    },
    [currentCard, currentIndex, cards.length, cardStartTime, sessionSource]
  );

  const handleFlip = () => setIsFlipped(!isFlipped);

  const handleSwipeLeft = () => handleRate(1);
  const handleSwipeRight = () => handleRate(3);

  const handleStopSession = () => {
    setSessionStarted(false);
    setSessionComplete(false);
    setCards([]);
    setRefreshKey((k) => k + 1);
  };

  const accuracy = useMemo(() => {
    if (sessionRecords.length === 0) return 0;
    const goodAndEasy = sessionRecords.filter((r) => r.grade >= 3).length;
    return Math.round((goodAndEasy / sessionRecords.length) * 100);
  }, [sessionRecords]);

  const avgRating = useMemo(() => {
    if (sessionRecords.length === 0) return 0;
    const sum = sessionRecords.reduce((acc, r) => acc + r.grade, 0);
    return (sum / sessionRecords.length).toFixed(1);
  }, [sessionRecords]);

  if (!sessionStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
        <Header title={t('flashcard.title', '单词卡片复习')} showBack />
        <PageContainer width="narrow" className="!max-w-xl">
          <PageHeader title={t('flashcard.heading', '单词卡片复习')} subtitle={t('flashcard.subtitle', '间隔重复，高效记忆')} icon={<Layers3 />} />
          {/* Deck Stats */}
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 mb-6">
            <div className="bg-white dark:bg-gray-800 rounded-card p-4 shadow-e1">
              <div className="flex items-center gap-2 text-indigo-600 mb-1">
                <Target size={18} />
                <span className="text-sm font-medium">{t('flashcard.dueToday', '今日待复习')}</span>
              </div>
              <p className="text-3xl font-bold text-gray-800 dark:text-white">{deckStats.due}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-card p-4 shadow-e1">
              <div className="flex items-center gap-2 text-green-600 mb-1">
                <Trophy size={18} />
                <span className="text-sm font-medium">{t('flashcard.mastered', '已掌握')}</span>
              </div>
              <p className="text-3xl font-bold text-gray-800 dark:text-white">{deckStats.mastered}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 xl:grid-cols-4 gap-3 mb-6">
            <div className="bg-white dark:bg-gray-800 rounded-card p-3 text-center shadow-e1">
              <p className="text-lg font-bold text-indigo-600">{deckStats.newCards}</p>
              <p className="text-xs text-text-muted">{t('flashcard.new', '新词')}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-card p-3 text-center shadow-e1">
              <p className="text-lg font-bold text-yellow-600">{deckStats.learning}</p>
              <p className="text-xs text-text-muted">{t('flashcard.learning', '学习中')}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-card p-3 text-center shadow-e1">
              <p className="text-lg font-bold text-green-600">{deckStats.review}</p>
              <p className="text-xs text-text-muted">{t('flashcard.review', '复习中')}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4" role="group" aria-label={t('flashcard.deckSource', '卡片来源')}>
            <Button
              variant={deckSource === 'classic' ? 'primary' : 'outline'}
              onClick={() => setDeckSource('classic')}
              aria-pressed={deckSource === 'classic'}
              className="!rounded-control"
            >
              {t('flashcard.classicDeck', '经典卡片')}
            </Button>
            <Button
              variant={deckSource === 'unified' ? 'primary' : 'outline'}
              onClick={() => setDeckSource('unified')}
              aria-pressed={deckSource === 'unified'}
              className="!rounded-control"
            >
              {t('flashcard.unifiedDeck', '统一复习队列')}
            </Button>
          </div>

          {deckStats.due === 0 ? (
            <EmptyState
              icon={<PartyPopper />}
              title={t('flashcard.allCaughtUp', 'All caught up!')}
              description={t('flashcard.allCaughtUpHint', 'No cards due for review. Add more words to your deck or come back later.')}
            />
          ) : (
            <Button variant="ghost"
              onClick={handleStartSession}
              size="lg"
              fullWidth
              className="!rounded-card !text-lg active:scale-[0.98]"
            >
              {t('flashcard.startReview', '开始复习（' + deckStats.due + ' 张）')}
            </Button>
          )}
        </PageContainer>
      </div>
    );
  }

  if (sessionComplete) {
    const avgRatingStr = typeof avgRating === 'string' ? avgRating : avgRating.toFixed(1);
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
        <Header title={t('flashcard.sessionComplete', '复习完成')} showBack />
        <ConfettiEffect active={showConfetti} />
        <PageContainer width="narrow" className="!max-w-xl">
          <PageHeader title={t('flashcard.sessionComplete', '复习完成')} subtitle={t('flashcard.niceWork', '继续保持！')} icon={<Trophy />} />
          <ReviewSession
            cardsReviewed={sessionRecords.length}
            accuracy={accuracy}
            avgRating={avgRatingStr}
            totalTime={sessionTime}
            onContinue={handleStartSession}
            onStop={handleStopSession}
          />
          <StatsPanel
            cardsReviewed={sessionRecords.length}
            accuracy={accuracy}
            timeSpent={sessionTime}
            avgRating={avgRatingStr}
            streak={0}
          />
        </PageContainer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
      <Header title={t('flashcard.review', '复习')} showBack />
      <PageContainer width="narrow" className="!max-w-xl">
        <PageHeader title={t('flashcard.review', '复习')} subtitle={t('flashcard.progress', '进度 ' + Math.round(progress) + '%')} icon={<Layers3 />} />
        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 dark:text-text-muted mb-2">
            <span>{currentIndex + 1} / {cards.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <motion.div
              className="bg-indigo-600 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Flashcard */}
        {currentCard ? (
          <Flashcard
            card={currentCard}
            isFlipped={isFlipped}
            onFlip={handleFlip}
            onSwipeLeft={handleSwipeLeft}
            onSwipeRight={handleSwipeRight}
          />
        ) : (
          <div aria-busy="true"><Skeleton className="h-64 w-full rounded-card" /></div>
        )}

        {/* Rating Buttons */}
        <div className="grid grid-cols-4 gap-2 mt-6">
          {([
            { grade: 1 as Grade, label: 'Again', color: 'bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400' },
            { grade: 2 as Grade, label: 'Hard', color: 'bg-orange-100 text-orange-700 hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-400' },
            { grade: 3 as Grade, label: 'Good', color: 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400' },
            { grade: 4 as Grade, label: 'Easy', color: 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-400' },
          ]).map(({ grade, label, color }) => (
            <Button
              key={grade}
              onClick={() => handleRate(grade)}
              variant="soft"
              className={`!h-auto !py-3 !rounded-control !text-sm active:scale-95 ${color}`}
              aria-label={t('flashcard.grade', '评分 ' + label)}
            >
              {label}
            </Button>
          ))}
        </div>

        {/* Stop button */}
        <Button
          onClick={handleStopSession}
          variant="ghost"
          fullWidth
          className="mt-4 !text-text-muted dark:!text-text-muted"
        >
          {t('flashcard.endSession', 'End Session')}
        </Button>
      </PageContainer>
    </div>
  );
};

export default FlashcardPage;
