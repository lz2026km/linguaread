import Button from '../ui/Button';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Lightbulb, BookOpen, ArrowRight, RefreshCw } from 'lucide-react';
import { getRelatedTerms, getPopularSearches } from '../../services/search/suggestions';
import { getCorpusStats } from '../../services/search/corpus';

interface ZeroResultsRecoveryProps {
  query: string;
  onSearchSelect: (query: string) => void;
  isZh?: boolean;
}

interface SpellingSuggestion {
  original: string;
  suggestion: string;
  confidence: number;
}

function computeLevenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}

function generateSpellingSuggestions(query: string): SpellingSuggestion[] {
  const words = query.toLowerCase().split(/\s+/).filter(w => w.length > 2);
  const popular = getPopularSearches();
  const suggestions: SpellingSuggestion[] = [];

  for (const word of words) {
    let bestMatch = '';
    let bestDistance = Infinity;

    for (const popularWord of popular) {
      const popularWords = popularWord.split(/\s+/);
      for (const pw of popularWords) {
        if (pw.length < 3) continue;
        const distance = computeLevenshtein(word, pw);
        const maxLen = Math.max(word.length, pw.length);
        const threshold = maxLen <= 4 ? 1 : 2;

        if (distance <= threshold && distance < bestDistance) {
          bestDistance = distance;
          bestMatch = pw;
        }
      }
    }

    if (bestMatch && bestMatch !== word) {
      suggestions.push({
        original: word,
        suggestion: bestMatch,
        confidence: 1 - bestDistance / Math.max(word.length, bestMatch.length),
      });
    }
  }

  return suggestions.sort((a, b) => b.confidence - a.confidence).slice(0, 3);
}

function generateRelatedSearches(query: string): string[] {
  const words = query.toLowerCase().split(/\s+/);
  const related: string[] = [];

  for (const word of words) {
    const terms = getRelatedTerms(word);
    related.push(...terms);
  }

  const combined: string[] = [];
  if (words.length > 1) {
    for (let i = 0; i < words.length; i++) {
      for (const rel of related.slice(0, 3)) {
        const newWords = [...words];
        newWords[i] = rel;
        combined.push(newWords.join(' '));
      }
    }
  }

  const singles = related.filter(r => !words.includes(r)).slice(0, 3);
  return Array.from(new Set([...combined, ...singles])).slice(0, 5);
}

const ZeroResultsRecovery: React.FC<ZeroResultsRecoveryProps> = ({
  query,
  onSearchSelect,
  isZh = false,
}) => {
  const [spellingSuggestions, setSpellingSuggestions] = useState<SpellingSuggestion[]>([]);
  const [relatedSearches, setRelatedSearches] = useState<string[]>([]);
  const [popularContent, setPopularContent] = useState<Array<{ type: string; label: string; labelZh: string }>>([]);

  useEffect(() => {
    setSpellingSuggestions(generateSpellingSuggestions(query));
    setRelatedSearches(generateRelatedSearches(query));

    const stats = getCorpusStats();
    const contentTypes = Object.entries(stats)
      .filter(([key]) => key !== 'total' && stats[key] > 0)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 4)
      .map(([type]) => ({
        type,
        label: type.charAt(0).toUpperCase() + type.slice(1),
        labelZh: getTypeLabelZh(type),
      }));
    setPopularContent(contentTypes);
  }, [query]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto py-12 px-4"
    >
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <Search className="h-16 w-16 mx-auto mb-4 text-gray-600 dark:text-gray-300 dark:text-gray-600" />
        </motion.div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          {isZh ? '未找到结果' : 'No results found'}
        </h2>
        <p className="text-gray-500 dark:text-gray-300">
          {isZh
            ? `没有找到与 "${query}" 相关的内容`
            : `No content found for "${query}"`
          }
        </p>
      </div>

      {spellingSuggestions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-4 border border-yellow-200 dark:border-yellow-800/50"
        >
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
            <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-300">
              {isZh ? '拼写建议' : 'Spelling suggestions'}
            </h3>
          </div>
          <div className="space-y-2">
            {spellingSuggestions.map((suggestion, index) => (
              <Button variant="ghost" size="sm"
                key={index}
                onClick={() => onSearchSelect(suggestion.suggestion)}
                className="flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition-colors"
              >
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  {isZh ? '试试' : 'Try'} "{suggestion.suggestion}"
                </span>
                <ArrowRight className="h-3 w-3 text-yellow-500" />
              </Button>
            ))}
          </div>
        </motion.div>
      )}

      {relatedSearches.length > 0 && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 px-1">
            {isZh ? '相关搜索' : 'Related searches'}
          </h3>
          <div className="flex flex-wrap gap-2">
            {relatedSearches.map((search, index) => (
              <motion.button
                key={search}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 + index * 0.05 }}
                onClick={() => onSearchSelect(search)}
                className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full text-sm text-gray-700 dark:text-gray-300 transition-colors"
              >
                {search}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {popularContent.length > 0 && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 px-1">
            {isZh ? '浏览内容' : 'Browse content'}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {popularContent.map((content, index) => (
              <motion.button
                key={content.type}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + index * 0.05 }}
                onClick={() => onSearchSelect(content.type)}
                className="flex items-center gap-2 px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:shadow-md transition-shadow text-left"
              >
                <BookOpen className="h-4 w-4 text-indigo-500 flex-shrink-0" />
                <div>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {isZh ? content.labelZh : content.label}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center pt-4"
      >
        <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">
          {isZh
            ? '提示：尝试使用更简短或更通用的关键词'
            : 'Tip: Try using shorter or more general keywords'
          }
        </p>
      </motion.div>
    </motion.div>
  );
};

function getTypeLabelZh(type: string): string {
  const labels: Record<string, string> = {
    article: '文章',
    grammar: '语法',
    quiz: '测试',
    exam: '考试',
    vocabulary: '词汇',
    idiom: '习语',
    quote: '名言',
    course: '课程',
    listening: '听力',
    reading: '阅读',
    blog: '博客',
    tutor: '导师',
  };
  return labels[type] || type;
}

export default ZeroResultsRecovery;
