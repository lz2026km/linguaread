import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Zap,
  Bookmark,
  FileText,
  StickyNote,
  ChevronRight,
  Timer,
  Target,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { useTranslation } from 'react-i18next';
import Button from '../ui/Button';


interface ReadingProgressSidebarProps {
  currentParagraph: number;
  totalParagraphs: number;
  sessionTimeSeconds: number;
  wordsPerMinute: number;
  bookmarks: Array<{ id: string; label: string; position: number }>;
  notes: Array<{ id: string; content: string; paragraphIndex: number }>;
  annotations: Array<{ id: string; text: string; position: number }>;
  onJumpToParagraph: (index: number) => void;
  onClose: () => void;
}

export default function ReadingProgressSidebar({
  currentParagraph,
  totalParagraphs,
  sessionTimeSeconds,
  wordsPerMinute,
  bookmarks,
  notes,
  annotations,
  onJumpToParagraph,
  onClose: _onClose,
}: ReadingProgressSidebarProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { t } = useTranslation();
  const progress = useMemo(
    () => (totalParagraphs > 0 ? Math.round((currentParagraph / totalParagraphs) * 100) : 0),
    [currentParagraph, totalParagraphs]
  );

  const estimatedRemaining = useMemo(() => {
    const remainingParagraphs = totalParagraphs - currentParagraph;
    const avgWordsPerParagraph = 50;
    const remainingWords = remainingParagraphs * avgWordsPerParagraph;
    const minutes = wordsPerMinute > 0 ? Math.ceil(remainingWords / wordsPerMinute) : 0;
    return minutes;
  }, [currentParagraph, totalParagraphs, wordsPerMinute]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) return `${hrs}h ${mins}m`;
    if (mins > 0) return `${mins}m ${secs}s`;
    return `${secs}s`;
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-indigo-500" />
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">{t('readerChrome.progress.title', 'Progress')}</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Overall Progress */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-text-muted">
              {t('readerChrome.progress.readingProgress', 'Reading Progress')}
            </span>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
              {progress}%
            </span>
          </div>
          <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              initial={prefersReducedMotion ? false : { width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
            />
          </div>
          <div className="flex items-center justify-between text-2xs text-text-muted">
            <span>{t('readerChrome.progress.paragraphOf', { current: currentParagraph, total: totalParagraphs, defaultValue: 'Paragraph {{current}} of {{total}}' })}</span>
            <span>{t('readerChrome.progress.remaining', { count: totalParagraphs - currentParagraph, defaultValue: '{{count}} remaining' })}</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="p-3 rounded-control bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/30"
          >
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-3.5 h-3.5 text-indigo-500" />
              <span className="text-2xs font-medium text-indigo-600 dark:text-indigo-400">
                {t('readerChrome.progress.session', 'Session')}
              </span>
            </div>
            <p className="text-lg font-bold text-indigo-700 dark:text-indigo-300">
              {formatTime(sessionTimeSeconds)}
            </p>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="p-3 rounded-control bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800/30"
          >
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-3.5 h-3.5 text-green-500" />
              <span className="text-2xs font-medium text-green-600 dark:text-green-400">
                {t('readerChrome.progress.wpm', 'WPM')}
              </span>
            </div>
            <p className="text-lg font-bold text-green-700 dark:text-green-300">
              {wordsPerMinute}
            </p>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="p-3 rounded-control bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800/30 col-span-2"
          >
            <div className="flex items-center gap-2 mb-1">
              <Timer className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-2xs font-medium text-amber-600 dark:text-amber-400">
                {t('readerChrome.progress.estRemaining', 'Est. Time Remaining')}
              </span>
            </div>
            <p className="text-lg font-bold text-amber-700 dark:text-amber-300">
              {estimatedRemaining > 0
                ? t('readerChrome.progress.minutesShort', { minutes: estimatedRemaining, defaultValue: '~{{minutes}} min' })
                : t('readerChrome.progress.almostDone', 'Almost done!')}
            </p>
          </motion.div>
        </div>

        {/* Bookmarks */}
        {bookmarks.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Bookmark className="w-3.5 h-3.5 text-amber-500" />
              <h3 className="text-xs font-semibold text-gray-700 dark:text-gray-200">
                {t('readerChrome.progress.bookmarks', { count: bookmarks.length, defaultValue: 'Bookmarks ({{count}})' })}
              </h3>
            </div>
            <div className="space-y-1">
              {bookmarks.slice(0, 5).map((bm) => (
                <Button variant="ghost"
                  key={bm.id}
                  onClick={() => onJumpToParagraph(bm.position)}
                  className="w-full flex items-center gap-2 px-2.5 py-2 text-left rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group"
                >
                  <Bookmark className="w-3 h-3 text-amber-400 shrink-0" />
                  <span className="text-xs text-gray-600 dark:text-text-muted truncate flex-1">
                    {bm.label}
                  </span>
                  <ChevronRight className="w-3 h-3 text-text-muted dark:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Notes */}
        {notes.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <StickyNote className="w-3.5 h-3.5 text-violet-500" />
              <h3 className="text-xs font-semibold text-gray-700 dark:text-gray-200">
                {t('readerChrome.progress.notes', { count: notes.length, defaultValue: 'Notes ({{count}})' })}
              </h3>
            </div>
            <div className="space-y-1">
              {notes.slice(0, 5).map((note) => (
                <Button variant="ghost"
                  key={note.id}
                  onClick={() => onJumpToParagraph(note.paragraphIndex)}
                  className="w-full flex items-start gap-2 px-2.5 py-2 text-left rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group"
                >
                  <StickyNote className="w-3 h-3 text-violet-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-gray-600 dark:text-text-muted line-clamp-2 flex-1">
                    {note.content}
                  </span>
                  <ChevronRight className="w-3 h-3 text-text-muted dark:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5" />
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Annotations */}
        {annotations.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-indigo-500" />
              <h3 className="text-xs font-semibold text-gray-700 dark:text-gray-200">
                {t('readerChrome.progress.annotations', { count: annotations.length, defaultValue: 'Annotations ({{count}})' })}
              </h3>
            </div>
            <div className="space-y-1">
              {annotations.slice(0, 5).map((ann) => (
                <Button variant="ghost"
                  key={ann.id}
                  onClick={() => onJumpToParagraph(ann.position)}
                  className="w-full flex items-start gap-2 px-2.5 py-2 text-left rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group"
                >
                  <FileText className="w-3 h-3 text-indigo-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-gray-600 dark:text-text-muted line-clamp-2 flex-1">
                    {ann.text}
                  </span>
                  <ChevronRight className="w-3 h-3 text-text-muted dark:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5" />
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Quick Jump */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-gray-700 dark:text-gray-200">
            {t('readerChrome.progress.quickJump', 'Quick Jump')}
          </h3>
          <div className="grid grid-cols-4 gap-1.5">
            {[0, 25, 50, 75].map((pct) => {
              const targetPara = Math.round((pct / 100) * totalParagraphs);
              return (
                <Button variant="outline"
                  key={pct}
                  onClick={() => onJumpToParagraph(targetPara)}
                  className="px-2 py-2 text-2xs font-medium text-gray-600 dark:text-text-muted bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  {pct}%
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
