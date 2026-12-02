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
import { useReaderTTS } from '../hooks/useReaderTTS';
import { announce } from '../services/a11y/screenReader';
import Slider from './ui/Slider';
import VocabularyPopover from './reader/VocabularyPopover';
import ReaderShortcutsSheet from './reader/ReaderShortcutsSheet';
import ReaderProgressRail from './reader/ReaderProgressRail';
import ShadowingRecorder from './reader/ShadowingRecorder';
import HighlightColorPicker from './reader/HighlightColorPicker';
import {
  splitParagraphs, splitSentences, alignSentences, getClickTextOffset,
  getParagraphOffsets, findSentenceForWord, mergeHighlightRanges,
} from './reader/readerText';
import {

  DEFAULT_TYPOGRAPHY, FONT_OPTIONS, PRESETS, PRESET_LABELS,
  loadTypography, saveTypography, loadPreset, savePreset,
  loadArticleTypography, saveArticleTypography, clearArticleTypography,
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

interface ReaderProps {
  article: Article;
  onWordClick: (word: string, sentence: string) => void;
  fontSize?: number;
  fontFamily?: string;
  backgroundTheme?: string;
  lineHeight?: number;
  letterSpacing?: number;
  contentWidth?: number;
  onBackgroundThemeChange?: (theme: string) => void;
  onFontSizeChange?: (size: number) => void;
  onFontFamilyChange?: (family: string) => void;
  onLineHeightChange?: (value: number) => void;
  onLetterSpacingChange?: (value: number) => void;
  onContentWidthChange?: (value: number) => void;
  focusMode?: boolean;
  onFocusModeChange?: (value: boolean) => void;
  activeParagraph?: number;
  onActiveParagraphChange?: (index: number) => void;
  onProgressChange?: (progress: number) => void;
  onFinish?: () => void;
}

const Reader: React.FC<ReaderProps> = ({
  article,
  onWordClick,
  fontSize: fontSizeProp,
  fontFamily: fontFamilyProp,
  backgroundTheme: backgroundThemeProp,
  lineHeight: lineHeightProp,
  letterSpacing: letterSpacingProp,
  contentWidth: contentWidthProp,
  onBackgroundThemeChange,
  onFontSizeChange,
  onFontFamilyChange,
  onLineHeightChange,
  onLetterSpacingChange,
  onContentWidthChange,
  focusMode: focusModeProp,
  onFocusModeChange,
  activeParagraph: activeParagraphProp,
  onActiveParagraphChange,
  onProgressChange,
  onFinish,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { darkMode } = useApp();
  const [showTranslation, setShowTranslation] = useState(true);
  const [fontSize, setFontSize] = useState(fontSizeProp ?? loadTypography().fontSize);
  const [fontFamily, setFontFamily] = useState(fontFamilyProp ?? 'serif');
  const [backgroundTheme, setBackgroundTheme] = useState(backgroundThemeProp ?? 'default');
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
    if (!isSpeaking || tts.state.currentWordIndex < 0) return;
    const sentence = tts.sentences[tts.state.currentSentenceIndex];
    if (sentence) announce(`正在朗读：${sentence.text}`, { timeout: 1200 });
  }, [isSpeaking, tts.state.currentSentenceIndex, tts.state.currentWordIndex, tts.sentences]);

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
    position: { x: number; y: number };
  }>({ show: false, en: '', position: { x: 0, y: 0 } });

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
  const [highlightTarget, setHighlightTarget] = useState<{ paragraphIndex: number; type: HighlightType } | null>(null);

  const contentRef = useRef<HTMLDivElement>(null);
  const vocabCardRef = useRef<HTMLDivElement>(null);
  const sentenceCardRef = useRef<HTMLDivElement>(null);
  const vocabHideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 词汇注释数据：优先使用人工注释，否则从词库自动生成
  const vocabularyData = useMemo(
    () =>
      getVocabularyByArticleId(article.id) ??
      getGeneratedVocabularyAnnotation(article.id, article.contentEn),
    [article.id, article.contentEn]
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

  // 加载笔记
  useEffect(() => {
    setNotes(getNotesByArticle(article.id));
  }, [article.id]);

  // 同步外部传入的字体大小
  useEffect(() => {
    if (fontSizeProp !== undefined) {
      setFontSize(fontSizeProp);
    }
  }, [fontSizeProp]);

  // 同步外部传入的字体
  useEffect(() => {
    if (fontFamilyProp !== undefined) {
      setFontFamily(fontFamilyProp);
    }
  }, [fontFamilyProp]);

  // 同步外部传入的背景主题
  useEffect(() => {
    if (backgroundThemeProp !== undefined) {
      setBackgroundTheme(backgroundThemeProp);
    }
  }, [backgroundThemeProp]);

  // 同步全局夜间模式到阅读背景主题
  useEffect(() => {
    if (darkMode && backgroundTheme === 'default' && backgroundThemeProp === undefined) {
      setBackgroundTheme('dark');
    }
  }, [darkMode, backgroundTheme, backgroundThemeProp]);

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
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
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
      position: { x: event.clientX, y: event.clientY + 12 },
    });
  };

  // 获取当前背景主题
  const currentBgTheme = backgroundThemes.find(t => t.id === backgroundTheme) || backgroundThemes[0];

  // 获取当前字体样式（包含易读体与自定义网页字体）
  const currentFontClass = FONT_OPTIONS.find((f) => f.id === fontFamily)?.className ?? 'font-serif';
  const fontStack = resolveFontStack(fontFamily, webfontUrl);
  const bodyFontStyle: React.CSSProperties = fontStack ? { fontFamily: fontStack } : {};

  /** True when this character offset is the word currently being spoken. */
  const isKaraokeWordAt = (offset: number): boolean => {
    if (!isSpeaking || tts.state.currentWordIndex < 0) return false;
    const sentence = tts.sentences[tts.state.currentSentenceIndex];
    if (!sentence || offset < sentence.start || offset >= sentence.end) return false;
    const prefix = sentence.text.slice(0, Math.max(0, offset - sentence.start));
    const wordIndex = prefix
      .split(/(\s+)/)
      .filter((token) => token && !/^\s+$/.test(token)).length;
    return wordIndex === tts.state.currentWordIndex;
  };

  // 监听文本选择（仅限文章正文区域）
  useEffect(() => {
    const getParagraphIndexFromNode = (node: Node | null): number => {
      let current: Node | null = node;
      while (current && current !== contentRef.current) {
        if (current instanceof HTMLElement && current.dataset.paragraphIndex !== undefined) {
          return Number(current.dataset.paragraphIndex);
        }
        current = current.parentNode;
      }
      return 0;
    };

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

      // 判断选中的文本类型
      let highlightType: HighlightType = 'sentence';
      if (text.split(/\s+/).length === 1) {
        highlightType = 'word';
      } else if (text.length > 200) {
        highlightType = 'paragraph';
      }

      setSelectedText(text);
      setHighlightTarget({
        paragraphIndex: getParagraphIndexFromNode(selection.anchorNode),
        type: highlightType,
      });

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
  }, []);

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
    });

    setNotes(getNotesByArticle(article.id));
    setShowHighlightMenu(false);
    setSelectedText('');
    setHighlightComment('');
    setShowNotesPanel(true);

    // 清除选择
    window.getSelection()?.removeAllRanges();
  };

  // 将文本分割成单词并渲染
  const renderInteractiveText = (text: string, isEnglish: boolean, paragraphIndex: number) => {
    if (!isEnglish) {
      // 中文文本不设置交互
      return (
        <p className={`mb-6 ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
          {text}
        </p>
      );
    }

    // 英文文本按单词分割
    const words = text.split(/(\s+)/);
    let runningOffset = paragraphOffsets[paragraphIndex] ?? 0;

    return (
      <p className={`mb-6 ${currentFontClass}`} style={{ ...bodyFontStyle, fontSize: `${fontSize}px` }}>
        {words.map((word, index) => {
          // 判断是否是纯单词（排除空格和标点）
          const isWord = /^[a-zA-Z]+$/.test(word);
          const wordOffset = runningOffset;
          runningOffset += word.length;

          if (!isWord) {
            return <span key={index}>{word}</span>;
          }

          const karaokeActive = isKaraokeWordAt(wordOffset);

          return (
            <span
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                // 检查是否是词汇表中的词汇
                if (vocabularyData) {
                  const lowerWord = word.toLowerCase();
                  const matchedVocab = vocabularyData.vocabularies.find(v => 
                    v.word.toLowerCase() === lowerWord || 
                    v.word.toLowerCase().split(' ').includes(lowerWord)
                  );
                  if (matchedVocab) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setVocabCard({
                      show: true,
                      word: word,
                      vocab: matchedVocab,
                      position: { x: rect.left + rect.width / 2, y: rect.bottom + 8 }
                    });
                    return;
                  }
                }
                // 找到该单词所在的完整句子
                const sentences = text.split(/[.!?]+/);
                let sentence = '';
                let currentPos = 0;
                for (const sent of sentences) {
                  const sentWithSpace = sent + '.';
                  if (currentPos + sentWithSpace.length > text.indexOf(word, currentPos)) {
                    sentence = sent.trim();
                    break;
                  }
                  currentPos += sentWithSpace.length;
                }
                onWordClick(word, sentence);
              }}
              onMouseEnter={(e) => {
                // 检查是否是词汇表中的词汇
                if (vocabularyData) {
                  const lowerWord = word.toLowerCase();
                  const matchedVocab = vocabularyData.vocabularies.find(v => 
                    v.word.toLowerCase() === lowerWord || 
                    v.word.toLowerCase().split(' ').includes(lowerWord)
                  );
                  if (matchedVocab) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setVocabCard({
                      show: true,
                      word: word,
                      vocab: matchedVocab,
                      position: { x: rect.left + rect.width / 2, y: rect.bottom + 8 }
                    });
                  }
                }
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
                const lowerWord = word.toLowerCase();
                const matchedVocab = vocabularyData?.vocabularies.find(v =>
                  v.word.toLowerCase() === lowerWord ||
                  v.word.toLowerCase().split(' ').includes(lowerWord)
                );
                if (matchedVocab) {
                  const rect = event.currentTarget.getBoundingClientRect();
                  setVocabCard({
                    show: true,
                    word,
                    vocab: matchedVocab,
                    position: { x: rect.left + rect.width / 2, y: rect.bottom + 8 },
                  });
                }
              }}
              tabIndex={vocabularyData?.vocabularies.some(v =>
                v.word.toLowerCase() === word.toLowerCase() ||
                v.word.toLowerCase().split(' ').includes(word.toLowerCase())
              ) ? 0 : undefined}
              className={`cursor-pointer px-0.5 rounded transition-colors inline active:bg-amber-300 touch-manipulation ${
                karaokeActive
                  ? 'bg-indigo-500 text-white shadow-e1'
                  : vocabularyData?.vocabularies.some(v =>
                      v.word.toLowerCase() === word.toLowerCase() ||
                      v.word.toLowerCase().split(' ').includes(word.toLowerCase())
                    )
                    ? darkMode
                      ? 'bg-indigo-900/50 text-yellow-300 border-b-2 border-indigo-400'
                      : 'bg-indigo-100 text-indigo-700 border-b-2 border-indigo-400 font-semibold'
                    : darkMode
                      ? 'hover:bg-gray-700 hover:text-yellow-300'
                      : 'hover:bg-amber-200 hover:text-indigo-800'
              }`}
              style={{ color: karaokeActive ? undefined : darkMode ? 'var(--border-default)' : undefined }}
            >
              {word}
            </span>
          );
        })}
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
        const start = Math.max(0, text.indexOf(note.highlightText || ''));
        return { id: note.id, start, end: start + (note.highlightText?.length ?? 0), color: note.highlightColor };
      })
    ).filter((range) => range.end > range.start);

    if (ranges.length === 0) return renderInteractiveText(text, true, paragraphIndex);

    const renderWords = (segment: string, segmentStart: number, keyPrefix: string) => {
      let offset = segmentStart;
      return segment.split(/(\s+)/).map((word, i) => {
        const wordOffset = offset;
        offset += word.length;
        if (!/^[a-zA-Z]+$/.test(word)) return <span key={`${keyPrefix}-${i}`}>{word}</span>;
        const karaokeActive = isKaraokeWordAt(wordOffset);
        return (
          <span
            key={`${keyPrefix}-${i}`}
            onClick={(event) => {
              event.stopPropagation();
              onWordClick(word, findSentenceForWord(text, word));
            }}
            className={`cursor-pointer px-0.5 rounded transition-colors inline active:bg-amber-300 ${
              karaokeActive
                ? 'bg-indigo-500 text-white'
                : darkMode
                  ? 'hover:bg-gray-700 hover:text-yellow-300'
                  : 'hover:bg-amber-200 hover:text-indigo-800'
            }`}
          >
            {word}
          </span>
        );
      });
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
    lineHeight: lineHeightProp ?? DEFAULT_TYPOGRAPHY.lineHeight,
    letterSpacing: letterSpacingProp ?? DEFAULT_TYPOGRAPHY.letterSpacing,
    contentWidth: contentWidthProp ?? DEFAULT_TYPOGRAPHY.contentWidth,
    theme: backgroundTheme,
  };

  /** Apply a typography change globally (and to this article when overridden). */
  const updateTypography = (updates: Partial<ReaderTypography>) => {
    const next: ReaderTypography = { ...currentTypography, ...updates };
    if (updates.fontSize !== undefined) {
      setFontSize(updates.fontSize);
      onFontSizeChange?.(updates.fontSize);
    }
    if (updates.fontFamily !== undefined) {
      setFontFamily(updates.fontFamily);
      onFontFamilyChange?.(updates.fontFamily);
    }
    if (updates.theme !== undefined) {
      setBackgroundTheme(updates.theme);
      onBackgroundThemeChange?.(updates.theme);
    }
    if (updates.lineHeight !== undefined) onLineHeightChange?.(updates.lineHeight);
    if (updates.letterSpacing !== undefined) onLetterSpacingChange?.(updates.letterSpacing);
    if (updates.contentWidth !== undefined) onContentWidthChange?.(updates.contentWidth);
    saveTypography(next);
    if (articleOverride) saveArticleTypography(article.id, next);
    setPreset('custom');
    savePreset('custom');
  };

  const applyPreset = (value: Exclude<ReaderPreset, 'custom'>) => {
    const next = PRESETS[value];
    setPreset(value);
    savePreset(value);
    updateTypography(next);
    setPreset(value);
    savePreset(value);
    announce(`已应用${PRESET_LABELS[value]}预设`);
  };

  const resetToDefaults = () => {
    setPreset('custom');
    savePreset('custom');
    clearArticleTypography(article.id);
    setArticleOverride(false);
    updateTypography(DEFAULT_TYPOGRAPHY);
    setBackgroundTheme(darkMode ? 'dark' : 'default');
    onBackgroundThemeChange?.(darkMode ? 'dark' : 'default');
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
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    announce('段落已复制');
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
              isFocusMode ? 'bg-indigo-600 text-white' : darkMode ? 'bg-gray-600 text-text-muted' : 'bg-gray-100 text-gray-600'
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
            <Button variant="ghost" onClick={tts.toggle} className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500 text-white" aria-label={isSpeaking ? '暂停' : '播放'}>{isSpeaking ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</Button>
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
              {tts.voices.map((voice) => (
                <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name} ({voice.lang})</option>
              ))}
            </select>
          </label>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <label className="flex items-center gap-1">睡眠定时
              <select value={tts.sleepMinutes} onChange={(e) => tts.setSleepTimer(Number(e.target.value))} className="rounded border border-gray-200 bg-white px-1 py-0.5 dark:border-gray-600 dark:bg-gray-700" aria-label="睡眠定时">
                <option value={0}>关闭</option><option value={5}>5 分钟</option><option value={15}>15 分钟</option><option value={30}>30 分钟</option>
              </select>
            </label>
            {tts.sleepRemainingSeconds > 0 && <span className="text-indigo-500">剩余 {Math.ceil(tts.sleepRemainingSeconds / 60)} 分钟</span>}
            <Button variant="primary"
              onClick={() => tts.setSentenceLoop(tts.state.currentSentenceIndex, 3)}
              className={`flex items-center gap-1 rounded px-2 py-1 ${tts.loopSentenceIndex !== null ? 'bg-indigo-500 text-white' : 'bg-gray-200 dark:bg-gray-600'}`}
              aria-label="循环当前句三次"
            >
              <Repeat2 className="h-3.5 w-3.5" /> 循环当前句 ×3
            </Button>
            <Button variant="primary"
              onClick={() => { tts.setRange(tts.state.currentSentenceIndex, Math.min(tts.sentences.length - 1, tts.state.currentSentenceIndex + 2)); }}
              className={`rounded px-2 py-1 ${tts.rangeStart !== null ? 'bg-indigo-500 text-white' : 'bg-gray-200 dark:bg-gray-600'}`}
              aria-label="设置 A-B 范围重复"
            >
              A-B 范围重复
            </Button>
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
            <div className="flex-1"><Slider value={[lineHeightProp ?? 1.8]} min={1.4} max={2.2} step={0.1} onValueChange={([value]) => updateTypography({ lineHeight: value })} /></div>
            <span className="w-10 text-right tabular-nums">{(lineHeightProp ?? 1.8).toFixed(1)}</span>
          </label>
          <label className="flex items-center gap-2 text-xs">
            <span className="w-16 shrink-0">字间距</span>
            <div className="flex-1"><Slider value={[letterSpacingProp ?? 0]} min={0} max={0.08} step={0.01} onValueChange={([value]) => updateTypography({ letterSpacing: value })} /></div>
            <span className="w-10 text-right tabular-nums">{(letterSpacingProp ?? 0).toFixed(2)}</span>
          </label>
          <label className="flex items-center gap-2 text-xs">
            <span className="w-16 shrink-0">宽度</span>
            <div className="flex-1"><Slider value={[contentWidthProp ?? 720]} min={640} max={900} step={20} onValueChange={([value]) => updateTypography({ contentWidth: value })} /></div>
            <span className="w-10 text-right tabular-nums">{contentWidthProp ?? 720}</span>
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
          className="fixed z-50 bg-white rounded-lg shadow-lg border border-gray-200 p-2"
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
          <input
            type="text"
            value={highlightComment}
            onChange={(e) => setHighlightComment(e.target.value)}
            placeholder="添加批示 (可选)"
            className="w-full px-2 py-1 text-sm border rounded mb-2"
            maxLength={100}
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
            maxWidth: `${contentWidthProp ?? 720}px`,
            lineHeight: lineHeightProp ?? 1.8,
            letterSpacing: `${letterSpacingProp ?? 0}em`,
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
                        void navigator.clipboard?.writeText(`${window.location.origin}${window.location.pathname}#article-paragraph-${index}`);
                        announce('段落链接已复制');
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
                    <div className="mt-1 flex gap-2">
                      <Button variant="ghost"
                        onClick={() => void navigator.clipboard?.writeText(`${pair.en}\n${pair.zh ?? ''}`)}
                        className="text-2xs text-text-muted hover:text-indigo-500"
                        aria-label={`复制第 ${index + 1} 句翻译`}
                      >
                        复制
                      </Button>
                      <Button variant="ghost"
                        onClick={() => {
                          addNote({
                            articleId: article.id,
                            paragraphIndex: 0,
                            content: `${pair.en}\n${pair.zh ?? ''}`,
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
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-text-muted" />
                    <input
                      type="text"
                      value={highlightComment}
                      onChange={(e) => setHighlightComment(e.target.value)}
                      placeholder="添加批示..."
                      className={`flex-1 px-2 py-1 text-sm rounded ${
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
            <div className="mt-2 flex gap-2">
              <Button variant="ghost"
                onClick={() => void navigator.clipboard?.writeText(`${sentenceCard.en}\n${sentenceCard.zh ?? ''}`)}
                className="rounded p-1 text-text-muted hover:text-indigo-500"
                aria-label="复制句子翻译"
              >
                <Copy className="h-3.5 w-3.5" /> 复制
              </Button>
              <Button variant="ghost"
                onClick={() => {
                  addNote({
                    articleId: article.id,
                    paragraphIndex: 0,
                    content: `${sentenceCard.en}\n${sentenceCard.zh ?? ''}`,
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

export default Reader;
