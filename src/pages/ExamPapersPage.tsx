import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Eye, EyeOff, BookOpen, CheckCircle, ListChecks, SearchX, Timer } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/skeletons/Skeleton';
import { exams, ExamPaper, ExamQuestion } from '../data/exams';
import { LEVELS } from '../types';
import Button from '../components/ui/Button';
import ExamRunner from '../components/exams/ExamRunner';
import {
  getInProgressAttemptForPaper,
  getInProgressAttempts,
  type ExamAttempt,
} from '../services/exams/examSession';
import VirtualGrid from '../components/perf/VirtualGrid';
import { shouldVirtualize } from '../components/perf/VirtualizedList';

type LevelFilter = 'elementary' | 'junior' | 'senior' | 'university';

// 选项题渲染
const ChoiceQuestion: React.FC<{ q: ExamQuestion; showAnswer: boolean; index: number }> = ({ q, showAnswer, index }) => {
  const letters = ['A', 'B', 'C', 'D'];
  return (
    <div className="mb-5 p-4 bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 shadow-e1">
      <p className="font-medium text-gray-800 mb-3">
        <span className="text-indigo-600 font-bold">{index}.</span> {q.question}
        {q.questionZh && <span className="text-text-muted text-sm ml-2">（{q.questionZh}）</span>}
      </p>
      <div className="space-y-2 ml-4">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.correctAnswer;
          const isSelected = showAnswer && isCorrect;
          return (
            <div
              key={`${opt}-${i}`}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                isSelected
                  ? 'bg-green-50 border border-green-300 text-green-700 font-medium'
                  : 'bg-gray-50 border border-transparent text-gray-700'
              }`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                isSelected ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                {letters[i]}
              </span>
              <span>{opt}</span>
              {isSelected && <CheckCircle className="w-4 h-4 ml-auto text-green-500 flex-shrink-0" />}
            </div>
          );
        })}
      </div>
      {showAnswer && (
        <div className="mt-3 flex items-start gap-2 p-3 bg-green-50 rounded-lg">
          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-green-700">
            <span className="font-medium">答案：{letters[q.correctAnswer]} </span>
            {q.explanation && <span className="text-green-600">— {q.explanation}</span>}
          </div>
        </div>
      )}
    </div>
  );
};

// 填空题渲染
const FillBlankQuestion: React.FC<{ q: ExamQuestion; showAnswer: boolean; index: number }> = ({ q, showAnswer, index }) => {
  return (
    <div className="mb-5 p-4 bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 shadow-e1">
      <p className="font-medium text-gray-800 mb-3">
        <span className="text-indigo-600 font-bold">{index}.</span> {q.question}
        {q.questionZh && <span className="text-text-muted text-sm ml-2">（{q.questionZh}）</span>}
      </p>
      {showAnswer && (
        <div className="mt-3 flex items-start gap-2 p-3 bg-green-50 rounded-lg">
          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-green-700">
            <span className="font-medium">答案：{q.options[q.correctAnswer]} </span>
            {q.explanation && <span className="text-green-600">— {q.explanation}</span>}
          </div>
        </div>
      )}
    </div>
  );
};

// 阅读理解渲染
const ReadingComprehension: React.FC<{
  passage: string;
  passageZh: string;
  questions: ExamQuestion[];
  showAnswer: boolean;
  startIndex: number;
}> = ({ passage, passageZh, questions, showAnswer, startIndex }) => {
  return (
    <div className="mb-6">
      <div className="bg-indigo-50 border border-indigo-100 rounded-control p-4 mb-4">
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="w-4 h-4 text-indigo-600" />
          <span className="text-sm font-semibold text-indigo-700">阅读理解</span>
        </div>
        <p className="text-gray-800 text-sm leading-relaxed mb-2">{passage}</p>
        {passageZh && <p className="text-text-muted text-xs leading-relaxed">{passageZh}</p>}
      </div>
      {questions.map((q, i) => (
        <ChoiceQuestion key={q.id} q={q} showAnswer={showAnswer} index={startIndex + i} />
      ))}
    </div>
  );
};

const ExamPapersPage: React.FC = () => {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('elementary');
  const [selectedPaper, setSelectedPaper] = useState<ExamPaper | null>(null);
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [examPaper, setExamPaper] = useState<ExamPaper | null>(null);
  const [examAttempt, setExamAttempt] = useState<ExamAttempt | null>(null);
  const [inProgressAttempts, setInProgressAttempts] = useState<ExamAttempt[]>([]);
  const { t } = useTranslation();

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsLoading(false));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    setInProgressAttempts(getInProgressAttempts());
  }, []);

  const startExamMode = (paper: ExamPaper) => {
    setExamPaper(paper);
    setExamAttempt(getInProgressAttemptForPaper(paper.id));
  };

  const handleExamExit = () => {
    setExamPaper(null);
    setExamAttempt(null);
    setInProgressAttempts(getInProgressAttempts());
  };

  const filteredPapers = exams.filter(e => e.level === levelFilter);

  const levelInfo = LEVELS.find(l => l.id === levelFilter);
  const levelColor = levelInfo?.color || 'bg-indigo-500';

  // 高年级可达 350+ 套试卷：仅挂载视口内的卡片，筛选与考试入口保持不变。
  const virtualizePapers = shouldVirtualize(filteredPapers.length, 132, 640);
  const renderPaper = (paper: ExamPaper, idx: number) => {
    const inProgress = inProgressAttempts.find((attempt) => attempt.paperId === paper.id);
    return (
      <div key={paper.id} className="flex flex-col gap-2">
        <Button
          onClick={() => setSelectedPaper(paper)}
          variant="outline"
          className="!w-full !h-auto !p-4 !rounded-card !text-left flex-col !items-start shadow-e1 hover:shadow-md"
        >
          <span className="flex items-center justify-between w-full">
            <span className="flex items-center gap-3">
              <span className={`w-10 h-10 rounded-lg ${levelColor} flex items-center justify-center text-white font-bold text-sm`}>
                {idx + 1}
              </span>
              <span className="text-left">
                <span className="block font-semibold text-gray-800 dark:text-gray-100">{paper.titleZh}</span>
                <span className="block text-xs text-text-muted mt-0.5">{paper.levelName} · {paper.questions.length}{t('examPapers.questionUnit', '题')}</span>
              </span>
            </span>
            <ChevronRight className="w-5 h-5 text-text-muted" />
          </span>
        </Button>
        <Button
          onClick={() => startExamMode(paper)}
          variant={inProgress ? 'primary' : 'soft'}
          size="sm"
          fullWidth
          icon={<Timer className="w-3.5 h-3.5" />}
        >
          {inProgress ? t('examPapers.resumeExam', '继续考试') : t('examPapers.examMode', '考试模式')}
        </Button>
      </div>
    );
  };

  // 解析试卷中的阅读理解题目（以 passage 开头的题目）
  const parsePaperQuestions = (paper: ExamPaper) => {
    const result: Array<{ type: 'choice' | 'fillblank' | 'reading'; data: ExamQuestion[] | { passage: string; passageZh: string; questions: ExamQuestion[] } }> = [];
    const readingGroups: Map<string, { passage: string; passageZh: string; questions: ExamQuestion[] }> = new Map();

    for (const q of paper.questions) {
      if (q.id.startsWith('passage-')) {
        const groupKey = q.id.split('-')[1] + '-' + q.id.split('-')[2];
        let group = readingGroups.get(groupKey);
        if (!group) {
          group = { passage: '', passageZh: '', questions: [] };
          readingGroups.set(groupKey, group);
        }
        if (q.id.includes('-p')) {
          group.passage = q.question;
          group.passageZh = q.questionZh || '';
        } else {
          group.questions.push(q);
        }
      } else if (q.id.startsWith('fill-')) {
        result.push({ type: 'fillblank', data: [q] });
      } else {
        result.push({ type: 'choice', data: [q] });
      }
    }

    // 将阅读理解加入结果
    for (const [, group] of readingGroups) {
      if (group.passage || group.questions.length > 0) {
        result.push({ type: 'reading', data: group });
      }
    }

    return result;
  };

  const handleBack = () => {
    if (selectedPaper) {
      setSelectedPaper(null);
      setShowAllAnswers(false);
    }
  };

  if (examPaper) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header title={t('examMode.header', '考试模式')} showBack onBack={handleExamExit} />
        <PageContainer width="default">
          <ExamRunner
            key={examAttempt?.id ?? `new-${examPaper.id}`}
            paper={examPaper}
            initialAttempt={examAttempt}
            onExit={handleExamExit}
          />
        </PageContainer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showBack={!!selectedPaper} title={selectedPaper ? selectedPaper.titleZh : '考试试卷集'} onBack={handleBack} />

      <PageContainer width={selectedPaper ? 'default' : 'wide'}>
        {!selectedPaper ? (
          <>
            <PageHeader
              title={t('examPapers.title', '考试试卷集')}
              subtitle={t('examPapers.subtitle', '按年级浏览历年试卷')}
              icon={<ListChecks />}
              count={t('examPapers.count', '共 ' + exams.length + ' 套')}
            />
            {/* 级别选择 */}
            <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
              {LEVELS.map(level => (
                <Button
                  key={level.id}
                  onClick={() => setLevelFilter(level.id as LevelFilter)}
                  variant={levelFilter === level.id ? 'primary' : 'outline'}
                  size="sm"
                  className="!rounded-full !h-auto !py-2 !px-4 flex-shrink-0"
                >
                  {t('level.' + level.id, level.nameZh)}
                </Button>
              ))}
            </div>

            {/* 试卷列表 */}
            <div aria-busy={isLoading}>
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
                  {Array.from({ length: 6 }).map((_, i) => <Skeleton key={`skeleton-${i}`} className="h-24 w-full rounded-card" />)}
                </div>
              ) : filteredPapers.length === 0 ? (
                <EmptyState icon={<SearchX />} title={t('examPapers.empty', '该级别暂无试卷')} description={t('examPapers.emptyHint', '试试切换其他级别')} />
              ) : virtualizePapers ? (
                <VirtualGrid
                  items={filteredPapers}
                  getKey={(paper) => paper.id}
                  renderItem={renderPaper}
                  minColumnWidth={280}
                  rowHeight={132}
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
                  {filteredPapers.map(renderPaper)}
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {/* 试卷头部 */}
            <PageHeader
              title={selectedPaper.titleZh}
              subtitle={`${selectedPaper.title} · ${t('examPapers.totalQuestions', '共 ' + selectedPaper.questions.length + ' 题')}`}
              icon={<ListChecks />}
              actions={
                <div className="flex items-center gap-2">
                  <Button
                    onClick={() => startExamMode(selectedPaper)}
                    variant="primary"
                    size="sm"
                    className="!rounded-full"
                    icon={<Timer className="w-4 h-4" />}
                  >
                    {t('examPapers.examMode', '考试模式')}
                  </Button>
                  <Button
                    onClick={() => setShowAllAnswers(!showAllAnswers)}
                    variant={showAllAnswers ? 'success' : 'outline'}
                    size="sm"
                    className="!rounded-full"
                    icon={showAllAnswers ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  >
                    {showAllAnswers ? t('examPapers.hideAnswer', '隐藏答案') : t('examPapers.showAnswer', '显示答案')}
                  </Button>
                </div>
              }
            />

            {/* 题目列表 */}
            <div>
              {(() => {
                const parsed = parsePaperQuestions(selectedPaper);
                let qIndex = 1;
                return parsed.map((item, i) => {
                  if (item.type === 'reading') {
                    const rd = item.data as { passage: string; passageZh: string; questions: ExamQuestion[] };
                    const questions = rd.questions;
                    const start = qIndex;
                    qIndex += questions.length;
                    return (
                      <ReadingComprehension
                        key={`reading-${i}`}
                        passage={rd.passage}
                        passageZh={rd.passageZh}
                        questions={questions}
                        showAnswer={showAllAnswers}
                        startIndex={start}
                      />
                    );
                  } else if (item.type === 'fillblank') {
                    const q = (item.data as ExamQuestion[])[0];
                    return <FillBlankQuestion key={`fillblank-${i}`} q={q} showAnswer={showAllAnswers} index={qIndex++} />;
                  } else {
                    const q = (item.data as ExamQuestion[])[0];
                    return <ChoiceQuestion key={`choice-${i}`} q={q} showAnswer={showAllAnswers} index={qIndex++} />;
                  }
                });
              })()}
            </div>

            {/* 底部操作 */}
            <div className="mt-6 flex justify-center">
              <Button
                onClick={() => setShowAllAnswers(!showAllAnswers)}
                variant={showAllAnswers ? 'success' : 'primary'}
                size="lg"
                icon={showAllAnswers ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              >
                {showAllAnswers ? t('examPapers.collapseAll', '收起答案') : t('examPapers.showAll', '显示全部答案')}
              </Button>
            </div>
          </>
        )}
      </PageContainer>

    </div>
  );
};

export default ExamPapersPage;
