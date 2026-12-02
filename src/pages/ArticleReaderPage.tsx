import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, Bookmark, Check, FileText, Trash2, X, BookOpen, Search, Mic, Pause, Play, SkipBack, SkipForward, MessageCircle, Send, Columns2, Share2, BookMarked, Settings, List, Languages, Maximize2, BarChart3, Rows3, Headphones } from 'lucide-react';
import Header from '../components/Header';
import Reader from '../components/Reader';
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
import { getArticleById } from '../data/articles';
import { Article, FavoriteArticle, Bookmark as BookmarkType } from '../types';
import { useApp } from '../context/useApp';
import { addReadingTime, addReadingHistory, getNotesByArticle, safeGet, safeSet, Note } from '../utils/storage';
import { getWordLookupHistory, clearWordLookupHistory } from '../services/wordLookup';
import { cacheReadingProgress, getCachedReadingProgress } from '../services/cache/articleCache';
import { addXp } from '../services/gamification/xp';
import type { WordLookupItem } from '../services/wordLookup';
import { getTTSKaraokeService } from '../services/ttsKaraoke';
import type { PlaybackState, Sentence } from '../services/ttsKaraoke';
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
  exportAnnotations,
  getAnnotationStats,
  sortAnnotations,
  downloadFile,
  type Annotation,
} from '../services/annotations';

// 表情服务按段落设计，-1 表示文章级表情
const ARTICLE_REACTION_INDEX = -1;
const COMMENTS_STORAGE_KEY = 'linguaread_comments';
const REACTIONS_STORAGE_KEY = 'linguaread_reactions';
const BOOKMARK_LABELS_KEY = 'linguaread_bookmark_labels';
const SOCIAL_CURRENT_USER = 'You';

// 阅读器背景主题（与 Reader 组件内置主题保持一致）
const READER_BACKGROUND_THEMES = [
  { id: 'default', name: '默认', bgClass: 'bg-white' },
  { id: 'warm', name: '温暖', bgClass: 'bg-amber-50' },
  { id: 'cool', name: '清爽', bgClass: 'bg-indigo-50' },
  { id: 'nature', name: '自然', bgClass: 'bg-green-50' },
  { id: 'elegant', name: '优雅', bgClass: 'bg-violet-50' },
  { id: 'luxury', name: '华丽', bgClass: 'bg-yellow-50' },
  { id: 'dark', name: '夜间', bgClass: 'bg-gray-900' },
  { id: 'sepia', name: '护眼', bgClass: 'bg-[#f5ecd7]' },
];

function clampNumber(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

// 阅读设置统一使用 linguaread_reader_* 键；首次读取时从旧键迁移
function migrateReaderSetting(newKey: string, legacyKeys: string[], fallback: string): string {
  try {
    const current = localStorage.getItem(newKey);
    if (current !== null && current !== '') return current;
    for (const legacy of legacyKeys) {
      const value = localStorage.getItem(legacy);
      if (value !== null && value !== '') {
        localStorage.setItem(newKey, value);
        return value;
      }
    }
  } catch {
    // 存储不可用时忽略
  }
  return fallback;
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
function notesToAnnotations(notes: Note[]): Annotation[] {
  return notes.map((note) => ({
    id: note.id,
    text: note.highlightText || note.content,
    category: note.highlightType ? `高亮-${note.highlightType}` : '笔记',
    note: note.highlightComment || (note.highlightText ? note.content : undefined),
    createdAt: note.createdAt,
  }));
}

const ArticleReaderPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [article, setArticle] = useState<Article | null>(null);
  const [selectedWord, setSelectedWord] = useState<string>('');
  const [selectedSentence, setSelectedSentence] = useState<string>('');
  const startTimeRef = useRef<number>(0);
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
  } = useApp();
  const [selectedText, setSelectedText] = useState<string>('');
  const [showNoteToolbar, setShowNoteToolbar] = useState<boolean>(false);
  const [noteToolbarPosition, setNoteToolbarPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showNotesList, setShowNotesList] = useState<boolean>(false);
  const [articleNotes, setArticleNotes] = useState<Note[]>([]);
  const [lookupWord, setLookupWord] = useState<string>('');
  const [lookupHistory, setLookupHistory] = useState<WordLookupItem[]>([]);
  const [showLookupHistory, setShowLookupHistory] = useState<boolean>(false);
  // 跟读模式（ttsKaraoke）状态
  const [karaokeEnabled, setKaraokeEnabled] = useState<boolean>(false);
  const [karaokeState, setKaraokeState] = useState<PlaybackState | null>(null);
  const [karaokeSentences, setKaraokeSentences] = useState<Sentence[]>([]);
  const [karaokeError, setKaraokeError] = useState<string>('');
  // 评论区状态
  const [comments, setComments] = useState<Comment[]>([]);
  const [reactions, setReactions] = useState<Reaction[]>([]);
  const [newComment, setNewComment] = useState<string>('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState<string>('');
  const [notesExportMessage, setNotesExportMessage] = useState<string>('');
  // 双语分栏 / 分享卡片 / 书签管理
  const [showBilingual, setShowBilingual] = useState<boolean>(false);
  const [showShareCard, setShowShareCard] = useState<boolean>(false);
  const [showBookmarkManager, setShowBookmarkManager] = useState<boolean>(false);
  const [bookmarkLabels, setBookmarkLabels] = useState<Record<string, string>>({});
  // 阅读设置（ReaderToolbar）
  const [showReaderSettings, setShowReaderSettings] = useState<boolean>(false);
  const [showBackgroundMenu, setShowBackgroundMenu] = useState<boolean>(false);
  const [readerFontSize, setReaderFontSize] = useState<number>(() => {
    const saved = Number(
      migrateReaderSetting('linguaread_reader_font_size', ['linguaread_font_size'], '')
    );
    return saved >= 14 && saved <= 32 ? saved : 18;
  });
  const [readerFontFamily, setReaderFontFamily] = useState<string>(() =>
    migrateReaderSetting('linguaread_reader_font_family', ['linguaread_font_family'], 'serif')
  );
  const [readerBackgroundTheme, setReaderBackgroundTheme] = useState<string>(() =>
    migrateReaderSetting('linguaread_reader_background_theme', ['linguaread_background_theme'], 'default')
  );
  const [readerLineHeight, setReaderLineHeight] = useState<number>(() => {
    const saved = Number(migrateReaderSetting('linguaread_reader_line_height', [], ''));
    return saved >= 1.4 && saved <= 2.2 ? saved : 1.8;
  });
  const [readerLetterSpacing, setReaderLetterSpacing] = useState<number>(() => {
    const saved = Number(migrateReaderSetting('linguaread_reader_letter_spacing', [], ''));
    return saved >= 0 && saved <= 0.08 ? saved : 0;
  });
  const [readerContentWidth, setReaderContentWidth] = useState<number>(() => {
    const saved = Number(migrateReaderSetting('linguaread_reader_content_width', [], ''));
    return saved >= 640 && saved <= 900 ? saved : 720;
  });
  // 目录（TableOfContents）
  const [showToc, setShowToc] = useState<boolean>(false);
  // 全文翻译（TranslationPanel）
  const [showTranslationPanel, setShowTranslationPanel] = useState<boolean>(false);
  const [translationLayout, setTranslationLayout] = useState<'side-by-side' | 'stacked'>('stacked');
  const [translationFontSize, setTranslationFontSize] = useState<number>(15);
  // 沉浸阅读（ImmersiveMode）
  const [immersive, setImmersive] = useState<boolean>(false);
  // 阅读统计（ReadingStatsOverlay）
  const [showReadingStats, setShowReadingStats] = useState<boolean>(false);
  const [readingStartedAt, setReadingStartedAt] = useState<number>(0);
  const [readProgress, setReadProgress] = useState<number>(0);
  // 段落导航（ParagraphNav）
  const [showParagraphNav, setShowParagraphNav] = useState<boolean>(false);
  const [currentParagraph, setCurrentParagraph] = useState<number>(0);
  // 逐句跟读（ReadAlong）
  const [showReadAlong, setShowReadAlong] = useState<boolean>(false);
  // 阅读器提示
  const [readerMessage, setReaderMessage] = useState<string>('');
  const [actionToast, setActionToast] = useState<string>('');
  const readerContentRef = useRef<HTMLDivElement>(null);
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
    if (id) {
      const foundArticle = getArticleById(id);
      if (foundArticle) {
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
          wordCount: foundArticle.wordCount,
          readAt: new Date().toISOString(),
        });
      } else {
        navigate('/articles');
      }
    }
  }, [id, navigate]);

  // 离开页面时保存阅读时长
  useEffect(() => {
    return () => {
      if (startTimeRef.current > 0) {
        const readingSeconds = Math.floor((Date.now() - startTimeRef.current) / 1000);
        if (readingSeconds > 5) { // 只记录超过5秒的阅读
          addReadingTime(readingSeconds);
          try {
            addXp('readArticle');
          } catch {
            // 经验服务不可用时忽略
          }
        }
      }
    };
  }, []);

  // 离开页面时停止跟读朗读
  useEffect(() => {
    return () => {
      try {
        const service = getTTSKaraokeService();
        service.stop();
        service.destroy();
      } catch {
        // 跟读服务不可用时忽略
      }
    };
  }, []);

  // 更新当前文章的笔记列表
  useEffect(() => {
    if (article) {
      const notesForArticle = notes.filter(n => n.articleId === article.id);
      setArticleNotes(notesForArticle);
    }
  }, [notes, article]);

  // 笔记统计（annotations.ts），失败时隐藏统计信息
  const articleAnnotationStats = useMemo(() => {
    try {
      return getAnnotationStats(notesToAnnotations(articleNotes));
    } catch {
      return null;
    }
  }, [articleNotes]);

  // 段落切分：优先按空行分段，否则按单行分段（适配不同文章格式）
  const paragraphs = useMemo(() => {
    if (!article) return [] as string[];
    const normalized = article.contentEn.replace(/\r\n/g, '\n');
    const blocks = normalized.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
    if (blocks.length > 1) return blocks;
    return normalized.split('\n').map((block) => block.trim()).filter(Boolean);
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

  // 根据滚动位置估算当前段落与阅读进度
  useEffect(() => {
    if (!article || paragraphs.length === 0 || immersive) return;
    const handleScroll = () => {
      const container = readerContentRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (rect.height <= 0) return;
      const anchor = window.innerHeight * 0.35;
      const scrolled = clampNumber(anchor - rect.top, 0, rect.height);
      const ratio = scrolled / rect.height;
      setReadProgress(ratio);
      readProgressRef.current = ratio;
      setCurrentParagraph(
        clampNumber(Math.floor(ratio * paragraphs.length), 0, paragraphs.length - 1)
      );
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article, paragraphs.length, immersive]);

  // 阅读进度持久化：滚动时（节流）与离开时写入本地缓存
  useEffect(() => {
    if (!article) return;
    let lastSaved = 0;
    const save = () => {
      const now = Date.now();
      if (now - lastSaved < 4000) return;
      lastSaved = now;
      void cacheReadingProgress(article.id, {
        scrollPosition: window.scrollY,
        readPercentage: readProgressRef.current,
      });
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

  // 滚动到指定段落（阅读器为单块文本，按比例定位）
  const scrollToParagraph = useCallback((index: number) => {
    if (paragraphs.length === 0) return;
    const clamped = clampNumber(index, 0, paragraphs.length - 1);
    setCurrentParagraph(clamped);
    const container = readerContentRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const ratio = paragraphs.length > 1 ? clamped / (paragraphs.length - 1) : 0;
    const scrollableHeight = Math.max(0, rect.height - window.innerHeight * 0.6);
    window.scrollTo({
      top: Math.max(0, containerTop + ratio * scrollableHeight),
      behavior: 'smooth',
    });
  }, [paragraphs.length]);

  const showReaderMessage = (text: string) => {
    setReaderMessage(text);
    window.setTimeout(() => setReaderMessage(''), 3000);
  };

  const showActionToast = (text: string) => {
    setActionToast(text);
    window.setTimeout(() => setActionToast(''), 2000);
  };

  // 断点续读：恢复上次阅读进度
  useEffect(() => {
    if (!article || restoredArticleRef.current === article.id) return;
    restoredArticleRef.current = article.id;
    let cancelled = false;
    let resumeTimer: number | null = null;
    void getCachedReadingProgress(article.id).then((p) => {
      if (cancelled || !p || p.readPercentage <= 0.03) return;
      const pct = clampNumber(p.readPercentage, 0, 1);
      resumeTimer = window.setTimeout(() => {
        const index = Math.round(pct * Math.max(0, paragraphs.length - 1));
        scrollToParagraph(index);
        showReaderMessage('已恢复上次阅读进度');
      }, 350);
    });
    return () => {
      cancelled = true;
      if (resumeTimer) clearTimeout(resumeTimer);
    };
  }, [article, paragraphs.length, scrollToParagraph]);

  // 阅读设置：字号（14-24px）与字体
  const handleReaderFontSizeChange = (size: number) => {
    if (!Number.isFinite(size)) return;
    const clamped = clampNumber(size, 14, 32);
    setReaderFontSize(clamped);
    try {
      localStorage.setItem('linguaread_reader_font_size', String(clamped));
    } catch {
      // 存储不可用时忽略
    }
  };

  const handleReaderFontFamilyChange = (family: string) => {
    setReaderFontFamily(family);
    try {
      localStorage.setItem('linguaread_reader_font_family', family);
    } catch {
      // 存储不可用时忽略
    }
  };

  const handleReaderBackgroundThemeChange = (theme: string) => {
    setReaderBackgroundTheme(theme);
    try {
      localStorage.setItem('linguaread_reader_background_theme', theme);
    } catch {
      // 存储不可用时忽略
    }
  };

  const handleReaderLineHeightChange = (value: number) => {
    if (!Number.isFinite(value)) return;
    const clamped = clampNumber(value, 1.4, 2.2);
    setReaderLineHeight(clamped);
    try {
      localStorage.setItem('linguaread_reader_line_height', String(clamped));
    } catch {
      // 存储不可用时忽略
    }
  };

  const handleReaderLetterSpacingChange = (value: number) => {
    if (!Number.isFinite(value)) return;
    const clamped = clampNumber(value, 0, 0.08);
    setReaderLetterSpacing(clamped);
    try {
      localStorage.setItem('linguaread_reader_letter_spacing', String(clamped));
    } catch {
      // 存储不可用时忽略
    }
  };

  const handleReaderContentWidthChange = (value: number) => {
    if (!Number.isFinite(value)) return;
    const clamped = clampNumber(value, 640, 900);
    setReaderContentWidth(clamped);
    try {
      localStorage.setItem('linguaread_reader_content_width', String(clamped));
    } catch {
      // 存储不可用时忽略
    }
  };

  // 夜间模式切换
  const handleToggleNightMode = () => {
    toggleDarkMode();
  };

  // 逐句跟读：与跟读模式互斥，避免同时占用语音合成
  const handleToggleReadAlong = () => {
    if (!showReadAlong) {
      try {
        const service = getTTSKaraokeService();
        service.stop();
        service.destroy();
      } catch {
        // 跟读服务不可用时忽略
      }
      setKaraokeEnabled(false);
      setKaraokeState(null);
      setKaraokeSentences([]);
    }
    setShowReadAlong((prev) => !prev);
  };

  // 保存全文译文为笔记
  const handleSaveTranslationNote = (text: string) => {
    if (!article || !text.trim()) return;
    try {
      const note: Note = {
        id: '',
        articleId: article.id,
        paragraphIndex: 0,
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
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        setNoteToolbarPosition({
          x: rect.left + rect.width / 2,
          y: rect.top - 10,
        });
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
      paragraphIndex: 0,
      content: selectedText,
      createdAt: '', // will be generated by addNote
      updatedAt: '', // will be generated by addNote
    };
    addToNotes(note);
    setShowNoteToolbar(false);
    setSelectedText('');
    window.getSelection()?.removeAllRanges();
  };

  // 关闭笔记工具栏
  const handleCloseNoteToolbar = () => {
    setShowNoteToolbar(false);
    setSelectedText('');
    window.getSelection()?.removeAllRanges();
  };

  // 删除笔记
  const handleDeleteNote = (noteId: string) => {
    removeFromNotes(noteId);
  };

  const showNotesExportMessage = (text: string) => {
    setNotesExportMessage(text);
    window.setTimeout(() => setNotesExportMessage(''), 3000);
  };

  // 导出笔记（annotations.ts），失败时中文提示且不影响阅读
  const handleExportNotes = (format: 'markdown' | 'anki') => {
    if (articleNotes.length === 0) {
      showNotesExportMessage('暂无可导出的笔记');
      return;
    }
    try {
      const annotations = sortAnnotations(notesToAnnotations(articleNotes), 'date', 'desc');
      const extension = format === 'anki' ? 'tsv' : 'md';
      const date = new Date().toISOString().split('T')[0];
      exportAnnotations(
        annotations,
        format,
        `linguaread-notes-${article?.id || 'article'}-${date}.${extension}`
      );
      showNotesExportMessage(format === 'anki' ? '已导出 Anki 卡片' : '已导出 Markdown 笔记');
    } catch {
      showNotesExportMessage('导出失败，请稍后重试');
    }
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

  const isFavorited = article ? isArticleFavorited(article.id) : false;
  const hasBookmark = article ? isBookmarked(article.id) : false;

  const handleWordClick = (word: string, sentence: string) => {
    setSelectedWord(word);
    setSelectedSentence(sentence);
  };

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
  };

  // 查词历史面板
  const toggleLookupHistory = () => {
    if (!showLookupHistory) {
      loadLookupHistory();
    }
    setShowLookupHistory(prev => !prev);
  };

  const handleClearLookupHistory = () => {
    try {
      clearWordLookupHistory();
    } catch {
      // 服务不可用时仅清空本地列表
    }
    setLookupHistory([]);
  };

  const showKaraokeError = (text: string) => {
    setKaraokeError(text);
    window.setTimeout(() => setKaraokeError(''), 3000);
  };

  // 切换跟读模式
  const handleToggleKaraoke = () => {
    try {
      const service = getTTSKaraokeService();
      if (karaokeEnabled) {
        service.stop();
        service.destroy();
        setKaraokeEnabled(false);
        setKaraokeState(null);
        setKaraokeSentences([]);
        return;
      }
      if (!article) return;
      setShowReadAlong(false);
      if (!service.isSupported()) {
        showKaraokeError('当前浏览器不支持语音合成，无法使用跟读模式');
        return;
      }
      const initialized = service.initialize(article.contentEn);
      if (!initialized) {
        showKaraokeError('跟读服务暂不可用');
        return;
      }
      service.onStateChange(setKaraokeState);
      setKaraokeSentences(service.getSentences());
      setKaraokeState(service.getState());
      service.play();
      setKaraokeEnabled(true);
      setKaraokeError('');
    } catch {
      showKaraokeError('跟读服务暂不可用');
    }
  };

  // 跟读播放/暂停
  const handleKaraokePlayPause = () => {
    try {
      getTTSKaraokeService().togglePlayPause();
    } catch {
      showKaraokeError('跟读服务暂不可用');
    }
  };

  // 跟读上一句
  const handleKaraokePrev = () => {
    try {
      getTTSKaraokeService().skipBackward();
    } catch {
      showKaraokeError('跟读服务暂不可用');
    }
  };

  // 跟读下一句
  const handleKaraokeNext = () => {
    try {
      getTTSKaraokeService().skipForward();
    } catch {
      showKaraokeError('跟读服务暂不可用');
    }
  };

  const handleToggleFavorite = () => {
    if (!article) return;

    if (isFavorited) {
      removeFromFavoriteArticles(article.id);
      showActionToast('已取消收藏');
    } else {
      const favoriteArticle: FavoriteArticle = {
        id: Date.now().toString(),
        articleId: article.id,
        title: article.title,
        titleZh: article.titleZh,
        level: article.level,
        author: article.author,
        createdAt: new Date().toISOString(),
      };
      addToFavoriteArticles(favoriteArticle);
      showActionToast('已收藏到我的收藏');
    }
  };

  const handleAddBookmark = () => {
    if (!article) return;

    const bookmark: BookmarkType = {
      id: Date.now().toString(),
      articleId: article.id,
      articleTitle: article.title,
      articleTitleZh: article.titleZh,
      position: currentParagraph,
      createdAt: new Date().toISOString(),
    };
    addToBookmarks(bookmark);
    showActionToast('已添加书签');
  };

  // 当前文章的书签
  const articleBookmarks = useMemo(
    () => (article ? bookmarks.filter((b) => b.articleId === article.id) : []),
    [bookmarks, article]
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
      id: Date.now().toString(),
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
    if (!sentence) return <span className="text-gray-400">等待朗读...</span>;
    const tokens = sentence.text.split(/(\s+)/);
    let wordIndex = -1;
    return tokens.map((token, index) => {
      if (/^\s+$/.test(token)) {
        return <span key={index}>{token}</span>;
      }
      wordIndex += 1;
      const isCurrent = wordIndex === karaokeState.currentWordIndex;
      return (
        <span
          key={index}
          className={`rounded px-0.5 transition-colors ${
            isCurrent
              ? 'bg-indigo-500 text-white'
              : darkMode
                ? 'text-gray-100'
                : 'text-gray-800'
          }`}
        >
          {token}
        </span>
      );
    });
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
            <span className="text-xs text-gray-400 dark:text-gray-500">
              {formatSocialTime(comment.createdAt)}
            </span>
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap mt-0.5">
            {comment.content}
          </p>
          <div className="flex items-center gap-3 mt-1.5">
            <button
              onClick={() => handleToggleCommentLike(comment.id)}
              className={`flex items-center gap-1 text-xs transition-colors ${
                liked ? 'text-red-500' : 'text-gray-400 hover:text-red-400'
              }`}
              title={liked ? '取消点赞' : '点赞'}
              aria-label={liked ? '取消点赞' : '点赞'}
            >
              <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
              <span>{comment.likes > 0 ? comment.likes : '赞'}</span>
            </button>
            {!isReply && (
              <button
                onClick={() => {
                  setReplyTo(replyTo === comment.id ? null : comment.id);
                  setReplyContent('');
                }}
                className="flex items-center gap-1 text-xs text-gray-400 hover:text-indigo-500 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                回复
              </button>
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
                autoFocus
                className="flex-1 px-3 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={() => handleAddReply(comment.id)}
                disabled={!replyContent.trim()}
                className="px-3 py-1.5 bg-indigo-500 text-white text-sm rounded-lg hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showBack title={article.titleZh} />
      aria-label={article.titleZh}

      {/* 操作按钮 */}
      <div className="fixed top-14 right-0 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-100 py-2 px-3 flex flex-wrap justify-end items-center gap-2 max-w-[calc(100vw-0.5rem)] md:top-14">
        <div className={`hidden sm:flex items-center gap-1 rounded-full px-2 py-1 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={lookupWord}
            onChange={(e) => setLookupWord(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleLookupSubmit();
            }}
            placeholder="查词"
            className={`w-20 bg-transparent text-sm focus:outline-none ${
              darkMode ? 'text-white placeholder-gray-500' : 'text-gray-700 placeholder-gray-400'
            }`}
          />
        </div>
        <button
          onClick={handleToggleKaraoke}
          className={`p-2 rounded-full transition-all ${
            karaokeEnabled
              ? 'bg-indigo-500 text-white'
              : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title={karaokeEnabled ? '关闭跟读模式' : '跟读模式'}
          aria-label={karaokeEnabled ? '关闭跟读模式' : '跟读模式'}
        >
          <Mic className="w-5 h-5" />
        </button>
        <button
          onClick={toggleLookupHistory}
          className={`p-2 rounded-full transition-all ${
            showLookupHistory
              ? 'bg-indigo-100 text-indigo-500'
              : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title="查词历史"
          aria-label="查词历史"
        >
          <BookOpen className="w-5 h-5" />
        </button>
        <button
          onClick={handleToggleFavorite}
          className={`p-2 rounded-full transition-all ${
            isFavorited
              ? 'bg-red-100 text-red-500'
              : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title={isFavorited ? '取消收藏' : '收藏文章'}
          aria-label={isFavorited ? '取消收藏' : '收藏文章'}
        >
          {isFavorited ? (
            <Heart className="w-5 h-5 fill-current" />
          ) : (
            <Heart className="w-5 h-5" />
          )}
        </button>
        <button
          onClick={handleAddBookmark}
          className={`p-2 rounded-full transition-all ${
            hasBookmark
              ? 'bg-indigo-100 text-indigo-500'
              : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title={hasBookmark ? '已添加书签' : '添加书签'}
          aria-label={hasBookmark ? '已添加书签' : '添加书签'}
        >
          {hasBookmark ? (
            <Bookmark className="w-5 h-5 fill-current" />
          ) : (
            <Bookmark className="w-5 h-5" />
          )}
        </button>
        <button
          onClick={() => setShowBilingual((prev) => !prev)}
          className={`p-2 rounded-full transition-all ${
            showBilingual
              ? 'bg-indigo-100 text-indigo-500'
              : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title={showBilingual ? '退出双语分栏' : '双语分栏'}
          aria-label={showBilingual ? '退出双语分栏' : '双语分栏'}
        >
          <Columns2 className="w-5 h-5" />
        </button>
        <button
          onClick={() => setShowShareCard(true)}
          className={`p-2 rounded-full transition-all ${
            darkMode
              ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title="生成分享卡片"
          aria-label="生成分享卡片"
        >
          <Share2 className="w-5 h-5" />
        </button>
        <button
          onClick={() => setShowBookmarkManager(true)}
          className={`relative p-2 rounded-full transition-all ${
            showBookmarkManager
              ? 'bg-indigo-100 text-indigo-500'
              : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title="书签管理"
          aria-label="书签管理"
        >
          <BookMarked className="w-5 h-5" />
          {articleBookmarks.length > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-indigo-500 text-white text-[10px] leading-4 text-center">
              {articleBookmarks.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setShowReaderSettings((prev) => !prev)}
          className={`p-2 rounded-full transition-all ${
            showReaderSettings
              ? 'bg-indigo-100 text-indigo-500'
              : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title="阅读设置"
          aria-label="阅读设置"
        >
          <Settings className="w-5 h-5" />
        </button>
        <button
          onClick={() => setShowToc((prev) => !prev)}
          className={`p-2 rounded-full transition-all ${
            showToc
              ? 'bg-indigo-100 text-indigo-500'
              : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title="目录"
          aria-label="目录"
        >
          <List className="w-5 h-5" />
        </button>
        <button
          onClick={() => setShowTranslationPanel((prev) => !prev)}
          className={`p-2 rounded-full transition-all ${
            showTranslationPanel
              ? 'bg-indigo-100 text-indigo-500'
              : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title="全文翻译"
          aria-label="全文翻译"
        >
          <Languages className="w-5 h-5" />
        </button>
        <button
          onClick={() => setImmersive((prev) => !prev)}
          className={`p-2 rounded-full transition-all ${
            immersive
              ? 'bg-indigo-500 text-white'
              : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title={immersive ? '退出沉浸阅读' : '沉浸阅读'}
          aria-label={immersive ? '退出沉浸阅读' : '沉浸阅读'}
        >
          <Maximize2 className="w-5 h-5" />
        </button>
        <button
          onClick={() => setShowReadingStats((prev) => !prev)}
          className={`p-2 rounded-full transition-all ${
            showReadingStats
              ? 'bg-indigo-100 text-indigo-500'
              : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title="阅读统计"
          aria-label="阅读统计"
        >
          <BarChart3 className="w-5 h-5" />
        </button>
        <button
          onClick={() => setShowParagraphNav((prev) => !prev)}
          className={`p-2 rounded-full transition-all ${
            showParagraphNav
              ? 'bg-indigo-100 text-indigo-500'
              : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title="段落导航"
          aria-label="段落导航"
        >
          <Rows3 className="w-5 h-5" />
        </button>
        <button
          onClick={handleToggleReadAlong}
          className={`p-2 rounded-full transition-all ${
            showReadAlong
              ? 'bg-indigo-500 text-white'
              : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title={showReadAlong ? '关闭逐句跟读' : '逐句跟读'}
          aria-label={showReadAlong ? '关闭逐句跟读' : '逐句跟读'}
        >
          <Headphones className="w-5 h-5" />
        </button>
      </div>

      <div
        className="pt-44 md:pt-28 pb-8 px-3 sm:px-4 max-w-3xl mx-auto min-h-screen"
        onMouseUp={handleTextSelection}
        onTouchEnd={handleTextSelection}
      >
        {/* 跟读模式面板 */}
        {karaokeEnabled && karaokeState && (
          <div className={`mb-4 rounded-xl border shadow-sm overflow-hidden ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
          }`}>
            <div className={`flex items-center justify-between px-4 py-3 border-b ${
              darkMode ? 'border-gray-700' : 'border-gray-100'
            }`}>
              <div className="flex items-center gap-2 min-w-0">
                <Mic className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  跟读模式
                </span>
                <span className="text-xs text-gray-400 flex-shrink-0">
                  第 {karaokeState.currentSentenceIndex + 1} / {karaokeSentences.length} 句
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  onClick={handleKaraokePrev}
                  className={`p-1.5 rounded-full transition-colors ${
                    darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-500 hover:bg-gray-100'
                  }`}
                  title="上一句"
                  aria-label="上一句"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  onClick={handleKaraokePlayPause}
                  className="p-1.5 rounded-full bg-indigo-500 text-white hover:bg-indigo-600 transition-colors"
                  title={karaokeState.isPlaying ? '暂停' : '播放'}
                  aria-label={karaokeState.isPlaying ? '暂停' : '播放'}
                >
                  {karaokeState.isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  onClick={handleKaraokeNext}
                  className={`p-1.5 rounded-full transition-colors ${
                    darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-500 hover:bg-gray-100'
                  }`}
                  title="下一句"
                  aria-label="下一句"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
                <button
                  onClick={handleToggleKaraoke}
                  className={`p-1.5 rounded-full transition-colors ${
                    darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-500 hover:bg-gray-100'
                  }`}
                  title="退出跟读模式"
                  aria-label="退出跟读模式"
                >
                  <X className="w-4 h-4" />
                </button>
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
          <div className={`mb-4 rounded-xl border shadow-sm overflow-hidden ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
          }`}>
            <div className={`flex items-center justify-between px-4 py-3 border-b ${
              darkMode ? 'border-gray-700' : 'border-gray-100'
            }`}>
              <div className="flex items-center gap-2 min-w-0">
                <Headphones className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  逐句跟读
                </span>
                <span className="text-xs text-gray-400 flex-shrink-0 hidden sm:inline">
                  点击播放，逐句高亮朗读
                </span>
              </div>
              <button
                onClick={() => setShowReadAlong(false)}
                className={`p-1.5 rounded-full transition-colors flex-shrink-0 ${
                  darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-500 hover:bg-gray-100'
                }`}
                title="关闭逐句跟读"
                aria-label="关闭逐句跟读"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="px-4 py-3">
              <ReadAlong text={article.contentEn} />
            </div>
          </div>
        )}

        <div ref={readerContentRef}>
          <ImmersiveMode active={immersive} onExit={() => setImmersive(false)}>
            {showBilingual ? (
              <div className="rounded-xl shadow-sm border border-gray-100 bg-white p-4 sm:p-6">
                <BilingualSplit englishText={article.contentEn} chineseText={article.contentZh} />
              </div>
            ) : (
              <Reader
                article={article}
                onWordClick={handleWordClick}
                fontSize={readerFontSize}
                fontFamily={readerFontFamily}
                backgroundTheme={readerBackgroundTheme}
                lineHeight={readerLineHeight}
                letterSpacing={readerLetterSpacing}
                contentWidth={readerContentWidth}
                onFontSizeChange={handleReaderFontSizeChange}
                onFontFamilyChange={handleReaderFontFamilyChange}
                onBackgroundThemeChange={handleReaderBackgroundThemeChange}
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
                <button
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
                    <span className="text-xs text-gray-600 dark:text-gray-300">
                      {reaction.count}
                    </span>
                  )}
                </button>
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
              className="flex-1 px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={handleAddComment}
              disabled={!newComment.trim()}
              className="flex items-center gap-1 px-4 py-2 bg-indigo-500 text-white text-sm font-medium rounded-xl hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />
              发表
            </button>
          </div>

          {/* 评论列表 */}
          {comments.length === 0 ? (
            <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-6">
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
          <button
            onClick={() => setShowNotesList(!showNotesList)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full shadow-lg transition-all ${
              darkMode
                ? 'bg-gray-800 text-white hover:bg-gray-700'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span className="text-sm font-medium">查看笔记 ({articleNotes.length})</span>
          </button>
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
              darkMode ? 'bg-gray-800' : 'bg-white'
            }`}
          >
            {/* 列表头部 */}
            <div className={`flex items-center justify-between gap-2 px-4 py-3 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="min-w-0">
                <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  笔记列表 ({articleNotes.length})
                </h3>
                {articleAnnotationStats && (
                  <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    近一周新增 {articleAnnotationStats.recentCount} · 含批注 {articleAnnotationStats.withNotes}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  onClick={() => handleExportNotes('markdown')}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    darkMode ? 'bg-indigo-900 text-indigo-300 hover:bg-indigo-800' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                  }`}
                >
                  导出 Markdown
                </button>
                <button
                  onClick={() => handleExportNotes('anki')}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    darkMode ? 'bg-emerald-900 text-emerald-300 hover:bg-emerald-800' : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                  }`}
                >
                  导出 Anki
                </button>
                <button
                  onClick={() => setShowNotesList(false)}
                  className={`p-1 rounded-full ${darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
                >
                  <X className="w-5 h-5" />
                </button>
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
                    <button
                      onClick={() => handleDeleteNote(note.id)}
                      className={`ml-2 p-1 rounded-full hover:bg-red-100 transition-colors flex-shrink-0 ${
                        darkMode ? 'text-gray-500 hover:text-red-400' : 'text-gray-400 hover:text-red-500'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className={`text-xs mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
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
            <button
              onClick={handleAddToNotes}
              className="flex items-center space-x-2 text-white"
            >
              <FileText className="w-4 h-4" />
              <span className="text-sm font-medium">添加到笔记</span>
            </button>
            <div className={`w-px h-4 ${darkMode ? 'bg-indigo-400' : 'bg-indigo-300'}`} />
            <button
              onClick={handleCloseNoteToolbar}
              className="text-white/80 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 操作提示（临时） */}
      {actionToast && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-40 bg-gray-900/90 text-white px-4 py-2 rounded-full shadow-lg flex items-center space-x-2 animate-fadeIn md:top-20">
          <Check className="w-4 h-4" />
          <span className="text-sm">{actionToast}</span>
        </div>
      )}

      {/* 跟读模式错误提示 */}
      {karaokeError && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-40 bg-red-500 text-white px-4 py-2 rounded-full shadow-lg text-sm animate-fadeIn md:top-20">
          {karaokeError}
        </div>
      )}

      {/* 笔记导出结果提示 */}
      {notesExportMessage && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-40 bg-indigo-500 text-white px-4 py-2 rounded-full shadow-lg text-sm animate-fadeIn md:top-20">
          {notesExportMessage}
        </div>
      )}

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
            <div className={`p-3 rounded-xl shadow-lg border ${
              darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <p className={`text-xs font-medium mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                背景主题
              </p>
              <div className="grid grid-cols-4 gap-2">
                {READER_BACKGROUND_THEMES.map((theme) => (
                  <button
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
          />
        </div>
      )}

      {/* 阅读器提示 */}
      {readerMessage && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-40 bg-indigo-500 text-white px-4 py-2 rounded-full shadow-lg text-sm animate-fadeIn md:top-20">
          {readerMessage}
        </div>
      )}

      {/* 查词历史面板 */}
      {showLookupHistory && (
        <div
          className={`fixed top-44 md:top-28 right-3 z-40 w-80 max-w-[calc(100vw-1.5rem)] h-96 max-h-[60vh] rounded-2xl border shadow-xl overflow-hidden ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}
        >
          <WordLookupHistory
            history={lookupHistory}
            onSelectWord={(word) => {
              setSelectedWord(word);
              setSelectedSentence('');
              setShowLookupHistory(false);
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
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-semibold text-gray-800">生成分享卡片</h3>
              <button
                onClick={() => setShowShareCard(false)}
                className="p-1.5 rounded-full text-gray-500 hover:bg-gray-100 transition-colors"
                title="关闭"
                aria-label="关闭"
              >
                <X className="w-5 h-5" />
              </button>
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
            className="relative flex h-full w-full max-w-sm flex-col bg-white shadow-2xl outline-none"
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-200 bg-gray-50">
              <span className="text-sm font-semibold text-gray-800">书签管理</span>
              <button
                onClick={() => setShowBookmarkManager(false)}
                className="p-1.5 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
                title="关闭"
                aria-label="关闭"
              >
                <X className="w-4 h-4" />
              </button>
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
                currentPosition={currentParagraph}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArticleReaderPage;

