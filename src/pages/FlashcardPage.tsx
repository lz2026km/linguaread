import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Trophy, Clock, Target, ChevronRight, ArrowLeft } from 'lucide-react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import Flashcard from '../components/flashcard/Flashcard';
import ReviewSession from '../components/flashcard/ReviewSession';
import StatsPanel from '../components/flashcard/StatsPanel';
import { Card, Grade } from '../services/srs/fsrs';
import { getTodayDeck, recordReview, getDeckStats, loadSchedule } from '../services/srs/scheduler';
import ConfettiEffect from '../components/ui/ConfettiEffect';

interface SessionRecord {
  cardId: string;
  grade: Grade;
  timeSpent: number;
}

const FlashcardPage: React.FC = () => {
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

  const deckStats = useMemo(() => {
    void refreshKey;
    return getDeckStats();
  }, [refreshKey]);
  const allCards = useMemo(() => {
    void refreshKey;
    return loadSchedule();
  }, [refreshKey]);

  const currentCard = cards[currentIndex];
  const progress = cards.length > 0 ? ((currentIndex + 1) / cards.length) * 100 : 0;
  const sessionTime = sessionStartTime > 0 ? Math.floor((Date.now() - sessionStartTime) / 1000) : 0;

  useEffect(() => {
    const dueCards = getTodayDeck(20);
    setCards(dueCards);
  }, [sessionStarted]);

  const handleStartSession = () => {
    const dueCards = getTodayDeck(20);
    setCards(dueCards);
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
      recordReview(currentCard.id, grade);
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
    [currentCard, currentIndex, cards.length, cardStartTime]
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
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
        <Header title="Flashcard Review" showBack />
        <div className="max-w-lg xl:max-w-2xl 2xl:max-w-3xl mx-auto px-4 py-6 pb-24">
          {/* Deck Stats */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-2 text-indigo-600 mb-1">
                <Target size={18} />
                <span className="text-sm font-medium">Due Today</span>
              </div>
              <p className="text-3xl font-bold text-gray-800 dark:text-white">{deckStats.due}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-2 text-green-600 mb-1">
                <Trophy size={18} />
                <span className="text-sm font-medium">Mastered</span>
              </div>
              <p className="text-3xl font-bold text-gray-800 dark:text-white">{deckStats.mastered}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-3 text-center shadow-sm">
              <p className="text-lg font-bold text-blue-600">{deckStats.newCards}</p>
              <p className="text-xs text-gray-500">New</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-3 text-center shadow-sm">
              <p className="text-lg font-bold text-yellow-600">{deckStats.learning}</p>
              <p className="text-xs text-gray-500">Learning</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-3 text-center shadow-sm">
              <p className="text-lg font-bold text-green-600">{deckStats.review}</p>
              <p className="text-xs text-gray-500">Review</p>
            </div>
          </div>

          {deckStats.due === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center shadow-sm">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">All caught up!</h3>
              <p className="text-gray-500 dark:text-gray-400">
                No cards due for review. Add more words to your deck or come back later.
              </p>
            </div>
          ) : (
            <motion.button
              onClick={handleStartSession}
              className="w-full bg-indigo-600 text-white rounded-2xl py-4 text-lg font-semibold shadow-lg hover:bg-indigo-700 transition-colors"
              whileTap={{ scale: 0.98 }}
            >
              Start Review ({deckStats.due} cards)
            </motion.button>
          )}
        </div>
        <BottomNav />
      </div>
    );
  }

  if (sessionComplete) {
    const avgRatingNum = typeof avgRating === 'string' ? parseFloat(avgRating) : avgRating;
    const avgRatingStr = typeof avgRating === 'string' ? avgRating : avgRating.toFixed(1);
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
        <Header title="Session Complete" showBack />
        <ConfettiEffect active={showConfetti} />
        <div className="max-w-lg mx-auto px-4 py-6 pb-24">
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
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
      <Header title="Review" showBack />
      <div className="max-w-lg mx-auto px-4 py-6 pb-24">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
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
        {currentCard && (
          <Flashcard
            card={currentCard}
            isFlipped={isFlipped}
            onFlip={handleFlip}
            onSwipeLeft={handleSwipeLeft}
            onSwipeRight={handleSwipeRight}
          />
        )}

        {/* Rating Buttons */}
        <div className="grid grid-cols-4 gap-2 mt-6">
          {([
            { grade: 1 as Grade, label: 'Again', color: 'bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400' },
            { grade: 2 as Grade, label: 'Hard', color: 'bg-orange-100 text-orange-700 hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-400' },
            { grade: 3 as Grade, label: 'Good', color: 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400' },
            { grade: 4 as Grade, label: 'Easy', color: 'bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400' },
          ]).map(({ grade, label, color }) => (
            <motion.button
              key={grade}
              onClick={() => handleRate(grade)}
              className={`py-3 rounded-xl font-medium text-sm transition-colors ${color}`}
              whileTap={{ scale: 0.95 }}
            >
              {label}
            </motion.button>
          ))}
        </div>

        {/* Stop button */}
        <button
          onClick={handleStopSession}
          className="w-full mt-4 py-2 text-gray-500 text-sm hover:text-gray-700 dark:hover:text-gray-300"
        >
          End Session
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export default FlashcardPage;
