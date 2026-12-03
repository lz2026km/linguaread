import { FastForward, Pause, Play, Rewind, Square } from 'lucide-react';
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { getTTSKaraokeService, type PlaybackState } from '../../services/ttsKaraoke';
import { splitWords } from './readerText';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import Button from '../ui/Button';


interface ReadAlongProps {
  text: string;
  autoPlay?: boolean;
  speed?: number;
}

const OWNER = 'read-along';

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
  const [sentences, setSentences] = useState(service.getSentences());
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
    service.acquire(OWNER);
    const initialized = service.initialize(text);
    if (!initialized) {
      setIsSupported(false);
      service.release(OWNER);
      return;
    }

    setSpeed(initialSpeed);
    service.setSpeed(initialSpeed);
    autoPlayedRef.current = false;
    setSentences(service.getSentences());
    setState(service.getState());

    const unsubscribe = service.onStateChange(setState);
    return () => {
      unsubscribe();
      service.release(OWNER);
      setSentences([]);
      setState(service.getState());
    };
  }, [text, service, initialSpeed]);

  useEffect(() => {
    if (autoPlay && isSupported && !autoPlayedRef.current) {
      autoPlayedRef.current = true;
      service.acquire(OWNER);
      service.play(OWNER);
    }
  }, [autoPlay, isSupported, service, text]);

  const isPlaying = state.isPlaying;
  const currentSentenceIndex = state.currentSentenceIndex;
  const currentWordIndex = state.currentWordIndex;
  const progress = state.progress;

  const togglePlayPause = () => {
    service.acquire(OWNER);
    service.togglePlayPause(OWNER);
  };

  const handleStop = () => {
    service.stop(OWNER);
  };

  const handleSkipForward = () => {
    service.skipForward(OWNER);
  };

  const handleSkipBackward = () => {
    service.skipBackward(OWNER);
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

    const tokens = splitWords(sentence);
    const pieces: React.ReactNode[] = [];
    let cursor = 0;
    tokens.forEach((token) => {
      if (token.start > cursor) {
        pieces.push(<span key={`gap-${cursor}`}>{sentence.slice(cursor, token.start)}</span>);
      }
      cursor = token.end;
      if (!token.isWord) {
        pieces.push(<span key={`token-${token.start}`}>{token.text}</span>);
        return;
      }
      const isCurrentWord = token.wordIndex === currentWordIndex;
      const isPastWord = token.wordIndex < currentWordIndex;
      pieces.push(
        <span
          key={`token-${token.start}`}
          className={`transition-all duration-100 ${
            isCurrentWord
              ? 'bg-yellow-300 dark:bg-yellow-600 text-gray-900 dark:text-gray-100 px-0.5 rounded'
              : isPastWord
                ? 'text-text-muted'
                : ''
          }`}
        >
          {token.text}
        </span>
      );
    });
    if (cursor < sentence.length) {
      pieces.push(<span key="tail">{sentence.slice(cursor)}</span>);
    }
    return <>{pieces}</>;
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
            <Rewind className="w-5 h-5" />
          </Button>

          {/* Play/Pause */}
          <Button variant="ghost"
            onClick={togglePlayPause}
            className="p-3 bg-green-500 hover:bg-green-600 text-white rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 active:scale-90"
            aria-label={isPlaying ? t('reader.pause') : t('reader.play')}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6" />
            ) : (
              <Play className="w-6 h-6" />
            )}
          </Button>

          {/* Skip Forward */}
          <Button variant="ghost"
            onClick={handleSkipForward}
            disabled={currentSentenceIndex >= sentences.length - 1}
            className="p-2 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 disabled:opacity-50 hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label={t('reader.skipForward')}
          >
            <FastForward className="w-5 h-5" />
          </Button>

          {/* Stop */}
          <Button variant="ghost"
            onClick={handleStop}
            className="p-2 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label={t('reader.stop')}
          >
            <Square className="w-5 h-5" />
          </Button>
        </div>

        {/* Speed Control */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 dark:text-text-muted">{t('reader.speed')}:</span>
          <div className="flex gap-1">
            {speeds.map((s) => (
              <Button variant="ghost"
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
