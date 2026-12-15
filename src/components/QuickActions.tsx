import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, FileText, X } from 'lucide-react';
import { useApp } from '../context/useApp';
import Button from './ui/Button';


interface Action {
  icon: React.FC<{ className?: string }>;
  label: string;
  action: () => void;
  color: string;
}

const QuickActions: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { darkMode } = useApp();
  const [expanded, setExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const actions: Action[] = [
    {
      icon: FileText,
      label: t('quickActions.addWord'),
      action: () => { navigate('/new-words'); setExpanded(false); },
      color: 'bg-green-500 hover:bg-green-600',
    },
    {
      icon: Plus,
      label: t('quickActions.addNote'),
      action: () => { navigate('/new-words'); setExpanded(false); },
      color: 'bg-indigo-500 hover:bg-indigo-600',
    },
    {
      icon: Search,
      label: t('quickActions.search'),
      action: () => { navigate('/search'); setExpanded(false); },
      color: 'bg-violet-500 hover:bg-violet-600',
    },
  ];

  const handleClickOutside = useCallback((e: MouseEvent) => {
    if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
      setExpanded(false);
    }
  }, []);

  useEffect(() => {
    if (!expanded) return;
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [expanded, handleClickOutside]);

  useEffect(() => {
    if (!expanded) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [expanded]);

  return (
    <div ref={containerRef} className="fixed bottom-24 right-4 z-40 flex flex-col items-center gap-3">
      <AnimatePresence>
        {expanded && actions.map((action, idx) => (
          <motion.div
            key={action.label}
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ delay: idx * 0.05, type: 'spring', stiffness: 400, damping: 25 }}
            className="relative group"
          >
            <div className={`absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-medium pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity ${
              darkMode ? 'bg-gray-700 text-gray-200' : 'bg-gray-800 text-white'
            }`}>
              {action.label}
            </div>
            <Button variant="ghost"
              onClick={action.action}
              aria-label={action.label}
              className={`w-11 h-11 rounded-full ${action.color} text-white shadow-lg flex items-center justify-center transition-transform active:scale-90`}
            >
              <action.icon className="w-5 h-5" />
            </Button>
          </motion.div>
        ))}
      </AnimatePresence>

      <motion.button
        onClick={() => setExpanded(prev => !prev)}
        animate={{ rotate: expanded ? 45 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-white transition-colors ${
          expanded
            ? 'bg-red-500 hover:bg-red-600'
            : 'bg-gradient-to-br from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600'
        }`}
      >
        {expanded ? (
          <X className="w-6 h-6" />
        ) : (
          <Plus className="w-6 h-6" />
        )}
      </motion.button>
    </div>
  );
};

export default QuickActions;

