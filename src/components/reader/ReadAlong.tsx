import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { getTTSKaraokeService, type PlaybackState } from '../../services/ttsKaraoke';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import Button from '../ui/Button';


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
  const prefersReducedMotion = usePrefersReducedMotion();
  const service = getTTSKaraokeService();
  const [state, setState] = useState<PlaybackState>(() => service.getState());
  const [speed, setSpeed] = useState(initialSpeed);
  const [sentences, setSentences] = useState<SpeechSegment[]>([]);
  const [isSupported, setIsSupported] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const autoPlayedRef = useRef(false);

  // 初始化：使用统一的跟读服务，避免重复的句子切分与边界处理逻辑
  useEffect(() => {
    if (!service.isSupported()) {
      setIsSupported(false);
      return;
    }

    setIsSupported(true);
    service.stop();
    const initialized = service.initialize(text);
    if (!initialized) {
      setIsSupported(false);
      return;
    }

    setSpeed(initialSpeed);
    service.setSpeed(initialSpeed);
    autoPlayedRef.current = false;
    setSentences(
      service.getSentences().map((s) => ({ text: s.text, start: s.start, end: s.end }))
    );
    setState(service.getState());

    const unsubscribe = service.onStateChange(setState);
    return () => {
      unsubscribe();
      service.stop();
    };
  }, [text, service, initialSpeed]);

  useEffect(() => {
    if (autoPlay && isSupported && !autoPlayedRef.current) {
      autoPlayedRef.current = true;
      service.play();
    }
  }, [autoPlay, isSupported, service, text]);

  const isPlaying = state.isPlaying;
  const currentSentenceIndex = state.currentSentenceIndex;
  const currentWordIndex = state.currentWordIndex;
  const progress = state.progress;

  const togglePlayPause = () => {
    service.togglePlayPause();
  };

  const handleStop = () => {
    service.stop();
  };

  const handleSkipForward = () => {
    service.skipForward();
  };

  const handleSkipBackward = () => {
    service.skipBackward();
  };

  const changeSpeed = (newSpeed: number) => {
    setSpeed(newSpeed);
    service.setSpeed(newSpeed);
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
          wordIdx++;

          return (
            <span
              key={idx}
              className={`transition-all duration-100 ${
                isCurrentWord
                  ? 'bg-yellow-300 dark:bg-yellow-600 text-gray-900 dark:text-gray-100 px-0.5 rounded'
                  : isPastWord
                  ? 'text-text-muted'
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
          initial={prefersReducedMotion ? false : { width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Skip Backward */}
          <Button variant="ghost"
            onClick={handleSkipBackward}
            disabled={currentSentenceIndex === 0}
            className="p-2 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 disabled:opacity-50 hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label={t('reader.skipBackward')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z" />
            </svg>
          </Button>

          {/* Play/Pause */}
          <Button variant="ghost"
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
          </Button>

          {/* Skip Forward */}
          <Button variant="ghost"
            onClick={handleSkipForward}
            disabled={currentSentenceIndex >= sentences.length - 1}
            className="p-2 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 disabled:opacity-50 hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label={t('reader.skipForward')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
            </svg>
          </Button>

          {/* Stop */}
          <Button variant="ghost"
            onClick={handleStop}
            className="p-2 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label={t('reader.stop')}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 6h12v12H6z" />
            </svg>
          </Button>
        </div>

        {/* Speed Control */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 dark:text-text-muted">{t('reader.speed')}:</span>
          <div className="flex gap-1">
            {speeds.map((s) => (
              <Button variant="primary"
                key={s}
                onClick={() => changeSpeed(s)}
                className={`px-2 py-1 text-xs rounded transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 ${
                  speed === s
                    ? 'bg-indigo-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {s}x
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Current Position */}
      <div className="text-sm text-text-muted text-center">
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
            {highlightText(sentence.text, idx)}
          </p>
        ))}
      </div>
    </div>
  );
};

export default ReadAlong;
