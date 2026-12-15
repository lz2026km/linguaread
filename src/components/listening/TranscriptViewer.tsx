import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen } from 'lucide-react';
import type { TranscriptSegment } from '../../data/listening/listeningLessons';
import Button from '../ui/Button';
import { useTranslation } from 'react-i18next';


interface TranscriptViewerProps {
  segments: TranscriptSegment[];
  currentTime: number;
  onWordClick?: (word: string) => void;
  showTranslation?: boolean;
  darkMode?: boolean;
}

const TranscriptViewer: React.FC<TranscriptViewerProps> = ({
  segments,
  currentTime,
  onWordClick,
  showTranslation = true,
  darkMode = false,
}) => {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const activeSegmentRef = useRef<HTMLDivElement>(null);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [wordDefinition, setWordDefinition] = useState<string | null>(null);

  const activeSegmentIndex = segments.findIndex(
    s => currentTime >= s.startTime && currentTime <= s.endTime
  );

  useEffect(() => {
    if (activeSegmentRef.current && containerRef.current) {
      const container = containerRef.current;
      const element = activeSegmentRef.current;
      const containerRect = container.getBoundingClientRect();
      const elementRect = element.getBoundingClientRect();

      if (elementRect.top < containerRect.top || elementRect.bottom > containerRect.bottom) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [activeSegmentIndex]);

  const handleWordClick = (word: string) => {
    setSelectedWord(word);
    setWordDefinition(null);
    onWordClick?.(word);
  };

  return (
    <div className={`relative rounded-card overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-e1 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 dark:border-gray-700">
        <BookOpen className="w-4 h-4 text-indigo-500" />
        <span className="text-sm font-medium text-gray-700 dark:text-text-muted">{t('listeningUi.transcript', 'Transcript')}</span>
      </div>

      <div
        ref={containerRef}
        className="max-h-80 overflow-y-auto p-4 space-y-3 scroll-smooth"
      >
        {segments.map((segment, index) => {
          const isActive = index === activeSegmentIndex;
          const isPast = currentTime > segment.endTime;

          return (
            <div
              key={segment.id}
              ref={isActive ? activeSegmentRef : undefined}
              className={`p-3 rounded-control transition-all duration-300 ${
                isActive
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-700'
                  : isPast
                  ? 'opacity-60'
                  : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
              }`}
            >
              <div className="flex flex-wrap gap-1 mb-1">
                {segment.words.map((word, wi) => (
                  <Button variant="ghost"
                    key={wi}
                    onClick={() => handleWordClick(word)}
                    className={`text-sm px-1 py-0.5 rounded transition-colors ${
                      isActive
                        ? 'text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-800'
                        : 'text-gray-700 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700'
                    } ${selectedWord === word ? 'bg-yellow-100 dark:bg-yellow-900/30' : ''}`}
                  >
                    {word}
                  </Button>
                ))}
              </div>
              {showTranslation && (
                <p className="text-xs text-text-muted mt-1 pl-1">
                  {segment.textZh}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedWord && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-3 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-900 dark:text-white">{selectedWord}</span>
                {wordDefinition && (
                  <span className="ml-2 text-sm text-text-muted">{wordDefinition}</span>
                )}
              </div>
              <Button variant="ghost"
                onClick={() => { setSelectedWord(null); setWordDefinition(null); }}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TranscriptViewer;
