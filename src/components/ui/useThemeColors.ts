import { useApp } from '../../context/useApp';

export function useThemeColors() {
  const { darkMode } = useApp();

  return {
    darkMode,
    bg: darkMode ? 'bg-gray-900' : 'bg-gray-50',
    card: darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200',
    text: darkMode ? 'text-gray-100' : 'text-gray-800',
    textSecondary: darkMode ? 'text-text-muted' : 'text-text-muted',
    input: darkMode
      ? 'bg-gray-800 border-gray-600 text-white'
      : 'bg-white border-gray-300 text-gray-900',
    hover: darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100',
    border: darkMode ? 'border-gray-700' : 'border-gray-200',
  };
}

export default useThemeColors;

