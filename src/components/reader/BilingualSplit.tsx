import React, { useRef, useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

interface BilingualSplitProps {
  englishText: string;
  chineseText: string;
  mode?: 'side-by-side' | 'stacked';
}

export const BilingualSplit: React.FC<BilingualSplitProps> = ({
  englishText,
  chineseText,
  mode: initialMode = 'side-by-side',
}) => {
  const { t } = useTranslation();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [mode, setMode] = useState(initialMode);
  const [isMobile, setIsMobile] = useState(false);
  const englishContainerRef = useRef<HTMLDivElement>(null);
  const chineseContainerRef = useRef<HTMLDivElement>(null);
  const isSyncingRef = useRef(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setMode('stacked');
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleScroll = useCallback(
    (source: 'english' | 'chinese') => {
      if (isSyncingRef.current) return;
      
      const sourceContainer = source === 'english' ? englishContainerRef.current : chineseContainerRef.current;
      const targetContainer = source === 'english' ? chineseContainerRef.current : englishContainerRef.current;
      
      if (!sourceContainer || !targetContainer) return;
      
      const { scrollTop, scrollHeight, clientHeight } = sourceContainer;
      const scrollPercentage = scrollTop / (scrollHeight - clientHeight || 1);
      
      isSyncingRef.current = true;
      
      const targetScrollHeight = targetContainer.scrollHeight - targetContainer.clientHeight;
      targetContainer.scrollTop = scrollPercentage * targetScrollHeight;
      
      setTimeout(() => {
        isSyncingRef.current = false;
      }, 50);
    },
    []
  );

  useEffect(() => {
    const englishContainer = englishContainerRef.current;
    const chineseContainer = chineseContainerRef.current;
    
    if (!englishContainer || !chineseContainer) return;
    
    const handleEnglishScroll = () => handleScroll('english');
    const handleChineseScroll = () => handleScroll('chinese');
    
    englishContainer.addEventListener('scroll', handleEnglishScroll, { passive: true });
    chineseContainer.addEventListener('scroll', handleChineseScroll, { passive: true });
    
    return () => {
      englishContainer.removeEventListener('scroll', handleEnglishScroll);
      chineseContainer.removeEventListener('scroll', handleChineseScroll);
    };
  }, [handleScroll]);

  const toggleMode = () => {
    setMode((prev) => (prev === 'side-by-side' ? 'stacked' : 'side-by-side'));
  };

  const formatText = (text: string): React.ReactNode[] => {
    return text.split('\n').map((paragraph, index) => (
      <React.Fragment key={index}>
        {paragraph.trim() && (
          <p className="mb-4 leading-relaxed">{paragraph}</p>
        )}
      </React.Fragment>
    ));
  };

  return (
    <div className="w-full">
      {/* Mode Toggle */}
      <div className="flex justify-end mb-4">
        <button
          onClick={toggleMode}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-lg transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-95"
          aria-label={t('reader.toggleBilingualMode')}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mode === 'side-by-side' ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
              />
            )}
          </svg>
          {mode === 'side-by-side' ? t('reader.stackedView') : t('reader.splitView')}
        </button>
      </div>

      {/* Content Area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          className={`${
            mode === 'side-by-side'
              ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
              : 'flex flex-col gap-6'
          }`}
        >
          {/* English Column */}
          <div className={`${mode === 'side-by-side' ? 'border-r border-gray-200 dark:border-gray-700 pr-6' : ''}`}>
            <div className="mb-3 flex items-center gap-2">
              <span className="text-lg">🇬🇧</span>
              <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                {t('reader.english')}
              </h3>
            </div>
            <div
              ref={englishContainerRef}
              className={`prose prose-lg max-w-none dark:prose-invert ${
                mode === 'stacked' ? 'max-h-[50vh] overflow-y-auto' : ''
              }`}
            >
              {formatText(englishText)}
            </div>
          </div>

          {/* Chinese Column */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="text-lg">🇨🇳</span>
              <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                {t('reader.chinese')}
              </h3>
            </div>
            <div
              ref={chineseContainerRef}
              className={`prose prose-lg max-w-none dark:prose-invert ${
                mode === 'stacked' ? 'max-h-[50vh] overflow-y-auto' : ''
              }`}
            >
              {formatText(chineseText)}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default BilingualSplit;