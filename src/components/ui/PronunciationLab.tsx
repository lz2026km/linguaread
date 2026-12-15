import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, RotateCcw, CheckCircle, XCircle, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/useApp';
import { analyzePronunciation, type PronunciationAnalysis } from '../../services/ai/pronunciationAnalyzer';
import Button from './Button';
import { useTranslation } from 'react-i18next';


interface PronunciationLabProps {
  words?: string[];
  onClose?: () => void;
}

const DEFAULT_WORDS = [
  'beautiful', 'environment', 'government', 'particularly',
  'extraordinary', 'pronunciation', 'architecture', 'Wednesday',
  'lieutenant', 'chocolate', 'temperature', 'knowledge',
];

const PronunciationLab: React.FC<PronunciationLabProps> = ({
  words = DEFAULT_WORDS,
}) => {
  const { darkMode } = useApp();
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [analysis, setAnalysis] = useState<PronunciationAnalysis | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [attempts, setAttempts] = useState<Record<string, 'correct' | 'incorrect'>>({});

  const currentWord = words[currentIndex];

  const handleAnalyze = useCallback(() => {
    const result = analyzePronunciation(currentWord);
    setAnalysis(result);
    setShowDetails(true);
  }, [currentWord]);

  const handleCheck = (correct: boolean) => {
    setAttempts(prev => ({
      ...prev,
      [currentWord]: correct ? 'correct' : 'incorrect',
    }));
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % words.length);
    setAnalysis(null);
    setShowDetails(false);
  };

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + words.length) % words.length);
    setAnalysis(null);
    setShowDetails(false);
  };

  const handleReset = () => {
    setAttempts({});
    setCurrentIndex(0);
    setAnalysis(null);
    setShowDetails(false);
  };

  const correctCount = Object.values(attempts).filter(a => a === 'correct').length;

  return (
    <div className={`rounded-card overflow-hidden border ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      <div className={`px-4 py-3 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Volume2 className={`w-5 h-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
            <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              Pronunciation Lab
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              {correctCount}/{Object.keys(attempts).length}
            </span>
            <Button aria-label="重新开始" variant="ghost"
              onClick={handleReset}
              className={`p-1.5 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <Button aria-label="上一句" variant="ghost"
            onClick={handlePrev}
            className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
          </Button>
          <span className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
            {currentIndex + 1} / {words.length}
          </span>
          <Button aria-label="下一句" variant="ghost"
            onClick={handleNext}
            className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        <div className="text-center mb-6">
          <motion.div
            key={currentWord}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`text-3xl font-bold mb-2 ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}
          >
            {currentWord}
          </motion.div>
          {attempts[currentWord] && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`inline-flex items-center gap-1 text-sm ${
                attempts[currentWord] === 'correct' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {attempts[currentWord] === 'correct' ? (
                <><CheckCircle className="w-4 h-4" /> {t('miscUi.correct', 'Correct')}</>
              ) : (
                <><XCircle className="w-4 h-4" /> {t('miscUi.tryAgain', 'Try again')}</>
              )}
            </motion.div>
          )}
        </div>

        <div className="flex justify-center gap-3 mb-6">
          <Button variant="primary"
            onClick={handleAnalyze}
            className={`px-4 py-2 rounded-control text-sm font-medium transition-all ${
              darkMode
                ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                : 'bg-indigo-500 text-white hover:bg-indigo-600'
            }`}
          >
            Show IPA & Tips
          </Button>
        </div>

        <AnimatePresence>
          {showDetails && analysis && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className={`p-4 rounded-control mb-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <div className="text-center mb-3">
                  <p className={`text-2xl font-mono ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                    {analysis.phoneticTranscription}
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className={`text-xs font-medium mb-1 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                      Syllables
                    </p>
                    <div className="flex gap-1.5 justify-center">
                      {analysis.syllables.map((syllable, i) => (
                        <span
                          key={i}
                          className={`px-2 py-1 rounded text-sm ${
                            syllable.stressed
                              ? 'bg-indigo-500 text-white font-bold'
                              : darkMode
                                ? 'bg-gray-600 text-text-muted'
                                : 'bg-gray-200 text-gray-600'
                          }`}
                        >
                          {syllable.text}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className={`text-xs font-medium mb-1 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                      Stress Pattern
                    </p>
                    <p className={`text-sm ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
                      {analysis.stressPattern.description}
                    </p>
                  </div>

                  {analysis.commonErrors.length > 0 && (
                    <div>
                      <p className={`text-xs font-medium mb-1 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                        Common Errors
                      </p>
                      {analysis.commonErrors.map((error, i) => (
                        <div key={i} className={`text-sm ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
                          <p className="font-medium">{error.description}</p>
                          <p className="text-xs opacity-75">{error.example}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {analysis.improvementSuggestions.length > 0 && (
                    <div>
                      <p className={`text-xs font-medium mb-1 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                        Tips
                      </p>
                      {analysis.improvementSuggestions.map((tip, i) => (
                        <p key={i} className={`text-sm ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
                          {tip}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-2 justify-center">
                <Button variant="success"
                  onClick={() => handleCheck(true)}
                  className="px-4 py-2 rounded-control bg-green-500 text-white text-sm font-medium hover:bg-green-600"
                >
                  <CheckCircle className="w-4 h-4 inline mr-1" />
                  Got it right
                </Button>
                <Button variant="danger"
                  onClick={() => handleCheck(false)}
                  className="px-4 py-2 rounded-control bg-red-500 text-white text-sm font-medium hover:bg-red-600"
                >
                  <XCircle className="w-4 h-4 inline mr-1" />
                  Need practice
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-4">
          <div className="flex gap-1.5 justify-center">
            {words.map((_, i) => (
              <Button variant="ghost"
                key={i}
                onClick={() => {
                  setCurrentIndex(i);
                  setAnalysis(null);
                  setShowDetails(false);
                }}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === currentIndex
                    ? 'bg-indigo-500'
                    : attempts[words[i]]
                      ? attempts[words[i]] === 'correct'
                        ? 'bg-green-500'
                        : 'bg-red-500'
                      : darkMode
                        ? 'bg-gray-600'
                        : 'bg-gray-300'
                }`}
               />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PronunciationLab;

