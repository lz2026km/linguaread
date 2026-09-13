import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface ReadAlongProps {
  text: string;
  autoPlay?: boolean;
  speed?: number;
}

interface SpeechSegment {
  text: string;
  start: number;
  end: number;
}

export const ReadAlong: React.FC<ReadAlongProps> = ({
  text,
  autoPlay = false,
  speed: initialSpeed = 1,
}) => {
  const { t } = useTranslation();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [currentWordIndex, setCurrentWordIndex] = useState(-1);
  const [speed, setSpeed] = useState(initialSpeed);
  const [sentences, setSentences] = useState<string[]>([]);
  const [segments, setSegments] = useState<SpeechSegment[]>([]);
  const [isSupported, setIsSupported] = useState(true);
  const [progress, setProgress] = useState(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.speechSynthesis) {
      setIsSupported(false);
      return;
    }

    const sentenceList = text
      .split(/(?<=[.!?。！？])\s+/)
      .filter((s) => s.trim().length > 0);
    setSentences(sentenceList);

    const segmentList: SpeechSegment[] = [];
    let currentPosition = 0;
    sentenceList.forEach((sentence) => {
      segmentList.push({
        text: sentence,
        start: currentPosition,
        end: currentPosition + sentence.length,
      });
      currentPosition += sentence.length + 1;
    });
    setSegments(segmentList);
  }, [text]);

  const handleBoundary = useCallback(
    (event: SpeechSynthesisEvent) => {
      if (event.name === 'word') {
        const currentSentence = sentences[currentSentenceIndex];
        if (!currentSentence) return;

        const wordStart = event.charIndex;
        const words = currentSentence.split(/\s+/);
        let wordCount = 0;
        let charPosition = 0;

        for (let i = 0; i < words.length; i++) {
          if (wordStart >= charPosition && wordStart < charPosition + words[i].length + 1) {
            setCurrentWordIndex(wordCount);
            break;
          }
          charPosition += words[i].length + 1;
          wordCount++;
        }
      }
    },
    [currentSentenceIndex, sentences]
  );

  const handleEnd = useCallback(() => {
    if (currentSentenceIndex < sentences.length - 1) {
      setCurrentSentenceIndex((prev) => prev + 1);
      setCurrentWordIndex(-1);
    } else {
      setIsPlaying(false);
      setCurrentSentenceIndex(0);
      setCurrentWordIndex(-1);
    }
  }, [currentSentenceIndex, sentences.length]);

  const speak = useCallback(
    (sentenceIndex: number) => {
      if (!window.speechSynthesis || sentenceIndex >= sentences.length) {
        setIsPlaying(false);
        return;
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(sentences[sentenceIndex]);
      utterance.rate = speed;
      utterance.lang = 'en-US';
      utterance.onboundary = handleBoundary;
      utterance.onend = handleEnd;
      utterance.onerror = () => {
        setIsPlaying(false);
      };

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    },
    [sentences, speed, handleBoundary, handleEnd]
  );

  useEffect(() => {
    if (isPlaying) {
      speak(currentSentenceIndex);
    }
  }, [isPlaying, currentSentenceIndex, speak]);

  useEffect(() => {
    if (sentences.length > 0) {
      setProgress((currentSentenceIndex / sentences.length) * 100);
    }
  }, [currentSentenceIndex, sentences.length]);

  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (autoPlay && sentences.length > 0 && isSupported) {
      setIsPlaying(true);
    }
  }, [autoPlay, sentences.length, isSupported]);

  const togglePlayPause = () => {
    if (isPlaying) {
      window.speechSynthesis?.pause();
      setIsPlaying(false);
    } else {
      if (currentSentenceIndex === 0 && currentWordIndex === -1) {
        setIsPlaying(true);
      } else {
        window.speechSynthesis?.resume();
        setIsPlaying(true);
      }
    }
  };

  const handleStop = () => {
    window.speechSynthesis?.cancel();
    setIsPlaying(false);
    setCurrentSentenceIndex(0);
    setCurrentWordIndex(-1);
  };

  const handleSkipForward = () => {
    if (currentSentenceIndex < sentences.length - 1) {
      window.speechSynthesis?.cancel();
      setCurrentSentenceIndex((prev) => prev + 1);
      setCurrentWordIndex(-1);
    }
  };

  const handleSkipBackward = () => {
    if (currentSentenceIndex > 0) {
      window.speechSynthesis?.cancel();
      setCurrentSentenceIndex((prev) => prev - 1);
      setCurrentWordIndex(-1);
    }
  };

  const changeSpeed = (newSpeed: number) => {
    setSpeed(newSpeed);
    if (isPlaying) {
      window.speechSynthesis?.cancel();
    }
  };

  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

  const highlightText = (sentence: string, sentenceIdx: number) => {
    if (sentenceIdx !== currentSentenceIndex) {
      return <span>{sentence}</span>;
    }

    const words = sentence.split(/(\s+)/);
    let wordIdx = 0;

    return (
      <>
        {words.map((segment, idx) => {
          if (/^\s+$/.test(segment)) {
            return <span key={idx}>{segment}</span>;
          }

          const isCurrentWord = wordIdx === currentWordIndex;
          const isPastWord = wordIdx < currentWordIndex;
          const currentWordIdx = wordIdx;
          wordIdx++;

          return (
            <span
              key={idx}
              className={`transition-all duration-100 ${
                isCurrentWord
                  ? 'bg-yellow-300 dark:bg-yellow-600 text-gray-900 dark:text-gray-100 px-0.5 rounded'
                  : isPastWord
                  ? 'text-gray-500 dark:text-gray-400'
                  : ''
              }`}
            >
              {segment}
            </span>
          );
        })}
      </>
    );
  };

  if (!isSupported) {
    return (
      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-600 dark:text-red-400 text-sm">
        {t('reader.ttsNotSupported')}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="space-y-4">
      {/* Progress Bar */}
      <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Skip Backward */}
          <button
            onClick={handleSkipBackward}
            disabled={currentSentenceIndex === 0}
            className="p-2 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:scale-90 disabled:opacity-50 hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label={t('reader.skipBackward')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z" />
            </svg>
          </button>

          {/* Play/Pause */}
          <button
            onClick={togglePlayPause}
            className="p-3 bg-green-500 hover:bg-green-600 text-white rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 active:scale-90"
            aria-label={isPlaying ? t('reader.pause') : t('reader.play')}
          >
            {isPlaying ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {/* Skip Forward */}
          <button
            onClick={handleSkipForward}
            disabled={currentSentenceIndex >= sentences.length - 1}
            className="p-2 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:scale-90 disabled:opacity-50 hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label={t('reader.skipForward')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
            </svg>
          </button>

          {/* Stop */}
          <button
            onClick={handleStop}
            className="p-2 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:scale-90 hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label={t('reader.stop')}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 6h12v12H6z" />
            </svg>
          </button>
        </div>

        {/* Speed Control */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">{t('reader.speed')}:</span>
          <div className="flex gap-1">
            {speeds.map((s) => (
              <button
                key={s}
                onClick={() => changeSpeed(s)}
                className={`px-2 py-1 text-xs rounded transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:scale-90 ${
                  speed === s
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Current Position */}
      <div className="text-sm text-gray-500 dark:text-gray-400 text-center">
        {t('reader.sentence')} {currentSentenceIndex + 1} / {sentences.length}
      </div>

      {/* Highlighted Text */}
      <div className="prose prose-lg max-w-none dark:prose-invert">
        {sentences.map((sentence, idx) => (
          <p
            key={idx}
            className={`transition-all duration-200 ${
              idx === currentSentenceIndex
                ? 'bg-yellow-50 dark:bg-yellow-900/20 p-2 rounded-lg border-l-4 border-yellow-400'
                : idx < currentSentenceIndex
                ? 'opacity-50'
                : ''
            }`}
          >
            {highlightText(sentence, idx)}
          </p>
        ))}
      </div>
    </div>
  );
};

export default ReadAlong;