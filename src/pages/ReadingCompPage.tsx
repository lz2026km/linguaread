import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen, Clock, CheckCircle, ChevronRight, Filter, ArrowLeft, Trophy,
} from 'lucide-react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import {
  readingComprehensions, getReadingComprehensionsByLevel, READING_LEVELS,
  type ReadingComprehension,
} from '../data/reading/readingComprehensions';
import { useApp } from '../context/useApp';

const ReadingCompPage: React.FC = () => {
  const { darkMode } = useApp();
  const navigate = useNavigate();
  const [selectedLevel, setSelectedLevel] = useState('elementary');
  const [activePassage, setActivePassage] = useState<ReadingComprehension | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [timerActive, setTimerActive] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [activeTab, setActiveTab] = useState<'mcq' | 'fill' | 'match'>('mcq');

  const filteredPassages = useMemo(
    () => getReadingComprehensionsByLevel(selectedLevel),
    [selectedLevel]
  );

  const bgClass = darkMode ? 'bg-gray-900' : 'bg-gray-50';
  const cardBg = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500';

  const startPassage = (passage: ReadingComprehension) => {
    setActivePassage(passage);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswers(new Array(passage.questions.length).fill(null));
    setIsComplete(false);
    setElapsedTime(0);
    setTimerActive(true);
    setActiveTab('mcq');
  };

  const handleAnswer = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = index;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (activePassage && currentQuestionIndex < activePassage.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setTimerActive(false);
      setIsComplete(true);
    }
  };

  const handleBack = () => {
    if (isComplete || showResult || currentQuestionIndex > 0) {
      setIsComplete(false);
      setActivePassage(null);
    } else {
      setActivePassage(null);
    }
  };

  const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  React.useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (timerActive && !isComplete) {
      interval = setInterval(() => setElapsedTime(e => e + 1), 1000);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [timerActive, isComplete]);

  if (activePassage) {
    const questions = activePassage.questions;
    const correctCount = answers.filter((a, i) => a === questions[i].correctAnswer).length;
    const score = Math.round((correctCount / questions.length) * 100);

    return (
      <div className={`min-h-screen ${bgClass}`}>
        <Header title={activePassage.titleZh} />
        <main className="pt-20 pb-24 px-3 sm:px-4 max-w-3xl mx-auto space-y-4">
          <div className="flex items-center justify-between">
            <button onClick={handleBack} className="flex items-center gap-2 text-sm text-indigo-500">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Clock className="w-4 h-4" /> {formatTime(elapsedTime)}
            </div>
          </div>

          {/* Passage */}
          <div className={`${cardBg} rounded-xl p-4 border`}>
            <h2 className={`text-lg font-bold ${textPrimary} mb-3`}>{activePassage.title}</h2>
            <div className={`text-sm leading-relaxed ${textSecondary} whitespace-pre-line`}>
              {activePassage.passage}
            </div>
            {showTranslation && (
              <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400 whitespace-pre-line">
                  {activePassage.passageZh}
                </p>
              </div>
            )}
            <button
              onClick={() => setShowTranslation(!showTranslation)}
              className="mt-3 text-xs text-indigo-500 hover:text-indigo-600"
            >
              {showTranslation ? 'Hide' : 'Show'} Translation
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
            {[
              { id: 'mcq' as const, label: 'Multiple Choice' },
              { id: 'fill' as const, label: 'Fill in Blank' },
              { id: 'match' as const, label: 'Matching' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2 text-xs font-medium rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* MCQ */}
          {activeTab === 'mcq' && !isComplete && (
            <div className={`${cardBg} rounded-xl p-4 border`}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Q{currentQuestionIndex + 1} / {questions.length}
                </span>
                <div className="flex gap-1">
                  {questions.map((_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i < currentQuestionIndex
                          ? answers[i] === questions[i].correctAnswer ? 'bg-green-500' : 'bg-red-500'
                          : i === currentQuestionIndex ? 'bg-indigo-500' : 'bg-gray-200 dark:bg-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className={`text-sm font-medium ${textPrimary} mb-4`}>
                {questions[currentQuestionIndex].question}
              </p>
              <div className="space-y-2">
                {questions[currentQuestionIndex].options.map((opt, i) => {
                  const isSelected = selectedAnswer === i;
                  const isCorrect = i === questions[currentQuestionIndex].correctAnswer;
                  let style = '';
                  if (showResult) {
                    if (isCorrect) style = 'border-green-500 bg-green-50 dark:bg-green-900/20';
                    else if (isSelected) style = 'border-red-500 bg-red-50 dark:bg-red-900/20';
                    else style = 'opacity-50';
                  } else {
                    style = isSelected ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'hover:border-gray-300';
                  }
                  return (
                    <button
                      key={i}
                      onClick={() => handleAnswer(i)}
                      disabled={showResult}
                      className={`w-full text-left p-3 rounded-xl border border-gray-200 dark:border-gray-700 text-sm transition-all ${style}`}
                    >
                      <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>
                      {opt}
                      {showResult && isCorrect && <CheckCircle className="inline w-4 h-4 text-green-500 ml-2" />}
                    </button>
                  );
                })}
              </div>
              {showResult && (
                <div className="mt-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {questions[currentQuestionIndex].explanation}
                  </p>
                </div>
              )}
              {showResult && (
                <button
                  onClick={handleNext}
                  className="mt-4 w-full py-2.5 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 text-sm font-medium"
                >
                  {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
                </button>
              )}
            </div>
          )}

          {/* Fill in blank */}
          {activeTab === 'fill' && (
            <div className={`${cardBg} rounded-xl p-4 border`}>
              <h3 className={`text-sm font-semibold ${textPrimary} mb-3`}>Fill in the Blanks</h3>
              <div className="space-y-3">
                {activePassage.fillInBlanks.map((fb, i) => (
                  <div key={fb.id} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">{fb.sentence}</p>
                    <div className="flex flex-wrap gap-2">
                      {fb.options.map((opt, j) => (
                        <span key={j} className="px-3 py-1 text-xs bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-full">
                          {opt}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Answer: {fb.correctAnswer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Match pairs */}
          {activeTab === 'match' && (
            <div className={`${cardBg} rounded-xl p-4 border`}>
              <h3 className={`text-sm font-semibold ${textPrimary} mb-3`}>Match the Pairs</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  {activePassage.matchPairs.map(pair => (
                    <div key={pair.id} className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-sm text-blue-700 dark:text-blue-300 text-center">
                      {pair.left}
                    </div>
                  ))}
                </div>
                <div className="space-y-2">
                  {activePassage.matchPairs.map(pair => (
                    <div key={pair.id} className="p-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg text-sm text-amber-700 dark:text-amber-300 text-center">
                      {pair.right}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`${cardBg} rounded-xl p-6 border text-center`}
            >
              <Trophy className="w-12 h-12 mx-auto mb-3 text-amber-500" />
              <h3 className={`text-lg font-bold ${textPrimary} mb-1`}>Reading Complete!</h3>
              <div className="text-4xl font-bold text-indigo-500 mb-2">{score}%</div>
              <p className={`text-sm ${textSecondary} mb-1`}>{correctCount} / {questions.length} correct</p>
              <p className={`text-xs ${textSecondary} mb-4`}>Time: {formatTime(elapsedTime)}</p>
              <button
                onClick={handleBack}
                className="px-6 py-2 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 text-sm font-medium"
              >
                Back to List
              </button>
            </motion.div>
          )}
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${bgClass}`}>
      <Header title="阅读理解" />
      <main className="pt-20 pb-24 px-3 sm:px-4 max-w-4xl mx-auto space-y-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-xl">
            <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className={`text-xl font-bold ${textPrimary}`}>Reading Comprehension</h1>
            <p className={`text-sm ${textSecondary}`}>阅读理解 路 {readingComprehensions.length} passages</p>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {READING_LEVELS.map(level => (
            <button
              key={level.id}
              onClick={() => setSelectedLevel(level.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedLevel === level.id
                  ? 'bg-blue-500 text-white shadow-md'
                  : `${cardBg} border ${textSecondary}`
              }`}
            >
              {level.nameZh}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredPassages.map((passage, i) => (
            <motion.button
              key={passage.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => startPassage(passage)}
              className={`w-full text-left ${cardBg} rounded-xl p-4 border hover:shadow-md transition-all`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 text-xs font-medium rounded ${
                      passage.level === 'elementary' ? 'bg-green-100 text-green-700' :
                      passage.level === 'junior' ? 'bg-blue-100 text-blue-700' :
                      passage.level === 'senior' ? 'bg-purple-100 text-purple-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {READING_LEVELS.find(l => l.id === passage.level)?.nameZh}
                    </span>
                    <span className="text-xs text-gray-400">{passage.categoryZh}</span>
                  </div>
                  <h3 className={`font-semibold ${textPrimary}`}>{passage.title}</h3>
                  <p className={`text-sm ${textSecondary}`}>{passage.titleZh}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <Clock className="w-3 h-3" /> ~{passage.estimatedMinutes} min
                    </span>
                    <span className="text-xs text-gray-400">{passage.wordCount} words</span>
                    <span className="text-xs text-gray-400">{passage.questions.length} questions</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 mt-1" />
              </div>
            </motion.button>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
};

export default ReadingCompPage;

