import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Copy,
  Save,
  AlignLeft,
  AlignJustify,
  Plus,
  Minus,
  Check,
  Loader2,
  Languages,
  X,
  ChevronDown,
  ChevronRight,
  ThumbsUp,
  ThumbsDown,
} from 'lucide-react';
import { splitParagraphs, alignSentences } from './readerText';
import Button from '../ui/Button';


export interface TranslationTypography {
  fontFamily?: string;
  lineHeight?: number;
  letterSpacing?: number;
}

interface TranslationPanelProps {
  originalText: string;
  translation: string;
  isLoading?: boolean;
  layout?: 'side-by-side' | 'stacked';
  onLayoutChange: (layout: 'side-by-side' | 'stacked') => void;
  onSaveAsNote?: (text: string) => void;
  onCopy?: (text: string) => void;
  fontSize?: number;
  onFontSizeChange?: (size: number) => void;
  onClose?: () => void;
  autoScrollRef?: React.RefObject<HTMLDivElement>;
  typography?: TranslationTypography;
  onQualityFeedback?: (rating: 'good' | 'bad') => void;
  darkMode?: boolean;
}

export default function TranslationPanel({
  originalText,
  translation,
  isLoading = false,
  layout = 'side-by-side',
  onLayoutChange,
  onSaveAsNote,
  onCopy,
  fontSize = 14,
  onFontSizeChange,
  onClose,
  autoScrollRef,
  typography,
  onQualityFeedback,
  darkMode = false,
}: TranslationPanelProps) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [hiddenParagraphs, setHiddenParagraphs] = useState<Set<number>>(new Set());
  const [feedback, setFeedback] = useState<'good' | 'bad' | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  // Wire the externally supplied ref to the scrollable content container so
  // the page can synchronise body scroll with the translation panel.
  const setContentRef = useCallback(
    (node: HTMLDivElement | null) => {
      contentRef.current = node;
      if (autoScrollRef) {
        (autoScrollRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }
    },
    [autoScrollRef]
  );

  useEffect(() => {
    if (autoScrollRef?.current) autoScrollRef.current.scrollTop = 0;
  }, [translation, autoScrollRef]);

  useEffect(() => {
    const node = contentRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setNarrow(entry.contentRect.width < 560);
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const effectiveLayout = narrow ? 'stacked' : layout;
  const enParagraphs = React.useMemo(() => splitParagraphs(originalText), [originalText]);
  const zhParagraphs = React.useMemo(() => splitParagraphs(translation), [translation]);
  const aligned = React.useMemo(
    () => enParagraphs.map((en, index) => ({ en, zh: zhParagraphs[index] })),
    [enParagraphs, zhParagraphs]
  );
  const sentencePairs = React.useMemo(
    () => alignSentences(originalText, translation).slice(0, 12),
    [originalText, translation]
  );

  const handleCopy = async (text: string) => {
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
    setCopied(true);
    onCopy?.(text);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    onSaveAsNote?.(translation);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  const handleFontSize = (delta: number) => {
    if (onFontSizeChange) {
      const newSize = Math.max(12, Math.min(24, fontSize + delta));
      onFontSizeChange(newSize);
    }
  };

  const toggleParagraph = (index: number) => {
    setHiddenParagraphs((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const textStyle: React.CSSProperties = {
    fontSize: `${fontSize}px`,
    lineHeight: typography?.lineHeight ?? 1.7,
    letterSpacing: `${typography?.letterSpacing ?? 0}em`,
    fontFamily: typography?.fontFamily,
  };

  const renderParagraph = (index: number, highlighted: boolean) => {
    const pair = aligned[index];
    const isHidden = hiddenParagraphs.has(index);
    return (
      <div key={index} className="rounded-lg border border-transparent hover:border-gray-200 dark:hover:border-gray-700 p-1">
        <Button variant="ghost"
          type="button"
          onClick={() => toggleParagraph(index)}
          className="flex w-full items-center gap-1 text-2xs font-medium text-text-muted hover:text-indigo-500"
          aria-label={isHidden ? '显示该段译文' : '隐藏该段译文'}
          aria-expanded={!isHidden}
        >
          {isHidden ? <ChevronRight className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          {isHidden ? '段落译文已隐藏' : `段落 ${index + 1}`}
        </Button>
        {pair && (
          <div className={isHidden ? 'hidden' : ''}>
            <p style={textStyle} className="leading-relaxed text-gray-700 dark:text-text-muted">
              {pair.en}
            </p>
            {pair.zh ? (
              <p
                style={textStyle}
                className={`mt-1 leading-relaxed ${
                  highlighted ? 'text-indigo-600 dark:text-indigo-300' : 'text-gray-800 dark:text-gray-200'
                }`}
              >
                {pair.zh}
              </p>
            ) : (
              <p className="mt-1 text-xs italic text-text-muted">暂无对应译文</p>
            )}
            <Button variant="ghost"
              type="button"
              onClick={() => void handleCopy(pair.zh || pair.en)}
              className="mt-1 text-2xs text-text-muted hover:text-indigo-500"
            >
              复制此段
            </Button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={`flex h-full flex-col border-l ${
        darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
      }`}
    >
      <div className={`flex items-center justify-between px-4 py-3 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center gap-2">
          <Languages className="h-4 w-4 text-indigo-500" />
          <h2 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>全文翻译</h2>
          {narrow && <span className="text-2xs text-text-muted">窄屏已自动切换上下布局</span>}
        </div>
        <div className="flex items-center gap-1.5">
          <div className={`flex items-center rounded-lg p-0.5 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <Button variant="ghost"
              onClick={() => onLayoutChange('side-by-side')}
              className={`rounded-md p-1.5 transition-colors ${
                layout === 'side-by-side'
                  ? darkMode
                    ? 'bg-gray-600 text-indigo-300'
                    : 'bg-white text-indigo-600 shadow-e1'
                  : 'text-text-muted hover:text-gray-700'
              }`}
              title="并排显示"
              aria-label="并排显示"
            >
              <AlignLeft className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost"
              onClick={() => onLayoutChange('stacked')}
              className={`rounded-md p-1.5 transition-colors ${
                layout === 'stacked'
                  ? darkMode
                    ? 'bg-gray-600 text-indigo-300'
                    : 'bg-white text-indigo-600 shadow-e1'
                  : 'text-text-muted hover:text-gray-700'
              }`}
              title="上下显示"
              aria-label="上下显示"
            >
              <AlignJustify className="h-3.5 w-3.5" />
            </Button>
          </div>
          {onFontSizeChange && (
            <div className="flex items-center gap-0.5">
              <Button variant="ghost" onClick={() => handleFontSize(-2)} className="rounded p-1 text-text-muted hover:text-gray-600" aria-label="减小翻译字号">
                <Minus className="h-3 w-3" />
              </Button>
              <span className="w-4 text-center text-2xs text-text-muted">{fontSize}</span>
              <Button variant="ghost" onClick={() => handleFontSize(2)} className="rounded p-1 text-text-muted hover:text-gray-600" aria-label="增大翻译字号">
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          )}
          {onClose && (
            <Button variant="ghost" onClick={onClose} className="rounded p-1 text-text-muted hover:text-gray-600" aria-label="关闭翻译面板">
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div ref={setContentRef} className="min-h-0 flex-1 overflow-y-auto p-4">
        {isLoading ? (
          <div className="flex h-40 flex-col items-center justify-center text-text-muted">
            <Loader2 className="mb-2 h-6 w-6 animate-spin" />
            <p className="text-sm">翻译中...</p>
          </div>
        ) : !translation.trim() ? (
          <div className="flex h-40 flex-col items-center justify-center text-text-muted">
            <Languages className="mb-2 h-8 w-8 opacity-50" />
            <p className="text-center text-sm">暂无对应译文（原文可能缺少中文内容）</p>
          </div>
        ) : effectiveLayout === 'side-by-side' ? (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-2xs font-medium uppercase tracking-wider text-text-muted">原文</span>
              {aligned.map((_, index) => renderParagraph(index, false))}
            </div>
            <div className="border-l border-gray-100 pl-4 dark:border-gray-700">
              <span className="text-2xs font-medium uppercase tracking-wider text-indigo-400">译文</span>
              {aligned.map((_, index) => renderParagraph(index, true))}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {aligned.map((_, index) => renderParagraph(index, false))}
          </div>
        )}

        {sentencePairs.length > 0 && (
          <details className="mt-4 rounded-lg bg-gray-50 p-3 dark:bg-gray-700/50">
            <summary className="cursor-pointer text-xs font-medium text-text-muted">逐句对照</summary>
            <ul className="mt-2 space-y-2">
              {sentencePairs.map((pair, index) => (
                <li key={index} className="text-xs">
                  <p className="text-gray-700 dark:text-text-muted">{pair.en}</p>
                  <p className="text-indigo-600 dark:text-indigo-300">{pair.zh || '暂无对应译文'}</p>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>

      {translation && (
        <div className="border-t border-gray-200 px-4 py-3 dark:border-gray-700">
          <div className="mb-2 flex items-center gap-2 text-2xs text-text-muted">
            <span>翻译质量：</span>
            <Button variant="ghost"
              type="button"
              onClick={() => {
                setFeedback('good');
                onQualityFeedback?.('good');
              }}
              className={`rounded p-1 ${feedback === 'good' ? 'bg-green-100 text-green-600' : 'hover:text-green-600'}`}
              aria-label="翻译质量好"
            >
              <ThumbsUp className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost"
              type="button"
              onClick={() => {
                setFeedback('bad');
                onQualityFeedback?.('bad');
              }}
              className={`rounded p-1 ${feedback === 'bad' ? 'bg-red-100 text-red-600' : 'hover:text-red-600'}`}
              aria-label="翻译质量差"
            >
              <ThumbsDown className="h-3.5 w-3.5" />
            </Button>
            {feedback && <span>感谢反馈</span>}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost"
              onClick={() => void handleCopy(translation)}
              disabled={copied}
              className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                copied
                  ? 'bg-green-100 text-green-600 dark:bg-green-900/30'
                  : darkMode
                    ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? '已复制' : '复制'}
            </Button>
            {onSaveAsNote && (
              <Button variant="ghost"
                onClick={handleSave}
                disabled={saved}
                className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-indigo-500 px-3 py-2 text-xs font-medium text-white hover:bg-indigo-600 disabled:opacity-60"
              >
                {saved ? <Check className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
                {saved ? '已保存' : '存为笔记'}
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
