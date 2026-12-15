import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import React, { useEffect, useMemo, useState } from 'react';
import { PenLine, FileText, Layers, GitCompare } from 'lucide-react';
import Header from '../components/Header';
import Editor from '../components/writing/Editor';
import { useTranslation } from 'react-i18next';
import WritingFeedbackPanel from '../components/ui/WritingFeedbackPanel';
import { checkGrammar } from '../services/writing/grammarChecker';
import {
  compareWritings,
  getRubricLevels,
  scoreWriting,
} from '../services/ai/writingRubric';
import { useToast } from '../components/ui/useToast';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';

const DRAFTS_KEY = 'linguaread_writing_drafts';
interface SavedDraft { draft: string; revised: string }

function loadDrafts(): Record<string, SavedDraft> {
  try {
    const raw = localStorage.getItem(DRAFTS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, SavedDraft>) : {};
  } catch (error) {
    console.error('[WritingWorkbench] Could not load saved drafts:', error);
    return {};
  }
}

const WritingWorkbenchPage: React.FC = () => {
  const { toast } = useToast();
  const { t } = useTranslation();
  const [taskIndex, setTaskIndex] = useState(0);
  const [drafts, setDrafts] = useState<Record<string, SavedDraft>>(loadDrafts);
  const [showCompare, setShowCompare] = useState(false);
  // 写作题库按需加载，草稿、评分与对比逻辑保持不变。
  const { data: taskModule, loading, error, retry } = useLazyCorpus(
    'writingTasks200',
    () => import('../data/exams/writing-tasks-200'),
  );
  const writingTasks200 = useMemo(() => taskModule?.writingTasks200 ?? [], [taskModule]);
  const saved = drafts[String(taskIndex)] ?? { draft: '', revised: '' };
  const draft = saved.draft;
  const revised = saved.revised;
  const task = writingTasks200[taskIndex];

  // Autosave drafts (initial draft, revision and task selection) so switching
  // tasks or reloading never silently discards writing.
  useEffect(() => {
    try {
      localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
    } catch (error) {
      console.error('[WritingWorkbench] Autosave failed:', error);
      toast({ description: '草稿自动保存失败，请检查浏览器存储权限', variant: 'warning' });
    }
  }, [drafts, toast]);

  const setDraft = (value: string) => setDrafts((prev) => ({
    ...prev,
    [String(taskIndex)]: { ...(prev[String(taskIndex)] ?? { draft: '', revised: '' }), draft: value },
  }));
  const setRevised = (value: string) => setDrafts((prev) => ({
    ...prev,
    [String(taskIndex)]: { ...(prev[String(taskIndex)] ?? { draft: '', revised: '' }), revised: value },
  }));

  const issues = useMemo(() => checkGrammar(draft).issues, [draft]);
  const levels = useMemo(() => getRubricLevels(), []);
  const comparison = useMemo(
    () => (showCompare && draft.trim() && revised.trim() ? compareWritings(draft, revised) : null),
    [showCompare, draft, revised]
  );
  const draftScore = useMemo(() => (draft.trim() ? scoreWriting(draft).overall : 0), [draft]);

  if (loading || error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
        <Header showBack title="写作工作台" />
        <PageContainer width="wide" className="space-y-5">
          <PageHeader title="写作工作台" subtitle="题库 · 编辑器 · 语法检查 · 评分量规 · 草稿对比" icon={<PenLine className="w-5 h-5 text-indigo-600" />} />
          {loading ? (
            <CorpusSkeleton label="写作题库" />
          ) : (
            <CorpusErrorState error={error} onRetry={retry} label="写作题库" />
          )}
        </PageContainer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header showBack title="写作工作台" />
      <PageContainer width="wide" className="space-y-5">
        <PageHeader title="写作工作台" subtitle="题库 · 编辑器 · 语法检查 · 评分量规 · 草稿对比" icon={<PenLine className="w-5 h-5 text-indigo-600" />} />

        {/* 题库 */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="flex items-center gap-2 font-semibold text-gray-800 dark:text-white">
              <FileText className="w-4 h-4 text-indigo-500" />写作任务
              <span className="text-xs font-normal text-gray-600 dark:text-gray-300">共 {writingTasks200.length} 题</span>
            </h2>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => setTaskIndex(i => Math.max(0, i - 1))}
                className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">上一题</Button>
              <Button variant="ghost" size="sm" onClick={() => setTaskIndex(i => Math.min(writingTasks200.length - 1, i + 1))}
                className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">下一题</Button>
            </div>
          </div>
          {task && (
            <div className="mt-3">
              <p className="text-sm font-medium text-gray-800 dark:text-white">{task.promptZh}</p>
              <p className="text-xs text-gray-500 mt-1">{task.prompt}</p>
              <p className="text-[11px] text-gray-600 dark:text-gray-300 mt-1">
                {task.type} · {task.level} · 建议 {task.wordLimit} 词
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(task.rubricZh.length ? task.rubricZh : task.rubric).map((item, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-[10px]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        <div className="grid lg:grid-cols-2 gap-4">
          <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
            <h2 className="font-semibold text-gray-800 dark:text-white mb-3">初稿（自动语法检查 {issues.length} 处）</h2>
            <Editor value={draft} onChange={setDraft} grammarIssues={issues} placeholder={t('writing.draftPlaceholder', 'Write your draft here…')} />
          </section>

          <div className="space-y-4">
            <WritingFeedbackPanel text={draft} onReset={() => setDraft('')} />

            <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
              <h2 className="flex items-center gap-2 font-semibold text-gray-800 dark:text-white mb-3">
                <Layers className="w-4 h-4 text-violet-500" />评分量规
              </h2>
              <div className="space-y-2">
                {levels.map(level => (
                  <div key={level.name} className={`rounded-lg p-2 text-xs ${
                    draftScore >= level.minScore && draftScore <= level.maxScore
                      ? 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300'
                      : 'bg-gray-50 dark:bg-gray-700/50 text-gray-500'
                  }`}>
                    <span className="font-semibold">{level.name}</span> · {level.minScore}-{level.maxScore} · {level.description}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* 草稿对比 */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="flex items-center gap-2 font-semibold text-gray-800 dark:text-white">
              <GitCompare className="w-4 h-4 text-emerald-500" />修订对比
            </h2>
            <Button variant="ghost" size="sm" onClick={() => setShowCompare(v => !v)}
              className={`px-3 py-1 rounded-lg text-xs ${showCompare ? 'bg-emerald-600 text-white dark:text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
              {showCompare ? '收起对比' : '开始对比'}
            </Button>
          </div>
          {showCompare && (
            <div className="mt-3 space-y-3">
              <textarea value={revised} onChange={e => setRevised(e.target.value)}
                placeholder="在此粘贴/撰写修订稿…"
                className="w-full h-32 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm" />
              {comparison && (
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-900/20 p-3 text-sm">
                  <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                    {draftScore} → {comparison.text2Score.overall} · {comparison.improvement > 0 ? '+' : ''}{comparison.improvement} 分 · {comparison.comparison}
                  </p>
                </div>
              )}
            </div>
          )}
        </section>
      </PageContainer>
    </div>
  );
};

export default WritingWorkbenchPage;
