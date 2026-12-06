import { useApp } from '../../context/useApp';

/**
 * Convenience class bundles backed by the semantic tokens in index.css.
 * `darkMode` is still returned for callers that need a boolean (icons, charts),
 * but the class strings themselves adapt through CSS variables.
 */
export function useThemeColors() {
  const { darkMode } = useApp();

  return {
    darkMode,
    bg: 'bg-surface-raised',
    card: 'bg-surface border-subtle',
    text: 'text-text-primary',
    textSecondary: 'text-text-secondary',
    input: 'bg-surface border-default text-text-primary',
    hover: 'hover:bg-surface-raised',
    border: 'border-default',
  };
}

export default useThemeColors;
