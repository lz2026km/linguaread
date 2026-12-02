import React from 'react';
import { motion } from 'framer-motion';
import { Vote, Lightbulb, ClipboardList } from 'lucide-react';
import FeatureRequest from '../components/feedback/FeatureRequest';
import Header from '../components/Header';

export default function FeatureRequestPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white pt-20">
      <Header showBack title="功能建议" />

      <div className="max-w-3xl mx-auto px-4 py-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
          <FeatureRequest />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-8 grid md:grid-cols-3 gap-4">
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700 p-4 text-center">
            <Vote className="w-6 h-6 mx-auto mb-2 text-indigo-500" />
            <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-1">Vote</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">Upvote existing ideas you want to see implemented</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700 p-4 text-center">
            <Lightbulb className="w-6 h-6 mx-auto mb-2 text-amber-500" />
            <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-1">Propose</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">Submit new feature ideas with detailed descriptions</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700 p-4 text-center">
            <ClipboardList className="w-6 h-6 mx-auto mb-2 text-emerald-500" />
            <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-1">Track</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">Follow the status of features from idea to implementation</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
