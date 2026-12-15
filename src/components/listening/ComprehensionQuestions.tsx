import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, ChevronRight, Trophy, RotateCcw } from 'lucide-react';
import type { ComprehensionQuestion } from '../../data/listening/listeningLessons';
import Button from '../ui/Button';
import { useTranslation } from 'react-i18next';


interface ComprehensionQuestionsProps {
  questions: ComprehensionQuestion[];
  onComplete?: (score: number) => void;
  darkMode?: boolean;
}

const ComprehensionQuestions: React.FC<ComprehensionQuestionsProps> = ({
  questions,
  onComplete,
  darkMode = false,
}) => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));
  const [isComplete, setIsComplete] = useState(false);

  const currentQuestion = questions[currentIndex];

  const handleAnswer = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);
    const newAnswers = [...answers];
    newAnswers[currentIndex] = index;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      const correctCount = answers.filter((a, i) => a === questions[i].correctAnswer).length;
      const score = Math.round((correctCount / questions.length) * 100);
      setIsComplete(true);
      onComplete?.(score);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswers(new Array(questions.length).fill(null));
    setIsComplete(false);
  };

  const correctCount = answers.filter((a, i) => a === questions[i].correctAnswer).length;
  const score = Math.round((correctCount / questions.length) * 100);

  if (isComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`rounded-card p-6 text-center ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-e1 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}
      >
        <Trophy className="w-12 h-12 mx-auto mb-3 text-amber-500" />
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('listeningUi.quizComplete', 'Quiz Complete!')}</h3>
        <div className="text-4xl font-bold text-indigo-500 mb-2">{score}%</div>
        <p className="text-sm text-text-muted mb-4">
          {t('listeningUi.correctCount', { correct: correctCount, total: questions.length, defaultValue: '{{correct}} / {{total}} correct' })}
        </p>
        <Button variant="primary"
          onClick={handleRetry}
          className="flex items-center gap-2 mx-auto px-4 py-2 bg-indigo-500 text-white rounded-control hover:bg-indigo-600 transition-colors"
        >
          <RotateCcw className="w-4 h-4" /> {t('listeningUi.tryAgain', 'Try Again')}
        </Button>
      </motion.div>
    );
  }

  return (
    <div className={`rounded-card overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-e1 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700 dark:text-text-muted">
          Question {currentIndex + 1} of {questions.length}
        </span>
        <div className="flex gap-1">
          {questions.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i < currentIndex
                  ? answers[i] === questions[i].correctAnswer
                    ? 'bg-green-500'
                    : 'bg-red-500'
                  : i === currentIndex
                  ? 'bg-indigo-500'
                  : 'bg-gray-200 dark:bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Question */}
      <div className="p-4">
        <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
          {currentQuestion.question}
        </p>
        <p className="text-xs text-text-muted mb-4">
          {currentQuestion.questionZh}
        </p>

        {/* Options */}
        <div className="space-y-2">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isAnswerCorrect = index === currentQuestion.correctAnswer;
            let optionStyle = '';
            if (showResult) {
              if (isAnswerCorrect) optionStyle = 'border-green-500 bg-green-50 dark:bg-green-900/20';
              else if (isSelected && !isAnswerCorrect) optionStyle = 'border-red-500 bg-red-50 dark:bg-red-900/20';
              else optionStyle = 'border-gray-200 dark:border-gray-700 opacity-50';
            } else {
              optionStyle = isSelected
                ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300';
            }

            return (
              <Button variant="outline"
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={showResult}
                className={`w-full text-left p-3 rounded-control border transition-all text-sm ${optionStyle}`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-700 dark:text-text-muted">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  <span className="text-gray-900 dark:text-white">{option}</span>
                  <span className="text-xs text-text-muted ml-auto">
                    {currentQuestion.optionsZh[index]}
                  </span>
                  {showResult && isAnswerCorrect && (
                    <CheckCircle className="w-4 h-4 text-green-500 ml-2" />
                  )}
                  {showResult && isSelected && !isAnswerCorrect && (
                    <XCircle className="w-4 h-4 text-red-500 ml-2" />
                  )}
                </div>
              </Button>
            );
          })}
        </div>

        {/* Explanation */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 p-3 rounded-control bg-gray-50 dark:bg-gray-700/50"
            >
              <p className="text-xs text-gray-600 dark:text-text-muted">
                {currentQuestion.explanation}
              </p>
              <p className="text-xs text-text-muted mt-1">
                {currentQuestion.explanationZh}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Next button */}
        {showResult && (
          <Button variant="ghost"
            onClick={handleNext}
            className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 bg-indigo-500 text-white dark:text-white rounded-control hover:bg-indigo-600 transition-colors font-medium text-sm"
          >
            {currentIndex < questions.length - 1 ? (
              <>{t('listeningUi.next', 'Next')} <ChevronRight className="w-4 h-4" /></>
            ) : (
              <>{t('listeningUi.seeResults', 'See Results')} <Trophy className="w-4 h-4" /></>
            )}
          </Button>
        )}
      </div>
    </div>
  );
};

export default ComprehensionQuestions;
