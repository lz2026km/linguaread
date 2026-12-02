import React, { useMemo, useState } from 'react';
import { X, BarChart3, Target, Tags, Quote, ListFilter } from 'lucide-react';
import FocusTrap from '../ui/FocusTrap';
import ReadingProgressSidebar from './ReadingProgressSidebar';
import ReadingGoalsWidget from './ReadingGoalsWidget';
import AnnotationSidebar, { type AnnotationItem } from './AnnotationSidebar';
import HighlightTaxonomy from './HighlightTaxonomy';
import Citations from './Citations';
import type { Note } from '../../utils/storage';
import {
  getFavoriteWords,
  getReadArticlesCount,
  getReadingTime,
  getStreakData,
  safeGet,
  safeSet,
} from '../../utils/storage';
import { downloadFile } from '../../services/annotations';
import Button from '../ui/Button';


type ToolTab = 'progress' | 'goals' | 'annotations' | 'categories' | 'citations';

interface ReadingToolsDrawerProps {
  open: boolean;
  article: { title: string; author: string; createdAt?: string };
  totalParagraphs: number;
  currentParagraph: number;
  sessionSeconds: number;
  wordsPerMinute: number;
  notes: Note[];
  bookmarks: Array<{ id: string; position: number; articleTitleZh?: string; articleTitle?: string }>;
  darkMode?: boolean;
  onJump: (index: number) => void;
  onDeleteNote: (id: string) => void;
  onClose: () => void;
}

const CATEGORY_KEY = 'linguaread_note_categories';

/** Reader-side drawer that hosts all five reading-tool widgets in one place. */
const ReadingToolsDrawer: React.FC<ReadingToolsDrawerProps> = ({
  open,
  article,
  totalParagraphs,
  currentParagraph,
  sessionSeconds,
  wordsPerMinute,
  notes,
  bookmarks,
  darkMode = false,
  onJump,
  onDeleteNote,
  onClose,
}) => {
  const [tab, setTab] = useState<ToolTab>('progress');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categoryMap, setCategoryMap] = useState<Record<string, string>>(() =>
    safeGet<Record<string, string>>(CATEGORY_KEY, {})
  );

  const annotations = useMemo<AnnotationItem[]>(
    () =>
      notes.map((note) => ({
        id: note.id,
        text: note.highlightText || note.content,
        category:
          categoryMap[note.id] ??
          (note.highlightType === 'word'
            ? '生词'
            : note.highlightType === 'paragraph'
              ? '重点'
              : '佳句'),
        note: note.highlightComment || (note.highlightText ? note.content : undefined),
        position: note.paragraphIndex,
        createdAt: note.createdAt,
      })),
    [notes, categoryMap]
  );

  const goals = useMemo(
    () => ({
      dailyReading: {
        current: Math.round(getReadingTime() / 60),
        target: 20,
      },
      weeklyArticles: { current: getReadArticlesCount(), target: 7 },
      monthlyVocab: { current: getFavoriteWords().length, target: 100 },
      streakGoal: { current: getStreakData().currentStreak, target: 7 },
    }),
    []
  );

  const persistCategoryMap = (next: Record<string, string>) => {
    setCategoryMap(next);
    safeSet(CATEGORY_KEY, next);
  };

  if (!open) return null;

  const tabs: Array<{ id: ToolTab; label: string; icon: React.ReactNode }> = [
    { id: 'progress', label: '进度', icon: <BarChart3 className="h-4 w-4" /> },
    { id: 'goals', label: '目标', icon: <Target className="h-4 w-4" /> },
    { id: 'annotations', label: '标注', icon: <ListFilter className="h-4 w-4" /> },
    { id: 'categories', label: '分类', icon: <Tags className="h-4 w-4" /> },
    { id: 'citations', label: '引用', icon: <Quote className="h-4 w-4" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden="true" />
      <FocusTrap
        active={open}
        onEscape={onClose}
        className={`relative flex h-full w-full max-w-sm flex-col shadow-2xl outline-none ${
          darkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-800'
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 dark:border-gray-700">
          <h2 className="text-sm font-semibold">阅读工具箱</h2>
          <div className="flex items-center gap-1">
            <Button variant="ghost"
              type="button"
              onClick={() => {
                const bundle: Record<string, unknown> = {};
                try {
                  for (let i = 0; i < localStorage.length; i += 1) {
                    const key = localStorage.key(i);
                    if (key?.startsWith('linguaread_')) {
                      const raw = localStorage.getItem(key);
                      if (raw) bundle[key] = JSON.parse(raw);
                    }
                  }
                } catch {
                  // ignore unreadable entries
                }
                downloadFile(
                  JSON.stringify({ exportedAt: new Date().toISOString(), data: bundle }, null, 2),
                  'linguaread-reading-data-bundle.json',
                  'application/json'
                );
              }}
              className="rounded-lg px-2 py-1 text-xs text-indigo-500 hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="导出完整阅读数据"
              title="导出完整阅读数据"
            >
              导出数据
            </Button>
            <Button variant="ghost"
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label="关闭阅读工具箱"
          >
            <X className="h-4 w-4" />
          </Button>
          </div>
        </div>

        <div className="flex gap-1 overflow-x-auto border-b border-gray-200 px-2 py-2 dark:border-gray-700">
          {tabs.map((item) => (
            <Button variant="ghost"
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                tab === item.id
                  ? 'bg-indigo-500 text-white'
                  : darkMode
                    ? 'bg-gray-700 text-text-muted hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {item.icon}
              {item.label}
            </Button>
          ))}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          {tab === 'progress' && (
            <ReadingProgressSidebar
              currentParagraph={currentParagraph}
              totalParagraphs={totalParagraphs}
              sessionTimeSeconds={sessionSeconds}
              wordsPerMinute={wordsPerMinute}
              bookmarks={bookmarks.map((bookmark) => ({
                id: bookmark.id,
                label: bookmark.articleTitleZh || bookmark.articleTitle || '书签',
                position: bookmark.position,
              }))}
              notes={notes.map((note) => ({
                id: note.id,
                content: note.content,
                paragraphIndex: note.paragraphIndex,
              }))}
              annotations={annotations.map((annotation) => ({
                id: annotation.id,
                text: annotation.text,
                position: annotation.position ?? 0,
              }))}
              onJumpToParagraph={onJump}
              onClose={onClose}
            />
          )}
          {tab === 'goals' && <ReadingGoalsWidget goals={goals} />}
          {tab === 'annotations' && (
            <AnnotationSidebar
              annotations={annotations}
              onUpdate={(id, data) => {
                if (data.category) {
                  persistCategoryMap({ ...categoryMap, [id]: data.category });
                }
              }}
              onDelete={(id) => onDeleteNote(id)}
              onBulkDelete={(ids) => ids.forEach(onDeleteNote)}
              onExport={(items) => {
                downloadFile(
                  JSON.stringify(items, null, 2),
                  `linguaread-annotations-${article.title}.json`,
                  'application/json'
                );
              }}
              onClose={onClose}
            />
          )}
          {tab === 'categories' && (
            <HighlightTaxonomy selectedCategory={selectedCategory} onCategorySelect={setSelectedCategory} />
          )}
          {tab === 'citations' && <Citations article={article} />}
        </div>
      </FocusTrap>
    </div>
  );
};

export default ReadingToolsDrawer;
