import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useApp } from '../../context/useApp';
import { useScreenReader } from './useScreenReader';
import { safeGet, safeSet } from '../../utils/storage';
import Button from '../ui/Button';


const HIGH_CONTRAST_KEY = 'linguaread_high_contrast';

interface HighContrastToggleProps {
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const HighContrastToggle: React.FC<HighContrastToggleProps> = ({ showLabel = false, size = 'md' }) => {
  const { darkMode } = useApp();
  const { announce } = useScreenReader();
  const [enabled, setEnabled] = useState(() => {
    return safeGet<boolean>(HIGH_CONTRAST_KEY, false);
  });

  useEffect(() => {
    if (enabled) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
    safeSet(HIGH_CONTRAST_KEY, enabled);
  }, [enabled]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-contrast: more)');
    if (mediaQuery.matches && !enabled) {
      setEnabled(true);
    }
    const handler = (e: MediaQueryListEvent) => {
      if (e.matches) setEnabled(true);
    };
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [enabled]);

  const toggle = useCallback(() => {
    setEnabled(prev => {
      const next = !prev;
      announce(next ? '高对比度模式已开启' : '高对比度模式已关闭');
      return next;
    });
  }, [announce]);

  const sizeClasses = {
    sm: 'w-8 h-5',
    md: 'w-11 h-6',
    lg: 'w-14 h-7',
  };

  const thumbClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <div className="flex items-center gap-3">
      <Button variant="ghost"
        onClick={toggle}
        role="switch"
        aria-checked={enabled}
        aria-label="高对比度模式"
        className={`btn-press relative inline-flex items-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500 ${
          sizeClasses[size]
        } ${enabled ? 'bg-indigo-600' : darkMode ? 'bg-gray-600' : 'bg-gray-300'}`}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className={`${thumbClasses[size]} rounded-full bg-white shadow-e1 ${
            enabled
              ? size === 'sm' ? 'ml-4' : size === 'md' ? 'ml-6' : 'ml-8'
              : 'ml-1'
          }`}
        />
      </Button>

      <div className="flex items-center gap-2">
        {enabled ? (
          <Eye className={`w-4 h-4 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
        ) : (
          <EyeOff className={`w-4 h-4 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`} />
        )}
        {showLabel && (
          <span className={`text-sm ${darkMode ? 'text-text-muted' : 'text-gray-700'}`}>
            高对比度
          </span>
        )}
      </div>
    </div>
  );
};

export default HighContrastToggle;
