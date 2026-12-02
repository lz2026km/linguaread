import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';

interface GrammarIssue {
  type: string;
  message: string;
  messageZh: string;
  start: number;
  end: number;
  suggestion: string;
  severity: 'error' | 'warning' | 'info';
}

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  grammarIssues?: GrammarIssue[];
  darkMode?: boolean;
  placeholder?: string;
}

const Editor: React.FC<EditorProps> = ({
  value,
  onChange,
  grammarIssues = [],
  darkMode = false,
  placeholder = 'Start writing here...',
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [sentenceCount, setSentenceCount] = useState(0);

  useEffect(() => {
    const words = value.trim() ? value.trim().split(/\s+/).length : 0;
    setWordCount(words);
    setCharCount(value.length);
    const sentences = value.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
    setSentenceCount(sentences);
  }, [value]);

  const handleInput = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  }, [onChange]);

  const handleScroll = useCallback(() => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  }, []);

  const renderHighlightedText = () => {
    if (grammarIssues.length === 0) {
      return <span className="text-gray-700 dark:text-text-muted">{value || ''}</span>;
    }

    const sortedIssues = [...grammarIssues].sort((a, b) => a.start - b.start);
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;

    sortedIssues.forEach((issue, i) => {
      if (issue.start > lastIndex) {
        parts.push(
          <span key={`text-${i}`} className="text-gray-700 dark:text-text-muted">
            {value.substring(lastIndex, issue.start)}
          </span>
        );
      }

      const colorClass = issue.severity === 'error'
        ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 underline decoration-red-500'
        : issue.severity === 'warning'
        ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 underline decoration-amber-500'
        : 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300 underline decoration-indigo-500';

      parts.push(
        <span
          key={`issue-${i}`}
          className={`${colorClass} cursor-pointer rounded px-0.5`}
          title={`${issue.message}\n${issue.messageZh}`}
        >
          {value.substring(issue.start, issue.end)}
        </span>
      );

      lastIndex = issue.end;
    });

    if (lastIndex < value.length) {
      parts.push(
        <span key="text-end" className="text-gray-700 dark:text-text-muted">
          {value.substring(lastIndex)}
        </span>
      );
    }

    return <>{parts}</>;
  };

  return (
    <div className={`rounded-card overflow-hidden border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
      <div className={`flex items-center justify-between px-4 py-2 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-amber-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex items-center gap-3 text-xs text-text-muted">
          <span>{wordCount} words</span>
          <span>{charCount} chars</span>
          <span>{sentenceCount} sentences</span>
        </div>
      </div>

      <div className="relative min-h-[200px] max-h-[400px]">
        {/* Highlight layer */}
        <div
          ref={highlightRef}
          className="absolute inset-0 p-4 text-sm leading-relaxed whitespace-pre-wrap break-words pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {renderHighlightedText()}
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleInput}
          onScroll={handleScroll}
          placeholder={placeholder}
          className={`w-full min-h-[200px] max-h-[400px] p-4 text-sm leading-relaxed bg-transparent resize-none outline-none relative z-10 ${
            value ? 'text-transparent caret-gray-900 dark:caret-white' : 'text-text-muted'
          }`}
          style={{ caretColor: darkMode ? 'white' : 'gray' }}
        />
      </div>

      {grammarIssues.length > 0 && (
        <div className={`px-4 py-2 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center gap-2 text-xs">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              {grammarIssues.filter(i => i.severity === 'error').length} errors
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              {grammarIssues.filter(i => i.severity === 'warning').length} warnings
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
              {grammarIssues.filter(i => i.severity === 'info').length} suggestions
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Editor;
