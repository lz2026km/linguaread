import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import Button from '../ui/Button';
import { useTranslation } from 'react-i18next';
import { shuffleArray } from '../../utils/dedupe';


interface MatchPair {
  id: string;
  left: string;
  right: string;
}

interface MatchPairsProps {
  pairs: MatchPair[];
  darkMode?: boolean;
  onComplete?: (score: number) => void;
}

const MatchPairs: React.FC<MatchPairsProps> = ({
  pairs,
  darkMode = false,
  onComplete,
}) => {
  const { t } = useTranslation();
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Set<string>>(new Set());
  const [wrongPairs, setWrongPairs] = useState<Set<string>>(new Set());
  const [isComplete, setIsComplete] = useState(false);
  const wrongPairTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (wrongPairTimerRef.current) clearTimeout(wrongPairTimerRef.current);
  }, []);

  const shuffledRight = React.useMemo(() => shuffleArray(pairs), [pairs]);

  const handleLeftClick = (id: string) => {
    if (matchedPairs.has(id)) return;
    setSelectedLeft(id);
    setWrongPairs(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const handleRightClick = useCallback((rightItem: MatchPair) => {
    if (!selectedLeft) return;
    if (matchedPairs.has(selectedLeft)) return;

    const leftPair = pairs.find(p => p.id === selectedLeft);
    if (!leftPair) return;

    if (leftPair.right === rightItem.right) {
      const newMatched = new Set(matchedPairs);
      newMatched.add(selectedLeft);
      setMatchedPairs(newMatched);
      setSelectedLeft(null);

      if (newMatched.size === pairs.length) {
        setIsComplete(true);
        onComplete?.(100);
      }
    } else {
      setWrongPairs(prev => new Set(prev).add(selectedLeft));
      if (wrongPairTimerRef.current) clearTimeout(wrongPairTimerRef.current);
      wrongPairTimerRef.current = setTimeout(() => {
        wrongPairTimerRef.current = null;
        setSelectedLeft(null);
        setWrongPairs(prev => {
          const next = new Set(prev);
          next.delete(selectedLeft);
          return next;
        });
      }, 800);
    }
  }, [selectedLeft, matchedPairs, pairs, onComplete]);

  const handleReset = () => {
    setSelectedLeft(null);
    setMatchedPairs(new Set());
    setWrongPairs(new Set());
    setIsComplete(false);
  };

  const bgClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';

  return (
    <div className={`${bgClass} rounded-control p-4 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
      <div className="grid grid-cols-2 gap-3">
        {/* Left column */}
        <div className="space-y-2">
          {pairs.map(pair => {
            const isMatched = matchedPairs.has(pair.id);
            const isWrong = wrongPairs.has(pair.id);
            const isSelected = selectedLeft === pair.id;
            return (
              <motion.button
                key={pair.id}
                onClick={() => handleLeftClick(pair.id)}
                disabled={isMatched}
                animate={isWrong ? { x: [0, -5, 5, -5, 5, 0] } : {}}
                className={`w-full p-3 rounded-control text-sm text-left transition-all ${
                  isMatched
                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-300'
                    : isWrong
                    ? 'bg-red-50 dark:bg-red-900/20 border border-red-300 dark:border-red-700'
                    : isSelected
                    ? 'bg-indigo-50 dark:bg-indigo-900/20 border-2 border-indigo-500'
                    : `${darkMode ? 'bg-gray-700 border-gray-600 hover:border-gray-500' : 'bg-gray-50 border-gray-200 hover:border-gray-300'} border`
                }`}
              >
                <div className="flex items-center gap-2">
                  {isMatched && <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />}
                  {isWrong && <XCircle className="w-4 h-4 text-red-500 shrink-0" />}
                  <span className={textPrimary}>{pair.left}</span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Right column */}
        <div className="space-y-2">
          {shuffledRight.map(pair => {
            const isMatched = Array.from(matchedPairs).some(id => {
              const p = pairs.find(pp => pp.id === id);
              return p?.right === pair.right;
            });
            return (
              <Button variant="ghost"
                key={pair.id}
                onClick={() => handleRightClick(pair)}
                disabled={isMatched}
                className={`w-full p-3 rounded-control text-sm text-left transition-all ${
                  isMatched
                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-300'
                    : `${darkMode ? 'bg-gray-700 border-gray-600 hover:border-indigo-500' : 'bg-gray-50 border-gray-200 hover:border-indigo-300'} border`
                }`}
              >
                {pair.right}
              </Button>
            );
          })}
        </div>
      </div>

      {isComplete && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-center"
        >
          <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
          <p className={`text-sm font-medium ${textPrimary}`}>{t('exercisePrompts.allMatched', 'All matched!')}</p>
          <Button variant="ghost"
            onClick={handleReset}
            className="mt-2 flex items-center gap-1 mx-auto text-xs text-indigo-500 hover:text-indigo-600"
          >
            <RotateCcw className="w-3 h-3" /> {t('exercisePrompts.playAgain', 'Play again')}
          </Button>
        </motion.div>
      )}
    </div>
  );
};

export default MatchPairs;
