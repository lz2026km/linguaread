import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, RotateCcw } from 'lucide-react';
import Button from '../ui/Button';


interface ImageOption {
  id: string;
  imageUrl: string;
  label: string;
  labelZh: string;
  isCorrect: boolean;
}

interface ImageWordMatchProps {
  word: string;
  wordZh: string;
  options: ImageOption[];
  darkMode?: boolean;
  onComplete?: (correct: boolean) => void;
}

const ImageWordMatch: React.FC<ImageWordMatchProps> = ({
  word,
  wordZh,
  options,
  darkMode = false,
  onComplete,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const selectedOption = options.find(o => o.id === selectedId);
  const isCorrect = selectedOption?.isCorrect ?? false;

  const handleSelect = (id: string) => {
    if (isSubmitted) return;
    setSelectedId(id);
    setIsSubmitted(true);
    const option = options.find(o => o.id === id);
    onComplete?.(option?.isCorrect ?? false);
  };

  const handleReset = () => {
    setSelectedId(null);
    setIsSubmitted(false);
  };

  const bgClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-text-muted' : 'text-text-muted';

  return (
    <div className={`${bgClass} rounded-control p-4 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
      <div className="text-center mb-4">
        <p className={`text-lg font-bold ${textPrimary}`}>{word}</p>
        <p className={`text-sm ${textSecondary}`}>{wordZh}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {options.map(option => {
          const isSelected = selectedId === option.id;
          const showCorrect = isSubmitted && option.isCorrect;
          const showWrong = isSubmitted && isSelected && !option.isCorrect;

          return (
            <motion.button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              disabled={isSubmitted}
              whileHover={!isSubmitted ? { scale: 1.02 } : {}}
              whileTap={!isSubmitted ? { scale: 0.98 } : {}}
              className={`relative p-3 rounded-control border-2 transition-all ${
                showCorrect
                  ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                  : showWrong
                  ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                  : isSelected
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="aspect-square rounded-lg bg-gray-100 dark:bg-gray-700 mb-2 flex items-center justify-center text-3xl">
                {option.imageUrl ? (
                  <img src={option.imageUrl} alt={option.label} className="w-full h-full object-cover rounded-lg" />
                ) : (
                  <span>{option.label.charAt(0)}</span>
                )}
              </div>
              <p className={`text-xs font-medium ${textPrimary}`}>{option.label}</p>
              <p className={`text-xs ${textSecondary}`}>{option.labelZh}</p>
              {showCorrect && (
                <CheckCircle className="absolute top-2 right-2 w-5 h-5 text-green-500" />
              )}
            </motion.button>
          );
        })}
      </div>

      {isSubmitted && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-center"
        >
          {isCorrect ? (
            <p className="text-sm font-medium text-green-600">Correct!</p>
          ) : (
            <p className="text-sm text-red-600">
              The correct answer is: {options.find(o => o.isCorrect)?.label}
            </p>
          )}
          <Button variant="ghost"
            onClick={handleReset}
            className="mt-2 flex items-center gap-1 mx-auto text-xs text-indigo-500"
          >
            <RotateCcw className="w-3 h-3" /> Try again
          </Button>
        </motion.div>
      )}
    </div>
  );
};

export default ImageWordMatch;
