import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Eye, EyeOff, BookOpen, CheckCircle, ListChecks, SearchX, Timer } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';
import type { ExamPaper, ExamQuestion } from '../data/exams';
import { examsIndex, loadExamById } from '../data/examLoader';
import { LEVELS } from '../types';
import Button from '../components/ui/Button';
import ExamRunner from '../components/exams/ExamRunner';
import {
  getInProgressAttemptForPaper,
  getInProgressAttempts,
  type ExamAttempt,
} from '../services/exams/examSession';
import FilterChip from '../components/visual/FilterChip';
import VirtualGrid from '../components/perf/VirtualGrid';
import { shouldVirtualize } from '../components/perf/VirtualizedList';

type LevelFilter = 'elementary' | 'junior' | 'senior' | 'university';

/** Metadata row for one paper: everything the list needs, no question bodies. */
type ExamPaperSummary = (typeof examsIndex)[number];

/** State of the on-demand shard load behind a paper action. */
type PaperLoad =
  | { status: 'idle' }
  | { status: 'loading'; id: string; action: 'view' | 'exam' }
  | { status: 'error'; id: string; action: 'view' | 'exam'; error: Error };

// 选项题渲染
const ChoiceQuestion: React.FC<{ q: ExamQuestion; showAnswer: boolean; index: number }> = ({ q, showAnswer, index }) => {
  const letters = ['A', 'B', 'C', 'D'];
  return (
    <div className="surface-card mb-5 p-4">
      <p className="mb-3 font-medium leading-zh text-text-primary">
        <span className="font-bold text-indigo-600 dark:text-indigo-300">{index}.</span> {q.question}
        {q.questionZh && <span className="ml-2 text-sm text-text-muted">（{q.questionZh}）</span>}
      </p>
      <div className="space-y-2 ml-4">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.correctAnswer;
          const isSelected = showAnswer && isCorrect;
          return (
            <div
              key={`${opt}-${i}`}
              className={`flex min-h-touch items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all sm:min-h-0 ${
                isSelected
                  ? 'bg-green-50 font-medium text-green-800 ring-1 ring-inset ring-green-300 dark:bg-green-900/30 dark:text-green-200 dark:ring-green-700/50'
                  : 'bg-surface-raised text-text-secondary ring-1 ring-inset ring-border-subtle'
              }`}
            >
              <span className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                isSelected ? 'bg-green-500 text-white' : 'bg-surface text-text-muted ring-1 ring-inset ring-border-default'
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
        <div className="mt-3 flex items-start gap-2 rounded-lg bg-green-50 p-3 dark:bg-green-900/25">
          <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" />
          <div className="text-sm text-green-800 dark:text-green-200">
            <span className="font-medium">答案：{letters[q.correctAnswer]} </span>
            {q.explanation && <span className="text-green-700 dark:text-green-300">— {q.explanation}</span>}
          </div>
        </div>
      )}
    </div>
  );
};

// 填空题渲染
const FillBlankQuestion: React.FC<{ q: ExamQuestion; showAnswer: boolean; index: number }> = ({ q, showAnswer, index }) => {
  return (
    <div className="surface-card mb-5 p-4">
      <p className="mb-3 font-medium leading-zh text-text-primary">
        <span className="font-bold text-indigo-600 dark:text-indigo-300">{index}.</span> {q.question}
        {q.questionZh && <span className="ml-2 text-sm text-text-muted">（{q.questionZh}）</span>}
      </p>
      {showAnswer && (
        <div className="mt-3 flex items-start gap-2 rounded-lg bg-green-50 p-3 dark:bg-green-900/25">
          <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" />
          <div className="text-sm text-green-800 dark:text-green-200">
            <span className="font-medium">答案：{q.options[q.correctAnswer]} </span>
            {q.explanation && <span className="text-green-700 dark:text-green-300">— {q.explanation}</span>}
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
      <div className="mb-4 rounded-control border border-indigo-100 bg-indigo-50 p-4 dark:border-indigo-900/40 dark:bg-indigo-950/30">
        <div className="mb-2 flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-indigo-600 dark:text-indigo-300" />
          <span className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">阅读理解</span>
        </div>
        <p className="mb-2 text-sm leading-relaxed text-text-primary">{passage}</p>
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
  const [selectedPaperId, setSelectedPaperId] = useState<string | null>(null);
  const [selectedPaper, setSelectedPaper] = useState<ExamPaper | null>(null);
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [examPaper, setExamPaper] = useState<ExamPaper | null>(null);
  const [examAttempt, setExamAttempt] = useState<ExamAttempt | null>(null);
  const [inProgressAttempts, setInProgressAttempts] = useState<ExamAttempt[]>([]);
  const [paperLoad, setPaperLoad] = useState<PaperLoad>({ status: 'idle' });
  const loadRequestRef = useRef(0);
  const { t } = useTranslation();

  useEffect(() => {
    setInProgressAttempts(getInProgressAttempts());
  }, []);

  // 试卷按需从对应分片加载：列表只读元数据索引，打开某套试卷时才解析它的正文。
  const resolvePaper = async (id: string, action: 'view' | 'exam') => {
    const request = ++loadRequestRef.current;
    setPaperLoad({ status: 'loading', id, action });
    try {
      const paper = await loadExamById(id);
      if (loadRequestRef.current !== request) return;
      if (!paper) throw new Error(`未找到试卷：${id}`);
      setPaperLoad({ status: 'idle' });
      if (action === 'view') {
        setSelectedPaper(paper);
      } else {
        setExamPaper(paper);
        setExamAttempt(getInProgressAttemptForPaper(paper.id));
      }
    } catch (error) {
      if (loadRequestRef.current !== request) return;
      setPaperLoad({
        status: 'error',
        id,
        action,
        error: error instanceof Error ? error : new Error(String(error)),
      });
    }
  };

  const openPaper = (id: string) => {
    setSelectedPaperId(id);
    setSelectedPaper(null);
    setShowAllAnswers(false);
    void resolvePaper(id, 'view');
  };

  const startExamMode = (paper: ExamPaper) => {
    setExamPaper(paper);
    setExamAttempt(getInProgressAttemptForPaper(paper.id));
  };

  const startExamModeById = (id: string) => {
    void resolvePaper(id, 'exam');
  };

  const handleExamExit = () => {
    setExamPaper(null);
    setExamAttempt(null);
    setInProgressAttempts(getInProgressAttempts());
  };

  const filteredPapers = examsIndex.filter(e => e.level === levelFilter);
  const selectedSummary = selectedPaperId
    ? examsIndex.find((paper) => paper.id === selectedPaperId)
    : undefined;
  const examStartError = paperLoad.status === 'error' && paperLoad.action === 'exam' ? paperLoad : null;
  const paperViewError = paperLoad.status === 'error' && paperLoad.action === 'view' ? paperLoad : null;
  const pendingPaperId = paperLoad.status === 'loading' ? paperLoad.id : null;

  const levelInfo = LEVELS.find(l => l.id === levelFilter);
  const levelColor = levelInfo?.color || 'bg-indigo-500';

  // 高年级可达 350+ 套试卷：仅挂载视口内的卡片，筛选与考试入口保持不变。
  const virtualizePapers = shouldVirtualize(filteredPapers.length, 132, 640);
  const renderPaper = (paper: ExamPaperSummary, idx: number) => {
    const inProgress = inProgressAttempts.find((attempt) => attempt.paperId === paper.id);
    const pending = pendingPaperId === paper.id;
    return (
      <div key={paper.id} className="flex flex-col gap-2">
        <Button
          onClick={() => openPaper(paper.id)}
          variant="outline"
          className="!h-auto !w-full !flex-col !items-start !rounded-card !p-4 !text-left shadow-e1 hover:shadow-e2 focus-glow motion-safe:hover:-translate-y-0.5"
        >
          <span className="flex items-center justify-between w-full">
            <span className="flex items-center gap-3">
              <span className={`w-10 h-10 rounded-lg ${levelColor} flex items-center justify-center text-white font-bold text-sm`}>
                {idx + 1}
              </span>
              <span className="text-left">
                <span className="block font-semibold text-gray-800 dark:text-gray-100">{paper.titleZh}</span>
                <span className="block text-xs text-text-muted mt-0.5">{paper.levelName} · {paper.questionCount}{t('examPapers.questionUnit', '题')}</span>
              </span>
            </span>
            <ChevronRight className="w-5 h-5 text-text-muted" />
          </span>
        </Button>
        <Button
          onClick={() => startExamModeById(paper.id)}
          variant={inProgress ? 'primary' : 'soft'}
          size="sm"
          fullWidth
          loading={pending && paperLoad.status === 'loading' && paperLoad.action === 'exam'}
          className="min-h-touch sm:min-h-0"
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
    if (!selectedPaperId) return;
    // Invalidate any in-flight shard request so a late resolution cannot
    // reopen the paper after the user went back.
    loadRequestRef.current += 1;
    setSelectedPaperId(null);
    setSelectedPaper(null);
    setShowAllAnswers(false);
    setPaperLoad({ status: 'idle' });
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
    <div className="min-h-screen bg-surface-raised text-text-primary">
      <Header
        showBack={!!selectedPaperId}
        title={selectedPaper?.titleZh ?? selectedSummary?.titleZh ?? '考试试卷集'}
        onBack={handleBack}
      />

      <PageContainer width={selectedPaperId ? 'default' : 'wide'}>
        {!selectedPaperId ? (
          <>
            <PageHeader
              title={t('examPapers.title', '考试试卷集')}
              subtitle={t('examPapers.subtitle', '按年级浏览历年试卷')}
              icon={<ListChecks />}
              count={t('examPapers.count', '共 ' + examsIndex.length + ' 套')}
            />
            {/* 级别选择 */}
            <div className="mb-4 flex gap-2 overflow-x-auto rounded-card border border-subtle bg-surface p-2 shadow-e1 [&>*]:flex-shrink-0">
              {LEVELS.map(level => (
                <FilterChip
                  key={level.id}
                  onClick={() => setLevelFilter(level.id as LevelFilter)}
                  active={levelFilter === level.id}
                  className="flex-shrink-0"
                >
                  {t('level.' + level.id, level.nameZh)}
                </FilterChip>
              ))}
            </div>

            {/* 试卷列表 */}
            <div>
              {examStartError && (
                <div className="mb-4">
                  <CorpusErrorState
                    error={examStartError.error}
                    onRetry={() => startExamModeById(examStartError.id)}
                    label="试卷"
                  />
                </div>
              )}
              {filteredPapers.length === 0 ? (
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
        ) : paperViewError ? (
          <CorpusErrorState
            error={paperViewError.error}
            onRetry={() => void resolvePaper(paperViewError.id, 'view')}
            label="试卷"
          />
        ) : !selectedPaper ? (
          <CorpusSkeleton label="试卷" />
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
