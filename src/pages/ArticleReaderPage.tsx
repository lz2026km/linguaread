import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import type { SetStateAction } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, Bookmark, Check, FileText, Trash2, X, BookOpen, Search, Mic, Pause, Play, SkipBack, SkipForward, MessageCircle, Send, Columns2, Share2, BookMarked, Settings, List, Languages, Maximize2, BarChart3, Rows3, Headphones, MoreHorizontal, Pin, WifiOff, Download, Sparkles, Volume2 } from 'lucide-react';
import Header from '../components/Header';
import Reader from '../components/Reader';
import ReaderSkeleton from '../components/reader/ReaderSkeleton';
import ReadingToolsDrawer from '../components/reader/ReadingToolsDrawer';
import SessionSummary from '../components/reader/SessionSummary';
import SkipLink from '../components/ui/SkipLink';
import LiveRegion from '../components/ui/LiveRegion';
import DictionaryModal from '../components/DictionaryModal';
import WordLookupHistory from '../components/reader/WordLookupHistory';
import BilingualSplit from '../components/reader/BilingualSplit';
import ShareCard from '../components/reader/ShareCard';
import BookmarkManager from '../components/reader/BookmarkManager';
import ReaderToolbar from '../components/reader/ReaderToolbar';
import TableOfContents from '../components/reader/TableOfContents';
import type { TOCItem } from '../components/reader/TableOfContents';
import TranslationPanel from '../components/reader/TranslationPanel';
import ImmersiveMode from '../components/reader/ImmersiveMode';
import ReadingStatsOverlay from '../components/reader/ReadingStatsOverlay';
import ParagraphNav from '../components/reader/ParagraphNav';
import ReadAlong from '../components/reader/ReadAlong';
import { Article, FavoriteArticle, Bookmark as BookmarkType } from '../types';
import { useApp } from '../context/useApp';
import { addReadingTime, addReadingHistory, safeGet, safeSet, Note } from '../utils/storage';
import { getWordLookupHistory, clearWordLookupHistory } from '../services/wordLookup';
import {
  cacheArticle,
  cacheReadingProgress,
  getCachedArticle,
  getCachedReadingProgress,
  isArticleCached,
} from '../services/cache/articleCache';
import { addToSyncQueue } from '../services/offline/syncManager';
import { loadArticleTypography, saveTranslationFontSize, saveTranslationLayout } from '../components/reader/readerSettings';import { useReaderUi, useTypographyPersistence } from '../hooks/useReaderState';
import { useReaderTTS } from '../hooks/useReaderTTS';
import { splitParagraphs, splitSentences, splitWords, getSelectionParagraphIndex } from '../components/reader/readerText';
import { addXp } from '../services/gamification/xp';
import type { WordLookupItem } from '../services/wordLookup';
import { getTTSKaraokeService } from '../services/ttsKaraoke';
import {
  getCommentsByArticle,
  addComment,
  likeComment,
  type Comment,
} from '../services/social/comments';
import {
  getParagraphReactions,
  addReaction,
  removeReaction,
  AVAILABLE_REACTIONS,
  type Reaction,
} from '../services/social/reactions';
import {
  createAnnotationId,
  exportAnnotations,
  exportBundle,
  getAnnotationStats,
  importFromAnki,
  importFromCSV,
  importBundle,
  sortAnnotations,
  downloadFile,
  type Annotation,
} from '../services/annotations';
import Button from '../components/ui/Button';
import PageContainer from '../components/ui/PageContainer';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { loadArticleById } from '../data/articleLoader';
import { CorpusErrorState } from './_CorpusState';

// 表情服务按段落设计，-1 表示文章级表情
const ARTICLE_REACTION_INDEX = -1;
const COMMENTS_STORAGE_KEY = 'linguaread_comments';
const REACTIONS_STORAGE_KEY = 'linguaread_reactions';
const BOOKMARK_LABELS_KEY = 'linguaread_bookmark_labels';
const SOCIAL_CURRENT_USER = 'You';

// 阅读器背景主题（与 Reader 组件内置主题保持一致）
const READER_BACKGROUND_THEMES = [
  { id: 'default', name: '默认', bgClass: 'bg-surface' },
  { id: 'warm', name: '温暖', bgClass: 'bg-amber-50' },
  { id: 'cool', name: '清爽', bgClass: 'bg-indigo-50' },
  { id: 'nature', name: '自然', bgClass: 'bg-green-50' },
  { id: 'elegant', name: '优雅', bgClass: 'bg-violet-50' },
  { id: 'luxury', name: '华丽', bgClass: 'bg-yellow-50' },
  { id: 'dark', name: '夜间', bgClass: 'bg-gray-900' },
  { id: 'sepia', name: '护眼', bgClass: 'bg-[var(--paper-sepia)]' },
];

function clampNumber(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function generateSocialId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
}

// 阅读器浮层的基础无障碍行为：打开时聚焦、Esc 关闭、关闭后恢复焦点
function useDialogAccessibility(active: boolean, onClose: () => void) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!active) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const node = containerRef.current;
    const focusable = node?.querySelector<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    (focusable ?? node)?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !node) return;
      const focusable = Array.from(
        node.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [active]);

  return containerRef;
}

// 以下 fallback 函数在服务抛错时直接读写 localStorage，保证阅读器不崩溃
function fallbackGetComments(articleId: string): Comment[] {
  try {
    const raw = localStorage.getItem(COMMENTS_STORAGE_KEY);
    const all: Comment[] = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(all)) return [];
    return all
      .filter((c) => c.articleId === articleId && c.parentId === null)
      .map((c) => ({ ...c, replies: all.filter((r) => r.parentId === c.id) }));
  } catch {
    return [];
  }
}

function fallbackCreateComment(articleId: string, content: string, parentId: string | null): void {
  try {
    const raw = localStorage.getItem(COMMENTS_STORAGE_KEY);
    const all: Comment[] = raw ? JSON.parse(raw) : [];
    const now = new Date().toISOString();
    const comment: Comment = {
      id: generateSocialId('comment'),
      articleId,
      parentId,
      content: content.trim(),
      author: SOCIAL_CURRENT_USER,
      avatar: SOCIAL_CURRENT_USER.charAt(0),
      createdAt: now,
      updatedAt: now,
      likes: 0,
      likedBy: [],
    };
    localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify([...all, comment]));
  } catch {
    // 存储不可用时忽略
  }
}

function fallbackToggleCommentLike(commentId: string): void {
  try {
    const raw = localStorage.getItem(COMMENTS_STORAGE_KEY);
    const all: Comment[] = raw ? JSON.parse(raw) : [];
    const target = all.find((c) => c.id === commentId);
    if (!target) return;
    const likedBy = target.likedBy ?? [];
    if (likedBy.includes(SOCIAL_CURRENT_USER)) {
      target.likedBy = likedBy.filter((u) => u !== SOCIAL_CURRENT_USER);
      target.likes = Math.max(0, (target.likes ?? 0) - 1);
    } else {
      target.likedBy = [...likedBy, SOCIAL_CURRENT_USER];
      target.likes = (target.likes ?? 0) + 1;
    }
    localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // 存储不可用时忽略
  }
}

function fallbackGetReactions(articleId: string): Reaction[] {
  try {
    const raw = localStorage.getItem(REACTIONS_STORAGE_KEY);
    const all = raw ? JSON.parse(raw) : {};
    return all[`${articleId}:${ARTICLE_REACTION_INDEX}`]?.reactions ?? [];
  } catch {
    return [];
  }
}

function fallbackToggleReaction(articleId: string, emoji: string): Reaction[] {
  try {
    const raw = localStorage.getItem(REACTIONS_STORAGE_KEY);
    const all = raw ? JSON.parse(raw) : {};
    const key = `${articleId}:${ARTICLE_REACTION_INDEX}`;
    if (!all[key]) {
      all[key] = { articleId, paragraphIndex: ARTICLE_REACTION_INDEX, reactions: [] };
    }
    const reactionList: Reaction[] = all[key].reactions;
    const existing = reactionList.find((r) => r.emoji === emoji);
    if (existing) {
      if (existing.users.includes(SOCIAL_CURRENT_USER)) {
        existing.users = existing.users.filter((u) => u !== SOCIAL_CURRENT_USER);
        existing.count = Math.max(0, existing.count - 1);
        if (existing.count === 0) {
          all[key].reactions = reactionList.filter((r) => r.emoji !== emoji);
        }
      } else {
        existing.users = [...existing.users, SOCIAL_CURRENT_USER];
        existing.count += 1;
      }
    } else {
      reactionList.push({ emoji, count: 1, users: [SOCIAL_CURRENT_USER] });
    }
    localStorage.setItem(REACTIONS_STORAGE_KEY, JSON.stringify(all));
    return all[key].reactions;
  } catch {
    return [];
  }
}

function formatSocialTime(dateStr: string): string {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return '刚刚';
  if (mins < 60) return `${mins} 分钟前`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} 小时前`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} 天前`;
  return new Date(dateStr).toLocaleDateString('zh-CN');
}

// 将阅读笔记映射为 annotations.ts 的标注模型，供导出使用
function notesToAnnotations(notes: Note[], article?: Article | null): Annotation[] {
  const list = Array.isArray(notes) ? notes : [];
  return list.map((note) => ({
    id: note.id,
    text: note.highlightText || note.content,
    category: note.highlightType ? `高亮-${note.highlightType}` : '笔记',
    note: [
      article ? `来源：${article.title}（${article.titleZh}）` : undefined,
      `段落 ${note.paragraphIndex + 1}`,
      note.highlightComment || (note.highlightText ? note.content : undefined),
    ].filter(Boolean).join(' · '),
    createdAt: note.createdAt,
    updatedAt: note.updatedAt,
    articleId: note.articleId,
    articleTitle: article?.title,
    paragraphIndex: note.paragraphIndex,
    startOffset: note.startOffset,
    endOffset: note.endOffset,
    type: note.highlightType,
  }));
}

const ArticleReaderPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [article, setArticle] = useState<Article | null>(null);
  // Only the shard containing this article is loaded on demand; while it
  // loads the reader already renders ReaderSkeleton, and a failure gets an
  // explicit retry state. The resolved value carries its id so a stale lookup
  // from the previous route can never be applied to the current one.
  const {
    data: articleLookup,
    loading: corpusLoading,
    error: corpusError,
    retry: retryCorpus,
  } = useLazyCorpus(
    id ? `article:${id}` : 'article:none',
    () =>
      id
        ? loadArticleById(id).then((found) => ({ id, article: found }))
        : Promise.resolve({ id: '', article: undefined }),
  );
  const [selectedWord, setSelectedWord] = useState<string>('');
  const [selectedSentence, setSelectedSentence] = useState<string>('');
  const startTimeRef = useRef<number>(0);
  const activeReadingSecondsRef = useRef<number>(0);
  const {
    addToFavoriteArticles,
    removeFromFavoriteArticles,
    isArticleFavorited,
    addToBookmarks,
    removeFromBookmarks,
    bookmarks,
    isBookmarked,
    darkMode,
    toggleDarkMode,
    notes,
    addToNotes,
    removeFromNotes,
    isOnline,
  } = useApp();
  // Context arrays can be stale during hydration; never call array methods on them blindly.
  const safeNotes = useMemo(() => (Array.isArray(notes) ? notes : []), [notes]);
  const safeBookmarks = useMemo(() => (Array.isArray(bookmarks) ? bookmarks : []), [bookmarks]);
  const [selectedText, setSelectedText] = useState<string>('');
  const [toolbarComment, setToolbarComment] = useState<string>('');
  const [showNoteToolbar, setShowNoteToolbar] = useState<boolean>(false);
  const [articleNotes, setArticleNotes] = useState<Note[]>([]);
  const [lookupWord, setLookupWord] = useState<string>('');
  const [lookupHistory, setLookupHistory] = useState<WordLookupItem[]>([]);
  // 评论区状态（数据本身保持局部 state）
  const [comments, setComments] = useState<Comment[]>([]);
  const [reactions, setReactions] = useState<Reaction[]>([]);
  const [newComment, setNewComment] = useState<string>('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState<string>('');
  const [bookmarkLabels, setBookmarkLabels] = useState<Record<string, string>>({});
  // 跟读模式开关；播放状态由统一的 TTS hook 管理
  const [karaokeEnabled, setKaraokeEnabled] = useState<boolean>(false);

  // 阅读器 UI 状态（面板/排版/进度/提示）统一由 reducer 管理
  const { state: readerUi, actions: readerActions, showMessage } = useReaderUi();
  const typography = readerUi.typography;
  const karaokeTts = useReaderTTS(article?.contentEn ?? '');

  const showNotesList = readerUi.panels.notesList;
  const showLookupHistory = readerUi.panels.lookupHistory;
  const showBilingual = readerUi.panels.bilingual;
  const showShareCard = readerUi.panels.shareCard;
  const showBookmarkManager = readerUi.panels.bookmarkManager;
  const showReaderSettings = readerUi.panels.readerSettings;
  const showBackgroundMenu = readerUi.panels.backgroundMenu;
  const showToc = readerUi.panels.toc;
  const showTranslationPanel = readerUi.panels.translationPanel;
  const immersive = readerUi.panels.immersive;
  const showReadingStats = readerUi.panels.readingStats;
  const showParagraphNav = readerUi.panels.paragraphNav;
  const showReadAlong = readerUi.panels.readAlong;
  const showToolsDrawer = readerUi.panels.toolsDrawer;
  const showSessionSummary = readerUi.panels.sessionSummary;
  const showMoreTools = readerUi.panels.moreTools;

  const translationLayout = readerUi.translationLayout;
  const translationFontSize = readerUi.translationFontSize;
  const readingStartedAt = readerUi.readingStartedAt;
  const readProgress = readerUi.progress;
  const currentParagraph = readerUi.activeParagraph;
  const visitedParagraphs = readerUi.visitedParagraphs;
  const pinnedTools = readerUi.pinnedTools;
  const bilingualMode = readerUi.bilingualMode;
  const bilingualAligned = readerUi.bilingualAligned;
  const offlineCached = readerUi.offlineCached;
  const readerMessage = readerUi.messages.reader;
  const actionToast = readerUi.messages.action;
  const notesExportMessage = readerUi.messages.notesExport;

  const readerFontSize = typography.fontSize;
  const readerFontFamily = typography.fontFamily;
  const readerBackgroundTheme = typography.theme;
  const readerLineHeight = typography.lineHeight;
  const readerLetterSpacing = typography.letterSpacing;
  const readerContentWidth = typography.contentWidth;

  const setShowNotesList = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('notesList', value),
    [readerActions]
  );
  const setShowLookupHistory = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('lookupHistory', value),
    [readerActions]
  );
  const setShowBilingual = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('bilingual', value),
    [readerActions]
  );
  const setShowShareCard = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('shareCard', value),
    [readerActions]
  );
  const setShowBookmarkManager = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('bookmarkManager', value),
    [readerActions]
  );
  const setShowReaderSettings = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('readerSettings', value),
    [readerActions]
  );
  const setShowBackgroundMenu = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('backgroundMenu', value),
    [readerActions]
  );
  const setShowToc = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('toc', value),
    [readerActions]
  );
  const setShowTranslationPanel = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('translationPanel', value),
    [readerActions]
  );
  const setShowReadingStats = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('readingStats', value),
    [readerActions]
  );
  const setShowParagraphNav = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('paragraphNav', value),
    [readerActions]
  );
  const setShowReadAlong = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('readAlong', value),
    [readerActions]
  );
  const setShowToolsDrawer = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('toolsDrawer', value),
    [readerActions]
  );
  const setShowSessionSummary = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('sessionSummary', value),
    [readerActions]
  );
  const setShowMoreTools = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('moreTools', value),
    [readerActions]
  );
  const setImmersive = useCallback(
    (value: SetStateAction<boolean>) => readerActions.setPanel('immersive', value),
    [readerActions]
  );
  const setNotesExportMessage = useCallback(
    (text: string) => showMessage('notesExport', text),
    [showMessage]
  );
  const setReaderMessage = useCallback(
    (text: string) => showMessage('reader', text),
    [showMessage]
  );
  const setActionToast = useCallback(
    (text: string) => showMessage('action', text),
    [showMessage]
  );
  const showReaderMessage = useCallback((text: string) => {
    setReaderMessage(text);
  }, [setReaderMessage]);
  const showActionToast = useCallback((text: string) => {
    setActionToast(text);
  }, [setActionToast]);
  const showNotesExportMessage = useCallback((text: string) => {
    setNotesExportMessage(text);
  }, [setNotesExportMessage]);
  const setVisitedParagraphs = readerActions.setVisitedParagraphs;
  const setTranslationLayout = useCallback(
    (value: 'side-by-side' | 'stacked') => {
      saveTranslationLayout(value);
      readerActions.setTranslationLayout(value);
    },
    [readerActions]
  );
  const setTranslationFontSize = useCallback(
    (value: number) => {
      saveTranslationFontSize(value);
      readerActions.setTranslationFontSize(value);
    },
    [readerActions]
  );
  const setBilingualMode = readerActions.setBilingualMode;
  const setBilingualAligned = readerActions.setBilingualAligned;
  const setOfflineCached = readerActions.setOfflineCached;
  const setReadingStartedAt = readerActions.setReadingStartedAt;
  const setReadProgress = readerActions.setProgress;
  const setCurrentParagraph = useCallback(
    (value: number) => readerActions.setActiveParagraph(value, true),
    [readerActions]
  );

  const karaokeState = karaokeEnabled ? karaokeTts.state : null;
  const karaokeSentences = karaokeTts.sentences;
  const karaokeError = karaokeTts.error;

  const updateTypography = useTypographyPersistence(typography, readerActions.setTypography);

  const translationScrollRef = useRef<HTMLDivElement>(null);
  const readerContentRef = useRef<HTMLDivElement>(null);
  const moreToolsButtonRef = useRef<HTMLButtonElement>(null);
  const readProgressRef = useRef<number>(0);
  const restoredArticleRef = useRef<string | null>(null);
  const tocDialogRef = useDialogAccessibility(showToc, () => setShowToc(false));
  const translationDialogRef = useDialogAccessibility(showTranslationPanel, () =>
    setShowTranslationPanel(false)
  );
  const bookmarkDialogRef = useDialogAccessibility(showBookmarkManager, () =>
    setShowBookmarkManager(false)
  );
  const notesDialogRef = useDialogAccessibility(showNotesList, () => setShowNotesList(false));

  // 加载自定义书签名称（存储不可用时回退为空对象）
  useEffect(() => {
    try {
      setBookmarkLabels(safeGet<Record<string, string>>(BOOKMARK_LABELS_KEY, {}));
    } catch {
      setBookmarkLabels({});
    }
  }, []);

  useEffect(() => {
    if (!id || corpusLoading || corpusError || !articleLookup) return;
    // Ignore the previous route's resolved value for one render.
    if (articleLookup.id !== id) return;
    let cancelled = false;

    const applyArticle = (foundArticle: Article) => {
      if (cancelled) return;
      setArticle(foundArticle);
      // 记录开始阅读时间
      startTimeRef.current = Date.now();
      setReadingStartedAt(startTimeRef.current);
      // 添加到阅读历史
      addReadingHistory({
        articleId: foundArticle.id,
        title: foundArticle.title,
        titleZh: foundArticle.titleZh,
        author: foundArticle.author,
        level: foundArticle.level,
        readAt: new Date().toISOString(),
      });
    };

    if (articleLookup.article) {
      applyArticle(articleLookup.article);
      return () => {
        cancelled = true;
      };
    }

    // Not in the bundled corpus: fall back to the offline article cache so a
    // downloaded article still opens while offline.
    void getCachedArticle(id)
      .then((record) => {
        if (!record) {
          navigate('/articles');
          return;
        }
        applyArticle({
          id: record.id,
          title: record.title,
          titleZh: record.titleZh,
          contentEn: record.content,
          contentZh: typeof record.contentZh === 'string' ? record.contentZh : '',
          level: record.level as Article['level'],
          category: (record.category as Article['category']) ?? 'society',
          author: typeof record.author === 'string' ? record.author : '',
          wordCount: typeof record.wordCount === 'number' ? record.wordCount : 0,
          difficulty: typeof record.difficulty === 'number' ? record.difficulty : 0,
          createdAt:
            typeof record.createdAt === 'string'
              ? record.createdAt
              : new Date(record.cachedAt).toISOString(),
        });
      })
      .catch(() => navigate('/articles'));

    return () => {
      cancelled = true;
    };
  }, [id, navigate, setReadingStartedAt, articleLookup, corpusLoading, corpusError]);

  // 离开页面时保存阅读时长（只累计页面可见的时间）
  useEffect(() => {
    return () => {
      if (startTimeRef.current > 0) {
        const readingSeconds = Math.floor(activeReadingSecondsRef.current);
        if (readingSeconds > 5) { // 只记录超过5秒的阅读
          addReadingTime(readingSeconds);
          try {
            const todayKey = `linguaread_reading_time_${new Date().toISOString().slice(0, 10)}`;
            const todayTotal = Number(localStorage.getItem(todayKey) ?? '0');
            localStorage.setItem(todayKey, String(todayTotal + readingSeconds));
          } catch {
            // storage unavailable
          }
          try {
            addXp('readArticle');
          } catch {
            // 经验服务不可用时忽略
          }
          if (id) {
            try {
              const key = `linguaread_article_time_${id}`;
              const previous = Number(localStorage.getItem(key) ?? '0');
              localStorage.setItem(key, String(previous + readingSeconds));
            } catch {
              // storage unavailable
            }
          }
        }
      }
    };
  }, [id]);

  // Count only foreground reading time so background tabs do not inflate stats.
  useEffect(() => {
    const interval = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        activeReadingSecondsRef.current += 1;
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // 离开页面时停止所有朗读（不销毁共享单例，其他阅读界面仍可使用）
  useEffect(() => {
    return () => {
      try {
        getTTSKaraokeService().stop();
      } catch {
        // 跟读服务不可用时忽略
      }
    };
  }, []);

  // 应用文章级排版覆盖（若存在），避免两套排版持久化方案互相覆盖
  useEffect(() => {
    if (!article) return;
    const override = loadArticleTypography(article.id);
    if (override) readerActions.setTypography(override);
  }, [article, readerActions]);

  // 更新当前文章的笔记列表
  useEffect(() => {
    if (article) {
      const notesForArticle = safeNotes.filter(n => n.articleId === article.id);
      setArticleNotes(notesForArticle);
    }
  }, [safeNotes, article]);

  // 离线缓存状态
  useEffect(() => {
    if (!article) return;
    let cancelled = false;
    void isArticleCached(article.id)
      .then((cached) => {
        if (!cancelled) setOfflineCached(cached);
      })
      .catch(() => {
        if (!cancelled) setOfflineCached(false);
      });
    return () => {
      cancelled = true;
    };
  }, [article, setOfflineCached]);

  const handleDownloadOffline = useCallback(() => {
    if (!article) return;
    void cacheArticle({
      id: article.id,
      title: article.title,
      titleZh: article.titleZh,
      content: article.contentEn,
      level: article.level,
      cachedAt: Date.now(),
      contentZh: article.contentZh,
      author: article.author,
    }).then(() => {
      setOfflineCached(true);
      showActionToast('已缓存到离线阅读');
    }).catch(() => showActionToast('离线缓存失败'));
  }, [article, setOfflineCached, showActionToast]);

  // 选中文本时计算精确段落序号（修复固定为 0 的问题）
  const getSelectedParagraphIndex = (): number => {
    return getSelectionParagraphIndex(currentParagraph, readerContentRef.current);
  };

  // 笔记统计（annotations.ts），失败时隐藏统计信息
  const articleAnnotationStats = useMemo(() => {
    try {
      return getAnnotationStats(notesToAnnotations(articleNotes, article));
    } catch {
      return null;
    }
  }, [articleNotes, article]);

  // 段落切分：与 Reader 使用同一个共享工具，保证锚点一致
  const paragraphs = useMemo(() => {
    if (!article) return [] as string[];
    return splitParagraphs(article.contentEn);
  }, [article]);

  // 目录条目：以段落序号作为锚点
  const tocItems = useMemo<TOCItem[]>(
    () =>
      paragraphs.map((_, index) => ({
        id: `article-paragraph-${index}`,
        label: `段落 ${index + 1}`,
        level: 1,
      })),
    [paragraphs]
  );

  // 根据滚动位置估算当前段落与阅读进度。
  // 滚动事件每帧最多处理一次（rAF 节流）；状态仅在值真正变化时更新，
  // 避免每个 scroll 事件都重渲染整页与正文 Reader。
  useEffect(() => {
    if (!article || paragraphs.length === 0 || immersive) return;
    let frame = 0;
    let lastRatio = -1;
    let lastParagraph = -1;
    const update = () => {
      frame = 0;
      const container = readerContentRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (rect.height <= 0) return;
      const anchor = window.innerHeight * 0.35;
      const scrolled = clampNumber(anchor - rect.top, 0, rect.height);
      const ratio = scrolled / rect.height;
      readProgressRef.current = ratio;
      if (Math.abs(lastRatio - ratio) >= 0.002) {
        lastRatio = ratio;
        setReadProgress(ratio);
      }
      const nextParagraph = clampNumber(
        Math.floor(ratio * paragraphs.length),
        0,
        paragraphs.length - 1
      );
      if (nextParagraph !== lastParagraph) {
        lastParagraph = nextParagraph;
        setCurrentParagraph(nextParagraph);
      }
    };
    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [article, paragraphs.length, immersive, setCurrentParagraph, setReadProgress]);

  // 阅读进度持久化：滚动时（节流）与离开时写入本地缓存
  useEffect(() => {
    if (!article) return;
    let lastSaved = 0;
    const save = () => {
      const now = Date.now();
      if (now - lastSaved < 4000) return;
      lastSaved = now;
      const progress = {
        scrollPosition: window.scrollY,
        readPercentage: readProgressRef.current,
      };
      void cacheReadingProgress(article.id, progress);
      try {
        addToSyncQueue('update', '/api/reading-progress', { articleId: article.id, ...progress });
      } catch {
        // 同步服务不可用时仅保留本地进度
      }
    };
    window.addEventListener('scroll', save, { passive: true });
    return () => {
      window.removeEventListener('scroll', save);
      void cacheReadingProgress(article.id, {
        scrollPosition: window.scrollY,
        readPercentage: readProgressRef.current,
      });
    };
  }, [article]);

  // 正文滚动同步到全文翻译面板的工作现在由 TranslationPanel 按段落锚点完成。

  // 滚动到指定段落：使用真实 DOM 锚点，而非按比例估算
  const scrollToParagraph = useCallback((index: number) => {
    if (paragraphs.length === 0) return;
    const clamped = clampNumber(index, 0, paragraphs.length - 1);
    setCurrentParagraph(clamped);
    setVisitedParagraphs((prev) => (prev.includes(clamped) ? prev : [...prev, clamped]));
    const node = document.getElementById(`article-paragraph-${clamped}`);
    if (node) {
      node.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const container = readerContentRef.current;
    if (!container) return;
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [paragraphs.length, setCurrentParagraph, setVisitedParagraphs]);

  // 统一提示层使用上面的 showReaderMessage / showActionToast。


  const queueDataSync = useCallback((action: 'create' | 'update' | 'delete', endpoint: string, data: unknown) => {
    try {
      const payload =
        data && typeof data === 'object'
          ? { ...(data as Record<string, unknown>), clientMutationId: createAnnotationId('mutation') }
          : data;
      addToSyncQueue(action, endpoint, payload);
    } catch {
      // 同步服务不可用时仅保留本地数据
    }
  }, []);

  // 断点续读：恢复上次阅读进度
  useEffect(() => {
    if (!article || restoredArticleRef.current === article.id) return;
    restoredArticleRef.current = article.id;
    let cancelled = false;
    let resumeTimer: number | null = null;
    void getCachedReadingProgress(article.id)
      .then((p) => {
        if (cancelled || !p || p.readPercentage <= 0.03) return;
        const pct = clampNumber(p.readPercentage, 0, 1);
        resumeTimer = window.setTimeout(() => {
          const index = Math.round(pct * Math.max(0, paragraphs.length - 1));
          // 优先恢复精确滚动位置；找不到对应段落锚点时回退到百分比段落
          const paragraph = document.getElementById(`article-paragraph-${index}`);
          if (paragraph && p.scrollPosition > 0) {
            window.scrollTo({ top: p.scrollPosition, behavior: 'auto' });
            setCurrentParagraph(index);
          } else {
            scrollToParagraph(index);
          }
          showReaderMessage('已恢复上次阅读进度');
        }, 350);
      })
      .catch(() => {
        // 进度缓存不可用时从文章开头阅读，不影响正文。
      });
    return () => {
      cancelled = true;
      if (resumeTimer) clearTimeout(resumeTimer);
    };
  }, [article, paragraphs.length, scrollToParagraph, setCurrentParagraph, showReaderMessage]);

  // 阅读设置：字号、字体、主题等统一通过排版更新器持久化
  const handleReaderFontSizeChange = (size: number) => {
    if (!Number.isFinite(size)) return;
    updateTypography({ fontSize: clampNumber(size, 14, 32) });
  };

  const handleReaderFontFamilyChange = (family: string) => {
    updateTypography({ fontFamily: family });
  };

  const handleReaderBackgroundThemeChange = (theme: string) => {
    updateTypography({ theme });
  };

  const handleReaderLineHeightChange = (value: number) => {
    if (!Number.isFinite(value)) return;
    updateTypography({ lineHeight: clampNumber(value, 1.4, 2.2) });
  };

  const handleReaderLetterSpacingChange = (value: number) => {
    if (!Number.isFinite(value)) return;
    updateTypography({ letterSpacing: clampNumber(value, 0, 0.08) });
  };

  const handleReaderContentWidthChange = (value: number) => {
    if (!Number.isFinite(value)) return;
    updateTypography({ contentWidth: clampNumber(value, 640, 900) });
  };

  // 夜间模式切换
  const handleToggleNightMode = () => {
    toggleDarkMode();
  };

  // 逐句跟读：与跟读模式互斥，避免同时占用语音合成
  const handleToggleReadAlong = useCallback(() => {
    if (!showReadAlong) {
      karaokeTts.stop();
      setKaraokeEnabled(false);
    }
    setShowReadAlong((prev) => !prev);
  }, [showReadAlong, karaokeTts, setShowReadAlong]);

  // 保存全文译文为笔记
  const handleSaveTranslationNote = (text: string, paragraphIndex?: number) => {
    if (!article || !text.trim()) return;
    try {
      const note: Note = {
        id: '',
        articleId: article.id,
        paragraphIndex: paragraphIndex ?? currentParagraph,
        content: text,
        createdAt: '',
        updatedAt: '',
      };
      addToNotes(note);
      showReaderMessage('译文已保存到笔记');
    } catch {
      showReaderMessage('保存失败，请稍后重试');
    }
  };

  // Aligned bilingual rows are sentence-based; map the row index back to the
  // article paragraph before creating the note.
  const handleSaveBilingualNote = (text: string, sentenceIndex: number) => {
    const starts: number[] = [];
    let acc = 0;
    paragraphs.forEach((paragraph) => {
      starts.push(acc);
      acc += splitSentences(paragraph).length;
    });
    let paragraphIndex = 0;
    starts.forEach((start, index) => {
      if (start <= sentenceIndex) paragraphIndex = index;
    });
    handleSaveTranslationNote(text, paragraphIndex);
  };

  // 加载查词历史（服务不可用时回退为空列表）
  const loadLookupHistory = useCallback(() => {
    try {
      setLookupHistory(getWordLookupHistory());
    } catch {
      setLookupHistory([]);
    }
  }, []);

  useEffect(() => {
    loadLookupHistory();
  }, [loadLookupHistory]);

  // 加载文章评论（服务不可用时回退到本地存储）
  const loadComments = useCallback((articleId: string) => {
    try {
      setComments(getCommentsByArticle(articleId));
    } catch {
      setComments(fallbackGetComments(articleId));
    }
  }, []);

  // 加载评论与文章表情
  useEffect(() => {
    if (!article) return;
    loadComments(article.id);
    try {
      setReactions(getParagraphReactions(article.id, ARTICLE_REACTION_INDEX));
    } catch {
      setReactions(fallbackGetReactions(article.id));
    }
  }, [article, loadComments]);

  // 处理文本选择
  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (selection && selection.toString().trim().length > 0) {
      const text = selection.toString().trim();
      if (text.length >= 2) {
        setSelectedText(text);
        setShowNoteToolbar(true);
      }
    }
  };

  // 添加到笔记
  const handleAddToNotes = () => {
    if (!article || !selectedText) return;
    const note: Note = {
      id: '', // will be generated by addNote
      articleId: article.id,
      paragraphIndex: getSelectedParagraphIndex(),
      content: toolbarComment.trim()
        ? `${selectedText}\n\n批注：${toolbarComment.trim()}`
        : selectedText,
      isHighlight: true,
      highlightText: selectedText,
      highlightComment: toolbarComment.trim() || undefined,
      createdAt: '', // will be generated by addNote
      updatedAt: '', // will be generated by addNote
    };
    addToNotes(note);
    queueDataSync('create', '/api/notes', note);
    setShowNoteToolbar(false);
    setSelectedText('');
    setToolbarComment('');
    window.getSelection()?.removeAllRanges();
  };

  // 关闭笔记工具栏
  const handleCloseNoteToolbar = () => {
    setShowNoteToolbar(false);
    setSelectedText('');
    setToolbarComment('');
    window.getSelection()?.removeAllRanges();
  };

  // 删除笔记
  const handleDeleteNote = (noteId: string) => {
    removeFromNotes(noteId);
  };

  // 导出笔记（markdown / anki / JSON / CSV），失败时中文提示且不影响阅读
  const handleImportAnnotations = (items: Array<{ content: string; paragraphIndex: number }>) => {
    if (!article) return;
    let imported = 0;
    items.forEach((item) => {
      if (!item.content.trim()) return;
      addToNotes({
        articleId: article.id,
        paragraphIndex: item.paragraphIndex,
        content: item.content,
      });
      imported += 1;
    });
    showNotesExportMessage(imported > 0 ? `已导入 ${imported} 条标注` : '没有可导入的标注');
  };

  const handleExportNotes = (format: 'markdown' | 'anki' | 'anki-cloze' | 'json' | 'csv') => {
    if (articleNotes.length === 0) {
      showNotesExportMessage('暂无可导出的笔记');
      return;
    }
    try {
      const annotations = sortAnnotations(notesToAnnotations(articleNotes, article), 'date', 'desc');
      const date = new Date().toISOString().split('T')[0];
      const base = `linguaread-notes-${article?.id || 'article'}-${date}`;
      if (format === 'json') {
        downloadFile(exportBundle(annotations), `${base}.json`, 'application/json');
        showNotesExportMessage('已导出 JSON 笔记');
        return;
      }
      if (format === 'csv') {
        const escape = (value: string) => `"${value.replace(/"/g, '""')}"`;
        const rows = [
          ['id', 'text', 'category', 'note', 'createdAt'].join(','),
          ...annotations.map((item) =>
            [item.id, item.text, item.category, item.note ?? '', item.createdAt].map((v) => escape(String(v))).join(',')
          ),
        ];
        downloadFile(rows.join('\n'), `${base}.csv`, 'text/csv;charset=utf-8');
        showNotesExportMessage('已导出 CSV 笔记');
        return;
      }
      const extension = format === 'anki' || format === 'anki-cloze' ? 'tsv' : 'md';
      exportAnnotations(annotations, format, `${base}.${extension}`);
      showNotesExportMessage(format === 'anki' ? '已导出 Anki 卡片' : format === 'anki-cloze' ? '已导出 Anki 填空卡片' : '已导出 Markdown 笔记');
    } catch {
      showNotesExportMessage('导出失败，请稍后重试');
    }
  };

  const handleImportNotes = (file: File) => {
    void file
      .text()
      .then((content) => {
        try {
        const lower = file.name.toLowerCase();
        let importedAnnotations: Annotation[];
        if (lower.endsWith('.csv')) {
          importedAnnotations = importFromCSV(content);
        } else if (lower.endsWith('.tsv') || lower.endsWith('.txt')) {
          importedAnnotations = importFromAnki(content);
        } else {
          importedAnnotations = importBundle(content).annotations;
        }
        let imported = 0;
        importedAnnotations.forEach((item) => {
          if (!item.text || !article) return;
          addToNotes({
            articleId: item.articleId || article.id,
            paragraphIndex: item.paragraphIndex ?? 0,
            content: item.note ? `${item.text}\n\n${item.note}` : item.text,
            isHighlight: Boolean(item.type),
            highlightText: item.text,
            highlightComment: item.note,
            startOffset: item.startOffset,
            endOffset: item.endOffset,
          });
          imported += 1;
        });
        showNotesExportMessage(`已导入 ${imported} 条笔记`);
      } catch {
        showNotesExportMessage('导入失败：文件格式不正确');
      }
      })
      .catch(() => showNotesExportMessage('导入失败：无法读取文件'));
  };

  // 格式化时间
  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleWordClick = useCallback((word: string, sentence: string) => {
    setSelectedWord(word);
    setSelectedSentence(sentence);
    // 点击单词立即发声：复用共享 TTS 服务，自动停止文章播放，避免两路语音重叠
    if (word.trim()) karaokeTts.speakText(word);
    // speakText is a stable useCallback; depending on the whole hook object
    // would recreate this handler every render and defeat React.memo(Reader).
    // eslint-disable-next-line react-hooks/exhaustive-deps -- karaokeTts.speakText is stable
  }, [karaokeTts.speakText]);

  // 稳定引用：让 React.memo(Reader) 在页面因滚动重渲染时真正跳过正文重渲染。
  const readerSettings = useMemo(
    () => ({
      fontSize: readerFontSize,
      fontFamily: readerFontFamily,
      backgroundTheme: readerBackgroundTheme,
      lineHeight: readerLineHeight,
      letterSpacing: readerLetterSpacing,
      contentWidth: readerContentWidth,
    }),
    [readerFontSize, readerFontFamily, readerBackgroundTheme, readerLineHeight, readerLetterSpacing, readerContentWidth],
  );
  const handleActiveParagraphChange = useCallback((index: number) => {
    setCurrentParagraph(index);
  }, [setCurrentParagraph]);
  const handleReaderProgressChange = useCallback((value: number) => {
    setReadProgress(value);
    readProgressRef.current = value;
  }, [setReadProgress]);
  const handleReaderFinish = useCallback(() => setShowSessionSummary(true), [setShowSessionSummary]);

  const handleCloseModal = () => {
    setSelectedWord('');
    setSelectedSentence('');
    loadLookupHistory();
  };

  // 工具栏查词
  const handleLookupSubmit = () => {
    const word = lookupWord.trim();
    if (!word) return;
    setSelectedWord(word);
    setSelectedSentence('');
    setLookupWord('');
    setShowLookupHistory(false);
    karaokeTts.speakText(word);
  };

  // 查词历史面板
  const toggleLookupHistory = useCallback(() => {
    if (!showLookupHistory) {
      loadLookupHistory();
    }
    setShowLookupHistory(prev => !prev);
  }, [showLookupHistory, loadLookupHistory, setShowLookupHistory]);

  const handleClearLookupHistory = () => {
    try {
      clearWordLookupHistory();
    } catch {
      // 服务不可用时仅清空本地列表
    }
    setLookupHistory([]);
  };

  const showKaraokeError = useCallback((text: string) => {
    showMessage('action', text);
  }, [showMessage]);

  // 切换跟读模式
  // 跟读模式复用统一 TTS hook；播放所有权由 service 协调
  const handleToggleKaraoke = useCallback(() => {
    try {
      if (karaokeEnabled) {
        karaokeTts.stop();
        setKaraokeEnabled(false);
        return;
      }
      if (!article) return;
      setShowReadAlong(false);
      if (!karaokeTts.isSupported) {
        showKaraokeError('当前浏览器不支持语音合成，无法使用跟读模式');
        return;
      }
      karaokeTts.play();
      setKaraokeEnabled(true);
    } catch {
      showKaraokeError('跟读服务暂不可用');
    }
  }, [karaokeEnabled, article, karaokeTts, setShowReadAlong, showKaraokeError]);

  // 跟读播放/暂停
  const handleKaraokePlayPause = () => {
    karaokeTts.toggle();
  };

  // 跟读上一句
  const handleKaraokePrev = () => {
    karaokeTts.skipBackward();
  };

  // 跟读下一句
  const handleKaraokeNext = () => {
    karaokeTts.skipForward();
  };

  const isFavorited = article ? isArticleFavorited(article.id) : false;
  const hasBookmark = article ? isBookmarked(article.id) : false;

  const handleToggleFavorite = useCallback(() => {
    if (!article) return;

    if (isFavorited) {
      removeFromFavoriteArticles(article.id);
      showActionToast('已取消收藏');
    } else {
      const favoriteArticle: FavoriteArticle = {
        id: createAnnotationId('favorite'),
        articleId: article.id,
        title: article.title,
        titleZh: article.titleZh,
        level: article.level,
        author: article.author,
        createdAt: new Date().toISOString(),
      };
      addToFavoriteArticles(favoriteArticle);
      queueDataSync('create', '/api/favorites/articles', favoriteArticle);
      showActionToast('已收藏到我的收藏');
    }
  }, [article, isFavorited, removeFromFavoriteArticles, addToFavoriteArticles, queueDataSync, showActionToast]);

  const handleAddBookmark = useCallback(() => {
    if (!article) return;

    const bookmark: BookmarkType = {
      id: createAnnotationId('bookmark'),
      articleId: article.id,
      articleTitle: article.title,
      articleTitleZh: article.titleZh,
      position: currentParagraph,
      createdAt: new Date().toISOString(),
    };
    addToBookmarks(bookmark);
    queueDataSync('create', '/api/bookmarks', bookmark);
    showActionToast('已添加书签');
  }, [article, currentParagraph, addToBookmarks, queueDataSync, showActionToast]);

  // 当前文章的书签
  const articleBookmarks = useMemo(
    () => (article ? safeBookmarks.filter((b) => b.articleId === article.id) : []),
    [safeBookmarks, article]
  );

  // 映射为 BookmarkManager 所需的数据结构
  const bookmarkItems = useMemo(
    () =>
      articleBookmarks.map((b) => ({
        id: b.id,
        label: bookmarkLabels[b.id] || b.articleTitleZh || b.articleTitle || '书签',
        position: b.position,
        createdAt: b.createdAt,
      })),
    [articleBookmarks, bookmarkLabels]
  );

  // 分享卡片引文：优先使用选中的文本，否则取正文第一段
  const shareQuote = useMemo(() => {
    if (!article) return '';
    const selected = selectedText.trim();
    if (selected) return selected;
    const paragraph = article.contentEn
      .split('\n')
      .map((p) => p.trim())
      .find((p) => p.length > 0);
    return paragraph || article.title;
  }, [article, selectedText]);

  const persistBookmarkLabels = (labels: Record<string, string>) => {
    setBookmarkLabels(labels);
    try {
      safeSet(BOOKMARK_LABELS_KEY, labels);
    } catch {
      // 存储不可用时仅保留内存状态
    }
  };

  const handleManagerAddBookmark = (position: number, label: string) => {
    if (!article) return;
    const bookmark: BookmarkType = {
      id: createAnnotationId('bookmark'),
      articleId: article.id,
      articleTitle: article.title,
      articleTitleZh: article.titleZh,
      position,
      createdAt: new Date().toISOString(),
    };
    addToBookmarks(bookmark);
    persistBookmarkLabels({ ...bookmarkLabels, [bookmark.id]: label });
  };

  const handleManagerRemoveBookmark = (bookmarkId: string) => {
    removeFromBookmarks(bookmarkId);
    const nextLabels = { ...bookmarkLabels };
    delete nextLabels[bookmarkId];
    persistBookmarkLabels(nextLabels);
  };

  const handleManagerRenameBookmark = (bookmarkId: string, label: string) => {
    persistBookmarkLabels({ ...bookmarkLabels, [bookmarkId]: label });
  };

  const handleManagerJump = (position: number) => {
    setShowBookmarkManager(false);
    window.setTimeout(() => {
      scrollToParagraph(position);
    }, 120);
  };

  const handleImportBookmarks = (items: Array<{ id: string; label: string; position: number; createdAt: string }>) => {
    if (!article) return;
    items.forEach((item) => {
      addToBookmarks({
        id: item.id,
        articleId: article.id,
        articleTitle: article.title,
        articleTitleZh: article.titleZh,
        position: item.position,
        createdAt: item.createdAt,
      });
    });
    showNotesExportMessage(`已导入 ${items.length} 个书签`);
  };

  const handleExportBookmarks = (
    items: Array<{ id: string; label: string; position: number; createdAt: string }>
  ) => {
    try {
      downloadFile(
        JSON.stringify(items, null, 2),
        `linguaread-bookmarks-${article?.id || 'article'}.json`,
        'application/json'
      );
      showNotesExportMessage('已导出书签');
    } catch {
      showNotesExportMessage('导出书签失败，请稍后重试');
    }
  };

  // 渲染跟读模式下当前句子的逐词高亮
  const renderKaraokeSentence = () => {
    if (!karaokeState) return null;
    const sentence = karaokeSentences[karaokeState.currentSentenceIndex];
    if (!sentence) return <span className="text-text-muted">等待朗读...</span>;
    const tokens = splitWords(sentence.text);
    const pieces: React.ReactNode[] = [];
    let cursor = 0;
    tokens.forEach((token) => {
      if (token.start > cursor) {
        pieces.push(<span key={`gap-${cursor}`}>{sentence.text.slice(cursor, token.start)}</span>);
      }
      cursor = token.end;
      if (!token.isWord) {
        pieces.push(<span key={`token-${token.start}`}>{token.text}</span>);
        return;
      }
      const isCurrent = token.wordIndex === karaokeState.currentWordIndex;
      pieces.push(
        <span
          key={`token-${token.start}`}
          className={`rounded px-0.5 transition-colors ${
            isCurrent
              ? 'bg-indigo-500 text-white'
              : darkMode
                ? 'text-gray-100'
                : 'text-gray-800'
          }`}
        >
          {token.text}
        </span>
      );
    });
    if (cursor < sentence.text.length) {
      pieces.push(<span key="tail">{sentence.text.slice(cursor)}</span>);
    }
    return pieces;
  };

  // 发表评论
  const handleAddComment = () => {
    if (!article || !newComment.trim()) return;
    const content = newComment.trim();
    try {
      addComment(article.id, content);
    } catch {
      fallbackCreateComment(article.id, content, null);
    }
    loadComments(article.id);
    setNewComment('');
  };

  // 回复评论
  const handleAddReply = (parentId: string) => {
    if (!article || !replyContent.trim()) return;
    const content = replyContent.trim();
    try {
      addComment(article.id, content, parentId);
    } catch {
      fallbackCreateComment(article.id, content, parentId);
    }
    loadComments(article.id);
    setReplyContent('');
    setReplyTo(null);
  };

  // 点赞评论
  const handleToggleCommentLike = (commentId: string) => {
    if (!article) return;
    try {
      likeComment(commentId);
    } catch {
      fallbackToggleCommentLike(commentId);
    }
    loadComments(article.id);
  };

  // 文章表情
  const handleToggleReaction = (emoji: string) => {
    if (!article) return;
    try {
      const reacted = reactions.some(
        (r) => r.emoji === emoji && (r.users ?? []).includes(SOCIAL_CURRENT_USER)
      );
      setReactions(
        reacted
          ? removeReaction(article.id, ARTICLE_REACTION_INDEX, emoji)
          : addReaction(article.id, ARTICLE_REACTION_INDEX, emoji)
      );
    } catch {
      setReactions(fallbackToggleReaction(article.id, emoji));
    }
  };

  // 渲染单条评论（含回复）
  const renderCommentItem = (comment: Comment, isReply = false) => {
    const liked = (comment.likedBy ?? []).includes(SOCIAL_CURRENT_USER);
    return (
      <div className="flex items-start gap-3">
        <div
          className={`${
            isReply ? 'w-7 h-7 text-xs' : 'w-8 h-8 text-sm'
          } rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold flex-shrink-0`}
        >
          {comment.avatar || comment.author?.charAt(0) || '?'}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              {comment.author}
            </span>
            <span className="text-xs text-text-muted">
              {formatSocialTime(comment.createdAt)}
            </span>
          </div>
          <p className="text-sm text-gray-700 dark:text-text-muted whitespace-pre-wrap mt-0.5">
            {comment.content}
          </p>
          <div className="flex items-center gap-3 mt-1.5">
            <Button variant="ghost"
              onClick={() => handleToggleCommentLike(comment.id)}
              className={`flex items-center gap-1 text-xs transition-colors ${
                liked ? 'text-red-500' : 'text-text-muted hover:text-red-400'
              }`}
              title={liked ? '取消点赞' : '点赞'}
              aria-label={liked ? '取消点赞' : '点赞'}
            >
              <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
              <span>{comment.likes > 0 ? comment.likes : '赞'}</span>
            </Button>
            {!isReply && (
              <Button variant="ghost"
                onClick={() => {
                  setReplyTo(replyTo === comment.id ? null : comment.id);
                  setReplyContent('');
                }}
                className="flex items-center gap-1 text-xs text-text-muted hover:text-indigo-500 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                回复
              </Button>
            )}
          </div>
          {!isReply && replyTo === comment.id && (
            <div className="flex gap-2 mt-2">
              <input
                type="text"
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddReply(comment.id);
                }}
                placeholder="回复..."
                aria-label="回复评论"
                autoFocus
                className="flex-1 px-3 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-600 bg-surface dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <Button variant="ghost"
                onClick={() => handleAddReply(comment.id)}
                disabled={!replyContent.trim()}
                className="px-3 py-1.5 bg-indigo-500 text-white dark:text-white text-sm rounded-lg hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const readerTools = useMemo(
    () => [
    { id: 'karaoke', label: karaokeEnabled ? '关闭跟读模式' : '跟读模式', icon: Mic, active: karaokeEnabled, onClick: handleToggleKaraoke },
    { id: 'history', label: '查词历史', icon: BookOpen, active: showLookupHistory, onClick: toggleLookupHistory },
    { id: 'favorite', label: isFavorited ? '取消收藏' : '收藏文章', icon: Heart, active: isFavorited, onClick: handleToggleFavorite },
    { id: 'bookmark', label: hasBookmark ? '已添加书签' : '添加书签', icon: Bookmark, active: hasBookmark, onClick: handleAddBookmark },
    { id: 'bilingual', label: showBilingual ? '退出双语分栏' : '双语分栏', icon: Columns2, active: showBilingual, onClick: () => setShowBilingual((prev) => !prev) },
    { id: 'bilingualAlign', label: bilingualAligned ? '关闭逐句对齐' : '逐句对齐双语', icon: Sparkles, active: bilingualAligned, onClick: () => { setBilingualAligned((prev) => !prev); setShowBilingual(true); } },
    { id: 'share', label: '生成分享卡片', icon: Share2, active: showShareCard, onClick: () => setShowShareCard(true) },
    { id: 'bookmarkManager', label: '书签管理', icon: BookMarked, active: showBookmarkManager, onClick: () => setShowBookmarkManager(true) },
    { id: 'settings', label: '阅读设置', icon: Settings, active: showReaderSettings, onClick: () => setShowReaderSettings((prev) => !prev) },
    { id: 'toc', label: '目录', icon: List, active: showToc, onClick: () => setShowToc((prev) => !prev) },
    { id: 'translation', label: '全文翻译', icon: Languages, active: showTranslationPanel, onClick: () => setShowTranslationPanel((prev) => !prev) },
    { id: 'immersive', label: immersive ? '退出沉浸阅读' : '沉浸阅读', icon: Maximize2, active: immersive, onClick: () => setImmersive((prev) => !prev) },
    { id: 'stats', label: '阅读统计', icon: BarChart3, active: showReadingStats, onClick: () => setShowReadingStats((prev) => !prev) },
    { id: 'paragraphNav', label: '段落导航', icon: Rows3, active: showParagraphNav, onClick: () => setShowParagraphNav((prev) => !prev) },
    { id: 'readAlong', label: showReadAlong ? '关闭逐句跟读' : '逐句跟读', icon: Headphones, active: showReadAlong, onClick: handleToggleReadAlong },
    { id: 'tools', label: '阅读工具箱', icon: Pin, active: showToolsDrawer, onClick: () => setShowToolsDrawer(true) },
    { id: 'offline', label: offlineCached ? '已离线缓存' : '缓存到离线', icon: Download, active: offlineCached, onClick: handleDownloadOffline },
    ],
    [
      karaokeEnabled,
      showLookupHistory,
      isFavorited,
      hasBookmark,
      showBilingual,
      bilingualAligned,
      showShareCard,
      showBookmarkManager,
      showReaderSettings,
      showToc,
      showTranslationPanel,
      immersive,
      showReadingStats,
      showParagraphNav,
      showReadAlong,
      showToolsDrawer,
      offlineCached,
      handleToggleKaraoke,
      toggleLookupHistory,
      handleToggleFavorite,
      handleAddBookmark,
      setShowBilingual,
      setBilingualAligned,
      setShowShareCard,
      setShowBookmarkManager,
      setShowReaderSettings,
      setShowToc,
      setShowTranslationPanel,
      setImmersive,
      setShowReadingStats,
      setShowParagraphNav,
      handleToggleReadAlong,
      setShowToolsDrawer,
      handleDownloadOffline,
    ]
  );
  const pinnedToolList = Array.isArray(pinnedTools) ? pinnedTools : [];
  const effectivePinned = pinnedToolList.length > 0 ? pinnedToolList : ['favorite', 'bookmark', 'settings'];
  const pinnedReaderTools = readerTools.filter((tool) => effectivePinned.includes(tool.id));
  const overflowReaderTools = readerTools.filter((tool) => !effectivePinned.includes(tool.id));

  const togglePinnedTool = (id: string) => {
    readerActions.togglePinnedTool(id);
  };

  if (corpusError) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header showBack title="文章阅读" />
        <PageContainer width="default" className="pt-4">
          <CorpusErrorState
            error={corpusError}
            onRetry={retryCorpus}
            label="文章数据"
            dark={darkMode}
          />
        </PageContainer>
      </div>
    );
  }

  if (!article) {
    return <ReaderSkeleton darkMode={darkMode} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SkipLink href="#article-content" />
      <Header showBack title={article.titleZh} />
      <PageContainer width="full" padded={false}>

      {/* 评论与表情统一由页面底部评论区处理，避免重复 UI */}

      {/* 操作按钮：固定常用工具，其余收入溢出菜单（可自行置顶） */}
      <div className={`fixed top-14 right-0 z-30 w-full border-b px-3 py-2 backdrop-blur-sm ${darkMode ? 'border-gray-700 bg-gray-900/95' : 'border-gray-100 bg-white/95'}`}>
        <div className="flex items-center justify-end gap-2">
          <div className={`flex items-center gap-1 rounded-full px-2 py-1 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <Search className="h-4 w-4 text-text-muted" />
            <input
              type="text"
              value={lookupWord}
              onChange={(event) => setLookupWord(event.target.value)}
              onKeyDown={(event) => { if (event.key === 'Enter') handleLookupSubmit(); }}
              placeholder="查词"
              className={`w-16 bg-transparent text-sm focus:outline-none sm:w-20 ${darkMode ? 'text-white placeholder-gray-500' : 'text-gray-700 placeholder-text-muted'}`}
              aria-label="输入单词查询"
            />
          </div>
          <span className={`hidden rounded-full px-2 py-1 text-xs font-medium tabular-nums sm:inline ${darkMode ? 'bg-gray-700 text-indigo-300' : 'bg-indigo-50 text-indigo-600'}`} aria-label={`阅读进度 ${Math.round(readProgress * 100)}%`}>
            {Math.round(readProgress * 100)}%
          </span>
          {!isOnline && (
            <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2 py-1 text-xs text-amber-700" title="离线模式">
              <WifiOff className="h-3.5 w-3.5" /> 离线
            </span>
          )}
          {pinnedReaderTools.map((tool) => (
            <Button variant="ghost"
              key={tool.id}
              onClick={tool.onClick}
              className={`flex h-11 w-11 items-center justify-center rounded-full transition-all ${tool.active ? 'bg-indigo-500 text-white dark:text-white' : darkMode ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              title={tool.label}
              aria-label={tool.label}
              aria-pressed={tool.active}
            >
              <tool.icon className="h-4.5 w-4.5" />
            </Button>
          ))}
          <div className="relative">
            <Button variant="ghost"
              ref={moreToolsButtonRef}
              onClick={() => setShowMoreTools((prev) => !prev)}
              className={`flex h-11 w-11 items-center justify-center rounded-full transition-all ${showMoreTools ? 'bg-indigo-100 text-indigo-500' : darkMode ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              title="更多工具"
              aria-label="更多工具"
              aria-expanded={showMoreTools}
            >
              <MoreHorizontal className="h-5 w-5" />
            </Button>
            {showMoreTools && (
              <div className={`absolute right-0 top-full z-40 mt-2 w-56 rounded-control border p-2 shadow-xl ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-surface'}`}>
                <p className={`px-2 py-1 text-2xs font-medium ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                  点击图钉可将工具固定在工具栏
                </p>
                <div className="max-h-[60vh] overflow-y-auto">
                  {overflowReaderTools.map((tool) => (
                    <div key={tool.id} className="flex items-center gap-1">
                      <Button variant="ghost"
                        onClick={() => { tool.onClick(); setShowMoreTools(false); }}
                        className={`flex flex-1 items-center gap-2 rounded-lg px-2 py-2 text-left text-sm transition-colors ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}
                      >
                        <tool.icon className="h-4 w-4 text-indigo-500" /> {tool.label}
                      </Button>
                      <Button variant="ghost"
                        onClick={() => togglePinnedTool(tool.id)}
                        className="rounded p-1 text-text-muted hover:text-indigo-500"
                        title="固定到工具栏"
                        aria-label={`固定${tool.label}到工具栏`}
                      >
                        <Pin className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ))}
                  {pinnedReaderTools.map((tool) => (
                    <div key={`pinned-${tool.id}`} className="flex items-center gap-1">
                      <Button variant="ghost"
                        onClick={() => { tool.onClick(); setShowMoreTools(false); }}
                        className={`flex flex-1 items-center gap-2 rounded-lg px-2 py-2 text-left text-sm ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}
                      >
                        <tool.icon className="h-4 w-4 text-indigo-500" /> {tool.label}
                      </Button>
                      <Button variant="ghost"
                        onClick={() => togglePinnedTool(tool.id)}
                        className="rounded p-1 text-indigo-500"
                        title="取消固定"
                        aria-label={`取消固定${tool.label}`}
                      >
                        <Pin className="h-3.5 w-3.5 fill-current" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div
        id="article-content" className="pt-32 pb-8 px-3 sm:px-4 xl:px-8 max-w-3xl mx-auto min-h-screen"
        onMouseUp={handleTextSelection}
        onTouchEnd={handleTextSelection}
      >
        {/* 跟读模式面板 */}
        {karaokeEnabled && karaokeState && (
          <div className={`mb-4 rounded-control border shadow-e1 overflow-hidden ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'
          }`}>
            <div className={`flex items-center justify-between px-4 py-3 border-b ${
              darkMode ? 'border-gray-700' : 'border-gray-100'
            }`}>
              <div className="flex items-center gap-2 min-w-0">
                <Mic className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  跟读模式
                </span>
                <span className="text-xs text-text-muted flex-shrink-0">
                  第 {karaokeState.currentSentenceIndex + 1} / {karaokeSentences.length} 句
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <Button variant="ghost"
                  onClick={handleKaraokePrev}
                  className={`p-1.5 rounded-full transition-colors ${
                    darkMode ? 'text-text-muted hover:bg-gray-700' : 'text-text-muted hover:bg-gray-100'
                  }`}
                  title="上一句"
                  aria-label="上一句"
                >
                  <SkipBack className="w-4 h-4" />
                </Button>
                <Button variant="ghost"
                  onClick={handleKaraokePlayPause}
                  className="p-1.5 rounded-full bg-indigo-500 text-white dark:text-white hover:bg-indigo-600 transition-colors"
                  title={karaokeState.isPlaying ? '暂停' : '播放'}
                  aria-label={karaokeState.isPlaying ? '暂停' : '播放'}
                >
                  {karaokeState.isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>
                <Button variant="ghost"
                  onClick={handleKaraokeNext}
                  className={`p-1.5 rounded-full transition-colors ${
                    darkMode ? 'text-text-muted hover:bg-gray-700' : 'text-text-muted hover:bg-gray-100'
                  }`}
                  title="下一句"
                  aria-label="下一句"
                >
                  <SkipForward className="w-4 h-4" />
                </Button>
                <Button variant="ghost"
                  onClick={handleToggleKaraoke}
                  className={`p-1.5 rounded-full transition-colors ${
                    darkMode ? 'text-text-muted hover:bg-gray-700' : 'text-text-muted hover:bg-gray-100'
                  }`}
                  title="退出跟读模式"
                  aria-label="退出跟读模式"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="px-4 py-3">
              <p className="text-base leading-relaxed">{renderKaraokeSentence()}</p>
              <div className={`mt-3 h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all"
                  style={{ width: `${karaokeState.progress}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* 逐句跟读面板（speechSynthesis） */}
        {showReadAlong && (
          <div className={`mb-4 rounded-control border shadow-e1 overflow-hidden ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'
          }`}>
            <div className={`flex items-center justify-between px-4 py-3 border-b ${
              darkMode ? 'border-gray-700' : 'border-gray-100'
            }`}>
              <div className="flex items-center gap-2 min-w-0">
                <Headphones className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  逐句跟读
                </span>
                <span className="text-xs text-text-muted flex-shrink-0 hidden sm:inline">
                  点击播放，逐句高亮朗读
                </span>
              </div>
              <Button variant="ghost"
                onClick={() => setShowReadAlong(false)}
                className={`p-1.5 rounded-full transition-colors flex-shrink-0 ${
                  darkMode ? 'text-text-muted hover:bg-gray-700' : 'text-text-muted hover:bg-gray-100'
                }`}
                title="关闭逐句跟读"
                aria-label="关闭逐句跟读"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="px-4 py-3">
              <ReadAlong text={article.contentEn} />
            </div>
          </div>
        )}

        <div ref={readerContentRef}>
          <ImmersiveMode
            active={immersive}
            onExit={() => setImmersive(false)}
            backgroundClass={readerBackgroundTheme === 'dark' ? 'bg-gray-900' : readerBackgroundTheme === 'sepia' ? 'bg-[var(--paper-sepia)]' : 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'}
          >
            {showBilingual ? (
              <div className={`rounded-control shadow-e1 border p-4 sm:p-6 ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-100 bg-surface'}`}>
                <BilingualSplit
                  englishText={article.contentEn}
                  chineseText={article.contentZh}
                  mode={bilingualMode}
                  onModeChange={setBilingualMode}
                  aligned={bilingualAligned}
                  darkMode={darkMode}
                  onSaveNote={handleSaveBilingualNote}
                  typography={{ fontFamily: readerFontFamily, lineHeight: readerLineHeight, letterSpacing: readerLetterSpacing }}
                />
              </div>
            ) : (
              <Reader
                article={article}
                onWordClick={handleWordClick}
                settings={readerSettings}
                onTypographyChange={updateTypography}
                activeParagraph={currentParagraph}
                onActiveParagraphChange={handleActiveParagraphChange}
                onProgressChange={handleReaderProgressChange}
                onFinish={handleReaderFinish}
              />
            )}
          </ImmersiveMode>
        </div>

        {/* 评论区 */}
        <section
          className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-700"
          onMouseUp={(e) => e.stopPropagation()}
          onTouchEnd={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-2 mb-4">
            <MessageCircle className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              评论区 ({comments.length})
            </h2>
          </div>

          {/* 文章表情 */}
          <div className="flex flex-wrap items-center gap-2 mb-5">
            {AVAILABLE_REACTIONS.map((emoji) => {
              const reaction = reactions.find((r) => r.emoji === emoji);
              const reacted = (reaction?.users ?? []).includes(SOCIAL_CURRENT_USER);
              return (
                <Button variant="ghost"
                  key={emoji}
                  onClick={() => handleToggleReaction(emoji)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-sm transition-colors ${
                    reacted
                      ? 'bg-indigo-100 dark:bg-indigo-900/40 ring-1 ring-indigo-300 dark:ring-indigo-700'
                      : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                  title={reacted ? '取消表情' : '添加表情'}
                  aria-label={reacted ? '取消表情' : '添加表情'}
                >
                  <span>{emoji}</span>
                  {reaction && reaction.count > 0 && (
                    <span className="text-xs text-gray-600 dark:text-text-muted">
                      {reaction.count}
                    </span>
                  )}
                </Button>
              );
            })}
          </div>

          {/* 发表评论 */}
          <div className="flex gap-2 mb-5">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddComment();
              }}
              placeholder="写下你的评论..."
              aria-label="写下你的评论"
              className="flex-1 px-3 py-2 text-sm rounded-control border border-gray-200 dark:border-gray-600 bg-surface dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <Button variant="primary"
              onClick={handleAddComment}
              disabled={!newComment.trim()}
              className="flex items-center gap-1 px-4 py-2 bg-indigo-500 text-white text-sm font-medium rounded-control hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />
              发表
            </Button>
          </div>

          {/* 评论列表 */}
          {comments.length === 0 ? (
            <p className="text-sm text-text-muted text-center py-6">
              还没有评论，来发表第一条吧
            </p>
          ) : (
            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id}>
                  {renderCommentItem(comment)}
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="ml-11 mt-3 space-y-3 border-l-2 border-gray-100 dark:border-gray-700 pl-4">
                      {comment.replies.map((reply) => (
                        <div key={reply.id}>{renderCommentItem(reply, true)}</div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* 文章底部查看笔记按钮 */}
      {articleNotes.length > 0 && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-30">
          <Button variant="outline"
            onClick={() => setShowNotesList(!showNotesList)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full shadow-lg transition-all ${
              darkMode
                ? 'bg-gray-800 text-white hover:bg-gray-700'
                : 'bg-surface text-gray-700 hover:bg-gray-100'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span className="text-sm font-medium">查看笔记 ({articleNotes.length})</span>
          </Button>
        </div>
      )}

      {/* 笔记列表面板 */}
      {showNotesList && (
        <div className={`fixed inset-0 z-50 ${darkMode ? 'bg-gray-900/80' : 'bg-black/40'}`}>
          <div
            ref={notesDialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="笔记列表"
            tabIndex={-1}
            className={`absolute bottom-0 left-0 right-0 max-h-[70vh] rounded-t-2xl overflow-hidden transition-all outline-none ${
              darkMode ? 'bg-gray-800' : 'bg-surface'
            }`}
          >
            {/* 列表头部 */}
            <div className={`flex items-center justify-between gap-2 px-4 py-3 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="min-w-0">
                <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  笔记列表 ({articleNotes.length})
                </h3>
                {articleAnnotationStats && (
                  <p className={`text-xs mt-0.5 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                    近一周新增 {articleAnnotationStats.recentCount} · 含批注 {articleAnnotationStats.withNotes}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <Button variant="ghost"
                  onClick={() => handleExportNotes('markdown')}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    darkMode ? 'bg-indigo-900 text-indigo-300 hover:bg-indigo-800' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                  }`}
                >
                  导出 Markdown
                </Button>
                <Button variant="ghost"
                  onClick={() => handleExportNotes('anki')}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    darkMode ? 'bg-emerald-900 text-emerald-300 hover:bg-emerald-800' : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                  }`}
                >
                  导出 Anki
                </Button>
                <Button variant="ghost"
                  onClick={() => handleExportNotes('anki-cloze')}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    darkMode ? 'bg-emerald-900 text-emerald-300 hover:bg-emerald-800' : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                  }`}
                >
                  导出 Anki 填空
                </Button>
                <Button variant="ghost"
                  onClick={() => handleExportNotes('json')}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    darkMode ? 'bg-gray-700 text-text-muted hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  aria-label="导出 JSON 笔记"
                >
                  JSON
                </Button>
                <Button variant="ghost"
                  onClick={() => handleExportNotes('csv')}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    darkMode ? 'bg-gray-700 text-text-muted hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  aria-label="导出 CSV 笔记"
                >
                  CSV
                </Button>
                <label className="cursor-pointer rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600 dark:bg-gray-700 dark:text-text-muted" title="导入 JSON 笔记">
                  导入
                  <input
                    type="file"
                    accept="application/json,.json,.csv,.tsv,.txt"
                    className="hidden"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (file) handleImportNotes(file);
                      event.target.value = '';
                    }}
                    aria-label="导入 JSON 笔记"
                  />
                </label>
                <Button variant="ghost"
                  onClick={() => setShowNotesList(false)}
                  className={`p-1 rounded-full ${darkMode ? 'hover:bg-gray-700 text-text-muted' : 'hover:bg-gray-100 text-text-muted'}`}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>
            {/* 笔记列表 */}
            <div className="overflow-y-auto max-h-[60vh] p-4 space-y-3">
              {articleNotes.map(note => (
                <div
                  key={note.id}
                  className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}
                >
                  <div className="flex items-start justify-between">
                    <p className={`text-sm flex-1 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                      {note.content}
                    </p>
                    <Button variant="ghost"
                      onClick={() => handleDeleteNote(note.id)}
                      className={`ml-2 p-1 rounded-full hover:bg-red-100 transition-colors flex-shrink-0 ${
                        darkMode ? 'text-text-muted hover:text-red-400' : 'text-text-muted hover:text-red-500'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className={`text-xs mt-2 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                    {formatTime(note.createdAt)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 浮动笔记工具栏 - 选中文字时显示在底部 */}
      {showNoteToolbar && (
        <div
          className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50"
          style={{ transform: 'translateX(-50%)' }}
        >
          <div className={`flex items-center space-x-2 px-4 py-2 rounded-full shadow-xl ${
            darkMode ? 'bg-indigo-600' : 'bg-indigo-500'
          }`}>
            <input
              type="text"
              value={toolbarComment}
              onChange={(event) => setToolbarComment(event.target.value)}
              placeholder="批注（可选）"
              aria-label="为选中文本添加批注"
              className="w-32 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/60"
            />
            <Button variant="ghost"
              onClick={handleAddToNotes}
              className="flex items-center space-x-2 text-white"
            >
              <FileText className="w-4 h-4" />
              <span className="text-sm font-medium">添加到笔记</span>
            </Button>
            <Button variant="ghost"
              onClick={() => {
                const ok = karaokeTts.speakText(selectedText);
                if (!ok) showActionToast('当前浏览器不支持朗读选中文本');
              }}
              className="flex items-center space-x-2 text-white"
              aria-label="朗读选中文本"
            >
              <Volume2 className="h-4 w-4" />
              <span className="text-sm font-medium">朗读</span>
            </Button>
            <div className={`w-px h-4 ${darkMode ? 'bg-indigo-400' : 'bg-indigo-300'}`} />
            <Button variant="ghost"
              onClick={handleCloseNoteToolbar}
              aria-label="关闭笔记工具栏"
              className="text-white hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* 统一提示层：同一时间只显示一条消息，避免多个 toast 叠加 */}
      {(() => {
        const activeMessage = karaokeError
          ? { text: karaokeError, tone: 'error' as const }
          : actionToast
            ? { text: actionToast, tone: 'neutral' as const }
            : readerMessage || notesExportMessage
              ? { text: readerMessage || notesExportMessage, tone: 'info' as const }
              : null;
        if (!activeMessage) return null;
        const toneClass =
          activeMessage.tone === 'error'
            ? 'bg-red-500 text-white'
            : activeMessage.tone === 'neutral'
              ? 'bg-gray-900/90 text-white'
              : 'bg-indigo-500 text-white';
        return (
          <div
            role="status"
            aria-live="polite"
            className={`fixed top-24 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-4 py-2 rounded-full shadow-lg text-sm animate-fadeIn md:top-20 ${toneClass}`}
          >
            {activeMessage.tone === 'neutral' && <Check className="h-4 w-4" aria-hidden="true" />}
            <span>{activeMessage.text}</span>
          </div>
        );
      })()}

      {/* 段落导航（ParagraphNav） */}
      {showParagraphNav && !immersive && paragraphs.length > 0 && (
        <div className={`fixed left-1/2 -translate-x-1/2 z-40 ${articleNotes.length > 0 ? 'bottom-20' : 'bottom-4'}`}>
          <ParagraphNav
            totalParagraphs={paragraphs.length}
            currentIndex={currentParagraph}
            onNavigate={scrollToParagraph}
          />
        </div>
      )}

      {/* 阅读统计浮层（ReadingStatsOverlay） */}
      {showReadingStats && (
        <div className="[&>div]:!top-44 md:[&>div]:!top-28 [&>div]:!right-3">
          <ReadingStatsOverlay
            totalWords={article.wordCount}
            startTime={readingStartedAt || startTimeRef.current || Date.now()}
            currentWordIndex={Math.round(readProgress * article.wordCount)}
            darkMode={darkMode}
          />
        </div>
      )}

      {/* 阅读设置面板（ReaderToolbar） */}
      {showReaderSettings && (
        <div className="fixed top-44 md:top-28 right-3 z-40 w-[340px] max-w-[calc(100vw-1.5rem)] space-y-3">
          <ReaderToolbar
            fontSize={readerFontSize}
            onFontSizeChange={handleReaderFontSizeChange}
            fontFamily={readerFontFamily}
            onFontFamilyChange={handleReaderFontFamilyChange}
            lineHeight={readerLineHeight}
            onLineHeightChange={handleReaderLineHeightChange}
            letterSpacing={readerLetterSpacing}
            onLetterSpacingChange={handleReaderLetterSpacingChange}
            contentWidth={readerContentWidth}
            onContentWidthChange={handleReaderContentWidthChange}
            showTranslation={showTranslationPanel}
            onToggleTranslation={() => setShowTranslationPanel((prev) => !prev)}
            onToggleNightMode={handleToggleNightMode}
            onOpenBackgroundMenu={() => setShowBackgroundMenu((prev) => !prev)}
            onToggleNotes={() => setShowNotesList((prev) => !prev)}
            onToggleImmersive={() => setImmersive((prev) => !prev)}
            onToggleStats={() => setShowReadingStats((prev) => !prev)}
            darkMode={darkMode}
          />
          {showBackgroundMenu && (
            <div className={`p-3 rounded-control shadow-lg border ${
              darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-200'
            }`}>
              <p className={`text-xs font-medium mb-2 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                背景主题
              </p>
              <div className="grid grid-cols-4 gap-2">
                {READER_BACKGROUND_THEMES.map((theme) => (
                  <Button variant="ghost"
                    key={theme.id}
                    onClick={() => {
                      handleReaderBackgroundThemeChange(theme.id);
                      setShowBackgroundMenu(false);
                    }}
                    className={`h-10 rounded-lg border-2 transition-all ${theme.bgClass} ${
                      readerBackgroundTheme === theme.id
                        ? 'border-indigo-500 scale-105'
                        : 'border-transparent hover:border-gray-300'
                    }`}
                    title={theme.name}
                    aria-label={theme.name}
                   />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 目录面板（TableOfContents） */}
      {showToc && (
        <div
          ref={tocDialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="目录"
          tabIndex={-1}
          className="fixed top-44 md:top-28 right-3 z-40 w-72 max-w-[calc(100vw-1.5rem)] max-h-[70vh] overflow-y-auto outline-none"
        >
          <TableOfContents
            items={tocItems}
            activeId={`article-paragraph-${currentParagraph}`}
            visitedIds={visitedParagraphs.map((index) => `article-paragraph-${index}`)}
            onItemClick={(itemId) => {
              const index = Number(itemId.replace('article-paragraph-', ''));
              if (Number.isFinite(index)) {
                scrollToParagraph(index);
              }
            }}
          />
        </div>
      )}

      {/* 全文翻译侧栏（TranslationPanel） */}
      {showTranslationPanel && (
        <div
          ref={translationDialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="全文翻译"
          tabIndex={-1}
          className="fixed inset-y-0 right-0 z-50 w-[92vw] sm:w-[440px] max-w-full shadow-2xl outline-none"
        >
          <TranslationPanel
            originalText={article.contentEn}
            translation={article.contentZh}
            layout={translationLayout}
            onLayoutChange={setTranslationLayout}
            onSaveAsNote={handleSaveTranslationNote}
            onCopy={() => showReaderMessage('译文已复制')}
            fontSize={translationFontSize}
            onFontSizeChange={setTranslationFontSize}
            onClose={() => setShowTranslationPanel(false)}
            autoScrollRef={translationScrollRef}
            darkMode={darkMode}
            articleId={article.id}
            activeParagraph={currentParagraph}
            typography={{ fontFamily: readerFontFamily, lineHeight: readerLineHeight, letterSpacing: readerLetterSpacing }}
            onQualityFeedback={(rating) => showReaderMessage(rating === 'good' ? '感谢反馈，译文质量已记录' : '已记录反馈，我们会改进译文')}
          />
        </div>
      )}

      {/* 阅读器提示统一由上方提示层渲染 */}

      {/* 查词历史面板 */}
      {showLookupHistory && (
        <div
          className={`fixed top-44 md:top-28 right-3 z-40 w-80 max-w-[calc(100vw-1.5rem)] h-96 max-h-[60vh] rounded-card border shadow-xl overflow-hidden ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-200'
          }`}
        >
          <WordLookupHistory
            history={lookupHistory}
            onSelectWord={(word) => {
              setSelectedWord(word);
              setSelectedSentence('');
              setShowLookupHistory(false);
              karaokeTts.speakText(word);
            }}
            onClearHistory={handleClearLookupHistory}
          />
        </div>
      )}

      {/* 查词弹窗 */}
      {selectedWord && (
        <DictionaryModal
          word={selectedWord}
          sentence={selectedSentence}
          articleTitle={article.title}
          onClose={handleCloseModal}
          onSpeak={(value) => karaokeTts.speakText(value)}
        />
      )}

      {/* 分享卡片弹窗 */}
      {showShareCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setShowShareCard(false)}
        >
          <div className="absolute inset-0 bg-black/50" />
          <div
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-card bg-surface p-4 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="share-card-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 id="share-card-title" className="text-base font-semibold text-gray-800">生成分享卡片</h3>
              <Button variant="ghost"
                onClick={() => setShowShareCard(false)}
                className="p-1.5 rounded-full text-text-muted hover:bg-gray-100 transition-colors"
                title="关闭"
                aria-label="关闭"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <ShareCard text={shareQuote} author={article.author} source={article.titleZh} />
          </div>
        </div>
      )}

      {/* 书签管理抽屉 */}
      {showBookmarkManager && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setShowBookmarkManager(false)}
          />
          <div
            ref={bookmarkDialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="书签管理"
            tabIndex={-1}
            className="relative flex h-full w-full max-w-sm flex-col bg-surface shadow-2xl outline-none"
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-200 bg-gray-50">
              <span className="text-sm font-semibold text-gray-800">书签管理</span>
              <Button variant="ghost"
                onClick={() => setShowBookmarkManager(false)}
                className="p-1.5 rounded-full text-text-muted hover:bg-gray-200 transition-colors"
                title="关闭"
                aria-label="关闭"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex-1 min-h-0">
              <BookmarkManager
                bookmarks={bookmarkItems}
                currentArticleId={article.id}
                onAddBookmark={handleManagerAddBookmark}
                onRemoveBookmark={handleManagerRemoveBookmark}
                onRenameBookmark={handleManagerRenameBookmark}
                onJumpToPosition={handleManagerJump}
                onExport={handleExportBookmarks}
                onImport={handleImportBookmarks}
                currentPosition={currentParagraph}
              />
            </div>
          </div>
        </div>
      )}

      {/* 阅读工具箱侧栏（统一挂载阅读工具 widgets） */}
      <ReadingToolsDrawer
        open={showToolsDrawer}
        article={{ title: article.title, author: article.author, createdAt: article.createdAt }}
        totalParagraphs={paragraphs.length}
        currentParagraph={currentParagraph}
        sessionSeconds={Math.max(0, Math.floor(activeReadingSecondsRef.current))}
        wordsPerMinute={Math.round(
          (article.wordCount * Math.max(0.1, readProgress)) /
          Math.max(1, activeReadingSecondsRef.current / 60)
        )}
        notes={articleNotes}
        bookmarks={bookmarks}
        darkMode={darkMode}
        returnFocusTo={moreToolsButtonRef}
        onJump={(index) => { setShowToolsDrawer(false); scrollToParagraph(index); }}
        onDeleteNote={handleDeleteNote}
        onImportNotes={handleImportAnnotations}
        onClose={() => setShowToolsDrawer(false)}
      />

      <SessionSummary
        open={showSessionSummary}
        title={article.titleZh}
        words={article.wordCount}
        seconds={Math.max(1, Math.floor(activeReadingSecondsRef.current))}
        progress={Math.max(0.05, readProgress)}
        darkMode={darkMode}
        onClose={() => setShowSessionSummary(false)}
        onReopen={() => { setShowSessionSummary(false); scrollToParagraph(0); }}
      />

      <LiveRegion message={readerMessage || actionToast || karaokeError || notesExportMessage} />
    
      </PageContainer>
    </div>
  );
};

export default ArticleReaderPage;

