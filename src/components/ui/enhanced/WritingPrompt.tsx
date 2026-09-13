import { useState } from "react";
import { motion } from "framer-motion";

interface WritingPromptProps {
  prompt: string;
  hint?: string;
  maxLength?: number;
  value?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  className?: string;
}

export function WritingPrompt({
  prompt,
  hint,
  maxLength = 500,
  value: controlledValue,
  onChange,
  onSubmit,
  className = "",
}: WritingPromptProps) {
  const [internalValue, setInternalValue] = useState("");
  const value = controlledValue !== undefined ? controlledValue : internalValue;
  const wordCount = value.trim().split(/\s+/).filter(Boolean).length;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    if (maxLength && newValue.length > maxLength) return;
    if (controlledValue === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  const handleSubmit = () => {
    if (value.trim()) {
      onSubmit?.(value);
    }
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 ${className}`}>
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{prompt}</h3>
          {hint && <p className="mt-1 text-sm text-gray-500">{hint}</p>}
        </div>
      </div>

      <textarea
        value={value}
        onChange={handleChange}
        placeholder="Start writing here..."
        className="w-full h-40 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
      />

      <div className="mt-3 flex items-center justify-between">
        <span className={`text-xs ${wordCount > maxLength * 0.9 ? "text-red-500" : "text-gray-500"}`}>
          {value.length}/{maxLength} characters
        </span>
        <motion.button
          onClick={handleSubmit}
          disabled={!value.trim()}
          className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          whileHover={value.trim() ? { scale: 1.02 } : undefined}
          whileTap={value.trim() ? { scale: 0.98 } : undefined}
        >
          Submit
        </motion.button>
      </div>
    </div>
  );
}
