import React from 'react';
import { motion } from 'framer-motion';
import BugReportForm from '../components/feedback/BugReportForm';
import Header from '../components/Header';

export default function BugReportPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white pt-20">
      <Header showBack title="问题反馈" />

      <div className="max-w-3xl mx-auto px-4 py-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
          <BugReportForm />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-8 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700 p-5">
          <h3 className="text-sm font-semibold text-gray-800 dark:text-white mb-3">Tips for a Good Bug Report</h3>
          <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
            <li className="flex items-start gap-2"><span className="text-indigo-400 mt-1">•</span> Include the exact steps to reproduce the issue</li>
            <li className="flex items-start gap-2"><span className="text-indigo-400 mt-1">•</span> Describe what you expected to happen vs what actually happened</li>
            <li className="flex items-start gap-2"><span className="text-indigo-400 mt-1">•</span> Mention your browser, device, and operating system</li>
            <li className="flex items-start gap-2"><span className="text-indigo-400 mt-1">•</span> Screenshots or screen recordings help us understand the issue faster</li>
            <li className="flex items-start gap-2"><span className="text-indigo-400 mt-1">•</span> Check if the bug has already been reported before submitting</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
