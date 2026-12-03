import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  ClipboardList, Clock, Target, ChevronRight, ArrowLeft,
  CheckCircle, XCircle, Trophy, GraduationCap,
} from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import ProgressSteps from '../components/ui/ProgressSteps';
import EmptyState from '../components/ui/EmptyState';
import QuizSkeleton from '../components/skeletons/QuizSkeleton';
import { getAllTestPreps, type TestPrep } from '../data/testPrep/toefl';
import { useApp } from '../context/useApp';

const TestPrepPage: React.FC = () => {
  const { t } = useTranslation();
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
  const textSecondary = darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500';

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
        <PageContainer width="default" className="space-y-4">
          <PageHeader
            title={currentSection?.nameZh || selectedTest.nameZh}
            subtitle={`${selectedTest.nameZh} · ${t('testprep.progress', '第 {{n}} 题 / 共 {{total}} 题', { n: currentQ + 1, total: questions.length })}`}
            icon={<ClipboardList className="w-5 h-5" />}
            actions={<Button aria-label="返回" variant="ghost" size="sm" onClick={handleBack} icon={<ArrowLeft className="w-4 h-4" />}>{t('common.back', '返回')}</Button>}
          />

          <ProgressSteps
            steps={selectedTest.sections.map((section) => section.nameZh)}
            currentStep={Math.max(0, selectedTest.sections.findIndex((section) => section.id === activeSection))}
            darkMode={darkMode}
          />

          {!currentQuestion ? <QuizSkeleton /> : (
            <div className={`${cardBg} rounded-card p-4 border shadow-sm`}>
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
                    <Button
                      key={i}
                      onClick={() => handleAnswer(i)}
                      disabled={showResult}
                      variant="outline"
                      className={`w-full justify-start h-auto p-3 text-left text-sm transition-all !border-2 ${style}`}
                    >
                      <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>
                      <span className="flex-1">{opt}</span>
                      {showResult && isCorrect && <CheckCircle className="w-4 h-4 text-green-500 ml-2 shrink-0" />}
                      {showResult && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-500 ml-2 shrink-0" />}
                    </Button>
                  );
                })}
              </div>

              {showResult && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50"
                >
                  <p className="text-xs text-gray-600 dark:text-gray-300">{currentQuestion.explanation}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">{currentQuestion.explanationZh}</p>
                </motion.div>
              )}

              {showResult && (
                <Button variant="ghost" onClick={handleNext} fullWidth className="mt-4">
                  {currentQ < questions.length - 1 ? t('testprep.nextQuestion', '下一题') : t('testprep.seeResults', '查看结果')}
                </Button>
              )}
            </div>
          )}
        </PageContainer>
      </div>
    );
  }

  // Results view
  if (isComplete && selectedTest) {
    return (
      <div className={`min-h-screen ${bgClass}`}>
        <Header title={t('testprep.resultTitle', '测试结果')} />
        <PageContainer width="default" className="space-y-4">
          <PageHeader
            title={t('testprep.resultTitle', '测试结果')}
            subtitle={t('testprep.resultSubtitle', '看看这一部分的掌握情况')}
            icon={<Trophy className="w-5 h-5" />}
            actions={<Button aria-label="返回" variant="ghost" size="sm" onClick={handleBack} icon={<ArrowLeft className="w-4 h-4" />}>{t('common.back', '返回')}</Button>}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`${cardBg} rounded-card p-6 border shadow-sm text-center`}
          >
            <Trophy className="w-12 h-12 mx-auto mb-3 text-amber-500" />
            <h3 className={`text-lg font-bold ${textPrimary} mb-1`}>{t('testprep.sectionComplete', '本节完成！')}</h3>
            <div className="text-4xl font-bold text-indigo-500 mb-2" aria-live="polite">{score}%</div>
            <p className={`text-sm ${textSecondary}`}>{correctCount} / {questions.length} {t('testprep.correctUnit', '正确')}</p>
            <Button variant="ghost" onClick={handleBack} className="mt-4">{t('testprep.backToSections', '返回章节列表')}</Button>
          </motion.div>
        </PageContainer>
      </div>
    );
  }

  // Test detail with sections
  if (selectedTest) {
    return (
      <div className={`min-h-screen ${bgClass}`}>
        <Header title={selectedTest.nameZh} />
        <PageContainer width="default" className="space-y-4">
          <PageHeader
            title={selectedTest.name}
            subtitle={selectedTest.descriptionZh}
            icon={<GraduationCap className="w-5 h-5" />}
            actions={<Button aria-label="返回" variant="ghost" size="sm" onClick={handleBack} icon={<ArrowLeft className="w-4 h-4" />}>{t('testprep.backToTests', '返回考试列表')}</Button>}
          />

          <div className={`${cardBg} rounded-card p-4 border shadow-sm`}>
            <div className={`h-24 rounded-xl bg-gradient-to-r ${selectedTest.color} mb-4 flex items-center justify-center`}>
              <span className="text-4xl">{selectedTest.icon}</span>
            </div>
            <h2 className={`text-xl font-bold ${textPrimary}`}>{selectedTest.name}</h2>
            <p className={`text-sm ${textSecondary}`}>{selectedTest.descriptionZh}</p>
            <div className="flex gap-4 mt-3">
              <span className="text-xs text-gray-500 dark:text-gray-300">{selectedTest.totalQuestions} {t('testprep.questionsUnit', '题')}</span>
              <span className="text-xs text-gray-500 dark:text-gray-300">~{selectedTest.estimatedHours}h {t('testprep.prepUnit', '备考')}</span>
            </div>
          </div>

          <div className="space-y-3">
            {selectedTest.sections.map(section => (
              <Button
                key={section.id}
                onClick={() => startSection(section)}
                variant="outline"
                className={`w-full h-auto justify-start p-4 text-left ${cardBg} rounded-card shadow-sm hover:shadow-md transition-all`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className={`font-semibold ${textPrimary}`}>{section.nameZh}</h3>
                    <p className={`text-sm ${textSecondary}`}>{section.descriptionZh}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-300">
                        <Clock className="w-3 h-3" /> {section.timeLimit} {t('testprep.minutes', '分钟')}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-300">{section.questions.length} {t('testprep.questionsUnit', '题')}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-500 dark:text-gray-300" />
                </div>
              </Button>
            ))}
          </div>
        </PageContainer>
      </div>
    );
  }

  // Main test list
  return (
    <div className={`min-h-screen ${bgClass}`}>
      <Header title={t('testprep.title', '考试准备')} />
      <PageContainer width="wide" className="space-y-4">
        <PageHeader
          title={t('testprep.titleEn', 'Test Preparation')}
          subtitle={t('testprep.subtitle', 'TOEFL / IELTS / GRE / SAT 全真模拟')}
          icon={<GraduationCap className="w-5 h-5" />}
        />

        {allTests.length === 0 ? (
          <EmptyState
            icon={<ClipboardList className="w-12 h-12" />}
            title={t('testprep.emptyTitle', '暂无备考资料')}
            description={t('testprep.emptyDesc', '更多考试资料正在整理中，敬请期待')}
          />
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
          {allTests.map((test, i) => (
            <motion.button
              key={test.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedTest(test)}
              className={`text-left ${cardBg} rounded-card border shadow-sm overflow-hidden hover:shadow-lg transition-all`}
            >
              <div className={`h-20 bg-gradient-to-r ${test.color} flex items-center justify-center`}>
                <span className="text-3xl">{test.icon}</span>
              </div>
              <div className="p-4">
                <h3 className={`text-lg font-bold ${textPrimary}`}>{test.name}</h3>
                <p className={`text-sm ${textSecondary}`}>{test.descriptionZh}</p>
                <div className="flex items-center gap-4 mt-2">
                  <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-300">
                    <Target className="w-3 h-3" /> {test.totalQuestions} {t('testprep.questionsUnit', '题')}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-300">
                    <Clock className="w-3 h-3" /> ~{test.estimatedHours}h
                  </span>
                </div>
                <div className="flex gap-1 mt-2">
                  {test.sections.map(s => (
                    <span key={s.id} className="px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded">
                      {s.nameZh}
                    </span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
        )}
      </PageContainer>
    </div>
  );
};

export default TestPrepPage;

