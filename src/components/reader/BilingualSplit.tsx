import React, { useRef, useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { alignSentences, splitParagraphs } from './readerText';
import type { TranslationTypography } from './TranslationPanel';
import Button from '../ui/Button';


interface BilingualSplitProps {
  englishText: string;
  chineseText: string;
  mode?: 'side-by-side' | 'stacked';
  onModeChange?: (mode: 'side-by-side' | 'stacked') => void;
  typography?: TranslationTypography;
  darkMode?: boolean;
  /** Show length-aware aligned sentence pairs instead of whole paragraphs. */
  aligned?: boolean;
}

export const BilingualSplit: React.FC<BilingualSplitProps> = ({
  englishText,
  chineseText,
  mode: modeProp,
  onModeChange,
  typography,
  darkMode = false,
  aligned = false,
}) => {
  const { t } = useTranslation();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [internalMode, setInternalMode] = useState<'side-by-side' | 'stacked'>(
    modeProp ?? 'side-by-side'
  );
  const [narrow, setNarrow] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const englishContainerRef = useRef<HTMLDivElement>(null);
  const chineseContainerRef = useRef<HTMLDivElement>(null);
  const isSyncingRef = useRef(false);
  const mode = modeProp ?? internalMode;

  useEffect(() => {
    const check = () => setNarrow(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) setNarrow(entry.contentRect.width < 560);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleScroll = useCallback((source: 'english' | 'chinese') => {
    if (isSyncingRef.current) return;
    const sourceContainer =
      source === 'english' ? englishContainerRef.current : chineseContainerRef.current;
    const targetContainer =
      source === 'english' ? chineseContainerRef.current : englishContainerRef.current;
    if (!sourceContainer || !targetContainer) return;

    const { scrollTop, scrollHeight, clientHeight } = sourceContainer;
    const percentage = scrollTop / (scrollHeight - clientHeight || 1);
    isSyncingRef.current = true;
    targetContainer.scrollTop = percentage * (targetContainer.scrollHeight - targetContainer.clientHeight);
    window.setTimeout(() => {
      isSyncingRef.current = false;
    }, 50);
  }, []);

  useEffect(() => {
    const englishContainer = englishContainerRef.current;
    const chineseContainer = chineseContainerRef.current;
    if (!englishContainer || !chineseContainer) return;
    const onEnglish = () => handleScroll('english');
    const onChinese = () => handleScroll('chinese');
    englishContainer.addEventListener('scroll', onEnglish, { passive: true });
    chineseContainer.addEventListener('scroll', onChinese, { passive: true });
    return () => {
      englishContainer.removeEventListener('scroll', onEnglish);
      chineseContainer.removeEventListener('scroll', onChinese);
    };
  }, [handleScroll]);

  const toggleMode = () => {
    const next = mode === 'side-by-side' ? 'stacked' : 'side-by-side';
    if (modeProp === undefined) setInternalMode(next);
    onModeChange?.(next);
  };

  const textStyle: React.CSSProperties = {
    lineHeight: typography?.lineHeight ?? 1.7,
    letterSpacing: `${typography?.letterSpacing ?? 0}em`,
    fontFamily: typography?.fontFamily,
  };

  const enParagraphs = React.useMemo(() => splitParagraphs(englishText), [englishText]);
  const zhParagraphs = React.useMemo(() => splitParagraphs(chineseText), [chineseText]);
  const sentencePairs = React.useMemo(
    () => (aligned ? alignSentences(englishText, chineseText) : []),
    [aligned, englishText, chineseText]
  );

  const formatParagraphs = (paragraphs: string[]) =>
    paragraphs.map((paragraph, index) => (
      <p key={index} className="mb-4 leading-relaxed" style={textStyle}>
        {paragraph}
      </p>
    ));

  const effectiveMode = narrow ? 'stacked' : mode;

  return (
    <div ref={containerRef} className="w-full">
      <div className="mb-4 flex justify-end">
        <Button variant="ghost"
          onClick={toggleMode}
          className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-95"
          aria-label={t('reader.toggleBilingualMode')}
        >
          {mode === 'side-by-side' ? t('reader.stackedView') : t('reader.splitView')}
        </Button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={effectiveMode}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          className={
            effectiveMode === 'side-by-side'
              ? 'grid grid-cols-1 gap-6 md:grid-cols-2'
              : 'flex flex-col gap-6'
          }
        >
          <div
            className={
              effectiveMode === 'side-by-side'
                ? `border-r pr-6 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`
                : ''
            }
          >
            <div className="mb-3 flex items-center gap-2">
              <span className="text-lg">🇬🇧</span>
              <h3 className="text-sm font-semibold text-gray-600 dark:text-text-muted">
                {t('reader.english')}
              </h3>
            </div>
            <div
              ref={englishContainerRef}
              className={`prose prose-lg max-w-none dark:prose-invert ${
                effectiveMode === 'stacked' ? 'max-h-[50vh] overflow-y-auto' : ''
              }`}
            >
              {aligned
                ? sentencePairs.map((pair, index) => (
                    <p key={index} className="mb-4 leading-relaxed" style={textStyle}>
                      {pair.en}
                    </p>
                  ))
                : formatParagraphs(enParagraphs)}
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="text-lg">🇨🇳</span>
              <h3 className="text-sm font-semibold text-gray-600 dark:text-text-muted">
                {t('reader.chinese')}
              </h3>
            </div>
            <div
              ref={chineseContainerRef}
              className={`prose prose-lg max-w-none dark:prose-invert ${
                effectiveMode === 'stacked' ? 'max-h-[50vh] overflow-y-auto' : ''
              }`}
            >
              {aligned
                ? sentencePairs.map((pair, index) => (
                    <p key={index} className="mb-4 leading-relaxed text-indigo-700 dark:text-indigo-300" style={textStyle}>
                      {pair.zh || '—'}
                    </p>
                  ))
                : formatParagraphs(zhParagraphs)}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {!aligned && zhParagraphs.length !== enParagraphs.length && (
        <p className="mt-3 text-xs text-amber-500">
          原文与译文段落数量不一致，已按顺序展示；可开启逐句对齐模式获得更精确的对照。
        </p>
      )}
    </div>
  );
};

export default BilingualSplit;
