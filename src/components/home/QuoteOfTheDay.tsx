import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, Copy, Check, Quote, SkipForward } from 'lucide-react';
import { useApp } from '../../context/useApp';
import Button from '../ui/Button';


interface QuoteData {
  text: string;
  author: string;
  category: string;
}

interface QuoteOfTheDayProps {
  quotes: QuoteData[];
}

const getDayOfYear = (): number => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
};

const CATEGORY_COLORS: Record<string, string> = {
  motivation: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  wisdom: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  life: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  success: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
  love: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
  education: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
};

const QuoteOfTheDay: React.FC<QuoteOfTheDayProps> = ({ quotes }) => {
  const { t, i18n } = useTranslation();
  const { darkMode } = useApp();
  const lang = i18n.language;
  const dayOfYear = getDayOfYear();
  const [offset, setOffset] = useState(0);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
  }, []);

  const flashCopied = useCallback(() => {
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      copyTimerRef.current = null;
      setCopied(false);
    }, 2000);
  }, []);

  const currentQuote = useMemo(() => {
    if (!quotes || quotes.length === 0) return null;
    return quotes[(dayOfYear + offset) % quotes.length];
  }, [quotes, dayOfYear, offset]);

  const handleSpeak = useCallback(() => {
    if (!currentQuote) return;
    const utterance = new SpeechSynthesisUtterance(currentQuote.text);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    speechSynthesis.speak(utterance);
  }, [currentQuote]);

  const handleCopy = useCallback(async () => {
    if (!currentQuote) return;
    const textToCopy = `"${currentQuote.text}" —${currentQuote.author}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      flashCopied();
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = textToCopy;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      flashCopied();
    }
  }, [currentQuote, flashCopied]);

  const handleNextQuote = useCallback(() => {
    setOffset(prev => prev + 1);
    setCopied(false);
  }, []);

  if (!currentQuote) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`p-5 rounded-card text-center ${
          darkMode ? 'bg-gray-800' : 'bg-white'
        } shadow-e1 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}
      >
        <Quote className={`w-8 h-8 mx-auto mb-2 ${darkMode ? 'text-gray-600' : 'text-text-muted'}`} />
        <p className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
          {lang === 'zh-CN' ? '暂无名言数据' : 'No quotes available'}
        </p>
      </motion.div>
    );
  }

  const categoryColor = CATEGORY_COLORS[currentQuote.category] || CATEGORY_COLORS.motivation;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
    >
      <div className="flex items-center gap-2 mb-3 px-1">
        <Quote className={`w-5 h-5 ${darkMode ? 'text-pink-400' : 'text-pink-600'}`} />
        <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          {t('home.quoteOfDay')}
        </h2>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuote.text + offset}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="relative overflow-hidden rounded-card"
        >
          <div className={`absolute inset-0 ${
            darkMode
              ? 'bg-gradient-to-br from-pink-900/80 via-rose-900/80 to-violet-900/80'
              : 'bg-gradient-to-br from-pink-500 via-rose-500 to-violet-500'
          }`} />
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute left-1/4 -bottom-8 w-28 h-28 bg-white/5 rounded-full blur-xl" />
            <Quote className="absolute right-4 top-4 w-16 h-16 text-white/10" />
          </div>

          <div className="relative z-10 p-5">
            <div className="flex items-center justify-between mb-4">
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColor}`}>
                {currentQuote.category}
              </span>
              <div className="flex items-center gap-1">
                <Button variant="ghost"
                  onClick={handleSpeak}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                  aria-label="朗读名言"
                >
                  <Volume2 className="w-3.5 h-3.5 text-white" />
                </Button>
                <Button variant="ghost"
                  onClick={handleCopy}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                  aria-label="复制名言"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-green-300" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-white" />
                  )}
                </Button>
              </div>
            </div>

            <blockquote className="mb-4">
              <p className="text-white text-base sm:text-lg italic leading-relaxed font-light">
                &ldquo;{currentQuote.text}&rdquo;
              </p>
            </blockquote>

            <div className="flex items-center justify-between">
              <p className="text-white text-sm font-medium">
                —{currentQuote.author}
              </p>
              <Button variant="ghost"
                onClick={handleNextQuote}
                className="flex items-center gap-1 text-xs text-white hover:text-white transition-colors"
              >
                <SkipForward className="w-3 h-3" />
                {lang === 'zh-CN' ? '换一个' : 'Next'}
              </Button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

export default QuoteOfTheDay;

