import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Volume2, Eye, EyeOff, Type, AlignLeft, StickyNote, X, Edit2, Trash2, Plus, Highlighter, MessageSquare, Palette, Languages } from 'lucide-react';
import { Article, VocabularyItem } from '../types';
import { getTTSKaraokeService } from '../services/ttsKaraoke';
import { getNotesByArticle, addNote, updateNote, deleteNote, Note, HighlightColor, HighlightType } from '../utils/storage';
import { getVocabularyByArticleId } from '../data/vocabularyAnnotations';
import { getGeneratedVocabularyAnnotation } from '../services/vocabularyAnnotationService';
import { useApp } from '../context/useApp';

// 可选的英文字体
const fontFamilies = [
  { id: 'serif', name: '衬线体', class: 'font-serif' },
  { id: 'sans', name: '无衬线', class: 'font-sans' },
  { id: 'mono', name: '等宽体', class: 'font-mono' },
];

// 高亮颜色配置
const highlightColors: { color: HighlightColor; name: string; bgClass: string; style: React.CSSProperties }[] = [
  { color: 'yellow', name: '黄色', bgClass: 'bg-yellow-200', style: { backgroundColor: '#fef08a' } },
  { color: 'green', name: '绿色', bgClass: 'bg-green-200', style: { backgroundColor: '#bbf7d0' } },
  { color: 'blue', name: '蓝色', bgClass: 'bg-indigo-200', style: { backgroundColor: '#bfdbfe' } },
  { color: 'pink', name: '粉色', bgClass: 'bg-pink-200', style: { backgroundColor: '#fbcfe8' } },
  { color: 'orange', name: '橙色', bgClass: 'bg-orange-200', style: { backgroundColor: '#fed7aa' } },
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
  { id: 'sepia', name: '护眼', bgClass: 'bg-[#f5ecd7]', textClass: 'text-[#5c4b37]' },
];

interface SentenceRange {
  text: string;
  start: number;
  end: number;
}

// 按句子边界切分文本（中英文标点均可），保留每个句子的字符区间
function splitSentences(text: string): SentenceRange[] {
  const result: SentenceRange[] = [];
  const regex = /[^.!?。！？]+[.!?。！？]+/g;
  let match: RegExpExecArray | null;
  let last = 0;

  while ((match = regex.exec(text)) !== null) {
    const raw = match[0];
    const trimmed = raw.trim();
    if (trimmed) {
      const start = match.index + (raw.length - raw.trimStart().length);
      result.push({ text: trimmed, start, end: start + trimmed.length });
    }
    last = match.index + raw.length;
  }

  const tail = text.slice(last);
  const tailTrimmed = tail.trim();
  if (tailTrimmed) {
    const start = last + (tail.length - tail.trimStart().length);
    result.push({ text: tailTrimmed, start, end: start + tailTrimmed.length });
  }

  return result;
}

// 按索引对齐英文与中文句子，容忍两侧数量不一致
function alignSentences(enText: string, zhText: string): Array<{ en: string; zh?: string }> {
  const en = splitSentences(enText).map((s) => s.text);
  const zh = splitSentences(zhText).map((s) => s.text);
  const length = Math.max(en.length, zh.length);
  const aligned: Array<{ en: string; zh?: string }> = [];
  for (let i = 0; i < length; i += 1) {
    aligned.push({ en: en[i] ?? '', zh: zh[i] });
  }
  return aligned;
}

// 获取点击位置在段落纯文本中的字符偏移
function getClickTextOffset(container: HTMLElement, x: number, y: number): number {
  const doc = document as Document & {
    caretRangeFromPoint?: (px: number, py: number) => Range | null;
    caretPositionFromPoint?: (px: number, py: number) => { offsetNode: Node; offset: number } | null;
  };

  let range: Range | null = null;
  if (typeof doc.caretRangeFromPoint === 'function') {
    range = doc.caretRangeFromPoint(x, y);
  } else if (typeof doc.caretPositionFromPoint === 'function') {
    const position = doc.caretPositionFromPoint(x, y);
    if (position) {
      range = document.createRange();
      range.setStart(position.offsetNode, position.offset);
    }
  }

  if (!range || !container.contains(range.startContainer)) return -1;

  try {
    const pre = document.createRange();
    pre.selectNodeContents(container);
    pre.setEnd(range.startContainer, range.startOffset);
    return pre.toString().length;
  } catch {
    return -1;
  }
}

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
}) => {
  const [showTranslation, setShowTranslation] = useState(true);
  const [fontSize, setFontSize] = useState(fontSizeProp ?? 18);
  const [fontFamily, setFontFamily] = useState(fontFamilyProp ?? 'serif');
  const { darkMode } = useApp();
  const [backgroundTheme, setBackgroundTheme] = useState(backgroundThemeProp ?? 'default');
  const [showBgMenu, setShowBgMenu] = useState(false);
  const karaokeService = useMemo(() => getTTSKaraokeService(), []);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // 统一使用 ttsKaraoke 服务朗读全文
  useEffect(() => {
    const unsubscribe = karaokeService.onStateChange((state) => {
      setIsSpeaking(state.isPlaying);
    });
    return unsubscribe;
  }, [karaokeService]);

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
  const bgMenuRef = useRef<HTMLDivElement>(null);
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

  // 段落切分：与 ArticleReaderPage 保持一致（优先空行分段，否则按单行分段）
  const paragraphs = useMemo(() => {
    const normalized = article.contentEn.replace(/\r\n/g, '\n');
    const blocks = normalized.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
    if (blocks.length > 1) return blocks;
    return normalized.split('\n').map((block) => block.trim()).filter(Boolean);
  }, [article.contentEn]);

  // 英文/中文句子按索引对齐，用于句子级翻译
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

  // 点击外部关闭背景菜单
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (bgMenuRef.current && !bgMenuRef.current.contains(event.target as Node)) {
        setShowBgMenu(false);
      }
    };

    if (showBgMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [showBgMenu]);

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

  // 获取当前字体类名
  const currentFontClass = fontFamilies.find(f => f.id === fontFamily)?.class || 'font-serif';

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
      } catch (e) {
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

  // 获取段落的纯文本（用于匹配高亮位置）
  const getParagraphText = (paragraphIndex: number): string => {
    return paragraphs[paragraphIndex] || '';
  };

  // 检查是否有高亮
  const hasHighlight = (paragraphIndex: number, text: string) => {
    return notes.some(
      n => n.paragraphIndex === paragraphIndex && n.isHighlight && n.highlightText === text
    );
  };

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
        <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          {text}
        </p>
      );
    }

    // 检查这一段是否有高亮笔记
    const paragraphHighlights = notes.filter(
      n => n.paragraphIndex === paragraphIndex && n.isHighlight && n.highlightText
    );

    // 英文文本按单词分割
    const words = text.split(/(\s+)/);

    return (
      <p className={`mb-6 ${currentFontClass}`} style={{ fontSize: `${fontSize}px` }}>
        {words.map((word, index) => {
          // 判断是否是纯单词（排除空格和标点）
          const isWord = /^[a-zA-Z]+$/.test(word);

          // 检查这个单词是否在高亮文本中
          const isHighlighted = paragraphHighlights.some(
            h => h.highlightText && text.includes(h.highlightText)
          );

          if (!isWord) {
            return <span key={index}>{word}</span>;
          }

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
              className={`cursor-pointer px-0.5 rounded transition-colors inline active:bg-amber-300 touch-manipulation ${
                vocabularyData?.vocabularies.some(v => 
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
              style={{ color: darkMode ? '#e5e7eb' : undefined }}
            >
              {word}
            </span>
          );
        })}
      </p>
    );
  };

  // 渲染带高亮的段落
  const renderHighlightedContent = (text: string, paragraphIndex: number) => {
    const paragraphHighlights = notes.filter(
      n => n.paragraphIndex === paragraphIndex && n.isHighlight && n.highlightText
    );

    if (paragraphHighlights.length === 0) {
      return renderInteractiveText(text, true, paragraphIndex);
    }

    // 按位置排序高亮
    const sortedHighlights = [...paragraphHighlights].sort((a, b) => {
      const posA = text.indexOf(a.highlightText || '');
      const posB = text.indexOf(b.highlightText || '');
      return posA - posB;
    });

    const result: React.ReactNode[] = [];
    let lastEnd = 0;

    sortedHighlights.forEach((highlight, idx) => {
      const highlightText = highlight.highlightText || '';
      const startPos = text.indexOf(highlightText, lastEnd);

      if (startPos === -1) return;

      // 添加高亮前的文本
      if (startPos > lastEnd) {
        const beforeText = text.slice(lastEnd, startPos);
        result.push(
          <span key={`text-${idx}`} className={currentFontClass} style={{ fontSize: `${fontSize}px` }}>
            {beforeText.split(/(\s+)/).map((word, i) => {
              const isWord = /^[a-zA-Z]+$/.test(word);
              if (!isWord) return <span key={i}>{word}</span>;
              return (
                <span
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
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
                  className={`cursor-pointer px-0.5 rounded transition-colors inline active:bg-amber-300 ${
                    darkMode
                      ? 'hover:bg-gray-700 hover:text-yellow-300'
                      : 'hover:bg-amber-200 hover:text-indigo-800'
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </span>
        );
      }

      // 添加高亮文本
      result.push(
        <span
          key={`highlight-${idx}`}
          className={`px-0.5 rounded cursor-pointer transition-colors ${
            darkMode ? 'text-gray-800' : ''
          }`}
          style={getHighlightStyle(highlight.highlightColor)}
          title={highlight.highlightComment || '点击查看笔记'}
          aria-label={highlight.highlightComment || '点击查看笔记'}
          onClick={(e) => {
            e.stopPropagation();
            // 点击高亮可以查看或编辑
            setEditingNote(highlight);
            setNoteContent(highlight.content);
            setSelectedParagraph(highlight.paragraphIndex);
            setShowNotesPanel(true);
          }}
        >
          {highlightText}
        </span>
      );

      lastEnd = startPos + highlightText.length;
    });

    // 添加剩余文本
    if (lastEnd < text.length) {
      const remainingText = text.slice(lastEnd);
      result.push(
        <span key="text-end" className={currentFontClass} style={{ fontSize: `${fontSize}px` }}>
          {remainingText.split(/(\s+)/).map((word, i) => {
            const isWord = /^[a-zA-Z]+$/.test(word);
            if (!isWord) return <span key={i}>{word}</span>;
            return (
              <span
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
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
                className={`cursor-pointer px-0.5 rounded transition-colors inline active:bg-amber-300 ${
                  darkMode
                    ? 'hover:bg-gray-700 hover:text-yellow-300'
                    : 'hover:bg-amber-200 hover:text-indigo-800'
                }`}
              >
                {word}
              </span>
            );
          })}
        </span>
      );
    }

    return <>{result}</>;
  };

  // 播放发音
  const playAudio = () => {
    if (isSpeaking) {
      karaokeService.stop();
    } else {
      karaokeService.initialize(article.contentEn);
      karaokeService.play();
    }
  };

  // 字体大小增加
  const increaseFontSize = () => {
    const next = Math.min(32, fontSize + 2);
    if (onFontSizeChange) {
      onFontSizeChange(next);
    } else {
      setFontSize(next);
    }
  };

  // 字体大小减少
  const decreaseFontSize = () => {
    const next = Math.max(14, fontSize - 2);
    if (onFontSizeChange) {
      onFontSizeChange(next);
    } else {
      setFontSize(next);
    }
  };

  // 切换字体
  const cycleFont = () => {
    const currentIndex = fontFamilies.findIndex(f => f.id === fontFamily);
    const nextIndex = (currentIndex + 1) % fontFamilies.length;
    const next = fontFamilies[nextIndex].id;
    if (onFontFamilyChange) {
      onFontFamilyChange(next);
    } else {
      setFontFamily(next);
    }
  };

  const currentFontName = fontFamilies.find(f => f.id === fontFamily)?.name || '衬线体';

  // 检查段落是否有笔记
  const hasNote = (paragraphIndex: number) => {
    return notes.some(n => n.paragraphIndex === paragraphIndex);
  };

  // 获取段落的笔记
  const getNoteForParagraph = (paragraphIndex: number) => {
    return notes.find(n => n.paragraphIndex === paragraphIndex);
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
    <div className={`rounded-xl shadow-sm border overflow-hidden ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
    }`}>
      {/* 工具栏 */}
      <div className={`border-b px-3 sm:px-4 py-2 sm:py-3 flex items-center justify-between ${
        darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-100'
      }`}>
        <div className="flex items-center space-x-1 sm:space-x-2">
          <button
            onClick={playAudio}
            className={`p-2 sm:p-2.5 rounded-lg transition-colors active:scale-95 touch-manipulation ${
              isSpeaking
                ? 'bg-red-100 text-red-600 animate-pulse'
                : darkMode
                  ? 'bg-indigo-900 text-indigo-300 hover:bg-indigo-800'
                  : 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200'
            }`}
            title={isSpeaking ? '停止朗读' : '朗读全文'}
            aria-label={isSpeaking ? '停止朗读' : '朗读全文'}
          >
            <Volume2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowTranslation(!showTranslation)}
            className={`p-2 sm:p-2.5 rounded-lg transition-colors active:scale-95 touch-manipulation ${
              darkMode ? 'bg-gray-600 text-gray-300 hover:bg-gray-500' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title={showTranslation ? '隐藏翻译' : '显示翻译'}
            aria-label={showTranslation ? '隐藏翻译' : '显示翻译'}
          >
            {showTranslation ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setSentenceMode((prev) => !prev)}
            className={`p-2 sm:p-2.5 rounded-lg transition-colors active:scale-95 touch-manipulation ${
              sentenceMode
                ? 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200'
                : darkMode
                  ? 'bg-gray-600 text-gray-300 hover:bg-gray-500'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title={sentenceMode ? '关闭句子翻译' : '开启句子翻译'}
            aria-label={sentenceMode ? '关闭句子翻译' : '开启句子翻译'}
            aria-pressed={sentenceMode}
          >
            <Languages className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center space-x-1 sm:space-x-2">
          {/* 字体选择 */}
          <button
            onClick={cycleFont}
            className={`p-2 sm:p-2.5 rounded-lg transition-colors active:scale-95 touch-manipulation ${
              darkMode ? 'bg-gray-600 text-gray-300 hover:bg-gray-500' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title={`字体: ${currentFontName}`}
            aria-label={`字体: ${currentFontName}`}
          >
            <AlignLeft className="w-4 h-4" />
          </button>

          {/* 背景主题选择 */}
          <div className="relative">
            <button
              onClick={() => setShowBgMenu(!showBgMenu)}
              className={`p-2 sm:p-2.5 rounded-lg transition-colors active:scale-95 touch-manipulation ${
                darkMode ? 'bg-gray-600 text-gray-300 hover:bg-gray-500' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title={`背景: ${currentBgTheme.name}`}
              aria-label={`背景: ${currentBgTheme.name}`}
            >
              <Palette className="w-4 h-4" />
            </button>
            {/* 背景主题菜单 */}
            {showBgMenu && (
              <div
                ref={bgMenuRef}
                className={`absolute right-0 top-full mt-1 p-2 rounded-lg shadow-lg z-50 ${
                  darkMode ? 'bg-gray-700 border border-gray-600' : 'bg-white border border-gray-200'
                }`}
              >
                <div className="grid grid-cols-4 gap-2">
                  {backgroundThemes.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => {
                        setBackgroundTheme(theme.id);
                        onBackgroundThemeChange?.(theme.id);
                        setShowBgMenu(false);
                      }}
                      className={`w-8 h-8 rounded-lg border-2 transition-all ${
                        theme.bgClass
                      } ${backgroundTheme === theme.id ? 'border-indigo-500 scale-110' : 'border-transparent hover:border-gray-300'}`}
                      title={theme.name}
                      aria-label={theme.name}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 笔记按钮 */}
          <button
            onClick={() => setShowNotesPanel(!showNotesPanel)}
            className={`p-2 sm:p-2.5 rounded-lg transition-colors active:scale-95 touch-manipulation relative ${
              darkMode ? 'bg-gray-600 text-gray-300 hover:bg-gray-500' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            } ${notes.length > 0 ? 'text-amber-500' : ''}`}
            title={`笔记 (${notes.length})`}
            aria-label={`笔记 (${notes.length})`}
          >
            <StickyNote className="w-4 h-4" />
            {notes.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-white text-xs rounded-full flex items-center justify-center">
                {notes.length}
              </span>
            )}
          </button>

          {/* 字体大小 */}
          <button
            onClick={decreaseFontSize}
            className={`p-2 sm:p-2.5 rounded-lg transition-colors active:scale-95 touch-manipulation ${
              darkMode ? 'bg-gray-600 text-gray-300 hover:bg-gray-500' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title="减小字体"
            aria-label="减小字体"
          >
            <Type className="w-4 h-4" />
          </button>
          <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-400'} px-1 sm:px-2`}>{fontSize}px</span>
          <button
            onClick={increaseFontSize}
            className={`p-2 sm:p-2.5 rounded-lg transition-colors active:scale-95 touch-manipulation ${
              darkMode ? 'bg-gray-600 text-gray-300 hover:bg-gray-500' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title="增大字体"
            aria-label="增大字体"
          >
            <Type className="w-5 h-5" />
          </button>
        </div>
      </div>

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
            <Highlighter className="w-4 h-4 text-gray-500" />
            <span className="text-xs text-gray-500">选择颜色:</span>
          </div>
          <div className="flex gap-1 mb-2">
            {highlightColors.map((c) => (
              <button
                key={c.color}
                onClick={() => setSelectedColor(c.color)}
                className={`w-6 h-6 rounded border-2 transition-all ${
                  selectedColor === c.color ? 'border-indigo-600 scale-110' : 'border-gray-300'
                }`}
                style={c.style}
                title={c.name}
                aria-label={c.name}
              />
            ))}
          </div>
          <input
            type="text"
            value={highlightComment}
            onChange={(e) => setHighlightComment(e.target.value)}
            placeholder="添加批示 (可选)"
            className="w-full px-2 py-1 text-sm border rounded mb-2"
            maxLength={100}
          />
          <button
            onClick={handleAddHighlight}
            className="w-full py-1 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700"
          >
            添加高亮
          </button>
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
          <p className={`text-base sm:text-lg ${backgroundTheme === 'dark' ? 'text-gray-300' : 'text-gray-500'}`}>
            {article.titleZh}
          </p>
          <p className={`text-xs sm:text-sm mt-2 ${backgroundTheme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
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
            <button
              onClick={() => handleAddNote(0)}
              className={`p-1.5 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
              }`}
              title="添加笔记"
              aria-label="添加笔记"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className={currentFontClass}>
            {paragraphs.map((paragraph, index) => (
              <div
                key={index}
                id={`article-paragraph-${index}`}
                data-paragraph-index={index}
                onClick={(event) => handleParagraphClick(event, index)}
              >
                {renderHighlightedContent(paragraph, index)}
              </div>
            ))}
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
            <div className={`font-serif ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {renderInteractiveText(article.contentZh, false, 0)}
            </div>
          </div>
        )}
        </div>
      </div>

      {/* 提示信息 */}
      <div className={`px-4 sm:px-6 py-3 sm:py-4 border-t ${
        darkMode ? 'bg-gray-700 border-gray-600' : 'bg-amber-50 border-amber-100'
      }`}>
        <p className={`text-xs text-center ${
          darkMode ? 'text-gray-400' : 'text-amber-700'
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
            <button
              onClick={() => setShowNotesPanel(false)}
              className={`p-1 rounded-lg ${darkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-200'}`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 高亮笔记列表 */}
          {highlightNotes.length > 0 && (
            <div className="mb-4">
              <div className="flex items-center gap-1 mb-2">
                <Highlighter className="w-4 h-4 text-amber-500" />
                <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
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
                          darkMode ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          "{note.highlightText}"
                        </p>
                        {note.highlightComment && (
                          <p className={`text-sm mt-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            <MessageSquare className="w-3 h-3 inline mr-1" />
                            {note.highlightComment}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteNote(note.id);
                        }}
                        className={`p-1 rounded ${darkMode ? 'hover:bg-gray-500' : 'hover:bg-gray-100'}`}
                      >
                        <Trash2 className="w-3.5 h-3.5 text-red-500" />
                      </button>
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
                <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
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
                      <p className={`text-sm flex-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        {note.content}
                      </p>
                      <div className="flex items-center space-x-1 ml-2">
                        <button
                          onClick={() => handleEditNote(note)}
                          className={`p-1 rounded ${darkMode ? 'hover:bg-gray-500' : 'hover:bg-gray-100'}`}
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteNote(note.id)}
                          className={`p-1 rounded text-red-500 ${darkMode ? 'hover:bg-gray-500' : 'hover:bg-gray-100'}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className={`text-xs mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      {new Date(note.updatedAt).toLocaleDateString('zh-CN')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {notes.length === 0 && (
            <p className={`text-sm text-center py-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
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
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-gray-500">高亮颜色:</span>
                    {highlightColors.map((c) => (
                      <button
                        key={c.color}
                        onClick={() => setSelectedColor(c.color)}
                        className={`w-5 h-5 rounded border-2 transition-all ${
                          selectedColor === c.color ? 'border-indigo-600 scale-110' : 'border-gray-300'
                        }`}
                        style={c.style}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-gray-500" />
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
                <button
                  onClick={closeNotePanel}
                  className={`px-3 py-1.5 text-sm rounded-lg ${
                    darkMode ? 'hover:bg-gray-500 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
                  }`}
                >
                  取消
                </button>
                <button
                  onClick={handleSaveNote}
                  disabled={!noteContent.trim()}
                  className={`px-3 py-1.5 text-sm rounded-lg ${
                    noteContent.trim()
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  保存
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 词汇注释悬浮卡片 */}
      {vocabCard.show && vocabCard.vocab && (
        <div
          ref={vocabCardRef}
          className="fixed z-50 bg-white rounded-xl shadow-xl border border-gray-200 p-4 max-w-xs"
          style={{
            left: vocabCard.position.x,
            top: vocabCard.position.y,
            transform: 'translateX(-50%)',
          }}
          onMouseEnter={() => setVocabCard(prev => ({ ...prev, show: true }))}
          onMouseLeave={() => setVocabCard(prev => ({ ...prev, show: false }))}
        >
          <div className="flex items-start justify-between mb-2">
            <div>
              <h4 className="text-lg font-bold text-indigo-700">{vocabCard.vocab.word}</h4>
              <p className="text-sm text-gray-500">{vocabCard.vocab.phonetic}</p>
            </div>
            <button
              onClick={() => setVocabCard(prev => ({ ...prev, show: false }))}
              className="p-1 rounded-full hover:bg-gray-100 text-gray-400"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm text-gray-700 mb-2">{vocabCard.vocab.meaning}</p>
          {vocabCard.vocab.example && (
            <div className={`text-xs p-2 rounded-lg ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-indigo-50 text-indigo-700'}`}>
              <span className="text-gray-400">例句：</span>
              {vocabCard.vocab.example}
            </div>
          )}
        </div>
      )}

      {/* 句子翻译悬浮卡片 */}
      {sentenceCard.show && (
        <div
          ref={sentenceCardRef}
          className="fixed z-50 max-w-sm bg-white rounded-xl shadow-xl border border-gray-200 p-3 dark:bg-gray-800 dark:border-gray-600"
          style={{
            left: sentenceCard.position.x,
            top: sentenceCard.position.y,
            transform: 'translateX(-50%)',
          }}
        >
          <div className="flex items-start justify-between gap-2">
            <span className="text-[10px] font-medium uppercase tracking-wider text-indigo-500">
              句子翻译
            </span>
            <button
              onClick={() => setSentenceCard(prev => ({ ...prev, show: false }))}
              className="p-0.5 rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="关闭句子翻译"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className={`mt-1 text-sm ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
            {sentenceCard.en}
          </p>
          <p className="mt-1.5 border-t border-gray-100 pt-1.5 text-sm text-indigo-700 dark:border-gray-700 dark:text-indigo-300">
            {sentenceCard.zh || '暂无对应译文'}
          </p>
        </div>
      )}
    </div>
  );
};

export default Reader;
