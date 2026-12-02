import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, RotateCcw, GripVertical, ChevronRight } from 'lucide-react';
import Button from '../ui/Button';


interface SentenceBuilderProps {
  sentence: string;
  sentenceZh: string;
  words: string[];
  darkMode?: boolean;
  onComplete?: (correct: boolean) => void;
}

const SentenceBuilder: React.FC<SentenceBuilderProps> = ({
  sentence,
  sentenceZh,
  words,
  darkMode = false,
  onComplete,
}) => {
  const [shuffledWords] = useState(() => [...words].sort(() => Math.random() - 0.5));
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [draggedWord, setDraggedWord] = useState<string | null>(null);

  const availableWords = useMemo(() => {
    const used = selectedWords;
    return shuffledWords.filter(w => {
      const usedIndex = used.indexOf(w);
      if (usedIndex === -1) return true;
      used.splice(usedIndex, 1);
      return false;
    });
  }, [shuffledWords, selectedWords]);

  const correctWords = sentence.split(' ');
  const isCorrect = selectedWords.join(' ') === sentence;

  const handleSelect = (word: string) => {
    if (isSubmitted) return;
    setSelectedWords([...selectedWords, word]);
  };

  const handleRemove = (index: number) => {
    if (isSubmitted) return;
    setSelectedWords(selectedWords.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (selectedWords.length === 0) return;
    setIsSubmitted(true);
    onComplete?.(isCorrect);
  };

  const handleReset = () => {
    setSelectedWords([]);
    setIsSubmitted(false);
    setDraggedWord(null);
  };

  const bgClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-text-muted' : 'text-text-muted';

  return (
    <div className={`${bgClass} rounded-control p-4 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
      <p className={`text-xs ${textSecondary} mb-2`}>{sentenceZh}</p>

      {/* Selected words area */}
      <div
        className={`min-h-[48px] p-2 rounded-control border-2 border-dashed mb-3 flex flex-wrap gap-1 items-center ${
          isSubmitted
            ? isCorrect
              ? 'border-green-400 bg-green-50 dark:bg-green-900/20'
              : 'border-red-400 bg-red-50 dark:bg-red-900/20'
            : 'border-gray-300 dark:border-gray-600'
        }`}
      >
        {selectedWords.length === 0 && (
          <span className="text-xs text-text-muted">Tap words to build the sentence</span>
        )}
        {selectedWords.map((word, i) => (
          <motion.button
            key={`${word}-${i}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => handleRemove(i)}
            className="px-2 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-lg text-sm"
          >
            {word}
          </motion.button>
        ))}
      </div>

      {/* Available words */}
      <div className="flex flex-wrap gap-2 mb-4">
        {shuffledWords.map((word, i) => {
          const isUsed = selectedWords.includes(word) &&
            selectedWords.filter(w => w === word).length >=
            shuffledWords.filter(w => w === word).length -
            availableWords.filter(w => w === word).length;

          return (
            <Button variant="ghost"
              key={`${word}-${i}`}
              onClick={() => handleSelect(word)}
              disabled={isUsed || isSubmitted}
              className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                isUsed || isSubmitted
                  ? 'opacity-30 cursor-not-allowed'
                  : `${darkMode ? 'bg-gray-700 text-text-muted hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'} cursor-pointer`
              }`}
            >
              {word}
            </Button>
          );
        })}
      </div>

      {/* Actions */}
      {!isSubmitted ? (
        <Button variant="primary"
          onClick={handleSubmit}
          disabled={selectedWords.length === 0}
          className="w-full py-2 bg-indigo-500 text-white rounded-control text-sm font-medium hover:bg-indigo-600 disabled:opacity-50 transition-all"
        >
          Check Sentence
        </Button>
      ) : (
        <div>
          <div className={`flex items-center gap-2 mb-2 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
            {isCorrect ? <CheckCircle className="w-4 h-4" /> : <RotateCcw className="w-4 h-4" />}
            <span className="text-sm font-medium">{isCorrect ? 'Correct!' : 'Try again'}</span>
          </div>
          {!isCorrect && (
            <p className="text-xs text-text-muted mb-2">
              Correct: {sentence}
            </p>
          )}
          <Button variant="ghost"
            onClick={handleReset}
            className="flex items-center gap-1 text-xs text-indigo-500"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </Button>
        </div>
      )}
    </div>
  );
};

export default SentenceBuilder;
