import React from 'react';
import { motion } from 'framer-motion';
import FeatureRequest from '../components/feedback/FeatureRequest';
import BackButton from '../components/ui/BackButton';

export default function FeatureRequestPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <BackButton fallback="/settings" iconOnly className="mb-1 -ml-1" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">Feature Requests</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Vote on ideas or suggest new features</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
          <FeatureRequest />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-8 grid md:grid-cols-3 gap-4">
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700 p-4 text-center">
            <div className="text-2xl mb-2">🗳️</div>
            <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-1">Vote</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">Upvote existing ideas you want to see implemented</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700 p-4 text-center">
            <div className="text-2xl mb-2">💡</div>
            <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-1">Propose</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">Submit new feature ideas with detailed descriptions</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700 p-4 text-center">
            <div className="text-2xl mb-2">📋</div>
            <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-1">Track</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">Follow the status of features from idea to implementation</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
