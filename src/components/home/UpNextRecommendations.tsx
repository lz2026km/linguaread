import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Clock, BookOpen, ArrowRight, Info } from 'lucide-react';
import { useApp } from '../../context/useApp';
import { Article, Level } from '../../types';
import { getRecommendations } from '../../services/recommendation';
import { useLazyCorpus } from '../../hooks/useLazyCorpus';
import { getReadingHistory } from '../../utils/storage/readingHistory';

const LEVEL_MAP: Record<Level, string> = {
  elementary: 'elementary',
  junior: 'junior',
  senior: 'senior',
  university: 'university',
};

const LEVEL_COLORS: Record<string, string> = {
  elementary: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  junior: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  senior: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
  university: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
};

const LEVEL_LABELS: Record<string, string> = {
  elementary: '小学',
  junior: '初中',
  senior: '高中',
  university: '大学',
};

const CATEGORY_ICONS: Record<string, string> = {
  literature: '📚',
  news: '📰',
  science: '🔬',
  essay: '✍️',
  technology: '💻',
  environment: '🌿',
  culture: '🎭',
  education: '🎓',
  economy: '📊',
  society: '👥',
  history: '📜',
  health: '🏃',
};

const UpNextRecommendations: React.FC = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { darkMode, selectedLevel, favoriteArticles } = useApp();
  const lang = i18n.language;

  // The full 15 MB article corpus is no longer imported into the home route.
  // Recommendations come from the compact build-time index loaded after first
  // paint, so the rest of the dashboard renders before this section arrives.
  const { data: articleIndexModule } = useLazyCorpus(
    'articlesIndex',
    () => import('../../data/generated/articlesIndex'),
  );

  const readingHistory = useMemo(() => {
    return getReadingHistory().map((item) => item.articleId);
  }, []);

  const recommendations = useMemo(() => {
    const allArticles = (articleIndexModule?.articlesIndex ?? []) as Article[];
    if (allArticles.length === 0) return [];

    const favIds = favoriteArticles.map(f => f.articleId);
    const input = {
      articles: allArticles,
      readingHistory,
      favorites: favIds,
      level: LEVEL_MAP[selectedLevel] || selectedLevel,
    };

    return getRecommendations(input, 6);
  }, [articleIndexModule, readingHistory, favoriteArticles, selectedLevel]);

  const handleArticleClick = (articleId: string) => {
    navigate(`/articles/${articleId}`);
  };

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="mb-3 flex items-center gap-2 px-1">
        <span className="flex h-8 w-8 items-center justify-center rounded-control bg-gradient-to-br from-amber-100 to-orange-100 text-amber-600 dark:from-amber-900/40 dark:to-orange-900/30 dark:text-amber-300">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        </span>
        <h2 className={`text-lg font-bold tracking-tight ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          {t('home.upNext')}
        </h2>
        <span className="hidden text-[11px] tracking-widest text-text-muted sm:inline">{t('home.forYou', 'FOR YOU')}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {recommendations.map((rec, idx) => (
          <motion.div
            key={rec.article.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + idx * 0.08, duration: 0.4 }}
            className="surface-card hover-lift group relative cursor-pointer overflow-hidden active:scale-[0.98]"
            onClick={() => handleArticleClick(rec.article.id)}
          >
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-lg">{CATEGORY_ICONS[rec.article.category] || '📖'}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${LEVEL_COLORS[rec.article.level] || LEVEL_COLORS.junior}`}>
                    {LEVEL_LABELS[rec.article.level] || rec.article.level}
                  </span>
                </div>
                <div className="relative group/tooltip">
                  <Info className={`w-3.5 h-3.5 cursor-help ${darkMode ? 'text-text-muted' : 'text-text-muted'}`} />
                  <div className={`absolute right-0 top-full mt-1 w-48 px-2.5 py-1.5 rounded-lg text-xs pointer-events-none opacity-0 group-hover/tooltip:opacity-100 transition-opacity z-10 ${
                    darkMode ? 'bg-gray-700 text-gray-200' : 'bg-gray-800 text-white'
                  }`}>
                    {rec.reason}
                  </div>
                </div>
              </div>

              <h3 className={`text-sm font-bold line-clamp-2 mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors ${
                darkMode ? 'text-gray-100' : 'text-gray-800'
              }`}>
                {lang === 'zh-CN' ? rec.article.titleZh : rec.article.title}
              </h3>

              <p className={`text-xs line-clamp-2 mb-3 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                {lang === 'zh-CN'
                  ? rec.article.contentZh.slice(0, 80) + '...'
                  : rec.article.contentEn.slice(0, 80) + '...'}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`text-xs flex items-center gap-1 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                    <BookOpen className="w-3 h-3" />
                    {rec.article.wordCount} {lang === 'zh-CN' ? '词' : 'words'}
                  </span>
                  <span className={`text-xs flex items-center gap-1 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                    <Clock className="w-3 h-3" />
                    {Math.ceil(rec.article.wordCount / 200)}m
                  </span>
                </div>
                <ArrowRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                  darkMode ? 'text-text-muted group-hover:text-indigo-400' : 'text-text-muted group-hover:text-indigo-600'
                }`} />
              </div>
            </div>

            <div className={`h-0.5 bg-gradient-to-r from-indigo-500 to-violet-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default UpNextRecommendations;

