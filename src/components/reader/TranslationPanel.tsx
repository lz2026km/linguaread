import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Copy,
  Save,
  AlignLeft,
  AlignJustify,
  Type,
  Plus,
  Minus,
  Check,
  Loader2,
  Languages,
  X,
} from 'lucide-react';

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
}: TranslationPanelProps) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoScrollRef?.current && panelRef.current) {
      panelRef.current.scrollTop = 0;
    }
  }, [translation, autoScrollRef]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(translation);
      setCopied(true);
      onCopy?.(translation);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = translation;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      onCopy?.(translation);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSave = () => {
    onSaveAsNote?.(translation);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleFontSize = (delta: number) => {
    if (onFontSizeChange) {
      const newSize = Math.max(12, Math.min(24, fontSize + delta));
      onFontSizeChange(newSize);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <Languages className="w-4 h-4 text-indigo-500" />
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">全文翻译</h2>
        </div>
        <div className="flex items-center gap-1.5">
          {/* Layout Toggle */}
          <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-0.5">
            <button
              onClick={() => onLayoutChange('side-by-side')}
              className={`p-1.5 rounded-md transition-colors ${
                layout === 'side-by-side'
                  ? 'bg-white dark:bg-gray-600 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              }`}
              title="并排显示"
              aria-label="并排显示"
            >
              <AlignLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onLayoutChange('stacked')}
              className={`p-1.5 rounded-md transition-colors ${
                layout === 'stacked'
                  ? 'bg-white dark:bg-gray-600 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              }`}
              title="上下显示"
              aria-label="上下显示"
            >
              <AlignJustify className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Font Size */}
          {onFontSizeChange && (
            <div className="flex items-center gap-0.5">
              <button
                onClick={() => handleFontSize(-2)}
                className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded transition-colors"
                aria-label="减小翻译字号"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-[10px] text-gray-400 w-4 text-center">{fontSize}</span>
              <button
                onClick={() => handleFontSize(2)}
                className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded transition-colors"
                aria-label="增大翻译字号"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          )}

          {onClose && (
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded transition-colors"
              aria-label="关闭翻译面板"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div ref={panelRef} className="flex-1 overflow-y-auto p-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-40 text-gray-400">
            <Loader2 className="w-6 h-6 mb-2 animate-spin" />
            <p className="text-sm">翻译中...</p>
          </div>
        ) : !translation ? (
          <div className="flex flex-col items-center justify-center h-40 text-gray-400">
            <Languages className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-sm text-center">打开后显示全文译文</p>
          </div>
        ) : layout === 'side-by-side' ? (
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
                原文
              </span>
              <p
                className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
                style={{ fontSize: `${fontSize}px` }}
              >
                {originalText}
              </p>
            </div>
            <div className="space-y-2 border-l border-gray-100 dark:border-gray-700 pl-4">
              <span className="text-[10px] font-medium text-indigo-400 uppercase tracking-wider">
                译文
              </span>
              <p
                className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed"
                style={{ fontSize: `${fontSize}px` }}
              >
                {translation}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
                原文
              </span>
              <p
                className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
                style={{ fontSize: `${fontSize}px` }}
              >
                {originalText}
              </p>
            </div>
            <div className="border-t border-gray-100 dark:border-gray-700 pt-4 space-y-2">
              <span className="text-[10px] font-medium text-indigo-400 uppercase tracking-wider">
                译文
              </span>
              <p
                className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed"
                style={{ fontSize: `${fontSize}px` }}
              >
                {translation}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      {translation && (
        <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              disabled={copied}
              className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                copied
                  ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? '已复制' : '复制'}
            </button>
            {onSaveAsNote && (
              <button
                onClick={handleSave}
                disabled={saved}
                className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                  saved
                    ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-indigo-500 text-white hover:bg-indigo-600'
                }`}
              >
                {saved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                {saved ? '已保存' : '存为笔记'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
