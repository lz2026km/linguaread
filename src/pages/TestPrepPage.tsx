import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  ClipboardList, Clock, Target, ChevronRight, ArrowLeft,
  CheckCircle, XCircle, Trophy, GraduationCap, Search, ListFilter, BookOpen,
} from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import ProgressSteps from '../components/ui/ProgressSteps';
import EmptyState from '../components/ui/EmptyState';
import Pagination from '../components/ui/Pagination';
import QuizSkeleton from '../components/skeletons/QuizSkeleton';
import type { TestPrep } from '../data/testPrep/toefl';
import { useApp } from '../context/useApp';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';

type TestQuestion = TestPrep['sections'][number]['questions'][number];

interface QuestionRow {
  key: string;
  examId: string;
  examName: string;
  sectionName: string;
  question: TestQuestion;
}

const QUESTION_PAGE_SIZE = 20;

/** Load the 2,800-question test-prep bank only when this page is opened. */
const loadTestPrepCorpus = async (): Promise<TestPrep[]> => {
  const module = await import('../data/testPrep/toefl');
  return module.getAllTestPreps();
};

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

  // Real question-bank browser state (replaces the old "coming soon" empty state).
  const [viewMode, setViewMode] = useState<'exams' | 'questions'>('exams');
  const [questionQuery, setQuestionQuery] = useState('');
  const [questionExam, setQuestionExam] = useState('all');
  const [questionDifficulty, setQuestionDifficulty] = useState('all');
  const [questionPage, setQuestionPage] = useState(0);
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  const { data: corpus, loading, error, retry } = useLazyCorpus('testPrep', loadTestPrepCorpus);
  const allTests = useMemo(() => corpus ?? [], [corpus]);

  const questionRows = useMemo<QuestionRow[]>(() => {
    const rows: QuestionRow[] = [];
    for (const test of allTests) {
      for (const section of test.sections) {
        for (const question of section.questions) {
          rows.push({
            key: question.id,
            examId: test.id,
            examName: test.nameZh || test.name,
            sectionName: section.nameZh || section.name,
            question,
          });
        }
      }
    }
    return rows;
  }, [allTests]);

  const examOptions = useMemo(() => ['all', ...allTests.map((test) => test.id)], [allTests]);

  const filteredQuestions = useMemo(() => {
    const q = questionQuery.trim().toLowerCase();
    return questionRows.filter((row) => {
      if (questionExam !== 'all' && row.examId !== questionExam) return false;
      if (questionDifficulty !== 'all' && row.question.difficulty !== questionDifficulty) return false;
      if (!q) return true;
      return (
        row.question.question.toLowerCase().includes(q) ||
        row.question.questionZh.includes(questionQuery.trim()) ||
        row.sectionName.toLowerCase().includes(q)
      );
    });
  }, [questionRows, questionExam, questionDifficulty, questionQuery]);

  const questionTotalPages = Math.max(1, Math.ceil(filteredQuestions.length / QUESTION_PAGE_SIZE));
  const questionCurrentPage = Math.min(questionPage, questionTotalPages - 1);
  const shownQuestions = filteredQuestions.slice(
    questionCurrentPage * QUESTION_PAGE_SIZE,
    (questionCurrentPage + 1) * QUESTION_PAGE_SIZE,
  );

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

  const openExamFromQuestion = (examId: string) => {
    const test = allTests.find((item) => item.id === examId);
    if (!test) return;
    setViewMode('exams');
    setSelectedTest(test);
    setActiveSection(null);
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

  if (loading || error) {
    return (
      <div className={`min-h-screen ${bgClass}`}>
        <Header title={t('testprep.title', '考试准备')} />
        <PageContainer width="wide" className="space-y-4">
          <PageHeader
            title={t('testprep.titleEn', 'Test Preparation')}
            subtitle={t('testprep.subtitle', 'TOEFL / IELTS / GRE / SAT 全真模拟')}
            icon={<GraduationCap className="w-5 h-5" />}
          />
          {loading ? (
            <CorpusSkeleton label="考试题库" dark={darkMode} />
          ) : (
            <CorpusErrorState error={error} onRetry={retry} label="考试题库" dark={darkMode} />
          )}
        </PageContainer>
      </div>
    );
  }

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

  // Main view: exam list or the real, filterable question bank.
  return (
    <div className={`min-h-screen ${bgClass}`}>
      <Header title={t('testprep.title', '考试准备')} />
      <PageContainer width="wide" className="space-y-4">
        <PageHeader
          title={t('testprep.titleEn', 'Test Preparation')}
          subtitle={t('testprep.subtitle', 'TOEFL / IELTS / GRE / SAT 全真模拟')}
          icon={<GraduationCap className="w-5 h-5" />}
        />

        <div className="flex flex-wrap gap-2" role="tablist" aria-label={t('testprep.viewMode', '备考视图')}>
          <Button
            role="tab"
            aria-selected={viewMode === 'exams'}
            variant={viewMode === 'exams' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewMode('exams')}
          >
            {t('testprep.examList', '考试列表')}（{allTests.length}）
          </Button>
          <Button
            role="tab"
            aria-selected={viewMode === 'questions'}
            variant={viewMode === 'questions' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewMode('questions')}
          >
            {t('testprep.questionBank', '题库浏览')}（{questionRows.length}）
          </Button>
        </div>

        {viewMode === 'exams' ? (
          allTests.length === 0 ? (
            <EmptyState
              icon={<ClipboardList className="w-12 h-12" />}
              title={t('testprep.emptyTitle', '暂无备考资料')}
              description={t('testprep.emptyHint', '本地考试数据不可用，可切换到题库浏览查看题目，或使用重试重新加载。')}
              action={{ label: t('testprep.viewQuestions', '浏览题库'), onClick: () => setViewMode('questions') }}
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
          )
        ) : (
          <div className="space-y-3">
            <div className={`flex flex-wrap items-center gap-2 rounded-xl border px-3 py-2 ${cardBg}`}>
              <Search className="w-4 h-4 text-gray-400" aria-hidden="true" />
              <input
                value={questionQuery}
                onChange={(event) => { setQuestionQuery(event.target.value); setQuestionPage(0); }}
                placeholder={t('testprep.questionSearch', '搜索题干或中文释义')}
                aria-label={t('testprep.questionSearch', '搜索题干或中文释义')}
                className={`min-w-[180px] flex-1 bg-transparent text-sm outline-none ${textPrimary}`}
              />
              <select
                value={questionExam}
                onChange={(event) => { setQuestionExam(event.target.value); setQuestionPage(0); }}
                aria-label={t('testprep.examFilter', '按考试筛选')}
                className={`rounded-lg border px-2 py-1 text-sm ${cardBg} ${textPrimary}`}
              >
                {examOptions.map((id) => (
                  <option key={id} value={id}>
                    {id === 'all' ? t('common.all', '全部') : allTests.find((test) => test.id === id)?.nameZh ?? id}
                  </option>
                ))}
              </select>
              <select
                value={questionDifficulty}
                onChange={(event) => { setQuestionDifficulty(event.target.value); setQuestionPage(0); }}
                aria-label={t('testprep.difficultyFilter', '按难度筛选')}
                className={`rounded-lg border px-2 py-1 text-sm ${cardBg} ${textPrimary}`}
              >
                {['all', 'easy', 'medium', 'hard'].map((level) => (
                  <option key={level} value={level}>
                    {level === 'all'
                      ? t('common.all', '全部')
                      : t(`testprep.difficulty.${level}`, level === 'easy' ? '简单' : level === 'medium' ? '中等' : '困难')}
                  </option>
                ))}
              </select>
            </div>

            <p className={`text-xs ${textSecondary}`}>
              {t('testprep.questionMatchCount', '共 {{count}} 道题目，当前显示第 {{page}} / {{total}} 页', {
                count: filteredQuestions.length,
                page: questionCurrentPage + 1,
                total: questionTotalPages,
              })}
            </p>

            {shownQuestions.length === 0 ? (
              <EmptyState
                icon={<ListFilter className="w-12 h-12" />}
                title={t('testprep.questionEmptyTitle', '没有符合筛选条件的题目')}
                description={t('testprep.questionEmptyDesc', '试试更换关键词或清除筛选条件')}
                action={{
                  label: t('testprep.reset', '重置筛选'),
                  onClick: () => { setQuestionQuery(''); setQuestionExam('all'); setQuestionDifficulty('all'); setQuestionPage(0); },
                }}
              />
            ) : (
              <div className="space-y-2">
                {shownQuestions.map((row) => {
                  const open = expandedQuestion === row.key;
                  return (
                    <div key={row.key} className={`${cardBg} rounded-card border p-4 shadow-sm`}>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
                              {row.examName}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                              {row.sectionName}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                              {row.question.difficulty}
                            </span>
                          </div>
                          <p className={`text-sm font-medium ${textPrimary}`}>{row.question.question}</p>
                          <p className={`text-xs mt-0.5 ${textSecondary}`}>{row.question.questionZh}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setExpandedQuestion(open ? null : row.key)}
                            aria-expanded={open}
                          >
                            {open ? t('common.collapse', '收起') : t('testprep.viewAnswer', '查看答案')}
                          </Button>
                          <Button
                            variant="soft"
                            size="sm"
                            onClick={() => openExamFromQuestion(row.examId)}
                            icon={<BookOpen className="w-3.5 h-3.5" />}
                          >
                            {t('testprep.enterExam', '进入考试')}
                          </Button>
                        </div>
                      </div>
                      {open && (
                        <div className={`mt-3 pt-3 border-t space-y-2 ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                          <p className={`text-sm ${textPrimary}`}>
                            {t('testprep.correctAnswerLabel', '正确答案：')}
                            {String.fromCharCode(65 + row.question.correctAnswer)}. {row.question.options[row.question.correctAnswer]}
                          </p>
                          <p className={`text-sm ${textSecondary}`}>{row.question.explanation}</p>
                          <p className={`text-sm ${textSecondary}`}>{row.question.explanationZh}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {questionTotalPages > 1 && (
              <div className="mt-4 flex flex-col items-center gap-2">
                <Pagination
                  page={questionCurrentPage}
                  totalPages={questionTotalPages}
                  onPageChange={setQuestionPage}
                  label={t('testprep.questionPagination', '题库分页')}
                  className="flex-wrap justify-center"
                />
              </div>
            )}
          </div>
        )}
      </PageContainer>
    </div>
  );
};

export default TestPrepPage;
