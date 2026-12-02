import React, { useMemo, useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, Plus, SkipForward, BookOpen } from 'lucide-react';
import { useApp } from '../../context/useApp';
import { VocabularyItem } from '../../types';
import Button from '../ui/Button';


interface WordOfTheDayProps {
  words: VocabularyItem[];
}

const getDayOfYear = (): number => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
};

const WordOfTheDay: React.FC<WordOfTheDayProps> = ({ words }) => {
  const { t, i18n } = useTranslation();
  const { darkMode, addToFavorites, isFavorited } = useApp();
  const lang = i18n.language;
  const dayOfYear = getDayOfYear();
  const [offset, setOffset] = useState(0);

  const currentIndex = useMemo(() => {
    if (!words || words.length === 0) return -1;
    return (dayOfYear + offset) % words.length;
  }, [words, dayOfYear, offset]);

  const word = useMemo(() => {
    if (currentIndex < 0 || !words || words.length === 0) return null;
    return words[currentIndex];
  }, [words, currentIndex]);

  const handleSpeak = useCallback(() => {
    if (!word) return;
    const utterance = new SpeechSynthesisUtterance(word.word);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  }, [word]);

  const handleAddToVocabulary = useCallback(() => {
    if (!word) return;
    if (isFavorited(word.word)) return;
    addToFavorites({
      id: `wotd-${Date.now()}`,
      word: word.word,
      phonetic: word.phonetic,
      definition: word.meaning,
      partOfSpeech: '',
      exampleSentence: word.example || '',
      articleTitle: lang === 'zh-CN' ? '每日一词' : 'Word of the Day',
      createdAt: new Date().toISOString(),
    });
  }, [word, isFavorited, addToFavorites, lang]);

  const handleNextWord = useCallback(() => {
    setOffset(prev => prev + 1);
  }, []);

  if (!word) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`p-5 rounded-card text-center ${
          darkMode ? 'bg-gray-800' : 'bg-surface'
        } shadow-e1 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}
      >
        <BookOpen className={`w-8 h-8 mx-auto mb-2 ${darkMode ? 'text-gray-600' : 'text-text-muted'}`} />
        <p className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
          {lang === 'zh-CN' ? '暂无词汇数据' : 'No vocabulary data available'}
        </p>
      </motion.div>
    );
  }

  const alreadyAdded = isFavorited(word.word);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex items-center gap-2 mb-3 px-1">
        <BookOpen className={`w-5 h-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
        <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          {t('home.wordOfDay')}
        </h2>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={word.word + offset}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="relative overflow-hidden rounded-card"
        >
          <div className={`absolute inset-0 ${
            darkMode
              ? 'bg-gradient-to-br from-indigo-900/80 via-violet-900/80 to-slate-900/80'
              : 'bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-500'
          }`} />
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -left-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl" />
          </div>

          <div className="relative z-10 p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-white font-medium uppercase tracking-wider">
                {lang === 'zh-CN' ? '每日一词' : 'Word of the Day'}
              </span>
              <Button variant="ghost"
                onClick={handleSpeak}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                aria-label="Pronounce"
              >
                <Volume2 className="w-4 h-4 text-white" />
              </Button>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">
              {word.word}
            </h3>
            {word.phonetic && (
              <p className="text-white text-sm mb-3 font-mono">{word.phonetic}</p>
            )}

            <p className="text-white/90 text-sm mb-3 leading-relaxed">
              {word.meaning}
            </p>

            {word.example && (
              <div className="bg-white/10 rounded-lg p-3 mb-4">
                <p className="text-white text-xs italic leading-relaxed">
                  &ldquo;{word.example}&rdquo;
                </p>
              </div>
            )}

            <div className="flex items-center gap-2">
              <Button variant="ghost"
                onClick={handleAddToVocabulary}
                disabled={alreadyAdded}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  alreadyAdded
                    ? 'bg-white/10 text-white/85 cursor-not-allowed'
                    : 'bg-surface text-indigo-600 hover:bg-white/90 active:scale-95'
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                {alreadyAdded
                  ? (lang === 'zh-CN' ? '已添加' : 'Added')
                  : (lang === 'zh-CN' ? '添加到词表' : 'Add to Vocab')}
              </Button>
              <Button variant="ghost"
                onClick={handleNextWord}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 text-white hover:bg-white/20 transition-all active:scale-95"
              >
                <SkipForward className="w-3.5 h-3.5" />
                {lang === 'zh-CN' ? '下一个' : 'Next'}
              </Button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

export default WordOfTheDay;

