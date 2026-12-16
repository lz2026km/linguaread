import React, { useCallback, useEffect, useMemo, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Highlighter, Quote, Wrench } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import BackButton from '../components/ui/BackButton';
import ReadingGoalsWidget from '../components/reader/ReadingGoalsWidget';
import ReadingProgressSidebar from '../components/reader/ReadingProgressSidebar';
import AnnotationSidebar from '../components/reader/AnnotationSidebar';
import type { AnnotationItem } from '../components/reader/AnnotationSidebar';
import HighlightTaxonomy from '../components/reader/HighlightTaxonomy';
import type { Category } from '../components/reader/HighlightTaxonomy';
import Citations from '../components/reader/Citations';
import { exportAnnotations } from '../services/annotations';
import {

  getReadingTime,
  getReadingHistory,
  getBookmarksByArticle,
  getNotes,
  getNotesByArticle,
  getFavoriteWords,
  getStreakData,
  updateNote,
  deleteNote,
  safeGet,
  safeSet,
  type Note,
  type ReadingHistoryItem,
} from '../utils/storage';
import Button from '../components/ui/Button';

interface ReadingGoals {
  dailyReading: { current: number; target: number };
  weeklyArticles: { current: number; target: number };
  monthlyVocab: { current: number; target: number };
  streakGoal: { current: number; target: number };
}

interface GoalTargets {
  dailyReading: number;
  weeklyArticles: number;
  monthlyVocab: number;
  streakGoal: number;
}

interface ProgressBookmark {
  id: string;
  label: string;
  position: number;
}

interface ProgressNote {
  id: string;
  content: string;
  paragraphIndex: number;
}

interface ProgressAnnotation {
  id: string;
  text: string;
  position: number;
}

const GOALS_TARGETS_KEY = 'linguaread_reading_goal_targets';
const AVG_WORDS_PER_PARAGRAPH = 50;

/** Older history records still carry wordCount; the current type omits it. */
function historyWordCount(item: ReadingHistoryItem): number {
  const value = (item as ReadingHistoryItem & { wordCount?: unknown }).wordCount;
  return typeof value === 'number' ? value : 0;
}

const DEFAULT_GOAL_TARGETS: GoalTargets = {
  dailyReading: 30,
  weeklyArticles: 5,
  monthlyVocab: 50,
  streakGoal: 7,
};

// 中文高亮分类：重点 / 生词 / 佳句 / 疑问
const HIGHLIGHT_CATEGORIES: Category[] = [
  { id: 'important', label: '重点', color: 'var(--color-danger)', icon: '⭐', isDefault: true },
  { id: 'vocab', label: '生词', color: 'var(--brand-indigo)', icon: '📖', isDefault: true },
  { id: 'quote', label: '佳句', color: 'var(--brand-violet)', icon: '💬', isDefault: true },
  { id: 'question', label: '疑问', color: 'var(--color-warning)', icon: '❓', isDefault: true },
];

// 将笔记映射到中文分类
const noteToCategory = (note: Note): string => {
  if (!note.isHighlight) return '疑问';
  if (note.highlightType === 'word') return '生词';
  if (note.highlightType === 'paragraph') return '重点';
  return '佳句';
};

// 将存储中的笔记映射为 AnnotationSidebar 的数据结构
const noteToAnnotationItem = (note: Note): AnnotationItem => ({
  id: note.id,
  text: note.highlightText || note.content,
  category: noteToCategory(note),
  note: note.highlightComment || undefined,
  position: note.paragraphIndex,
  createdAt: note.createdAt || new Date().toISOString(),
});

// 读取用户自定义的目标值（失败时使用默认值）
const loadGoalTargets = (): GoalTargets => {
  try {
    const parsed = safeGet<Partial<GoalTargets>>(GOALS_TARGETS_KEY, {});
    return {
      dailyReading: Math.max(1, Number(parsed.dailyReading) || DEFAULT_GOAL_TARGETS.dailyReading),
      weeklyArticles: Math.max(1, Number(parsed.weeklyArticles) || DEFAULT_GOAL_TARGETS.weeklyArticles),
      monthlyVocab: Math.max(1, Number(parsed.monthlyVocab) || DEFAULT_GOAL_TARGETS.monthlyVocab),
      streakGoal: Math.max(1, Number(parsed.streakGoal) || DEFAULT_GOAL_TARGETS.streakGoal),
    };
  } catch {
    return DEFAULT_GOAL_TARGETS;
  }
};

const ReadingToolsPage: React.FC = () => {
  const navigate = useNavigate();
  const [goals, setGoals] = useState<ReadingGoals>(() => ({
    dailyReading: { current: 0, target: DEFAULT_GOAL_TARGETS.dailyReading },
    weeklyArticles: { current: 0, target: DEFAULT_GOAL_TARGETS.weeklyArticles },
    monthlyVocab: { current: 0, target: DEFAULT_GOAL_TARGETS.monthlyVocab },
    streakGoal: { current: 0, target: DEFAULT_GOAL_TARGETS.streakGoal },
  }));
  const [recentArticle, setRecentArticle] = useState<ReadingHistoryItem | null>(null);
  const [readingSeconds, setReadingSeconds] = useState(0);
  const [wordsPerMinute, setWordsPerMinute] = useState(0);
  const [progressBookmarks, setProgressBookmarks] = useState<ProgressBookmark[]>([]);
  const [progressNotes, setProgressNotes] = useState<ProgressNote[]>([]);
  const [progressAnnotations, setProgressAnnotations] = useState<ProgressAnnotation[]>([]);
  const [annotations, setAnnotations] = useState<AnnotationItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [showProgress, setShowProgress] = useState(true);
  const [notice, setNotice] = useState('');

  const noticeTimerRef = useRef<number | null>(null);
  useEffect(() => () => {
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
  }, []);

  const showNotice = useCallback((text: string) => {
    setNotice(text);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => setNotice(''), 3000) as unknown as number;
  }, []);

  // 汇总所有本地数据（每处存储调用均有 try/catch 兜底）
  const loadData = useCallback(() => {
    const targets = loadGoalTargets();

    let seconds = 0;
    try {
      seconds = getReadingTime();
    } catch {
      seconds = 0;
    }
    setReadingSeconds(seconds);

    let history: ReadingHistoryItem[] = [];
    try {
      const stored = getReadingHistory();
      history = Array.isArray(stored) ? stored : [];
    } catch {
      history = [];
    }

    let vocabularyCount = 0;
    try {
      vocabularyCount = getFavoriteWords().length;
    } catch {
      vocabularyCount = 0;
    }

    let streak = 0;
    try {
      streak = getStreakData().currentStreak;
    } catch {
      streak = 0;
    }

    let weeklyArticles = 0;
    try {
      const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
      weeklyArticles = history.filter((item) => new Date(item.readAt).getTime() >= weekAgo).length;
    } catch {
      weeklyArticles = 0;
    }

    setGoals({
      dailyReading: { current: Math.round(seconds / 60), target: targets.dailyReading },
      weeklyArticles: { current: weeklyArticles, target: targets.weeklyArticles },
      monthlyVocab: { current: vocabularyCount, target: targets.monthlyVocab },
      streakGoal: { current: streak, target: targets.streakGoal },
    });

    const latest = history.length > 0 ? history[0] : null;
    setRecentArticle(latest);

    if (latest) {
      let bookmarks: ProgressBookmark[] = [];
      try {
        bookmarks = getBookmarksByArticle(latest.articleId).map((b) => ({
          id: b.id,
          label: b.articleTitleZh || b.articleTitle || '书签',
          position: b.position,
        }));
      } catch {
        bookmarks = [];
      }
      setProgressBookmarks(bookmarks);

      let articleNotes: Note[] = [];
      try {
        articleNotes = getNotesByArticle(latest.articleId);
      } catch {
        articleNotes = [];
      }
      setProgressNotes(
        articleNotes.map((n) => ({
          id: n.id,
          content: n.highlightText || n.content,
          paragraphIndex: n.paragraphIndex,
        }))
      );
      setProgressAnnotations(
        articleNotes.map((n) => ({
          id: n.id,
          text: n.highlightText || n.content,
          position: n.paragraphIndex,
        }))
      );

      const totalWords = history.reduce((sum, item) => sum + historyWordCount(item), 0);
      const minutes = seconds / 60;
      setWordsPerMinute(minutes > 0.5 ? Math.min(600, Math.round(totalWords / minutes)) : 0);
    } else {
      setProgressBookmarks([]);
      setProgressNotes([]);
      setProgressAnnotations([]);
      setWordsPerMinute(0);
    }

    let notes: Note[] = [];
    try {
      notes = getNotes();
    } catch {
      notes = [];
    }
    setAnnotations(notes.map(noteToAnnotationItem));
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleEditGoals = useCallback(
    (next: ReadingGoals) => {
      setGoals(next);
      try {
        safeSet(GOALS_TARGETS_KEY, {
          dailyReading: next.dailyReading.target,
          weeklyArticles: next.weeklyArticles.target,
          monthlyVocab: next.monthlyVocab.target,
          streakGoal: next.streakGoal.target,
        });
        showNotice('目标已保存');
      } catch {
        showNotice('目标保存失败，请稍后重试');
      }
    },
    [showNotice]
  );

  const handleUpdateAnnotation = useCallback(
    (id: string, data: Partial<AnnotationItem>) => {
      try {
        updateNote(id, data.text ?? '', undefined, data.note, data.text);
      } catch {
        showNotice('更新标注失败，请稍后重试');
      }
      loadData();
    },
    [loadData, showNotice]
  );

  const handleDeleteAnnotation = useCallback(
    (id: string) => {
      try {
        deleteNote(id);
      } catch {
        showNotice('删除标注失败，请稍后重试');
      }
      loadData();
    },
    [loadData, showNotice]
  );

  const handleBulkDeleteAnnotations = useCallback(
    (ids: string[]) => {
      try {
        ids.forEach((id) => {
          deleteNote(id);
        });
      } catch {
        showNotice('批量删除失败，请稍后重试');
      }
      loadData();
    },
    [loadData, showNotice]
  );

  const handleExportAnnotations = useCallback(
    (items: AnnotationItem[]) => {
      try {
        exportAnnotations(
          items.map((item) => ({
            id: item.id,
            text: item.text,
            category: item.category,
            note: item.note,
            createdAt: item.createdAt,
          })),
          'markdown',
          `linguaread-annotations-${new Date().toISOString().split('T')[0]}.md`
        );
        showNotice('已导出标注');
      } catch {
        showNotice('导出失败，请稍后重试');
      }
    },
    [showNotice]
  );

  const visibleAnnotations = useMemo(
    () => (selectedCategory ? annotations.filter((a) => a.category === selectedCategory) : annotations),
    [annotations, selectedCategory]
  );

  const totalParagraphs = recentArticle
    ? Math.max(1, Math.round(historyWordCount(recentArticle) / AVG_WORDS_PER_PARAGRAPH))
    : 0;

  const currentParagraph = useMemo(() => {
    if (!recentArticle || totalParagraphs <= 0) return 0;
    const positions = [
      ...progressBookmarks.map((b) => b.position),
      ...progressAnnotations.map((a) => a.position),
    ];
    if (positions.length === 0) return 0;
    return Math.min(Math.max(...positions), Math.max(totalParagraphs - 1, 0));
  }, [recentArticle, progressBookmarks, progressAnnotations, totalParagraphs]);

  const handleJumpToParagraph = useCallback(() => {
    if (recentArticle) {
      navigate(`/articles/${recentArticle.articleId}`);
    }
  }, [navigate, recentArticle]);

  const handleCloseProgress = useCallback(() => {
    setShowProgress(false);
  }, []);

  const citationArticle = useMemo(() => {
    if (!recentArticle) return null;
    return {
      title: recentArticle.title,
      author: recentArticle.author,
      date: recentArticle.readAt,
    };
  }, [recentArticle]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title="阅读工具" />

      <PageContainer width="wide">
        <BackButton fallback="/" className="mb-2 -ml-1" />
        <PageHeader
          title="阅读工具"
          subtitle="阅读目标、进度、标注与引用一站式管理"
          icon={<Wrench className="w-5 h-5" />}
        />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
          {/* 阅读目标 */}
          <section>
            <ReadingGoalsWidget goals={goals} onEditGoals={handleEditGoals} />
          </section>

          {/* 高亮分类 + 标注列表 */}
          <section className="rounded-control border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Highlighter className="w-4 h-4 text-indigo-500" />
                <h2 className="text-sm font-semibold text-gray-900 dark:text-white">标注与高亮</h2>
              </div>
              <div className="flex items-center gap-2">
                {selectedCategory && (
                  <Button variant="ghost"
                    onClick={() => setSelectedCategory('')}
                    className="px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors"
                  >
                    显示全部
                  </Button>
                )}
                <span className="text-xs text-text-muted">{visibleAnnotations.length} 条</span>
              </div>
            </div>

            <HighlightTaxonomy
              categories={HIGHLIGHT_CATEGORIES}
              onCategorySelect={setSelectedCategory}
              selectedCategory={selectedCategory}
            />

            <div className="mt-4">
              {showAnnotations ? (
                <div id="reading-tools-annotations" className="h-[460px] rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                  <AnnotationSidebar
                    annotations={visibleAnnotations}
                    onUpdate={handleUpdateAnnotation}
                    onDelete={handleDeleteAnnotation}
                    onBulkDelete={handleBulkDeleteAnnotations}
                    onExport={handleExportAnnotations}
                    onClose={() => setShowAnnotations(false)}
                  />
                </div>
              ) : (
                <Button variant="outline"
                  onClick={() => setShowAnnotations(true)}
                  aria-expanded={showAnnotations}
                  aria-controls="reading-tools-annotations"
                  className="w-full py-6 rounded-lg border border-dashed border-gray-300 text-sm text-text-muted hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                >
                  显示标注列表 ({visibleAnnotations.length})
                </Button>
              )}
              {annotations.length === 0 && (
                <p className="mt-2 text-xs text-text-muted text-center">
                  暂无标注，阅读文章时选中文本即可高亮并添加标注
                </p>
              )}
            </div>
          </section>

          {/* 最近阅读进度 */}
          <section className="rounded-control border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-500" />
                <h2 className="text-sm font-semibold text-gray-900 dark:text-white">最近阅读进度</h2>
              </div>
              {recentArticle && !showProgress && (
                <Button variant="ghost"
                  onClick={() => setShowProgress(true)}
                  aria-expanded={showProgress}
                  aria-controls="reading-tools-progress"
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                >
                  展开
                </Button>
              )}
            </div>
            {recentArticle ? (
              showProgress ? (
                <div id="reading-tools-progress" className="h-[600px]">
                  <ReadingProgressSidebar
                    currentParagraph={currentParagraph}
                    totalParagraphs={totalParagraphs}
                    sessionTimeSeconds={readingSeconds}
                    wordsPerMinute={wordsPerMinute}
                    bookmarks={progressBookmarks}
                    notes={progressNotes}
                    annotations={progressAnnotations}
                    onJumpToParagraph={handleJumpToParagraph}
                    onClose={handleCloseProgress}
                  />
                </div>
              ) : (
                <p id="reading-tools-progress" className="px-4 py-8 text-sm text-text-muted text-center">已收起阅读进度面板</p>
              )
            ) : (
              <div className="px-4 py-10 text-center">
                <BookOpen className="w-8 h-8 mx-auto text-text-muted mb-2" />
                <p className="text-sm text-text-muted">暂无阅读记录，先去阅读一篇文章吧</p>
                <Link
                  to="/articles"
                  className="inline-block mt-3 px-4 py-2 rounded-lg bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-600 transition-colors"
                >
                  去阅读
                </Link>
              </div>
            )}
          </section>

          {/* 引用格式 */}
          <section className="rounded-control border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Quote className="w-4 h-4 text-indigo-500" />
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white">引用格式</h2>
              {recentArticle && (
                <span className="text-xs text-text-muted truncate">
                  {recentArticle.titleZh || recentArticle.title}
                </span>
              )}
            </div>
            {citationArticle ? (
              <Citations article={citationArticle} />
            ) : (
              <p className="py-8 text-sm text-text-muted text-center">
                暂无可引用的文章，阅读后这里会显示 APA / MLA / BibTeX 引用
              </p>
            )}
          </section>
        </div>
      </PageContainer>

      {/* 操作提示 */}
      <div
        role="status"
        aria-live="polite"
        className={
          notice
            ? 'fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-indigo-500 text-white px-4 py-2 rounded-full shadow-lg text-sm animate-fadeIn'
            : 'sr-only'
        }
      >
        {notice}
      </div>

    </div>
  );
};

export default ReadingToolsPage;
