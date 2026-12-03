import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Home, Search, ArrowLeft, BookOpen, Compass, CircleHelp, Settings } from 'lucide-react';
import Button from '../components/ui/Button';

const quickLinks = [
  { key: 'articles', path: '/articles', icon: BookOpen, color: 'from-indigo-500 to-indigo-600' },
  { key: 'grammar', path: '/grammar', icon: Compass, color: 'from-emerald-500 to-emerald-600' },
  { key: 'quiz', path: '/quiz', icon: CircleHelp, color: 'from-amber-500 to-amber-600' },
  { key: 'courses', path: '/courses', icon: BookOpen, color: 'from-violet-500 to-violet-600' },
  { key: 'settings', path: '/settings', icon: Settings, color: 'from-rose-500 to-rose-600' },
] as const;

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function NotFoundPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 flex flex-col items-center justify-center px-4 py-12">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="w-full max-w-lg flex flex-col items-center gap-6"
      >
        <h1 className="sr-only">{t('notFound.title', '页面未找到')}</h1>
        <motion.button
          variants={item}
          onClick={() => navigate(-1)}
          aria-label={t('common.back', '返回')}
          className="absolute top-6 left-6 flex items-center gap-1.5 text-sm text-text-muted hover:text-gray-700 dark:text-text-muted dark:hover:text-gray-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('common.back')}
        </motion.button>

        <motion.div variants={item} className="relative">
          <motion.div
            animate={{ rotate: [0, 2, -2, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[10rem] sm:text-[12rem] font-extrabold leading-none bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-500 bg-clip-text text-transparent select-none"
          >
            404
          </motion.div>
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-violet-500/20 dark:bg-violet-400/10 rounded-full blur-xl"
          />
        </motion.div>

        <motion.h1
          variants={item}
          className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white text-center"
        >
          {t('notFound.message')}
        </motion.h1>

        <motion.p
          variants={item}
          className="text-text-muted text-center max-w-sm"
        >
          {t('notFound.search')}
        </motion.p>

        <motion.form
          variants={item}
          onSubmit={handleSearch}
          className="w-full max-w-md flex gap-2"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('search.placeholder')}
              className="w-full pl-10 pr-4 py-2.5 rounded-control border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-shadow"
            />
          </div>
          <Button aria-label="搜索" variant="ghost"
            type="submit"
            className="px-4 py-2.5 rounded-control bg-gradient-to-r from-indigo-500 to-violet-500 text-white dark:text-white font-medium hover:from-indigo-600 hover:to-violet-600 transition-all shadow-lg shadow-violet-500/25"
          >
            <Search className="w-4 h-4" />
          </Button>
        </motion.form>

        <motion.div variants={item} className="w-full max-w-md">
          <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3 text-center">
            {t('notFound.suggestions')}
          </p>
          <div className="grid grid-cols-2 xl:grid-cols-3 sm:grid-cols-3 gap-2">
            {quickLinks.map(({ key, path, icon: Icon, color }) => (
              <motion.button
                key={key}
                variants={item}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(path)}
                className="flex flex-col items-center gap-2 p-4 rounded-control border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-800/50 hover:border-gray-200 dark:hover:border-gray-700 transition-all group"
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-md group-hover:shadow-lg transition-shadow`}>
                  {typeof Icon === 'function' && Icon.prototype ? (
                    <Icon className="w-5 h-5" />
                  ) : (
                    <Icon />
                  )}
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-text-muted">
                  {t(`nav.${key}`)}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.button
          variants={item}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 px-6 py-3 rounded-control bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors shadow-lg"
        >
          <Home className="w-4 h-4" />
          {t('notFound.goHome')}
        </motion.button>
      </motion.div>
    </div>
  );
}
