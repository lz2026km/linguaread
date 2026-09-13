import { useMemo } from 'react';
import { useApp } from '../context/useApp';

export function useThemedStyles() {
  const { darkMode } = useApp();

  return useMemo(() => ({
    darkMode,
    bg: darkMode ? 'bg-gray-900' : 'bg-gray-50',
    bgPage: darkMode ? 'bg-gray-950' : 'bg-gray-50',
    card: darkMode
      ? 'bg-gray-800 border-gray-700'
      : 'bg-white border-gray-100',
    cardHover: darkMode
      ? 'bg-gray-800 border-gray-700 hover:bg-gray-750'
      : 'bg-white border-gray-100 hover:bg-gray-50',
    text: darkMode ? 'text-gray-100' : 'text-gray-800',
    textSecondary: darkMode ? 'text-gray-400' : 'text-gray-500',
    textMuted: darkMode ? 'text-gray-500' : 'text-gray-400',
    border: darkMode ? 'border-gray-700' : 'border-gray-200',
    borderLight: darkMode ? 'border-gray-800' : 'border-gray-100',
    hover: darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100',
    hoverText: darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900',
    input: darkMode
      ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400'
      : 'bg-white border-gray-200 text-gray-800 placeholder-gray-400',
    shadow: darkMode ? 'shadow-gray-900/30' : 'shadow-gray-200/50',
    overlay: 'bg-black/50 backdrop-blur-sm',
    badge: darkMode
      ? 'bg-gray-700 text-gray-300'
      : 'bg-gray-100 text-gray-600',
    icon: darkMode ? 'text-gray-400' : 'text-gray-500',
    iconActive: darkMode ? 'text-indigo-400' : 'text-indigo-600',
    primary: 'text-indigo-600 dark:text-indigo-400',
    primaryBg: darkMode
      ? 'bg-indigo-500/10 text-indigo-400'
      : 'bg-indigo-50 text-indigo-600',
    danger: 'text-red-600 dark:text-red-400',
    success: 'text-green-600 dark:text-green-400',
    divider: darkMode ? 'border-gray-700' : 'border-gray-200',
    nav: darkMode
      ? 'bg-gray-900/80 backdrop-blur-xl border-gray-700/50'
      : 'bg-white/80 backdrop-blur-xl border-gray-200/50',
  }), [darkMode]);
}

