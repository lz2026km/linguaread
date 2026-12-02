import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {

  ArrowUpDown,
  Clock,
  BookOpen,
  TrendingUp,
  SortAsc,
  Star,
  ChevronDown,
} from 'lucide-react';
import Button from '../ui/Button';

interface SortDropdownProps {
  value: string;
  onChange: (value: string) => void;
}

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest', icon: <Clock className="w-4 h-4" /> },
  { value: 'oldest', label: 'Oldest', icon: <Clock className="w-4 h-4 rotate-180" /> },
  { value: 'popular', label: 'Popular', icon: <Star className="w-4 h-4" /> },
  { value: 'readingTime', label: 'Reading Time', icon: <BookOpen className="w-4 h-4" /> },
  { value: 'difficulty', label: 'Difficulty', icon: <TrendingUp className="w-4 h-4" /> },
  { value: 'az', label: 'A-Z', icon: <SortAsc className="w-4 h-4" /> },
];

export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentOption = SORT_OPTIONS.find((o) => o.value === value) || SORT_OPTIONS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative">
      <Button variant="ghost"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 dark:text-text-muted bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-control hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
      >
        <ArrowUpDown className="w-4 h-4" />
        <span className="hidden sm:inline">{currentOption.label}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-control shadow-lg overflow-hidden z-50"
          >
            <div className="p-1">
              {SORT_OPTIONS.map((option) => (
                <Button variant="ghost"
                  key={option.value}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm rounded-lg transition-colors ${
                    value === option.value
                      ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium'
                      : 'text-gray-600 dark:text-text-muted hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <span className={value === option.value ? 'text-indigo-500' : 'text-text-muted'}>
                    {option.icon}
                  </span>
                  {option.label}
                </Button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
