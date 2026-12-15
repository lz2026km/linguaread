import React, { useId } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { t } = useTranslation();
  const gridPatternId = useId();
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-violet-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-violet-700" />
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 400 400">
            <defs>
              <pattern id={gridPatternId} width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${gridPatternId})`} />
          </svg>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative text-center text-white z-10 p-12"
        >
          <BookOpen className="w-16 h-16 mb-6 mx-auto text-indigo-100" aria-hidden="true" />
          <h1 className="text-4xl font-bold mb-4">LinguaRead</h1>
          <p className="text-xl text-indigo-100 max-w-md">
            {t('authLayout.tagline', 'Master languages through immersive reading. Build vocabulary, improve comprehension, and track your progress.')}
          </p>
          <div className="mt-8 flex justify-center gap-8 text-center">
            <div>
              <div className="text-3xl font-bold">10K+</div>
              <div className="text-indigo-200 text-sm">{t('authLayout.articles', 'Articles')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold">50+</div>
              <div className="text-indigo-200 text-sm">{t('authLayout.languages', 'Languages')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold">100K+</div>
              <div className="text-indigo-200 text-sm">{t('authLayout.learners', 'Learners')}</div>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 relative">
        <Link
          to="/"
          aria-label="返回首页"
          className="absolute top-6 left-6 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-text-muted dark:hover:text-white dark:hover:bg-gray-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          返回首页
        </Link>
        {children}
      </div>
    </div>
  );
}
