import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

interface ReaderToolbarProps {
  fontSize: number;
  onFontSizeChange: (size: number) => void;
  fontFamily: string;
  onFontFamilyChange: (family: string) => void;
  lineHeight: number;
  onLineHeightChange: (value: number) => void;
  letterSpacing: number;
  onLetterSpacingChange: (value: number) => void;
  contentWidth: number;
  onContentWidthChange: (value: number) => void;
  showTranslation: boolean;
  onToggleTranslation: () => void;
  onToggleNightMode: () => void;
  onOpenBackgroundMenu: () => void;
  onToggleNotes: () => void;
  onToggleImmersive: () => void;
  onToggleStats: () => void;
  darkMode?: boolean;
}

const fontFamilies = [
  { name: 'serif', value: 'Georgia, "Times New Roman", serif' },
  { name: 'sans', value: 'Inter, "Helvetica Neue", sans-serif' },
  { name: 'mono', value: '"Fira Code", "Source Code Pro", monospace' },
];

export const ReaderToolbar: React.FC<ReaderToolbarProps> = ({
  fontSize,
  onFontSizeChange,
  fontFamily,
  onFontFamilyChange,
  lineHeight,
  onLineHeightChange,
  letterSpacing,
  onLetterSpacingChange,
  contentWidth,
  onContentWidthChange,
  showTranslation,
  onToggleTranslation,
  onToggleNightMode,
  onOpenBackgroundMenu,
  onToggleNotes,
  onToggleImmersive,
  onToggleStats,
  darkMode = false,
}) => {
  const { t } = useTranslation();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [showFontMenu, setShowFontMenu] = useState(false);
  const fontMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (fontMenuRef.current && !fontMenuRef.current.contains(event.target as Node)) {
        setShowFontMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const cycleFontFamily = () => {
    const currentIndex = fontFamilies.findIndex((f) => f.name === fontFamily);
    const nextIndex = (currentIndex + 1) % fontFamilies.length;
    onFontFamilyChange(fontFamilies[nextIndex].name);
  };

  const buttonClass = `
    p-2 rounded-lg transition-all duration-150 
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2
    active:scale-90
    ${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}
  `;

  const activeButtonClass = `
    p-2 rounded-lg transition-all duration-150 
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2
    active:scale-90
    ${darkMode ? 'bg-indigo-600 text-white' : 'bg-indigo-500 text-white'}
  `;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
      className={`flex flex-wrap items-center gap-2 p-3 rounded-xl shadow-lg ${
        darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
      }`}
    >
      {/* Font Size Controls */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => onFontSizeChange(Math.max(12, fontSize - 2))}
          className={buttonClass}
          aria-label={t('reader.decreaseFontSize')}
        >
          A-
        </button>
        <span className={`text-sm font-medium min-w-[3rem] text-center ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          {fontSize}px
        </span>
        <button
          onClick={() => onFontSizeChange(Math.min(32, fontSize + 2))}
          className={buttonClass}
          aria-label={t('reader.increaseFontSize')}
        >
          A+
        </button>
      </div>

      <div className={`w-px h-6 ${darkMode ? 'bg-gray-600' : 'bg-gray-300'}`} />

      {/* Font Family */}
      <div className="relative" ref={fontMenuRef}>
        <button
          onClick={() => setShowFontMenu(!showFontMenu)}
          className={buttonClass}
          aria-label={t('reader.changeFontFamily')}
        >
          <span style={{ fontFamily: fontFamilies.find((f) => f.name === fontFamily)?.value }}>
            Aa
          </span>
        </button>
        <AnimatePresence>
          {showFontMenu && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
              className={`absolute top-full left-0 mt-2 py-2 rounded-lg shadow-xl z-50 ${
                darkMode ? 'bg-gray-700 border border-gray-600' : 'bg-white border border-gray-200'
              }`}
            >
              {fontFamilies.map((f) => (
                <button
                  key={f.name}
                  onClick={() => {
                    onFontFamilyChange(f.name);
                    setShowFontMenu(false);
                  }}
                  className={`block w-full px-4 py-2 text-left text-sm transition-colors ${
                    fontFamily === f.name
                      ? darkMode
                        ? 'bg-indigo-600 text-white'
                        : 'bg-indigo-50 text-indigo-600'
                      : darkMode
                      ? 'hover:bg-gray-600 text-gray-200'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                  style={{ fontFamily: f.value }}
                >
                  {t(`reader.fontFamily.${f.name}`)}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className={`w-px h-6 ${darkMode ? 'bg-gray-600' : 'bg-gray-300'}`} />

      {/* Typography: line height / letter spacing / content width */}
      <div className={`w-full space-y-1.5 rounded-lg p-2 ${darkMode ? 'bg-gray-700/60' : 'bg-gray-50'}`}>
        <label className="flex items-center gap-2 text-xs">
          <span className={`w-16 shrink-0 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>行高</span>
          <input
            type="range"
            min={1.4}
            max={2.2}
            step={0.1}
            value={lineHeight}
            onChange={(e) => onLineHeightChange(Number(e.target.value))}
            className="flex-1 accent-indigo-500"
            aria-label="行高"
          />
          <span className={`w-10 text-right tabular-nums ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {lineHeight.toFixed(1)}
          </span>
        </label>
        <label className="flex items-center gap-2 text-xs">
          <span className={`w-16 shrink-0 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>字间距</span>
          <input
            type="range"
            min={0}
            max={0.08}
            step={0.01}
            value={letterSpacing}
            onChange={(e) => onLetterSpacingChange(Number(e.target.value))}
            className="flex-1 accent-indigo-500"
            aria-label="字间距"
          />
          <span className={`w-10 text-right tabular-nums ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {letterSpacing.toFixed(2)}
          </span>
        </label>
        <label className="flex items-center gap-2 text-xs">
          <span className={`w-16 shrink-0 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>内容宽度</span>
          <input
            type="range"
            min={640}
            max={900}
            step={20}
            value={contentWidth}
            onChange={(e) => onContentWidthChange(Number(e.target.value))}
            className="flex-1 accent-indigo-500"
            aria-label="内容宽度"
          />
          <span className={`w-10 text-right tabular-nums ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {contentWidth}
          </span>
        </label>
      </div>

      <div className={`w-px h-6 ${darkMode ? 'bg-gray-600' : 'bg-gray-300'}`} />

      {/* Toggle Buttons */}
      <button
        onClick={onToggleNightMode}
        className={darkMode ? activeButtonClass : buttonClass}
        aria-label={darkMode ? t('reader.dayMode') : t('reader.nightMode')}
        aria-pressed={darkMode}
      >
        {darkMode ? '🌙' : '☀️'}
      </button>

      <button
        onClick={onOpenBackgroundMenu}
        className={buttonClass}
        aria-label={t('reader.changeBackground')}
      >
        🎨
      </button>

      <button
        onClick={onToggleTranslation}
        className={showTranslation ? activeButtonClass : buttonClass}
        aria-label={showTranslation ? t('reader.hideTranslation') : t('reader.showTranslation')}
        aria-pressed={showTranslation}
      >
        🌐
      </button>

      <button
        onClick={onToggleNotes}
        className={buttonClass}
        aria-label={t('reader.toggleNotes')}
      >
        📝
      </button>

      <div className={`w-px h-6 ${darkMode ? 'bg-gray-600' : 'bg-gray-300'}`} />

      <button
        onClick={onToggleImmersive}
        className={buttonClass}
        aria-label={t('reader.toggleImmersive')}
      >
        📖
      </button>

      <button
        onClick={onToggleStats}
        className={buttonClass}
        aria-label={t('reader.toggleStats')}
      >
        📊
      </button>
    </motion.div>
  );
};

export default ReaderToolbar;