import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Check, X } from 'lucide-react';
import Button from './Button';

interface InlineEditorProps {
  value: string;
  onSave: (value: string) => void;
  onCancel?: () => void;
  placeholder?: string;
  multiline?: boolean;
  className?: string;
}

const InlineEditor: React.FC<InlineEditorProps> = ({
  value: initialValue,
  onSave,
  onCancel,
  placeholder = '点击编辑',
  multiline = false,
  className = '',
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = useCallback(() => {
    const trimmed = value.trim();
    if (trimmed && trimmed !== initialValue) {
      onSave(trimmed);
    } else {
      setValue(initialValue);
    }
    setIsEditing(false);
  }, [value, initialValue, onSave]);

  const handleCancel = useCallback(() => {
    setValue(initialValue);
    setIsEditing(false);
    onCancel?.();
  }, [initialValue, onCancel]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      handleCancel();
    }
  }, [handleSave, handleCancel]);

  const handleBlur = (e: React.FocusEvent) => {
    // Clicking Save/Cancel moves focus to a button inside the editor. Without
    // this guard the input's blur handler would save before the click ran.
    if (containerRef.current?.contains(e.relatedTarget as Node | null)) return;
    handleSave();
  };

  const baseInputClass =
    'w-full rounded-lg border border-gray-200 bg-white px-2 py-1 text-sm text-gray-800 outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-gray-600 dark:bg-gray-700 dark:text-white';

  if (isEditing) {
    return (
      <div ref={containerRef} className={`inline-flex items-center gap-1 ${className}`}>
        {multiline ? (
          <textarea
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            aria-label="编辑内容"
            className={`${baseInputClass} min-h-[80px] resize-none`}
            placeholder={placeholder}
          />
        ) : (
          <input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            aria-label="编辑内容"
            className={baseInputClass}
            placeholder={placeholder}
          />
        )}

        <Button
          variant="success"
          size="sm"
          onClick={handleSave}
          onMouseDown={(e) => e.preventDefault()}
          aria-label="保存"
          className="h-8 w-8 rounded-lg p-0"
        >
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={handleCancel}
          onMouseDown={(e) => e.preventDefault()}
          aria-label="取消"
          className="h-8 w-8 rounded-lg p-0"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    );
  }

  return (
    <span
      role="button"
      tabIndex={0}
      onClick={() => setIsEditing(true)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsEditing(true);
        }
      }}
      aria-label={`${placeholder}：${value || '空'}`}
      className={`cursor-pointer rounded px-1 transition-colors hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:hover:bg-indigo-900/20 ${
        !value ? 'italic text-text-muted' : ''
      } ${className}`}
    >
      {value || placeholder}
    </span>
  );
};

export default InlineEditor;
