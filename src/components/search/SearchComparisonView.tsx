import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, Star, Clock, BookOpen } from 'lucide-react';
import type { SearchResult } from '../../services/search/fullTextSearch';

interface SearchComparisonViewProps {
  leftResults: SearchResult[];
  rightResults: SearchResult[];
  leftLabel?: string;
  rightLabel?: string;
  isZh?: boolean;
}

const CATEGORY_LABELS: Record<string, { en: string; zh: string; icon: string }> = {
  article: { en: 'Article', zh: '文章', icon: '📰' },
  grammar: { en: 'Grammar', zh: '语法', icon: '📚' },
  quiz: { en: 'Quiz', zh: '测试', icon: '🧠' },
  exam: { en: 'Exam', zh: '考试', icon: '📝' },
  vocabulary: { en: 'Vocabulary', zh: '词汇', icon: '🔤' },
  idiom: { en: 'Idiom', zh: '习语', icon: '💬' },
  quote: { en: 'Quote', zh: '名言', icon: '✨' },
  course: { en: 'Course', zh: '课程', icon: '🎓' },
  listening: { en: 'Listening', zh: '听力', icon: '🎧' },
  reading: { en: 'Reading', zh: '阅读', icon: '📖' },
  blog: { en: 'Blog', zh: '博客', icon: '✍️' },
  tutor: { en: 'Tutor', zh: '导师', icon: '👨‍🏫' },
};

function ScoreBar({ score, maxScore }: { score: number; maxScore: number }) {
  const percentage = maxScore > 0 ? (score / maxScore) * 100 : 0;
  return (
    <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="h-full bg-gradient-to-r from-indigo-400 to-indigo-600 rounded-full"
      />
    </div>
  );
}

function ResultCard({
  result,
  maxScore,
  index,
  isZh,
  side,
}: {
  result: SearchResult;
  maxScore: number;
  index: number;
  isZh: boolean;
  side: 'left' | 'right';
}) {
  const categoryInfo = CATEGORY_LABELS[result.entry.type] || {
    en: result.entry.type,
    zh: result.entry.type,
    icon: '📄',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: side === 'left' ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start gap-3">
        <span className="text-xl mt-0.5">{categoryInfo.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
              {result.entry.title}
            </h4>
            <span className="text-[10px] px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300 rounded flex-shrink-0">
              {isZh ? categoryInfo.zh : categoryInfo.en}
            </span>
          </div>

          {result.entry.titleZh && result.entry.titleZh !== result.entry.title && (
            <p className="text-xs text-gray-500 dark:text-gray-300 mb-2 truncate">
              {result.entry.titleZh}
            </p>
          )}

          <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2 mb-2">
            {result.snippet}
          </p>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Star className="h-3 w-3 text-yellow-500 flex-shrink-0" />
              <span className="text-[10px] text-gray-500 dark:text-gray-300 w-12">
                {isZh ? '分数' : 'Score'}
              </span>
              <div className="flex-1">
                <ScoreBar score={result.score} maxScore={maxScore} />
              </div>
              <span className="text-[10px] text-gray-500 dark:text-gray-300 w-10 text-right tabular-nums">
                {result.score.toFixed(2)}
              </span>
            </div>

            {result.entry.level && result.entry.level !== 'all' && (
              <div className="flex items-center gap-2">
                <BookOpen className="h-3 w-3 text-indigo-500 flex-shrink-0" />
                <span className="text-[10px] text-gray-500 dark:text-gray-300 w-12">
                  {isZh ? '等级' : 'Level'}
                </span>
                <span className="text-[10px] px-1.5 py-0.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded">
                  {result.entry.level}
                </span>
              </div>
            )}

            {result.highlights.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-yellow-600 dark:text-yellow-400 w-12">
                  {isZh ? '匹配' : 'Match'}
                </span>
                <span className="text-[10px] text-gray-500 dark:text-gray-300 truncate">
                  {result.highlights.slice(0, 3).join(', ')}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const SearchComparisonView: React.FC<SearchComparisonViewProps> = ({
  leftResults,
  rightResults,
  leftLabel,
  rightLabel,
  isZh = false,
}) => {
  const maxScoreLeft = useMemo(
    () => Math.max(...leftResults.map(r => r.score), 1),
    [leftResults]
  );
  const maxScoreRight = useMemo(
    () => Math.max(...rightResults.map(r => r.score), 1),
    [rightResults]
  );

  const commonEntries = useMemo(() => {
    const leftIds = new Set(leftResults.map(r => r.entry.id));
    return rightResults.filter(r => leftIds.has(r.entry.id));
  }, [leftResults, rightResults]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 px-1 mb-4">
        <ArrowLeftRight className="h-5 w-5 text-gray-600 dark:text-gray-300" />
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {isZh ? '结果对比' : 'Compare Results'}
        </h3>
        {commonEntries.length > 0 && (
          <span className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">
            {commonEntries.length} {isZh ? '个共同结果' : 'common results'}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3 px-1">
            <div className="w-3 h-3 rounded-full bg-indigo-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {leftLabel || (isZh ? '搜索 1' : 'Search 1')}
            </span>
            <span className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">
              ({leftResults.length} {isZh ? '个结果' : 'results'})
            </span>
          </div>
          <div className="space-y-2">
            {leftResults.slice(0, 5).map((result, index) => (
              <ResultCard
                key={result.entry.id}
                result={result}
                maxScore={maxScoreLeft}
                index={index}
                isZh={isZh}
                side="left"
              />
            ))}
            {leftResults.length === 0 && (
              <div className="text-center py-8 text-sm text-gray-600 dark:text-gray-300 dark:text-gray-500">
                {isZh ? '无结果' : 'No results'}
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3 px-1">
            <div className="w-3 h-3 rounded-full bg-violet-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {rightLabel || (isZh ? '搜索 2' : 'Search 2')}
            </span>
            <span className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">
              ({rightResults.length} {isZh ? '个结果' : 'results'})
            </span>
          </div>
          <div className="space-y-2">
            {rightResults.slice(0, 5).map((result, index) => (
              <ResultCard
                key={result.entry.id}
                result={result}
                maxScore={maxScoreRight}
                index={index}
                isZh={isZh}
                side="right"
              />
            ))}
            {rightResults.length === 0 && (
              <div className="text-center py-8 text-sm text-gray-600 dark:text-gray-300 dark:text-gray-500">
                {isZh ? '无结果' : 'No results'}
              </div>
            )}
          </div>
        </div>
      </div>

      {commonEntries.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 border border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center gap-2 mb-3">
            <Clock className="h-4 w-4 text-green-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {isZh ? '共同结果' : 'Common Results'}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {commonEntries.map(entry => (
              <span
                key={entry.entry.id}
                className="px-2 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs rounded-full"
              >
                {entry.entry.title}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default SearchComparisonView;
