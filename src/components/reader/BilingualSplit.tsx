import React, { useRef, useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { useSyncedState } from '../../hooks/useSyncedState';
import { alignSentences, splitParagraphs } from './readerText';
import { getTTSKaraokeService } from '../../services/ttsKaraoke';
import { copyText } from './clipboard';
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
  /** Save a row as a note. The index is the aligned sentence or paragraph index. */
  onSaveNote?: (text: string, index: number) => void;
}

const SYNC_KEY_ATTR = 'data-sync-key';

export const BilingualSplit: React.FC<BilingualSplitProps> = ({
  englishText,
  chineseText,
  mode: modeProp,
  onModeChange,
  typography,
  darkMode = false,
  aligned = false,
  onSaveNote,
}) => {
  const { t } = useTranslation();
  const prefersReducedMotion = usePrefersReducedMotion();
  // Keep the internal mode in sync when the page changes its prop.
  const [internalMode, setInternalMode] = useSyncedState<'side-by-side' | 'stacked'>(
    modeProp ?? 'side-by-side'
  );
  const [narrow, setNarrow] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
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
      for (const entry of entries) {
        const effectiveNarrow = entry.contentRect.width < 560;
        setNarrow((previous) => (previous === effectiveNarrow ? previous : effectiveNarrow));
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  /** First visible row key in a container, used to align both panes by id. */
  const findFirstVisibleKey = (container: HTMLElement): string | null => {
    const rows = Array.from(container.querySelectorAll<HTMLElement>(`[${SYNC_KEY_ATTR}]`));
    if (rows.length === 0) return null;
    const containerTop = container.getBoundingClientRect().top;
    for (const row of rows) {
      const top = row.getBoundingClientRect().top - containerTop;
      if (top >= -2) return row.getAttribute(SYNC_KEY_ATTR);
    }
    return rows[rows.length - 1]?.getAttribute(SYNC_KEY_ATTR) ?? null;
  };

  const handleScroll = useCallback((source: 'english' | 'chinese') => {
    if (isSyncingRef.current) return;
    const sourceContainer =
      source === 'english' ? englishContainerRef.current : chineseContainerRef.current;
    const targetContainer =
      source === 'english' ? chineseContainerRef.current : englishContainerRef.current;
    if (!sourceContainer || !targetContainer) return;

    const key = findFirstVisibleKey(sourceContainer);
    if (!key) return;
    const targetRow = targetContainer.querySelector<HTMLElement>(
      `[${SYNC_KEY_ATTR}="${CSS.escape(key)}"]`
    );
    if (!targetRow) return;

    const delta =
      targetRow.getBoundingClientRect().top - targetContainer.getBoundingClientRect().top;
    isSyncingRef.current = true;
    targetContainer.scrollTop += delta;
    setActiveKey(key);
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

  const formatParagraphs = (
    paragraphs: string[],
    language: 'en' | 'zh'
  ) =>
    paragraphs.map((paragraph, index) => {
      const key = `p-${index}`;
      return (
        <div
          key={key}
          {...{ [SYNC_KEY_ATTR]: key }}
          className={`mb-4 rounded-lg p-1 transition-colors ${
            activeKey === key ? (darkMode ? 'bg-gray-700/50' : 'bg-indigo-50/70') : ''
          }`}
        >
          <p className="leading-relaxed" style={textStyle}>
            {paragraph}
          </p>
          {onSaveNote && (
            <Button
              variant="ghost"
              onClick={() => onSaveNote(paragraph, index)}
              className="mt-1 text-2xs text-text-muted hover:text-indigo-500"
              aria-label={`保存${language === 'en' ? '英文' : '中文'}第 ${index + 1} 段为笔记`}
            >
              存为笔记
            </Button>
          )}
        </div>
      );
    });

  const effectiveMode = narrow ? 'stacked' : mode;
  const modeLabel =
    effectiveMode === 'side-by-side' ? t('reader.stackedView') : t('reader.splitView');

  const speakRow = (text: string) => {
    try {
      getTTSKaraokeService().speakOnce(text, { lang: 'en-US' });
    } catch {
      // speech unavailable
    }
  };

  const saveRow = (pair: { en: string; zh?: string }, index: number) => {
    const text = `${pair.en}${pair.zh ? `\n${pair.zh}` : ''}`;
    if (onSaveNote) onSaveNote(text, index);
  };

  return (
    <div ref={containerRef} className="w-full">
      <div className="mb-4 flex items-center justify-end gap-2">
        {narrow && (
          <span className="text-2xs text-text-muted" role="status">
            窄屏已自动切换为上下布局
          </span>
        )}
        <Button variant="ghost"
          onClick={toggleMode}
          className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-95"
          aria-label={`${modeLabel}（当前${effectiveMode === 'side-by-side' ? '并排' : '上下'}布局）`}
        >
          {modeLabel}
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
                effectiveMode === 'stacked' ? 'max-h-[50vh] overflow-y-auto' : 'max-h-[70vh] overflow-y-auto pr-1'
              }`}
            >
              {aligned
                ? sentencePairs.map((pair, index) => {
                    const key = `s-${index}`;
                    return (
                      <div
                        key={key}
                        {...{ [SYNC_KEY_ATTR]: key }}
                        className={`mb-4 rounded-lg p-1 transition-colors ${
                          activeKey === key ? (darkMode ? 'bg-gray-700/50' : 'bg-indigo-50/70') : ''
                        }`}
                      >
                        <p className="leading-relaxed" style={textStyle}>{pair.en}</p>
                        <div className="mt-1 flex flex-wrap gap-2">
                          <Button
                            variant="ghost"
                            onClick={() => speakRow(pair.en)}
                            className="text-2xs text-text-muted hover:text-indigo-500"
                          >
                            朗读
                          </Button>
                          <Button
                            variant="ghost"
                            onClick={() => void copyText(`${pair.en}\n${pair.zh ?? ''}`)}
                            className="text-2xs text-text-muted hover:text-indigo-500"
                          >
                            复制
                          </Button>
                          {onSaveNote && (
                            <Button
                              variant="ghost"
                              onClick={() => saveRow(pair, index)}
                              className="text-2xs text-text-muted hover:text-indigo-500"
                            >
                              存为笔记
                            </Button>
                          )}
                          {typeof pair.confidence === 'number' && pair.confidence < 0.4 && (
                            <span className="text-2xs text-amber-500" title="机器对齐置信度较低">
                              低置信对齐
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                : formatParagraphs(enParagraphs, 'en')}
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
                effectiveMode === 'stacked' ? 'max-h-[50vh] overflow-y-auto' : 'max-h-[70vh] overflow-y-auto pr-1'
              }`}
            >
              {aligned
                ? sentencePairs.map((pair, index) => {
                    const key = `s-${index}`;
                    return (
                      <div
                        key={key}
                        {...{ [SYNC_KEY_ATTR]: key }}
                        className={`mb-4 rounded-lg p-1 transition-colors ${
                          activeKey === key ? (darkMode ? 'bg-gray-700/50' : 'bg-indigo-50/70') : ''
                        }`}
                      >
                        <p
                          className="leading-relaxed text-indigo-700 dark:text-indigo-300"
                          style={textStyle}
                        >
                          {pair.zh || '—'}
                        </p>
                      </div>
                    );
                  })
                : formatParagraphs(zhParagraphs, 'zh')}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {!aligned && zhParagraphs.length !== enParagraphs.length && (
        <p className="mt-3 text-xs text-amber-500">
          原文与译文段落数量不一致（{enParagraphs.length} / {zhParagraphs.length}），已按顺序展示；可开启逐句对齐模式获得更精确的对照。
        </p>
      )}
    </div>
  );
};

export default BilingualSplit;
