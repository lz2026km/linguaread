import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { getGoals, createGoal, deleteGoal, incrementGoalProgress, getCompletionRate } from '../services/goals/goalService';
import type { Goal } from '../services/goals/goalService';

type GoalType = 'all' | 'daily' | 'weekly' | 'monthly' | 'custom';

export default function GoalsPage() {
  const { t } = useTranslation();
  const [goals, setGoals] = useState<Goal[]>(getGoals);
  const [activeType, setActiveType] = useState<GoalType>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    type: 'daily' as Goal['type'],
    category: 'vocabulary' as Goal['category'],
    target: 10,
    unit: 'items',
  });

  const filteredGoals = useMemo(() => {
    if (activeType === 'all') return goals;
    return goals.filter(g => g.type === activeType);
  }, [goals, activeType]);

  const completionRate = getCompletionRate();

  const categoryIcons: Record<string, string> = {
    speaking: '🗣️',
    listening: '🎧',
    reading: '📖',
    writing: '✍️',
    vocabulary: '📝',
    grammar: '📚',
    streak: '🔥',
  };

  const typeColors: Record<string, string> = {
    daily: 'from-blue-500 to-blue-600',
    weekly: 'from-purple-500 to-purple-600',
    monthly: 'from-amber-500 to-amber-600',
    custom: 'from-emerald-500 to-emerald-600',
  };

  const handleCreateGoal = () => {
    if (!newGoal.title.trim()) return;

    const goal = createGoal({
      ...newGoal,
      current: 0,
      startDate: new Date().toISOString().split('T')[0],
      completed: false,
    });

    setGoals(prev => [...prev, goal]);
    setShowCreateModal(false);
    setNewGoal({ title: '', description: '', type: 'daily', category: 'vocabulary', target: 10, unit: 'items' });
  };

  const handleIncrement = (goalId: string) => {
    const updated = incrementGoalProgress(goalId);
    if (updated) {
      setGoals(prev => prev.map(g => g.id === goalId ? updated : g));
    }
  };

  const handleDelete = (goalId: string) => {
    if (window.confirm('Delete this goal?')) {
      deleteGoal(goalId);
      setGoals(prev => prev.filter(g => g.id !== goalId));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <Header title="学习目标" />
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 pt-20">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-500 bg-clip-text text-transparent">
                {t('goals.title', 'My Goals')}
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                {t('goals.subtitle', 'Track and achieve your learning goals')}
              </p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-colors text-sm font-medium"
            >
              + {t('goals.newGoal', 'New Goal')}
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('goals.totalGoals', 'Total Goals')}</p>
              <p className="text-xl font-bold">{goals.length}</p>
            </div>
            <div className="p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('goals.completed', 'Completed')}</p>
              <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{goals.filter(g => g.completed).length}</p>
            </div>
            <div className="p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('goals.completionRate', 'Completion Rate')}</p>
              <p className="text-xl font-bold text-blue-600 dark:text-blue-400">{completionRate}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Type Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(['all', 'daily', 'weekly', 'monthly', 'custom'] as GoalType[]).map(type => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeType === type
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {type === 'all' ? t('goals.all', 'All') : t(`goals.type.${type}`, type)}
            </button>
          ))}
        </div>

        {/* Goals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredGoals.map((goal) => {
            const progress = goal.target > 0 ? (goal.current / goal.target) * 100 : 0;

            return (
              <motion.div
                key={goal.id}
                layout
                className={`p-5 rounded-xl border shadow-sm ${
                  goal.completed ? 'border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/5' : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${typeColors[goal.type]} flex items-center justify-center text-lg`}>
                      {categoryIcons[goal.category]}
                    </div>
                    <div>
                      <h3 className={`font-semibold ${goal.completed ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-800 dark:text-white'}`}>
                        {goal.title}
                        {goal.completed && ' ✓'}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{goal.description}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(goal.id)}
                    className="text-gray-400 hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400 text-sm"
                  >
                    ✕
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                    <span>{goal.current} / {goal.target} {goal.unit}</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(progress, 100)}%` }}
                      className={`h-full rounded-full ${
                        goal.completed
                          ? 'bg-emerald-500'
                          : progress >= 50
                          ? 'bg-blue-500'
                          : 'bg-amber-500'
                      }`}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[10px] text-gray-500 dark:text-gray-400">
                    {goal.type}
                  </span>

                  {!goal.completed && (
                    <button
                      onClick={() => handleIncrement(goal.id)}
                      className="px-3 py-1.5 bg-blue-50 text-blue-600 dark:bg-blue-600/20 dark:text-blue-400 rounded-lg text-xs hover:bg-blue-100 dark:hover:bg-blue-600/30 transition-colors"
                    >
                      +1 {goal.unit}
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredGoals.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-4xl mb-4">🎯</p>
            <p>{t('goals.noGoals', 'No goals yet. Create your first goal!')}</p>
          </div>
        )}
      </div>

      {/* Create Goal Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl p-6"
            >
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">{t('goals.createGoal', 'Create New Goal')}</h2>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-500 dark:text-gray-400 mb-1 block">{t('goals.title', 'Title')}</label>
                  <input
                    type="text"
                    value={newGoal.title}
                    onChange={(e) => setNewGoal(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-blue-500"
                    placeholder="e.g., Learn 20 new words"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-500 dark:text-gray-400 mb-1 block">{t('goals.description', 'Description')}</label>
                  <textarea
                    value={newGoal.description}
                    onChange={(e) => setNewGoal(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-blue-500 resize-none"
                    rows={2}
                    placeholder="Optional description"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm text-gray-500 dark:text-gray-400 mb-1 block">Type</label>
                    <select
                      value={newGoal.type}
                      onChange={(e) => setNewGoal(prev => ({ ...prev, type: e.target.value as Goal['type'] }))}
                      className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white focus:outline-none"
                    >
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                      <option value="custom">Custom</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm text-gray-500 dark:text-gray-400 mb-1 block">Category</label>
                    <select
                      value={newGoal.category}
                      onChange={(e) => setNewGoal(prev => ({ ...prev, category: e.target.value as Goal['category'] }))}
                      className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white focus:outline-none"
                    >
                      <option value="vocabulary">Vocabulary</option>
                      <option value="speaking">Speaking</option>
                      <option value="listening">Listening</option>
                      <option value="reading">Reading</option>
                      <option value="writing">Writing</option>
                      <option value="grammar">Grammar</option>
                      <option value="streak">Streak</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm text-gray-500 dark:text-gray-400 mb-1 block">Target</label>
                    <input
                      type="number"
                      min="1"
                      value={newGoal.target}
                      onChange={(e) => setNewGoal(prev => ({ ...prev, target: Number(e.target.value) }))}
                      className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-500 dark:text-gray-400 mb-1 block">Unit</label>
                    <input
                      type="text"
                      value={newGoal.unit}
                      onChange={(e) => setNewGoal(prev => ({ ...prev, unit: e.target.value }))}
                      className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none"
                      placeholder="e.g., words, minutes"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  {t('goals.cancel', 'Cancel')}
                </button>
                <button
                  onClick={handleCreateGoal}
                  disabled={!newGoal.title.trim()}
                  className="flex-1 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-500 disabled:opacity-50 transition-colors"
                >
                  {t('goals.create', 'Create')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <BottomNav />
    </div>
  );
}
