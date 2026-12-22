import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Volume2, Eye, EyeOff, StickyNote, X, Edit2, Trash2, Plus, Highlighter, MessageSquare,
  Languages, Settings2, Focus, Keyboard, CheckCircle2, Copy, Link2, RotateCcw,
  Sparkles, Timer, Repeat2, Play, Pause, SkipBack, SkipForward,
} from 'lucide-react';
import { Article, VocabularyItem } from '../types';
import { getNotesByArticle, addNote, updateNote, deleteNote, Note, HighlightColor, HighlightType } from '../utils/storage';
import { getVocabularyByArticleId } from '../data/vocabularyAnnotations';
import { getGeneratedVocabularyAnnotation } from '../services/vocabularyAnnotationService';
import { useApp } from '../context/useApp';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { useReaderTTS, SLEEP_TIMER_OPTIONS } from '../hooks/useReaderTTS';
import { announce } from '../services/a11y/screenReader';
import Slider from './ui/Slider';
import VocabularyPopover from './reader/VocabularyPopover';
import ReaderShortcutsSheet from './reader/ReaderShortcutsSheet';
import ReaderProgressRail from './reader/ReaderProgressRail';
import ShadowingRecorder from './reader/ShadowingRecorder';
import HighlightColorPicker from './reader/HighlightColorPicker';
import {
  splitParagraphs, splitSentences, alignSentences, getClickTextOffset,
  getParagraphOffsets, findSentenceForWord, mergeHighlightRanges, splitWords,
  getSelectionParagraphIndex,
} from './reader/readerText';
import { copyText } from './reader/clipboard';
import {

  DEFAULT_TYPOGRAPHY, FONT_OPTIONS, PRESETS, PRESET_LABELS,
  saveTypography, loadPreset, savePreset, loadArticleTypography, saveArticleTypography, clearArticleTypography,
  loadWebfontUrl, saveWebfontUrl, ensureWebfont, resolveFontStack,
  isArticleFinished, setArticleFinished,
  type ReaderPreset, type ReaderTypography,
} from './reader/readerSettings';
import Button from './ui/Button';

// 高亮颜色配置
const highlightColors: { color: HighlightColor; name: string; bgClass: string; style: React.CSSProperties }[] = [
  { color: 'yellow', name: '黄色', bgClass: 'bg-yellow-200', style: { backgroundColor: 'var(--highlight-yellow)' } },
  { color: 'green', name: '绿色', bgClass: 'bg-green-200', style: { backgroundColor: 'var(--highlight-green)' } },
  { color: 'blue', name: '蓝色', bgClass: 'bg-indigo-200', style: { backgroundColor: 'var(--highlight-blue)' } },
  { color: 'pink', name: '粉色', bgClass: 'bg-pink-200', style: { backgroundColor: 'var(--highlight-pink)' } },
  { color: 'orange', name: '橙色', bgClass: 'bg-orange-200', style: { backgroundColor: 'var(--highlight-orange)' } },
];

// 阅读背景主题
interface BackgroundTheme {
  id: string;
  name: string;
  bgClass: string;
  textClass: string;
}

const backgroundThemes: BackgroundTheme[] = [
  { id: 'default', name: '默认', bgClass: 'bg-white', textClass: 'text-gray-800' },
  { id: 'warm', name: '温暖', bgClass: 'bg-amber-50', textClass: 'text-amber-900' },
  { id: 'cool', name: '清爽', bgClass: 'bg-indigo-50', textClass: 'text-indigo-900' },
  { id: 'nature', name: '自然', bgClass: 'bg-green-50', textClass: 'text-green-900' },
  { id: 'elegant', name: '优雅', bgClass: 'bg-violet-50', textClass: 'text-violet-900' },
  { id: 'luxury', name: '华丽', bgClass: 'bg-yellow-50', textClass: 'text-yellow-900' },
  { id: 'dark', name: '夜间模式', bgClass: 'bg-gray-900', textClass: 'text-gray-100' },
  { id: 'sepia', name: '护眼', bgClass: 'bg-[var(--paper-sepia)]', textClass: 'text-[var(--paper-sepia-text)]' },
  { id: 'high-contrast', name: '高对比度', bgClass: 'bg-black', textClass: 'text-yellow-200' },
];

export interface ReaderSettings {
  fontSize: number;
  fontFamily: string;
  backgroundTheme: string;
  lineHeight: number;
  letterSpacing: number;
  contentWidth: number;
}

interface ReaderProps {
  article: Article;
  onWordClick: (word: string, sentence: string) => void;
  /** Typography and theme settings, owned by the page. */
  settings: ReaderSettings;
  onTypographyChange?: (patch: Partial<ReaderTypography>) => void;
  focusMode?: boolean;
  onFocusModeChange?: (value: boolean) => void;
  activeParagraph?: number;
  onActiveParagraphChange?: (index: number) => void;
  onProgressChange?: (progress: number) => void;
  onFinish?: () => void;
  /** Lets the page hide its own toolbar when the reader enters focus mode. */
  onOpenSettings?: () => void;
}

const Reader: React.FC<ReaderProps> = ({
  article,
  onWordClick,
  settings,
  onTypographyChange,
  focusMode: focusModeProp,
  onFocusModeChange,
  activeParagraph: activeParagraphProp,
  onActiveParagraphChange,
  onProgressChange,
  onFinish,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { darkMode } = useApp();
  const fontSize = settings.fontSize;
  const fontFamily = settings.fontFamily;
  const backgroundTheme = settings.backgroundTheme;
  const lineHeight = settings.lineHeight;
  const letterSpacing = settings.letterSpacing;
  const contentWidth = settings.contentWidth;
  const [showTranslation, setShowTranslation] = useState(true);
  const [preset, setPreset] = useState<ReaderPreset>(() => loadPreset());
  const [webfontUrl, setWebfontUrl] = useState(() => loadWebfontUrl());
  const [articleOverride, setArticleOverride] = useState(
    () => loadArticleTypography(article.id) !== null
  );
  const [showSettings, setShowSettings] = useState(false);
  const [showTtsPanel, setShowTtsPanel] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [focusModeLocal, setFocusModeLocal] = useState(false);
  const [alignedBilingual, setAlignedBilingual] = useState(false);
  const [finished, setFinished] = useState(() => isArticleFinished(article.id));
  const [progress, setProgress] = useState(0);
  const [visited, setVisited] = useState<number[]>([]);
  const [activeParagraph, setActiveParagraph] = useState(0);

  const isFocusMode = focusModeProp ?? focusModeLocal;
  const currentParagraph = activeParagraphProp ?? activeParagraph;

  // Single consolidated TTS hook (playback, voice, sleep timer, repeats).
  const tts = useReaderTTS(article.contentEn);
  const isSpeaking = tts.state.isPlaying;

  useEffect(() => {
    if (!isSpeaking) return;
    const sentence = tts.sentences[tts.state.currentSentenceIndex];
    if (sentence) announce(`正在朗读：${sentence.text}`, { timeout: 1200 });
  }, [isSpeaking, tts.state.currentSentenceIndex, tts.sentences]);

  // 词汇注释相关状态
  const [vocabCard, setVocabCard] = useState<{
    show: boolean;
    word: string;
    vocab: VocabularyItem | null;
    position: { x: number; y: number };
  }>({ show: false, word: '', vocab: null, position: { x: 0, y: 0 } });

  // 句子级翻译（可切换，避免与点击查词冲突）
  const [sentenceMode, setSentenceMode] = useState(true);
  const [sentenceCard, setSentenceCard] = useState<{
    show: boolean;
    en: string;
    zh?: string;
    paragraphIndex: number;
    position: { x: number; y: number };
  }>({ show: false, en: '', paragraphIndex: 0, position: { x: 0, y: 0 } });

  // 笔记相关状态
  const [notes, setNotes] = useState<Note[]>([]);
  const [showNotesPanel, setShowNotesPanel] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [noteContent, setNoteContent] = useState('');
  const [selectedParagraph, setSelectedParagraph] = useState<number | null>(null);

  // 高亮相关状态
  const [showHighlightMenu, setShowHighlightMenu] = useState(false);
  const [highlightMenuPosition, setHighlightMenuPosition] = useState({ x: 0, y: 0 });
  const [selectedText, setSelectedText] = useState('');
  const [selectedColor, setSelectedColor] = useState<HighlightColor>('yellow');
  const [highlightComment, setHighlightComment] = useState('');
  const [highlightTarget, setHighlightTarget] = useState<{
    paragraphIndex: number;
    type: HighlightType;
    startOffset?: number;
    endOffset?: number;
  } | null>(null);

  const contentRef = useRef<HTMLDivElement>(null);
  const vocabCardRef = useRef<HTMLDivElement>(null);
  const sentenceCardRef = useRef<HTMLDivElement>(null);
  const vocabHideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 词汇注释数据：优先使用人工注释，否则从词库自动生成。
  // 词库约 1.5 万条，改为按需异步加载，避免阻塞文章首屏。
  const [generatedVocabulary, setGeneratedVocabulary] = useState<
    ReturnType<typeof getVocabularyByArticleId> | Awaited<ReturnType<typeof getGeneratedVocabularyAnnotation>> | null
  >(() => getVocabularyByArticleId(article.id) ?? null);
  useEffect(() => {
    const authored = getVocabularyByArticleId(article.id);
    if (authored) {
      setGeneratedVocabulary(authored);
      return;
    }
    let cancelled = false;
    setGeneratedVocabulary(null);
    getGeneratedVocabularyAnnotation(article.id, article.contentEn)
      .then((annotation) => {
        if (!cancelled) setGeneratedVocabulary(annotation);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [article.id, article.contentEn]);
  const vocabularyData = generatedVocabulary;

  // Normalise a token so punctuation / case never break glossary matching.
  const normalizeToken = useCallback(
    (value: string) => value.toLowerCase().replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, ''),
    []
  );

  // One lookup table per article instead of scanning the vocabulary array for
  // every word on every mouse event (and again for tabIndex / className).
  const vocabularyIndex = useMemo(() => {
    const map = new Map<string, VocabularyItem>();
    for (const item of vocabularyData?.vocabularies ?? []) {
      const key = normalizeToken(item.word);
      if (key && !map.has(key)) map.set(key, item);
      // Multi-word glosses are also reachable through their individual words.
      for (const part of item.word.split(/\s+/)) {
        const partKey = normalizeToken(part);
        if (partKey && !map.has(partKey)) map.set(partKey, item);
      }
    }
    return map;
  }, [vocabularyData, normalizeToken]);

  const findVocabulary = useCallback(
    (value: string) => vocabularyIndex.get(normalizeToken(value)),
    [vocabularyIndex, normalizeToken]
  );

  // 段落切分：与 ArticleReaderPage 使用同一个共享工具，保证锚点一致
  const paragraphs = useMemo(() => splitParagraphs(article.contentEn), [article.contentEn]);
  const paragraphOffsets = useMemo(
    () => getParagraphOffsets(article.contentEn, paragraphs),
    [article.contentEn, paragraphs]
  );

  // 英文/中文句子按字符长度比例对齐，容忍两侧句子数量不一致
  const alignedSentences = useMemo(
    () => alignSentences(article.contentEn, article.contentZh),
    [article.contentEn, article.contentZh]
  );

  // 每个段落首句在全文句子序列中的起始索引
  const paragraphSentenceStarts = useMemo(() => {
    let acc = 0;
    return paragraphs.map((paragraph) => {
      const start = acc;
      acc += splitSentences(paragraph).length;
      return start;
    });
  }, [paragraphs]);

  /** Map a global sentence index back to the paragraph that contains it. */
  const paragraphIndexForSentence = useCallback(
    (sentenceIndex: number): number => {
      let result = 0;
      paragraphSentenceStarts.forEach((start, index) => {
        if (start <= sentenceIndex) result = index;
      });
      return result;
    },
    [paragraphSentenceStarts]
  );

  // 加载笔记
  useEffect(() => {
    setNotes(getNotesByArticle(article.id));
  }, [article.id]);

  // 记录已浏览段落（用于进度轨道的访问状态）
  useEffect(() => {
    setVisited((prev) => (prev.includes(currentParagraph) ? prev : [...prev, currentParagraph]));
  }, [currentParagraph]);

  // 阅读进度与当前段落（通过段落锚点实时计算，而非比例估算）
  useEffect(() => {
    const container = contentRef.current;
    if (!container || paragraphs.length === 0) return;
    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      if (rect.height <= 0) return;
      const anchor = window.innerHeight * 0.35;
      const ratio = Math.max(0, Math.min(1, (anchor - rect.top) / rect.height));
      setProgress(ratio);
      onProgressChange?.(ratio);
      let current = 0;
      paragraphs.forEach((_, index) => {
        const node = document.getElementById(`article-paragraph-${index}`);
        if (node && node.getBoundingClientRect().top <= anchor) current = index;
      });
      setActiveParagraph(current);
      onActiveParagraphChange?.(current);
      setVisited((prev) => (prev.includes(current) ? prev : [...prev, current]));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [paragraphs, onProgressChange, onActiveParagraphChange]);

  // 自动滚动正文到当前朗读句子所在段落
  useEffect(() => {
    if (!isSpeaking) return;
    const sentence = tts.sentences[tts.state.currentSentenceIndex];
    if (!sentence) return;
    const start = sentence.start;
    const index = paragraphOffsets.findIndex(
      (offset, i) => start >= offset && start < offset + (paragraphs[i]?.length ?? 0)
    );
    if (index >= 0) {
      const node = document.getElementById(`article-paragraph-${index}`);
      node?.scrollIntoView({ block: 'center', behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }, [isSpeaking, tts.state.currentSentenceIndex, tts.sentences, paragraphOffsets, paragraphs, prefersReducedMotion]);

  const jumpToParagraph = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(paragraphs.length - 1, index));
      const node = document.getElementById(`article-paragraph-${clamped}`);
      node?.scrollIntoView({ block: 'start', behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      setActiveParagraph(clamped);
      onActiveParagraphChange?.(clamped);
    },
    [paragraphs.length, onActiveParagraphChange, prefersReducedMotion]
  );

  const toggleFocusMode = useCallback(() => {
    const next = !isFocusMode;
    setFocusModeLocal(next);
    onFocusModeChange?.(next);
    announce(next ? '已开启专注模式' : '已退出专注模式');
  }, [isFocusMode, onFocusModeChange]);

  // 键盘快捷键
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) ||
          target.isContentEditable ||
          target.closest('button, a, [role="button"], [role="dialog"], [role="menu"]'))
      ) {
        // Never hijack Space/Enter while a control or dialog is focused.
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const key = event.key.toLowerCase();
      if (key === ' ' || key === 'spacebar') {
        event.preventDefault();
        tts.toggle();
      } else if (key === 'f') {
        toggleFocusMode();
      } else if (key === 't') {
        setShowTranslation((prev) => !prev);
      } else if (key === 'n') {
        setShowNotesPanel((prev) => !prev);
      } else if (key === '?' || (key === '/' && event.shiftKey)) {
        setShowShortcuts(true);
      } else if (key === 'escape') {
        if (isFocusMode) toggleFocusMode();
        setShowSettings(false);
        setShowShortcuts(false);
      } else if (key === 'arrowleft') {
        jumpToParagraph(Math.max(0, currentParagraph - 1));
      } else if (key === 'arrowright') {
        jumpToParagraph(Math.min(paragraphs.length - 1, currentParagraph + 1));
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [tts, toggleFocusMode, isFocusMode, jumpToParagraph, currentParagraph, paragraphs.length]);

  // 点击外部关闭词汇卡片
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (vocabCardRef.current && !vocabCardRef.current.contains(event.target as Node)) {
        setVocabCard(prev => ({ ...prev, show: false }));
      }
    };

    if (vocabCard.show) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [vocabCard.show]);

  // 点击外部关闭句子翻译卡片
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sentenceCardRef.current && !sentenceCardRef.current.contains(event.target as Node)) {
        setSentenceCard(prev => ({ ...prev, show: false }));
      }
    };

    if (sentenceCard.show) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [sentenceCard.show]);

  // 卸载时清除词汇卡片隐藏定时器
  useEffect(() => {
    return () => {
      if (vocabHideTimerRef.current) {
        clearTimeout(vocabHideTimerRef.current);
      }
    };
  }, []);

  // 点击段落中的句子时展示对应中文翻译
  const handleParagraphClick = (event: React.MouseEvent<HTMLDivElement>, paragraphIndex: number) => {
    if (!sentenceMode) return;

    const selection = window.getSelection();
    if (selection && selection.toString().trim().length > 0) return;

    const ranges = splitSentences(paragraphs[paragraphIndex] || '');
    if (ranges.length === 0) return;

    const offset = getClickTextOffset(event.currentTarget, event.clientX, event.clientY);
    let localIndex = ranges.length - 1;
    if (offset >= 0) {
      const found = ranges.findIndex((range) => offset >= range.start && offset < range.end);
      if (found !== -1) localIndex = found;
    }

    const globalIndex = (paragraphSentenceStarts[paragraphIndex] ?? 0) + localIndex;
    const aligned = alignedSentences[globalIndex];
    const enText = aligned?.en || ranges[localIndex]?.text || '';

    setSentenceCard({
      show: true,
      en: enText,
      zh: aligned?.zh,
      paragraphIndex,
      position: { x: event.clientX, y: event.clientY + 12 },
    });
  };

  // 获取当前背景主题
  const currentBgTheme = backgroundThemes.find(t => t.id === backgroundTheme) || backgroundThemes[0];

  // 获取当前字体样式（包含易读体与自定义网页字体）
  const currentFontClass = FONT_OPTIONS.find((f) => f.id === fontFamily)?.className ?? 'font-serif';
  const fontStack = resolveFontStack(fontFamily, webfontUrl);
  const bodyFontStyle: React.CSSProperties = fontStack ? { fontFamily: fontStack } : {};

  /** Shared karaoke word range, computed once from the service sentence + word index. */
  const karaokeWordRange = useMemo(() => {
    if (!isSpeaking || tts.state.currentWordIndex < 0) return null;
    const sentence = tts.sentences[tts.state.currentSentenceIndex];
    if (!sentence) return null;
    const token = splitWords(sentence.text).find(
      (candidate) => candidate.isWord && candidate.wordIndex === tts.state.currentWordIndex
    );
    if (!token) return null;
    return { start: sentence.start + token.start, end: sentence.start + token.end };
  }, [isSpeaking, tts.state.currentWordIndex, tts.state.currentSentenceIndex, tts.sentences]);

  /** True when this character offset is inside the word currently being spoken. */
  const isKaraokeWordAt = (offset: number): boolean => {
    if (!karaokeWordRange) return false;
    return offset >= karaokeWordRange.start && offset < karaokeWordRange.end;
  };

  // 监听文本选择（仅限文章正文区域）
  useEffect(() => {
    const handleTextSelect = () => {
      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0 || !selection.toString().trim()) {
        setShowHighlightMenu(false);
        return;
      }

      // 仅在文章正文内选择文本时才显示高亮菜单
      const range = selection.getRangeAt(0);
      if (!contentRef.current || !contentRef.current.contains(range.commonAncestorContainer)) {
        setShowHighlightMenu(false);
        return;
      }

      const text = selection.toString().trim();
      const paragraphIndex = getSelectionParagraphIndex(currentParagraph, contentRef.current);

      // 判断选中的文本类型
      let highlightType: HighlightType = 'sentence';
      if (text.split(/\s+/).length === 1) {
        highlightType = 'word';
      } else if (text.length > 200) {
        highlightType = 'paragraph';
      }

      // Resolve selection offsets relative to the paragraph element so
      // highlights survive re-renders and repeated words.
      let startOffset: number | undefined;
      let endOffset: number | undefined;
      try {
        const paragraphEl = contentRef.current.querySelector<HTMLElement>(
          `[data-paragraph-index="${paragraphIndex}"]`
        );
        if (paragraphEl) {
          const pre = document.createRange();
          pre.selectNodeContents(paragraphEl);
          pre.setEnd(range.startContainer, range.startOffset);
          startOffset = pre.toString().length;
          endOffset = startOffset + selection.toString().length;
        }
      } catch {
        startOffset = undefined;
        endOffset = undefined;
      }

      setSelectedText(text);
      setHighlightTarget({ paragraphIndex, type: highlightType, startOffset, endOffset });

      // 获取选区的位置
      try {
        const rect = range.getBoundingClientRect();

        setHighlightMenuPosition({
          x: rect.left + rect.width / 2,
          y: rect.top - 10,
        });
        setShowHighlightMenu(true);
      } catch {
        // 如果获取位置失败，使用默认位置
        setHighlightMenuPosition({
          x: window.innerWidth / 2,
          y: 100,
        });
        setShowHighlightMenu(true);
      }
    };

    document.addEventListener('selectionchange', handleTextSelect);
    return () => {
      document.removeEventListener('selectionchange', handleTextSelect);
    };
  }, [currentParagraph]);

  // 获取高亮颜色样式
  const getHighlightStyle = (color?: HighlightColor): React.CSSProperties => {
    if (!color) return {};
    const colorConfig = highlightColors.find(c => c.color === color);
    return colorConfig?.style || {};
  };

  // 添加高亮笔记
  const handleAddHighlight = () => {
    if (!selectedText || !highlightTarget) return;

    addNote({
      articleId: article.id,
      paragraphIndex: highlightTarget.paragraphIndex,
      content: highlightComment || `高亮: ${selectedText.substring(0, 50)}...`,
      isHighlight: true,
      highlightText: selectedText,
      highlightColor: selectedColor,
      highlightComment: highlightComment,
      highlightType: highlightTarget.type,
      startOffset: highlightTarget.startOffset,
      endOffset: highlightTarget.endOffset,
    });

    setNotes(getNotesByArticle(article.id));
    setShowHighlightMenu(false);
    setSelectedText('');
    setHighlightComment('');
    setShowNotesPanel(true);

    // 清除选择
    window.getSelection()?.removeAllRanges();
  };

  // 将文本分割成单词并渲染（撇号/连字符/数字都保留在单词内）
  const renderInteractiveText = (text: string, isEnglish: boolean, paragraphIndex: number) => {
    if (!isEnglish) {
      // 中文文本不设置交互
      return (
        <p className={`mb-6 ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
          {text}
        </p>
      );
    }

    const tokens = splitWords(text);
    const baseOffset = paragraphOffsets[paragraphIndex] ?? 0;
    const vocabTokens = tokens.filter((token) => token.isWord && findVocabulary(token.text));
    const firstVocabIndex = vocabTokens[0]?.wordIndex ?? -1;

    const openVocabulary = (rawWord: string, element: HTMLElement) => {
      const matched = findVocabulary(rawWord);
      if (!matched) return false;
      const rect = element.getBoundingClientRect();
      setVocabCard({
        show: true,
        word: rawWord.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, ''),
        vocab: matched,
        position: { x: rect.left + rect.width / 2, y: rect.bottom + 8 },
      });
      return true;
    };

    const moveVocabularyFocus = (event: React.KeyboardEvent<HTMLSpanElement>, direction: 1 | -1) => {
      const container = event.currentTarget.parentElement;
      if (!container) return;
      const items = Array.from(container.querySelectorAll<HTMLSpanElement>('[data-vocab-word="true"]'));
      const index = items.indexOf(event.currentTarget);
      if (index === -1) return;
      const next = items[(index + direction + items.length) % items.length];
      next?.focus();
    };

    const nodes: React.ReactNode[] = [];
    let cursor = 0;
    tokens.forEach((token) => {
      if (token.start > cursor) {
        nodes.push(<span key={`gap-${cursor}`}>{text.slice(cursor, token.start)}</span>);
      }
      cursor = token.end;

      if (!token.isWord) {
        nodes.push(<span key={`token-${token.start}`}>{token.text}</span>);
        return;
      }

      const matchedVocab = findVocabulary(token.text);
      const wordOffset = baseOffset + token.start;
      const karaokeActive = isKaraokeWordAt(wordOffset);
      const cleanWord = token.text.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, '');
      const isRovingStop = matchedVocab && token.wordIndex === firstVocabIndex;

      nodes.push(
        <span
          key={`token-${token.start}`}
          role={matchedVocab ? 'button' : undefined}
          data-vocab-word={matchedVocab ? 'true' : undefined}
          tabIndex={matchedVocab ? (isRovingStop ? 0 : -1) : undefined}
          onClick={(e) => {
            e.stopPropagation();
            if (openVocabulary(token.text, e.currentTarget)) {
              // 高亮词点击既弹出词汇卡，也立即发音（与普通点词一致）。
              tts.speakText(cleanWord);
              return;
            }
            onWordClick(cleanWord, findSentenceForWord(text, token.text));
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
              event.preventDefault();
              moveVocabularyFocus(event, 1);
            } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
              event.preventDefault();
              moveVocabularyFocus(event, -1);
            } else if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              if (openVocabulary(token.text, event.currentTarget)) {
                tts.speakText(cleanWord);
                return;
              }
              onWordClick(cleanWord, findSentenceForWord(text, token.text));
            }
          }}
          onMouseEnter={(e) => {
            if (matchedVocab) openVocabulary(token.text, e.currentTarget);
          }}
          onMouseLeave={() => {
            // 延迟隐藏以便鼠标移动到卡片上
            if (vocabHideTimerRef.current) {
              clearTimeout(vocabHideTimerRef.current);
            }
            vocabHideTimerRef.current = setTimeout(() => {
              setVocabCard(prev => ({ ...prev, show: false }));
            }, 200);
          }}
          onFocus={(event) => {
            if (matchedVocab) openVocabulary(token.text, event.currentTarget);
          }}
          className={`cursor-pointer px-0.5 rounded transition-colors inline active:bg-amber-300 touch-manipulation ${
            karaokeActive
              ? 'bg-indigo-500 text-white shadow-e1'
              : matchedVocab
                ? darkMode
                  ? 'bg-indigo-900/50 text-yellow-300 border-b-2 border-indigo-400'
                  : 'bg-indigo-100 text-indigo-700 border-b-2 border-indigo-400 font-semibold'
                : darkMode
                  ? 'hover:bg-gray-700 hover:text-yellow-300'
                  : 'hover:bg-amber-200 hover:text-indigo-800'
          }`}
          style={{ color: karaokeActive ? undefined : darkMode ? 'var(--border-default)' : undefined }}
        >
          {token.text}
        </span>
      );
    });

    if (cursor < text.length) {
      nodes.push(<span key="token-tail">{text.slice(cursor)}</span>);
    }

    return (
      <p className={`mb-6 ${currentFontClass}`} style={{ ...bodyFontStyle, fontSize: `${fontSize}px` }}>
        {nodes}
      </p>
    );
  };

  // 渲染带高亮的段落（合并重叠高亮，并同步跟读词级高亮）
  const renderHighlightedContent = (text: string, paragraphIndex: number) => {
    const baseOffset = paragraphOffsets[paragraphIndex] ?? 0;
    const highlights = notes.filter(
      (n) => n.paragraphIndex === paragraphIndex && n.isHighlight && n.highlightText
    );
    if (highlights.length === 0) return renderInteractiveText(text, true, paragraphIndex);

    const ranges = mergeHighlightRanges(
      highlights.map((note) => {
        const storedStart = note.startOffset;
        const start = Math.max(
          0,
          storedStart !== undefined
            ? Math.min(storedStart, Math.max(0, text.length - 1))
            : text.indexOf(note.highlightText || '')
        );
        const end =
          note.endOffset !== undefined
            ? Math.min(note.endOffset, text.length)
            : start + (note.highlightText?.length ?? 0);
        return { id: note.id, start, end, color: note.highlightColor };
      })
    ).filter((range) => range.end > range.start);

    if (ranges.length === 0) return renderInteractiveText(text, true, paragraphIndex);

    const renderWords = (segment: string, segmentStart: number, keyPrefix: string) => {
      const tokens = splitWords(segment);
      const pieces: React.ReactNode[] = [];
      let cursor = 0;
      tokens.forEach((token) => {
        if (token.start > cursor) {
          pieces.push(<span key={`${keyPrefix}-gap-${cursor}`}>{segment.slice(cursor, token.start)}</span>);
        }
        cursor = token.end;
        if (!token.isWord) {
          pieces.push(<span key={`${keyPrefix}-${token.start}`}>{token.text}</span>);
          return;
        }
        const wordOffset = segmentStart + token.start;
        const karaokeActive = isKaraokeWordAt(wordOffset);
        pieces.push(
          <span
            key={`${keyPrefix}-${token.start}`}
            onClick={(event) => {
              event.stopPropagation();
              onWordClick(
                token.text.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, ''),
                findSentenceForWord(text, token.text)
              );
            }}
            className={`cursor-pointer px-0.5 rounded transition-colors inline active:bg-amber-300 ${
              karaokeActive
                ? 'bg-indigo-500 text-white'
                : darkMode
                  ? 'hover:bg-gray-700 hover:text-yellow-300'
                  : 'hover:bg-amber-200 hover:text-indigo-800'
            }`}
          >
            {token.text}
          </span>
        );
      });
      if (cursor < segment.length) {
        pieces.push(<span key={`${keyPrefix}-tail`}>{segment.slice(cursor)}</span>);
      }
      return pieces;
    };

    const result: React.ReactNode[] = [];
    let lastEnd = 0;
    ranges.forEach((range, idx) => {
      if (range.start > lastEnd) {
        result.push(
          <span key={`text-${idx}`} className={currentFontClass} style={{ ...bodyFontStyle, fontSize: `${fontSize}px` }}>
            {renderWords(text.slice(lastEnd, range.start), baseOffset + lastEnd, `before-${idx}`)}
          </span>
        );
      }
      const note = notes.find((candidate) => range.id.includes(candidate.id));
      result.push(
        <span
          key={`highlight-${idx}`}
          className={`px-0.5 rounded cursor-pointer transition-colors ${darkMode ? 'text-gray-800' : ''}`}
          style={{ ...getHighlightStyle(range.color as HighlightColor), ...bodyFontStyle, fontSize: `${fontSize}px` }}
          title={note?.highlightComment || '点击查看笔记'}
          aria-label={note?.highlightComment || '点击查看笔记'}
          onClick={(event) => {
            event.stopPropagation();
            if (note) {
              setEditingNote(note);
              setNoteContent(note.content);
              setSelectedParagraph(note.paragraphIndex);
              setShowNotesPanel(true);
            }
          }}
        >
          {text.slice(range.start, range.end)}
        </span>
      );
      lastEnd = range.end;
    });
    if (lastEnd < text.length) {
      result.push(
        <span key="text-end" className={currentFontClass} style={{ ...bodyFontStyle, fontSize: `${fontSize}px` }}>
          {renderWords(text.slice(lastEnd), baseOffset + lastEnd, 'end')}
        </span>
      );
    }
    return <>{result}</>;
  };

  const currentTypography: ReaderTypography = {
    fontSize,
    fontFamily,
    lineHeight,
    letterSpacing,
    contentWidth,
    theme: backgroundTheme,
  };

  /** Apply a typography change globally (and to this article when overridden). */
  const updateTypography = (updates: Partial<ReaderTypography>) => {
    const next: ReaderTypography = { ...currentTypography, ...updates };
    onTypographyChange?.(updates);
    saveTypography(next);
    if (articleOverride) saveArticleTypography(article.id, next);
    if (preset !== 'custom') {
      setPreset('custom');
      savePreset('custom');
    }
  };

  const applyPreset = (value: Exclude<ReaderPreset, 'custom'>) => {
    const next: ReaderTypography = { ...currentTypography, ...PRESETS[value] };
    setPreset(value);
    savePreset(value);
    onTypographyChange?.(PRESETS[value]);
    saveTypography(next);
    if (articleOverride) saveArticleTypography(article.id, next);
    announce(`已应用${PRESET_LABELS[value]}预设`);
  };

  const resetToDefaults = () => {
    clearArticleTypography(article.id);
    setArticleOverride(false);
    updateTypography(DEFAULT_TYPOGRAPHY);
    announce('阅读设置已恢复默认');
  };

  const toggleArticleOverride = () => {
    const next = !articleOverride;
    setArticleOverride(next);
    if (next) saveArticleTypography(article.id, currentTypography);
    else clearArticleTypography(article.id);
  };

  const updateWebfont = (url: string) => {
    setWebfontUrl(url);
    saveWebfontUrl(url);
    ensureWebfont(url);
  };

  const handleFinish = () => {
    if (finished) return;
    setFinished(true);
    setArticleFinished(article.id);
    onFinish?.();
    announce('已标记为读完');
  };

  const copyParagraph = async (text: string) => {
    const ok = await copyText(text);
    announce(ok ? '段落已复制' : '复制失败，请检查浏览器权限');
  };

  // 添加笔记
  const handleAddNote = (paragraphIndex: number) => {
    setSelectedParagraph(paragraphIndex);
    setEditingNote(null);
    setNoteContent('');
  };

  // 编辑笔记
  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setSelectedParagraph(note.paragraphIndex);
    setNoteContent(note.content);
    if (note.highlightColor) {
      setSelectedColor(note.highlightColor);
    }
    if (note.highlightComment) {
      setHighlightComment(note.highlightComment);
    }
  };

  // 保存笔记
  const handleSaveNote = () => {
    if (!noteContent.trim() || selectedParagraph === null) return;

    if (editingNote) {
      updateNote(editingNote.id, noteContent.trim(), selectedColor, highlightComment);
    } else {
      addNote({
        articleId: article.id,
        paragraphIndex: selectedParagraph,
        content: noteContent.trim(),
      });
    }

    setNotes(getNotesByArticle(article.id));
    setEditingNote(null);
    setNoteContent('');
    setSelectedParagraph(null);
    setHighlightComment('');
  };

  // 删除笔记
  const handleDeleteNote = (noteId: string) => {
    deleteNote(noteId);
    setNotes(getNotesByArticle(article.id));
  };

  // 关闭笔记面板
  const closeNotePanel = () => {
    setEditingNote(null);
    setNoteContent('');
    setSelectedParagraph(null);
    setHighlightComment('');
  };

  // 获取高亮相关的笔记
  const highlightNotes = notes.filter(n => n.isHighlight);
  const normalNotes = notes.filter(n => !n.isHighlight);

  // Keep English voices at the top of the picker and de-duplicate by URI.
  const { englishVoices, otherVoices } = useMemo(() => {
    const seen = new Set<string>();
    const english: SpeechSynthesisVoice[] = [];
    const others: SpeechSynthesisVoice[] = [];
    for (const voice of tts.voices) {
      if (seen.has(voice.voiceURI)) continue;
      seen.add(voice.voiceURI);
      if (voice.lang?.toLowerCase().startsWith('en')) english.push(voice);
      else others.push(voice);
    }
    return { englishVoices: english, otherVoices: others };
  }, [tts.voices]);

  return (
    <div className={`rounded-control shadow-e1 border overflow-hidden ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
    }`}>
      {/* 精简工具栏：字体 / 主题 / A- A+ 已移入阅读设置面板 */}
      <div className={`border-b px-3 sm:px-4 py-2 flex items-center justify-between gap-1 ${
        darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-100'
      }`}>
        <div className="flex items-center gap-1">
          <Button variant="ghost"
            onClick={() => tts.toggle()}
            className={`flex h-11 w-11 items-center justify-center rounded-lg transition-colors active:scale-95 touch-manipulation ${
              isSpeaking
                ? 'bg-red-100 text-red-600'
                : darkMode
                  ? 'bg-indigo-900 text-indigo-300 hover:bg-indigo-800'
                  : 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200'
            }`}
            title={isSpeaking ? '暂停朗读 (空格)' : '朗读全文 (空格)'}
            aria-label={isSpeaking ? '暂停朗读' : '朗读全文'}
            aria-pressed={isSpeaking}
          >
            <Volume2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost"
            onClick={() => setShowTranslation((prev) => !prev)}
            className={`flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
              darkMode ? 'bg-gray-600 text-text-muted hover:bg-gray-500' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title={showTranslation ? '隐藏翻译 (T)' : '显示翻译 (T)'}
            aria-label={showTranslation ? '隐藏翻译' : '显示翻译'}
            aria-pressed={showTranslation}
          >
            {showTranslation ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
          <Button variant="ghost"
            onClick={() => setSentenceMode((prev) => !prev)}
            className={`flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
              sentenceMode ? 'bg-indigo-100 text-indigo-600' : darkMode ? 'bg-gray-600 text-text-muted' : 'bg-gray-100 text-gray-600'
            }`}
            title={sentenceMode ? '关闭句子翻译' : '开启句子翻译'}
            aria-label={sentenceMode ? '关闭句子翻译' : '开启句子翻译'}
            aria-pressed={sentenceMode}
          >
            <Languages className="h-4 w-4" />
          </Button>
          <Button variant="ghost"
            onClick={() => setAlignedBilingual((prev) => !prev)}
            className={`hidden h-10 w-10 items-center justify-center rounded-lg transition-colors sm:flex ${
              alignedBilingual ? 'bg-indigo-100 text-indigo-600' : darkMode ? 'bg-gray-600 text-text-muted' : 'bg-gray-100 text-gray-600'
            }`}
            title="逐句对齐双语"
            aria-label="逐句对齐双语"
            aria-pressed={alignedBilingual}
          >
            <Sparkles className="h-4 w-4" />
          </Button>
          <Button variant="ghost"
            onClick={toggleFocusMode}
            className={`flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
              isFocusMode ? 'bg-indigo-600 text-white dark:text-white' : darkMode ? 'bg-gray-600 text-text-muted' : 'bg-gray-100 text-gray-600'
            }`}
            title="专注模式 (F)"
            aria-label="专注模式"
            aria-pressed={isFocusMode}
          >
            <Focus className="h-4 w-4" />
          </Button>
          <Button variant="ghost"
            onClick={() => setShowNotesPanel((prev) => !prev)}
            className={`relative flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
              darkMode ? 'bg-gray-600 text-text-muted hover:bg-gray-500' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title={`笔记 (${notes.length})`}
            aria-label={`笔记 (${notes.length})`}
          >
            <StickyNote className="h-4 w-4" />
            {notes.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-2xs text-white">
                {notes.length}
              </span>
            )}
          </Button>
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost"
            onClick={() => setShowTtsPanel((prev) => !prev)}
            className={`flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
              showTtsPanel ? 'bg-indigo-100 text-indigo-600' : darkMode ? 'bg-gray-600 text-text-muted' : 'bg-gray-100 text-gray-600'
            }`}
            title="朗读设置"
            aria-label="朗读设置"
          >
            <Timer className="h-4 w-4" />
          </Button>
          <Button variant="ghost"
            onClick={() => setShowShortcuts(true)}
            className={`hidden h-10 w-10 items-center justify-center rounded-lg transition-colors sm:flex ${
              darkMode ? 'bg-gray-600 text-text-muted' : 'bg-gray-100 text-gray-600'
            }`}
            title="快捷键 (?)"
            aria-label="快捷键"
          >
            <Keyboard className="h-4 w-4" />
          </Button>
          <Button variant="ghost"
            onClick={() => setShowSettings((prev) => !prev)}
            className={`flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
              showSettings ? 'bg-indigo-100 text-indigo-600' : darkMode ? 'bg-gray-600 text-text-muted' : 'bg-gray-100 text-gray-600'
            }`}
            title="阅读设置"
            aria-label="阅读设置"
          >
            <Settings2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost"
            onClick={handleFinish}
            className={`flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
              finished ? 'bg-green-100 text-green-600' : darkMode ? 'bg-gray-600 text-text-muted' : 'bg-gray-100 text-gray-600'
            }`}
            title={finished ? '已读完' : '标记为读完'}
            aria-label={finished ? '已读完' : '标记为读完'}
            aria-pressed={finished}
          >
            <CheckCircle2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* 朗读设置面板 */}
      {showTtsPanel && (
        <div className={`border-b px-4 py-3 space-y-3 text-sm ${darkMode ? 'border-gray-600 bg-gray-700/60' : 'border-gray-100 bg-gray-50'}`}>
          {tts.error && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600 dark:bg-red-900/30 dark:text-red-300">
              {tts.error}
              <Button variant="ghost" onClick={tts.clearError} className="ml-2 underline" aria-label="关闭错误提示">关闭</Button>
            </p>
          )}
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={tts.skipBackward} className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-600" aria-label="上一句"><SkipBack className="h-4 w-4" /></Button>
            <Button variant="ghost" onClick={tts.toggle} className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500 text-white dark:text-white" aria-label={isSpeaking ? '暂停' : '播放'}>{isSpeaking ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</Button>
            <Button variant="ghost" onClick={tts.skipForward} className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-600" aria-label="下一句"><SkipForward className="h-4 w-4" /></Button>
            <span className="text-xs text-text-muted">第 {tts.state.currentSentenceIndex + 1} / {tts.sentences.length} 句</span>
          </div>
          <ShadowingRecorder
            referenceText={tts.sentences[tts.state.currentSentenceIndex]?.text ?? article.contentEn.slice(0, 200)}
            darkMode={darkMode}
          />
          <label className="flex items-center gap-2 text-xs">
            <span className="w-16 shrink-0">语速</span>
            <div className="flex-1"><Slider value={[tts.settings.speed]} min={0.5} max={2} step={0.1} onValueChange={([value]) => tts.setSpeed(value)} /></div>
            <span className="w-10 text-right tabular-nums">{tts.settings.speed.toFixed(1)}x</span>
          </label>
          <label className="flex items-center gap-2 text-xs">
            <span className="w-16 shrink-0">语音</span>
            <select
              value={tts.settings.voiceURI}
              onChange={(event) => tts.setVoice(event.target.value)}
              className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-2 py-1 text-xs dark:border-gray-600 dark:bg-gray-700"
              aria-label="选择朗读语音"
            >
              <option value="">系统默认</option>
              {englishVoices.length > 0 && (
                <optgroup label="英语">
                  {englishVoices.map((voice) => (
                    <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name} ({voice.lang})</option>
                  ))}
                </optgroup>
              )}
              {otherVoices.length > 0 && (
                <optgroup label="其他语言">
                  {otherVoices.map((voice) => (
                    <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name} ({voice.lang})</option>
                  ))}
                </optgroup>
              )}
            </select>
            <Button
              variant="ghost"
              onClick={() => tts.previewVoice(tts.settings.voiceURI)}
              className="shrink-0 rounded px-2 py-1 text-xs text-indigo-500 hover:bg-indigo-50 dark:hover:bg-gray-700"
              aria-label="试听当前语音"
            >
              试听
            </Button>
          </label>
          <label className="flex items-center gap-2 text-xs">
            <span className="w-16 shrink-0">音调</span>
            <div className="flex-1"><Slider value={[tts.settings.pitch]} min={0.5} max={1.5} step={0.1} onValueChange={([value]) => tts.setPitch(value)} /></div>
            <span className="w-10 text-right tabular-nums">{tts.settings.pitch.toFixed(1)}</span>
          </label>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <label className="flex items-center gap-1">睡眠定时
              <select value={tts.sleepMinutes} onChange={(e) => tts.setSleepTimer(Number(e.target.value))} className="rounded border border-gray-200 bg-white px-1 py-0.5 dark:border-gray-600 dark:bg-gray-700" aria-label="睡眠定时">
                {SLEEP_TIMER_OPTIONS.map((minutes) => (
                  <option key={minutes} value={minutes}>{minutes === 0 ? '关闭' : `${minutes} 分钟`}</option>
                ))}
              </select>
            </label>
            {tts.sleepRemainingSeconds > 0 && <span className="text-indigo-500">剩余 {Math.ceil(tts.sleepRemainingSeconds / 60)} 分钟</span>}
            <Button variant="primary"
              onClick={() => tts.setSentenceLoop(tts.state.currentSentenceIndex, 3)}
              className={`flex items-center gap-1 rounded px-2 py-1 ${tts.loopSentenceIndex !== null ? 'bg-indigo-500 text-white' : 'bg-gray-200 dark:bg-gray-600'}`}
              aria-label="循环当前句三次"
              aria-pressed={tts.loopSentenceIndex !== null}
            >
              <Repeat2 className="h-3.5 w-3.5" /> 循环当前句 ×3
            </Button>
            <Button variant="primary"
              onClick={() => {
                if (tts.rangeStart !== null && tts.rangeEnd !== null) {
                  tts.setRange(null, null);
                } else {
                  tts.setRange(tts.state.currentSentenceIndex, Math.min(tts.sentences.length - 1, tts.state.currentSentenceIndex + 2));
                }
              }}
              className={`rounded px-2 py-1 ${tts.rangeStart !== null ? 'bg-indigo-500 text-white' : 'bg-gray-200 dark:bg-gray-600'}`}
              aria-label={tts.rangeStart !== null ? '取消 A-B 范围重复' : '设置 A-B 范围重复'}
              aria-pressed={tts.rangeStart !== null}
            >
              {tts.rangeStart !== null ? '取消 A-B 重复' : 'A-B 范围重复'}
            </Button>
            {tts.rangeStart !== null && tts.rangeEnd !== null && (
              <span className="text-text-muted">第 {tts.rangeStart + 1}–{tts.rangeEnd + 1} 句</span>
            )}
          </div>
        </div>
      )}

      {/* 阅读设置面板（字号滑块 / 字体 / 主题 / 预设 / 重置） */}
      {showSettings && (
        <div className={`border-b px-4 py-3 space-y-3 text-sm ${darkMode ? 'border-gray-600 bg-gray-700/60' : 'border-gray-100 bg-gray-50'}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-text-muted">预设</span>
            {(['study', 'skimming', 'immersion'] as const).map((value) => (
              <Button variant="ghost"
                key={value}
                onClick={() => applyPreset(value)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  preset === value ? 'bg-indigo-600 text-white' : darkMode ? 'bg-gray-600 text-gray-200' : 'bg-gray-200 text-gray-700'
                }`}
                aria-label={`应用${PRESET_LABELS[value]}预设`}
              >
                {PRESET_LABELS[value]}
              </Button>
            ))}
            <span className="ml-auto rounded bg-gray-200 px-2 py-0.5 text-2xs dark:bg-gray-600">{PRESET_LABELS[preset]}</span>
          </div>
          <label className="flex items-center gap-2 text-xs">
            <span className="w-16 shrink-0">字号</span>
            <div className="flex-1"><Slider value={[fontSize]} min={14} max={32} step={1} onValueChange={([value]) => updateTypography({ fontSize: value })} /></div>
            <span className="w-10 text-right tabular-nums">{fontSize}px</span>
          </label>
          <label className="flex items-center gap-2 text-xs">
            <span className="w-16 shrink-0">字体</span>
            <select
              value={fontFamily}
              onChange={(event) => updateTypography({ fontFamily: event.target.value })}
              className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-2 py-1 text-xs dark:border-gray-600 dark:bg-gray-700"
              aria-label="选择正文字体"
            >
              {FONT_OPTIONS.map((option) => <option key={option.id} value={option.id}>{option.name}</option>)}
            </select>
          </label>
          <div className="flex items-center gap-2 text-xs">
            <span className="w-16 shrink-0">背景</span>
            <div className="flex flex-wrap gap-1.5">
              {backgroundThemes.map((theme) => (
                <Button variant="ghost"
                  key={theme.id}
                  onClick={() => updateTypography({ theme: theme.id })}
                  className={`h-8 w-8 rounded-lg border-2 transition-all ${theme.bgClass} ${
                    backgroundTheme === theme.id ? 'border-indigo-500 scale-105' : 'border-transparent hover:border-gray-300'
                  }`}
                  title={theme.name}
                  aria-label={`背景主题：${theme.name}`}
                 />
              ))}
            </div>
          </div>
          <label className="flex items-center gap-2 text-xs">
            <span className="w-16 shrink-0">行高</span>
            <div className="flex-1"><Slider value={[lineHeight]} min={1.4} max={2.2} step={0.1} onValueChange={([value]) => updateTypography({ lineHeight: value })} /></div>
            <span className="w-10 text-right tabular-nums">{lineHeight.toFixed(1)}</span>
          </label>
          <label className="flex items-center gap-2 text-xs">
            <span className="w-16 shrink-0">字间距</span>
            <div className="flex-1"><Slider value={[letterSpacing]} min={0} max={0.08} step={0.01} onValueChange={([value]) => updateTypography({ letterSpacing: value })} /></div>
            <span className="w-10 text-right tabular-nums">{letterSpacing.toFixed(2)}</span>
          </label>
          <label className="flex items-center gap-2 text-xs">
            <span className="w-16 shrink-0">宽度</span>
            <div className="flex-1"><Slider value={[contentWidth]} min={640} max={900} step={20} onValueChange={([value]) => updateTypography({ contentWidth: value })} /></div>
            <span className="w-10 text-right tabular-nums">{contentWidth}</span>
          </label>
          <label className="flex items-center gap-2 text-xs">
            <span className="w-16 shrink-0">网页字体</span>
            <input
              type="url"
              value={webfontUrl}
              onChange={(event) => updateWebfont(event.target.value)}
              placeholder="https://.../font.woff2"
              className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-2 py-1 text-xs dark:border-gray-600 dark:bg-gray-700"
              aria-label="自定义网页字体地址"
            />
          </label>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="flex items-center gap-1">
              <input type="checkbox" checked={articleOverride} onChange={toggleArticleOverride} aria-label="仅应用到当前文章" />
              仅应用到当前文章
            </label>
            <Button variant="ghost" onClick={resetToDefaults} className="flex items-center gap-1 rounded px-2 py-1 text-text-muted hover:bg-gray-200 dark:hover:bg-gray-600" aria-label="恢复默认设置">
              <RotateCcw className="h-3.5 w-3.5" /> 恢复默认
            </Button>
          </div>
        </div>
      )}

      {/* 高亮菜单 */}
      {showHighlightMenu && selectedText && (
        <div
          className="fixed z-50 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600 p-2"
          style={{
            left: highlightMenuPosition.x,
            top: highlightMenuPosition.y,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <div className="flex items-center gap-1 mb-2">
            <Highlighter className="w-4 h-4 text-text-muted" />
            <span className="text-xs text-text-muted">选择颜色:</span>
          </div>
          <div className="mb-2">
            <HighlightColorPicker value={selectedColor} onChange={setSelectedColor} />
          </div>
          <textarea
            value={highlightComment}
            onChange={(e) => setHighlightComment(e.target.value)}
            placeholder="添加批示 (可选，支持多行)"
            className="w-full px-2 py-1 text-sm border rounded mb-2 resize-y"
            rows={2}
            maxLength={500}
            aria-label="高亮批示"
          />
          <Button variant="primary"
            onClick={handleAddHighlight}
            className="w-full py-1 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700"
          >
            添加高亮
          </Button>
        </div>
      )}

      {/* 文章内容 */}
      <div className={`p-4 sm:p-6 ${currentBgTheme.bgClass} ${currentBgTheme.textClass} transition-colors duration-300`} ref={contentRef}>
        <div
          className="mx-auto"
          style={{
            maxWidth: `${contentWidth}px`,
            lineHeight,
            letterSpacing: `${letterSpacing}em`,
          }}
        >
        {/* 标题 */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className={`text-xl sm:text-2xl font-bold mb-2 ${backgroundTheme === 'dark' ? 'text-white' : currentBgTheme.textClass}`}>
            {article.title}
          </h1>
          <p className={`text-base sm:text-lg ${backgroundTheme === 'dark' ? 'text-text-muted' : 'text-text-muted'}`}>
            {article.titleZh}
          </p>
          <p className={`text-xs sm:text-sm mt-2 ${backgroundTheme === 'dark' ? 'text-text-muted' : 'text-text-muted'}`}>
            作者：{article.author}
          </p>
        </div>

        {/* 英文原文 */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <span className={`px-3 py-1 text-xs font-medium rounded-full ${
              darkMode ? 'bg-indigo-900 text-indigo-300' : 'bg-indigo-100 text-indigo-700'
            }`}>
              英文原文
            </span>
            <Button variant="ghost"
              onClick={() => handleAddNote(0)}
              className={`p-1.5 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-gray-700 text-text-muted' : 'hover:bg-gray-100 text-text-muted'
              }`}
              title="添加笔记"
              aria-label="添加笔记"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className={currentFontClass} style={bodyFontStyle}>
            {paragraphs.map((paragraph, index) => {
              const isActive = currentParagraph === index;
              return (
                <div
                  key={index}
                  id={`article-paragraph-${index}`}
                  data-paragraph-index={index}
                  className={`group relative rounded-lg px-2 py-1 transition-opacity ${
                    isFocusMode && !isActive ? 'opacity-30 hover:opacity-70' : 'opacity-100'
                  } ${prefersReducedMotion ? '' : 'duration-200'}`}
                  onMouseEnter={() => {
                    if (isFocusMode) {
                      setActiveParagraph(index);
                      onActiveParagraphChange?.(index);
                    }
                  }}
                  onClick={(event) => handleParagraphClick(event, index)}
                >
                  {renderHighlightedContent(paragraph, index)}
                  <div className="absolute -right-1 top-0 hidden items-center gap-0.5 group-hover:flex group-focus-within:flex">
                    <Button variant="ghost"
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        void copyParagraph(paragraph);
                      }}
                      className="rounded p-1 text-text-muted hover:bg-gray-200 hover:text-indigo-500 dark:hover:bg-gray-600"
                      title="复制段落"
                      aria-label={`复制第 ${index + 1} 段`}
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost"
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        window.location.hash = `article-paragraph-${index}`;
                        void copyText(`${window.location.origin}${window.location.pathname}#article-paragraph-${index}`).then((ok) =>
                          announce(ok ? '段落链接已复制' : '复制链接失败')
                        );
                      }}
                      className="rounded p-1 text-text-muted hover:bg-gray-200 hover:text-indigo-500 dark:hover:bg-gray-600"
                      title="复制段落链接"
                      aria-label={`复制第 ${index + 1} 段链接`}
                    >
                      <Link2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 中文译文 */}
        {showTranslation && (
          <div className={`border-t pt-6 sm:pt-8 animate-fadeIn ${
            darkMode ? 'border-gray-700' : 'border-gray-100'
          }`}>
            <div className="flex items-center mb-3 sm:mb-4">
              <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                darkMode ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-700'
              }`}>
                中文译文
              </span>
            </div>
            {alignedBilingual ? (
              <div className="space-y-3">
                <p className="text-xs text-text-muted">以下译文按句子长度比例与原文对齐：</p>
                {alignedSentences.map((pair, index) => (
                  <div key={index} className={`rounded-lg p-2 ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
                    <p className={currentFontClass} style={{ ...bodyFontStyle, fontSize: `${Math.max(14, fontSize - 2)}px` }}>
                      {pair.en}
                    </p>
                    <p className={`mt-1 text-sm ${darkMode ? 'text-indigo-300' : 'text-indigo-700'}`}>
                      {pair.zh || '暂无对应译文'}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-2">
                      <Button variant="ghost"
                        onClick={() => tts.speakText(pair.en)}
                        className="text-2xs text-text-muted hover:text-indigo-500"
                        aria-label={`朗读第 ${index + 1} 句原文`}
                      >
                        朗读
                      </Button>
                      <Button variant="ghost"
                        onClick={() => void copyText(`${pair.en}\n${pair.zh ?? ''}`)}
                        className="text-2xs text-text-muted hover:text-indigo-500"
                        aria-label={`复制第 ${index + 1} 句翻译`}
                      >
                        复制
                      </Button>
                      <Button variant="ghost"
                        onClick={() => {
                          addNote({
                            articleId: article.id,
                            paragraphIndex: paragraphIndexForSentence(index),
                            content: `${pair.en}\n${pair.zh ?? ''}`,
                            startOffset: pair.en
                              ? paragraphOffsets[paragraphIndexForSentence(index)] ?? undefined
                              : undefined,
                          });
                          setNotes(getNotesByArticle(article.id));
                          announce('译文已保存为笔记');
                        }}
                        className="text-2xs text-text-muted hover:text-indigo-500"
                        aria-label={`保存第 ${index + 1} 句翻译为笔记`}
                      >
                        存为笔记
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className={`font-serif ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
                {renderInteractiveText(article.contentZh, false, 0)}
              </div>
            )}
          </div>
        )}
        </div>
      </div>

      {/* 提示信息 */}
      <div className={`px-4 sm:px-6 py-3 sm:py-4 border-t ${
        darkMode ? 'bg-gray-700 border-gray-600' : 'bg-amber-50 border-amber-100'
      }`}>
        <p className={`text-xs text-center ${
          darkMode ? 'text-text-muted' : 'text-amber-700'
        }`}>
          💡 选中文本可添加高亮和批示 | 点击单词查看释义和音标
        </p>
      </div>

      {/* 笔记面板 */}
      {showNotesPanel && (
        <div className={`border-t p-4 ${
          darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              我的笔记
            </h3>
            <Button variant="ghost"
              onClick={() => setShowNotesPanel(false)}
              className={`p-1 rounded-lg ${darkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-200'}`}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* 高亮笔记列表 */}
          {highlightNotes.length > 0 && (
            <div className="mb-4">
              <div className="flex items-center gap-1 mb-2">
                <Highlighter className="w-4 h-4 text-amber-500" />
                <span className={`text-sm font-medium ${darkMode ? 'text-text-muted' : 'text-gray-700'}`}>
                  高亮笔记 ({highlightNotes.length})
                </span>
              </div>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {highlightNotes.map((note) => (
                  <div
                    key={note.id}
                    className={`p-3 rounded-lg cursor-pointer ${
                      darkMode ? 'bg-gray-600 hover:bg-gray-500' : 'bg-white border border-gray-200 hover:border-amber-300'
                    }`}
                    onClick={() => handleEditNote(note)}
                  >
                    <div className="flex items-start gap-2">
                      <div
                        className="w-4 h-4 rounded flex-shrink-0 mt-0.5"
                        style={getHighlightStyle(note.highlightColor)}
                      />
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs truncate ${
                          darkMode ? 'text-text-muted' : 'text-text-muted'
                        }`}>
                          "{note.highlightText}"
                        </p>
                        {note.highlightComment && (
                          <p className={`text-sm mt-1 ${darkMode ? 'text-text-muted' : 'text-gray-700'}`}>
                            <MessageSquare className="w-3 h-3 inline mr-1" />
                            {note.highlightComment}
                          </p>
                        )}
                      </div>
                      <Button variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteNote(note.id);
                        }}
                        className={`p-1 rounded ${darkMode ? 'hover:bg-gray-500' : 'hover:bg-gray-100'}`}
                      >
                        <Trash2 className="w-3.5 h-3.5 text-red-500" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 普通笔记列表 */}
          {normalNotes.length > 0 && (
            <div className="mb-4">
              <div className="flex items-center gap-1 mb-2">
                <StickyNote className="w-4 h-4 text-indigo-500" />
                <span className={`text-sm font-medium ${darkMode ? 'text-text-muted' : 'text-gray-700'}`}>
                  普通笔记 ({normalNotes.length})
                </span>
              </div>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {normalNotes.map((note) => (
                  <div
                    key={note.id}
                    className={`p-3 rounded-lg ${
                      darkMode ? 'bg-gray-600' : 'bg-white border border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <p className={`text-sm flex-1 ${darkMode ? 'text-text-muted' : 'text-gray-700'}`}>
                        {note.content}
                      </p>
                      <div className="flex items-center space-x-1 ml-2">
                        <Button variant="ghost"
                          onClick={() => handleEditNote(note)}
                          className={`p-1 rounded ${darkMode ? 'hover:bg-gray-500' : 'hover:bg-gray-100'}`}
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </Button>
                        <Button variant="ghost"
                          onClick={() => handleDeleteNote(note.id)}
                          className={`p-1 rounded text-red-500 ${darkMode ? 'hover:bg-gray-500' : 'hover:bg-gray-100'}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                    <p className={`text-xs mt-2 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                      {new Date(note.updatedAt).toLocaleDateString('zh-CN')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {notes.length === 0 && (
            <p className={`text-sm text-center py-4 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              暂无笔记，选中文本可添加高亮，或点击上方按钮添加笔记
            </p>
          )}

          {/* 添加/编辑笔记表单 */}
          {(selectedParagraph !== null || editingNote) && (
            <div className={`mt-4 p-3 rounded-lg ${
              darkMode ? 'bg-gray-600' : 'bg-white border border-gray-200'
            }`}>
              {editingNote?.isHighlight && (
                <div className="mb-3">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-sm text-text-muted">高亮颜色:</span>
                    <HighlightColorPicker value={selectedColor} onChange={setSelectedColor} size="sm" />
                  </div>
                  <div className="flex items-start gap-2">
                    <MessageSquare className="w-4 h-4 text-text-muted mt-1" />
                    <textarea
                      value={highlightComment}
                      onChange={(e) => setHighlightComment(e.target.value)}
                      placeholder="添加批示..."
                      rows={2}
                      aria-label="高亮批示"
                      className={`flex-1 px-2 py-1 text-sm rounded resize-y ${
                        darkMode ? 'bg-gray-700 text-white border-gray-500' : 'bg-gray-50 text-gray-800 border-gray-200'
                      } border`}
                    />
                  </div>
                </div>
              )}
              <textarea
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder={editingNote?.isHighlight ? "笔记内容..." : "输入笔记内容..."}
                className={`w-full p-2 rounded-lg text-sm resize-none ${
                  darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-800 border-gray-200'
                } border`}
                rows={3}
              />
              <div className="flex justify-end space-x-2 mt-2">
                <Button variant="ghost"
                  onClick={closeNotePanel}
                  className={`px-3 py-1.5 text-sm rounded-lg ${
                    darkMode ? 'hover:bg-gray-500 text-text-muted' : 'hover:bg-gray-100 text-gray-600'
                  }`}
                >
                  取消
                </Button>
                <Button variant="primary"
                  onClick={handleSaveNote}
                  disabled={!noteContent.trim()}
                  className={`px-3 py-1.5 text-sm rounded-lg ${
                    noteContent.trim()
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'bg-gray-300 text-text-muted cursor-not-allowed'
                  }`}
                >
                  保存
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 词汇注释悬浮卡片（含发音、词性/CEFR、收藏与 FSRS 复习） */}
      {vocabCard.show && vocabCard.vocab && (
        <VocabularyPopover
          word={vocabCard.word}
          vocab={vocabCard.vocab}
          articleTitle={article.title}
          position={vocabCard.position}
          darkMode={darkMode}
          onClose={() => setVocabCard((prev) => ({ ...prev, show: false }))}
          onOpenDictionary={(word) => onWordClick(word, findSentenceForWord(article.contentEn, word))}
          onMessage={announce}
        />
      )}

      {/* 句子翻译悬浮卡片 */}
      {sentenceCard.show && (
        <div
          ref={sentenceCardRef}
          className="fixed z-50 max-w-sm bg-white rounded-control shadow-xl border border-gray-200 p-3 dark:bg-gray-800 dark:border-gray-600"
          style={{
            left: sentenceCard.position.x,
            top: sentenceCard.position.y,
            transform: 'translateX(-50%)',
          }}
        >
          <div className="flex items-start justify-between gap-2">
            <span className="text-2xs font-medium uppercase tracking-wider text-indigo-500">
              句子翻译
            </span>
            <Button variant="ghost"
              onClick={() => setSentenceCard(prev => ({ ...prev, show: false }))}
              className="p-0.5 rounded-full text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="关闭句子翻译"
            >
              <X className="w-3.5 h-3.5" />
            </Button>
          </div>
          <p className={`mt-1 text-sm ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
            {sentenceCard.en}
          </p>
          <p className="mt-1.5 border-t border-gray-100 pt-1.5 text-sm text-indigo-700 dark:border-gray-700 dark:text-indigo-300">
            {sentenceCard.zh || '暂无对应译文'}
          </p>
          {sentenceCard.zh && (
            <div className="mt-2 flex flex-wrap gap-2">
              <Button variant="ghost"
                onClick={() => tts.speakText(sentenceCard.en)}
                className="rounded p-1 text-text-muted hover:text-indigo-500"
                aria-label="朗读句子"
              >
                <Volume2 className="h-3.5 w-3.5" /> 朗读
              </Button>
              <Button variant="ghost"
                onClick={() => void copyText(`${sentenceCard.en}\n${sentenceCard.zh ?? ''}`)}
                className="rounded p-1 text-text-muted hover:text-indigo-500"
                aria-label="复制句子翻译"
              >
                <Copy className="h-3.5 w-3.5" /> 复制
              </Button>
              <Button variant="ghost"
                onClick={() => {
                  addNote({
                    articleId: article.id,
                    paragraphIndex: sentenceCard.paragraphIndex,
                    content: `${sentenceCard.en}\n${sentenceCard.zh ?? ''}`,
                    startOffset: paragraphOffsets[sentenceCard.paragraphIndex] ?? undefined,
                  });
                  setNotes(getNotesByArticle(article.id));
                  announce('句子翻译已保存为笔记');
                }}
                className="rounded p-1 text-text-muted hover:text-indigo-500"
                aria-label="保存句子翻译为笔记"
              >
                <StickyNote className="h-3.5 w-3.5" /> 存为笔记
              </Button>
            </div>
          )}
        </div>
      )}

      <ReaderShortcutsSheet open={showShortcuts} onClose={() => setShowShortcuts(false)} darkMode={darkMode} />

      <ReaderProgressRail
        progress={progress}
        totalParagraphs={paragraphs.length}
        currentParagraph={currentParagraph}
        visitedParagraphs={visited}
        onJump={jumpToParagraph}
        darkMode={darkMode}
        finished={finished}
      />
    </div>
  );
};

export default React.memo(Reader);
