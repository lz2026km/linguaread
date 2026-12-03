import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { useApp } from '../../context/useApp';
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
  const { darkMode } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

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
      handleCancel();
    }
  }, [handleSave, handleCancel]);

  const baseInputClass = `w-full px-2 py-1 rounded-lg border text-sm outline-none transition-colors ${
    darkMode
      ? 'bg-gray-700 border-gray-600 text-white focus:border-indigo-500'
      : 'bg-white border-gray-200 text-gray-800 focus:border-indigo-500'
  }`;

  if (isEditing) {
    return (
      <div className={`inline-flex items-center gap-1 ${className}`}>
        {multiline ? (
          <textarea
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSave}
            className={`${baseInputClass} min-h-[80px] resize-none`}
            placeholder={placeholder}
          />
        ) : (
          <input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSave}
            className={baseInputClass}
            placeholder={placeholder}
          />
        )}

        <Button variant="ghost"
          onClick={handleSave}
          aria-label="保存"
          className="p-1 rounded-lg bg-green-500 text-white dark:text-white hover:bg-green-600 transition-colors"
        >
          <Check className="w-3 h-3" aria-hidden="true" />
        </Button>
        <Button variant="ghost"
          onClick={handleCancel}
          aria-label="取消"
          className="p-1 rounded-lg bg-gray-500 text-white hover:bg-gray-600 transition-colors"
        >
          <X className="w-3 h-3" aria-hidden="true" />
        </Button>
      </div>
    );
  }

  return (
    <span
      onClick={() => setIsEditing(true)}
      className={`cursor-pointer rounded px-1 transition-colors hover:bg-indigo-50 dark:hover:bg-indigo-900/20 ${
        !value ? 'text-text-muted italic' : ''
      } ${className}`}
      title="点击编辑"
    >
      {value || placeholder}
    </span>
  );
};

export default InlineEditor;

