import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Card } from '../../services/srs/fsrs';
import { speakTextDirect } from '../../services/ttsKaraoke';
import { Volume2 } from 'lucide-react';
import Button from '../ui/Button';
import { useTranslation } from 'react-i18next';


interface FlashcardProps {
  card: Card;
  isFlipped: boolean;
  onFlip: () => void;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

const Flashcard: React.FC<FlashcardProps> = ({
  card,
  isFlipped,
  onFlip,
  onSwipeLeft,
  onSwipeRight,
}) => {
  const x = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  const handleDragEnd = (
    _: unknown,
    info: { offset: { x: number }; velocity: { x: number } }
  ) => {
    const threshold = 100;
    const velocity = info.velocity.x;
    if (info.offset.x > threshold || velocity > 500) {
      animate(x, 300, { duration: 0.3 });
      onSwipeRight?.();
    } else if (info.offset.x < -threshold || velocity < -500) {
      animate(x, -300, { duration: 0.3 });
      onSwipeLeft?.();
    } else {
      animate(x, 0, { type: 'spring', stiffness: 300, damping: 20 });
    }
  };

  const handleTap = () => {
    animate(rotateY, isFlipped ? 0 : 180, { duration: 0.5 });
    onFlip();
  };

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakTextDirect(card.word, { lang: 'en-US', rate: 0.8 });
  };

  const stateColor = {
    new: 'border-indigo-400',
    learning: 'border-yellow-400',
    review: 'border-green-400',
    relearning: 'border-red-400',
  }[card.state];

  return (
    <div className="perspective-[1000px] flex justify-center" ref={containerRef}>
      <motion.div
        className="relative w-full cursor-grab active:cursor-grabbing"
        style={{ x, rotateY, rotateX }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.5}
        onDragEnd={handleDragEnd}
        onClick={handleTap}
        whileHover={{ scale: 1.02 }}
      >
        <motion.div
          className={`w-full rounded-card shadow-xl border-2 ${stateColor} min-h-[300px] p-6 ${
            isFlipped ? 'bg-white dark:bg-gray-800' : 'bg-white dark:bg-gray-800'
          }`}
          style={{
            rotateY: isFlipped ? 180 : 0,
            transformStyle: 'preserve-3d',
          }}
          transition={{ duration: 0.5 }}
        >
          {/* Front */}
          <div
            className="flex flex-col items-center justify-center min-h-[250px]"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <span className="text-xs font-medium text-text-muted mb-2">
              {t(`flashcardUi.state.${card.state}`, card.state.toUpperCase())}
            </span>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
              {card.word}
            </h2>
            {card.phonetic && (
              <p className="text-text-muted font-mono">{card.phonetic}</p>
            )}
            <Button aria-label={t('flashcardUi.playPronunciation', 'Play pronunciation')} variant="ghost"
              onClick={handleSpeak}
              className="mt-4 p-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 hover:bg-indigo-200 dark:hover:bg-indigo-800/30"
            >
              <Volume2 size={20} />
            </Button>
            <p className="text-xs text-text-muted mt-4">{t('flashcardUi.tapToReveal', 'Tap to reveal')}</p>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center min-h-[250px] p-6"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
              {card.word}
            </h3>
            {card.definition && (
              <p className="text-gray-600 dark:text-text-muted text-center mb-3">
                {card.definition}
              </p>
            )}
            {card.example && (
              <div className="bg-gray-50 dark:bg-gray-700 rounded-control p-3 mt-2">
                <p className="text-sm text-text-muted italic">
                  &quot;{card.example}&quot;
                </p>
              </div>
            )}
            <div className="flex items-center gap-4 mt-4 text-xs text-text-muted">
              <span>Reviews: {card.reviewCount}</span>
              <span>Lapses: {card.lapses}</span>
            </div>
          </div>
        </motion.div>

        {/* Swipe indicators */}
        <motion.div
          className="absolute left-4 top-1/2 -translate-y-1/2 text-red-500 font-bold text-lg opacity-0 pointer-events-none"
          style={{ opacity: useTransform(x, [-150, -50], [1, 0]) }}
        >
          Again
        </motion.div>
        <motion.div
          className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500 font-bold text-lg opacity-0 pointer-events-none"
          style={{ opacity: useTransform(x, [50, 150], [0, 1]) }}
        >
          Easy
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Flashcard;
