import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ClipboardList, Clock, Target, ChevronRight, ArrowLeft,
  CheckCircle, XCircle, Trophy, RotateCcw, BookOpen,
} from 'lucide-react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { getAllTestPreps, type TestPrep, type TestQuestion } from '../data/testPrep/toefl';
import { useApp } from '../context/useApp';

const TestPrepPage: React.FC = () => {
  const { darkMode } = useApp();
  const [selectedTest, setSelectedTest] = useState<TestPrep | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const allTests = getAllTestPreps();
  const bgClass = darkMode ? 'bg-gray-900' : 'bg-gray-50';
  const cardBg = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500';

  const startSection = (section: TestPrep['sections'][0]) => {
    setActiveSection(section.id);
    setCurrentQ(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswers(new Array(section.questions.length).fill(null));
    setIsComplete(false);
  };

  const currentSection = selectedTest?.sections.find(s => s.id === activeSection);
  const questions = currentSection?.questions || [];
  const currentQuestion = questions[currentQ];

  const handleAnswer = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);
    const newAnswers = [...answers];
    newAnswers[currentQ] = index;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsComplete(true);
    }
  };

  const handleBack = () => {
    if (isComplete) {
      setIsComplete(false);
      setActiveSection(null);
    } else if (activeSection) {
      setActiveSection(null);
    } else {
      setSelectedTest(null);
    }
  };

  const correctCount = answers.filter((a, i) => a === questions[i]?.correctAnswer).length;
  const score = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  // Test detail view
  if (selectedTest && activeSection && !isComplete) {
    return (
      <div className={`min-h-screen ${bgClass}`}>
        <Header title={`${selectedTest.nameZh} - ${currentSection?.nameZh}`} />
        <main className="pt-20 pb-24 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-3xl xl:max-w-4xl mx-auto space-y-4">
          <button onClick={handleBack} className="flex items-center gap-2 text-sm text-indigo-500">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          {currentQuestion && (
            <div className={`${cardBg} rounded-xl p-4 border`}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Q{currentQ + 1} / {questions.length}
                </span>
                <span className={`px-2 py-0.5 text-xs rounded ${
                  currentQuestion.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                  currentQuestion.difficulty === 'medium' ? 'bg-amber-100 text-amber-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {currentQuestion.difficulty}
                </span>
              </div>

              <p className={`text-sm font-medium ${textPrimary} mb-1`}>{currentQuestion.question}</p>
              <p className={`text-xs ${textSecondary} mb-4`}>{currentQuestion.questionZh}</p>

              <div className="space-y-2">
                {currentQuestion.options.map((opt, i) => {
                  const isSelected = selectedAnswer === i;
                  const isCorrect = i === currentQuestion.correctAnswer;
                  let style = 'border-gray-200 dark:border-gray-700 hover:border-gray-300';
                  if (showResult) {
                    if (isCorrect) style = 'border-green-500 bg-green-50 dark:bg-green-900/20';
                    else if (isSelected) style = 'border-red-500 bg-red-50 dark:bg-red-900/20';
                    else style = 'opacity-50';
                  } else if (isSelected) {
                    style = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20';
                  }
                  return (
                    <button
                      key={i}
                      onClick={() => handleAnswer(i)}
                      disabled={showResult}
                      className={`w-full text-left p-3 rounded-xl border text-sm transition-all ${style}`}
                    >
                      <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>
                      {opt}
                      {showResult && isCorrect && <CheckCircle className="inline w-4 h-4 text-green-500 ml-2" />}
                      {showResult && isSelected && !isCorrect && <XCircle className="inline w-4 h-4 text-red-500 ml-2" />}
                    </button>
                  );
                })}
              </div>

              {showResult && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50"
                >
                  <p className="text-xs text-gray-600 dark:text-gray-400">{currentQuestion.explanation}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{currentQuestion.explanationZh}</p>
                </motion.div>
              )}

              {showResult && (
                <button
                  onClick={handleNext}
                  className="mt-4 w-full py-2.5 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 text-sm font-medium"
                >
                  {currentQ < questions.length - 1 ? 'Next Question' : 'See Results'}
                </button>
              )}
            </div>
          )}
        </main>
        <BottomNav />
      </div>
    );
  }

  // Results view
  if (isComplete && selectedTest) {
    return (
      <div className={`min-h-screen ${bgClass}`}>
        <Header title="Test Results" />
        <main className="pt-20 pb-24 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-3xl xl:max-w-4xl mx-auto space-y-4">
          <button onClick={handleBack} className="flex items-center gap-2 text-sm text-indigo-500">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`${cardBg} rounded-xl p-6 border text-center`}
          >
            <Trophy className="w-12 h-12 mx-auto mb-3 text-amber-500" />
            <h3 className={`text-lg font-bold ${textPrimary} mb-1`}>Section Complete!</h3>
            <div className="text-4xl font-bold text-indigo-500 mb-2">{score}%</div>
            <p className={`text-sm ${textSecondary}`}>{correctCount} / {questions.length} correct</p>
            <button
              onClick={handleBack}
              className="mt-4 px-6 py-2 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 text-sm font-medium"
            >
              Back to Sections
            </button>
          </motion.div>
        </main>
        <BottomNav />
      </div>
    );
  }

  // Test detail with sections
  if (selectedTest) {
    return (
      <div className={`min-h-screen ${bgClass}`}>
        <Header title={selectedTest.nameZh} />
        <main className="pt-20 pb-24 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-3xl xl:max-w-4xl mx-auto space-y-4">
          <button onClick={handleBack} className="flex items-center gap-2 text-sm text-indigo-500">
            <ArrowLeft className="w-4 h-4" /> Back to Tests
          </button>

          <div className={`${cardBg} rounded-xl p-4 border`}>
            <div className={`h-24 rounded-xl bg-gradient-to-r ${selectedTest.color} mb-4 flex items-center justify-center`}>
              <span className="text-4xl">{selectedTest.icon}</span>
            </div>
            <h2 className={`text-xl font-bold ${textPrimary}`}>{selectedTest.name}</h2>
            <p className={`text-sm ${textSecondary}`}>{selectedTest.descriptionZh}</p>
            <div className="flex gap-4 mt-3">
              <span className="text-xs text-gray-400">{selectedTest.totalQuestions} questions</span>
              <span className="text-xs text-gray-400">~{selectedTest.estimatedHours}h prep</span>
            </div>
          </div>

          <div className="space-y-3">
            {selectedTest.sections.map(section => (
              <button
                key={section.id}
                onClick={() => startSection(section)}
                className={`w-full text-left ${cardBg} rounded-xl p-4 border hover:shadow-md transition-all`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className={`font-semibold ${textPrimary}`}>{section.nameZh}</h3>
                    <p className={`text-sm ${textSecondary}`}>{section.descriptionZh}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <Clock className="w-3 h-3" /> {section.timeLimit} min
                      </span>
                      <span className="text-xs text-gray-400">{section.questions.length} questions</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </button>
            ))}
          </div>
        </main>
        <BottomNav />
      </div>
    );
  }

  // Main test list
  return (
    <div className={`min-h-screen ${bgClass}`}>
      <Header title="考试准备" />
      <main className="pt-20 pb-24 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-4xl xl:max-w-6xl 2xl:max-w-[1600px] mx-auto space-y-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-xl">
            <ClipboardList className="w-5 h-5 text-orange-600 dark:text-orange-400" />
          </div>
          <div>
            <h1 className={`text-xl font-bold ${textPrimary}`}>Test Preparation</h1>
            <p className={`text-sm ${textSecondary}`}>TOEFL, IELTS, GRE, SAT</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
          {allTests.map((test, i) => (
            <motion.button
              key={test.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedTest(test)}
              className={`text-left ${cardBg} rounded-xl border overflow-hidden hover:shadow-lg transition-all`}
            >
              <div className={`h-20 bg-gradient-to-r ${test.color} flex items-center justify-center`}>
                <span className="text-3xl">{test.icon}</span>
              </div>
              <div className="p-4">
                <h3 className={`text-lg font-bold ${textPrimary}`}>{test.name}</h3>
                <p className={`text-sm ${textSecondary}`}>{test.descriptionZh}</p>
                <div className="flex items-center gap-4 mt-2">
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <Target className="w-3 h-3" /> {test.totalQuestions} questions
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock className="w-3 h-3" /> ~{test.estimatedHours}h
                  </span>
                </div>
                <div className="flex gap-1 mt-2">
                  {test.sections.map(s => (
                    <span key={s.id} className="px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded">
                      {s.nameZh}
                    </span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
};

export default TestPrepPage;

