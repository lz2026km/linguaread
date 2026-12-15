import { useState, useMemo, useEffect } from 'react';
import type { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MessageSquare, Headphones, BookOpen, PenLine, NotebookPen, BookMarked, Flame, Plus, Target, CheckCircle, X, Zap, RefreshCw } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/skeletons/Skeleton';
import { getGoals, createGoal, deleteGoal, getCompletionRate, processGoalEvents, subscribeToGoalUpdates } from '../services/goals/goalService';
import type { Goal } from '../services/goals/goalService';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/useToast';

type GoalType = 'all' | 'daily' | 'weekly' | 'monthly' | 'custom';

export default function GoalsPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [goals, setGoals] = useState<Goal[]>(getGoals);
  const [activeType, setActiveType] = useState<GoalType>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsLoading(false));
    return () => cancelAnimationFrame(id);
  }, []);

  // Auto-track goal progress from learning events (idempotent across reloads).
  useEffect(() => {
    setGoals(processGoalEvents());
    const unsubscribe = subscribeToGoalUpdates(() => setGoals(getGoals()));
    return unsubscribe;
  }, []);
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

  const categoryIcons: Record<string, ReactNode> = {
    speaking: <MessageSquare className="w-5 h-5" />,
    listening: <Headphones className="w-5 h-5" />,
    reading: <BookOpen className="w-5 h-5" />,
    writing: <PenLine className="w-5 h-5" />,
    vocabulary: <NotebookPen className="w-5 h-5" />,
    grammar: <BookMarked className="w-5 h-5" />,
    streak: <Flame className="w-5 h-5" />,
  };

  const typeColors: Record<string, string> = {
    daily: 'from-indigo-500 to-indigo-600',
    weekly: 'from-violet-500 to-violet-600',
    monthly: 'from-amber-500 to-amber-600',
    custom: 'from-emerald-500 to-emerald-600',
  };

  const handleCreateGoal = () => {
    if (!newGoal.title.trim()) {
      toast({ description: '请输入目标标题', variant: 'warning' });
      return;
    }
    if (newGoal.title.trim().length > 80) {
      toast({ description: '目标标题不能超过 80 个字符', variant: 'warning' });
      return;
    }
    if (!Number.isFinite(newGoal.target) || newGoal.target <= 0 || newGoal.target > 10000) {
      toast({ description: '目标数值必须是 1–10000 之间的数字', variant: 'warning' });
      return;
    }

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

  const handleDelete = (goalId: string) => {
    if (window.confirm('Delete this goal?')) {
      deleteGoal(goalId);
      setGoals(prev => prev.filter(g => g.id !== goalId));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <Header title={t('goals.pageTitle', '学习目标')} />
      <PageContainer width="wide">
        <PageHeader
          title={t('goals.heading', 'My Goals')}
          subtitle={t('goals.subtitle', 'Track and achieve your learning goals')}
          icon={<Target />}
          actions={
            <Button variant="ghost" onClick={() => setShowCreateModal(true)} size="sm" icon={<Plus className="w-4 h-4" />}>
              {t('goals.newGoal', 'New Goal')}
            </Button>
          }
        />
          <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-200">{t('goals.overview', '目标概览')}</h2>
              <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-2xs text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400">
                <Zap className="w-3 h-3" aria-hidden="true" />
                {t('goals.autoTracked', '自动追踪')}
              </span>
            </div>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setGoals(processGoalEvents())}
              icon={<RefreshCw className="w-3 h-3" />}
              aria-label={t('goals.syncProgress', '同步最新学习进度')}
            >
              {t('goals.sync', '同步')}
            </Button>
          </div>
          <p className="mb-4 text-xs text-text-muted">
            {t('goals.autoTrackHint', '进度来自阅读、测验、单词、学习时长与打卡记录，无需手动添加。')}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 shadow-e1 transition-shadow hover:shadow-md">
              <p className="text-xs text-text-muted">{t('goals.totalGoals', 'Total Goals')}</p>
              <p className="text-xl font-bold">{goals.length}</p>
            </div>
            <div className="p-3 bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 shadow-e1 transition-shadow hover:shadow-md">
              <p className="text-xs text-text-muted">{t('goals.completed', 'Completed')}</p>
              <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{goals.filter(g => g.completed).length}</p>
            </div>
            <div className="p-3 bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 shadow-e1 transition-shadow hover:shadow-md">
              <p className="text-xs text-text-muted">{t('goals.completionRate', 'Completion Rate')}</p>
              <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{completionRate}%</p>
            </div>
          </div>
        </div>
        {/* Type Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(['all', 'daily', 'weekly', 'monthly', 'custom'] as GoalType[]).map(type => (
            <Button
              key={type}
              onClick={() => setActiveType(type)}
              variant={activeType === type ? 'primary' : 'secondary'}
              size="sm"
              className="!rounded-full !h-auto !py-2 !px-4 whitespace-nowrap"
            >
              {type === 'all' ? t('goals.all', 'All') : t(`goals.type.${type}`, type)}
            </Button>
          ))}
        </div>

        {/* Goals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4" aria-busy={isLoading}>
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-40 w-full rounded-card" />)
            : filteredGoals.map((goal) => {
            const progress = goal.target > 0 ? (goal.current / goal.target) * 100 : 0;

            return (
              <motion.div
                key={goal.id}
                layout
                className={`p-5 rounded-card border shadow-e1 transition-colors ${
                  goal.completed ? 'border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/5' : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-control bg-gradient-to-br ${typeColors[goal.type]} flex items-center justify-center text-white`}>
                      {categoryIcons[goal.category] || <Target className="w-5 h-5" />}
                    </div>
                    <div>
                      <h3 className={`font-semibold ${goal.completed ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-800 dark:text-white'}`}>
                        {goal.title}
                        {goal.completed && <CheckCircle className="inline w-4 h-4 ml-1 text-emerald-500" aria-hidden="true" />}
                      </h3>
                      <p className="text-xs text-text-muted">{goal.description}</p>
                    </div>
                  </div>

                  <Button
                    onClick={() => handleDelete(goal.id)}
                    variant="ghost"
                    size="sm"
                    className="!px-1.5 !text-text-muted hover:!text-red-500 dark:!text-text-muted"
                    aria-label={t('goals.delete', '删除目标')}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between text-xs text-text-muted mb-1">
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
                          ? 'bg-indigo-500'
                          : 'bg-amber-500'
                      }`}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-2xs text-text-muted">
                    {goal.type}
                  </span>

                  <span className="flex items-center gap-1 text-2xs text-text-muted" title={t('goals.autoTracked', '自动追踪')}>
                    <Zap className="w-3 h-3 text-emerald-500" aria-hidden="true" />
                    {t('goals.autoTrackShort', '自动统计')}
                  </span>
                </div>
              </motion.div>
            );
            })}
        </div>

        {!isLoading && filteredGoals.length === 0 && (
          <EmptyState
            icon={<Target />}
            title={t('goals.noGoals', 'No goals yet. Create your first goal!')}
            description={t('goals.noGoalsHint', '设定一个小目标，从今天开始')}
            action={{ label: t('goals.newGoal', 'New Goal'), onClick: () => setShowCreateModal(true) }}
          />
        )}
      </PageContainer>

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
              className="w-full max-w-md bg-white dark:bg-gray-800 rounded-card p-6"
            >
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">{t('goals.createGoal', 'Create New Goal')}</h2>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-text-muted mb-1 block">{t('goals.title', 'Title')}</label>
                  <input
                    type="text"
                    value={newGoal.title}
                    onChange={(e) => setNewGoal(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-control text-gray-800 dark:text-white placeholder-text-muted dark:placeholder-gray-500 focus:outline-none focus:border-indigo-500"
                    placeholder={t('goals.titlePlaceholder', 'e.g., Learn 20 new words')}
                  />
                </div>

                <div>
                  <label className="text-sm text-text-muted mb-1 block">{t('goals.description', 'Description')}</label>
                  <textarea
                    value={newGoal.description}
                    onChange={(e) => setNewGoal(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-control text-gray-800 dark:text-white placeholder-text-muted dark:placeholder-gray-500 focus:outline-none focus:border-indigo-500 resize-none"
                    rows={2}
                    placeholder={t('goals.descriptionPlaceholder', 'Optional description')}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm text-text-muted mb-1 block">{t('goals.typeLabel', 'Type')}</label>
                    <select
                      value={newGoal.type}
                      onChange={(e) => setNewGoal(prev => ({ ...prev, type: e.target.value as Goal['type'] }))}
                      className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-control text-gray-800 dark:text-white focus:outline-none"
                    >
                      <option value="daily">{t('goals.daily', 'Daily')}</option>
                      <option value="weekly">{t('goals.weekly', 'Weekly')}</option>
                      <option value="monthly">{t('goals.monthly', 'Monthly')}</option>
                      <option value="custom">{t('goals.custom', 'Custom')}</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm text-text-muted mb-1 block">{t('goals.categoryLabel', 'Category')}</label>
                    <select
                      value={newGoal.category}
                      onChange={(e) => setNewGoal(prev => ({ ...prev, category: e.target.value as Goal['category'] }))}
                      className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-control text-gray-800 dark:text-white focus:outline-none"
                    >
                      <option value="vocabulary">{t('goals.catVocabulary', 'Vocabulary')}</option>
                      <option value="speaking">{t('goals.catSpeaking', 'Speaking')}</option>
                      <option value="listening">{t('goals.catListening', 'Listening')}</option>
                      <option value="reading">{t('goals.catReading', 'Reading')}</option>
                      <option value="writing">{t('goals.catWriting', 'Writing')}</option>
                      <option value="grammar">{t('goals.catGrammar', 'Grammar')}</option>
                      <option value="streak">{t('goals.catStreak', 'Streak')}</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm text-text-muted mb-1 block">{t('goals.target', 'Target')}</label>
                    <input
                      type="number"
                      min="1"
                      value={newGoal.target}
                      onChange={(e) => setNewGoal(prev => ({ ...prev, target: Number(e.target.value) }))}
                      className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-control text-gray-800 dark:text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-text-muted mb-1 block">{t('goals.unit', 'Unit')}</label>
                    <input
                      type="text"
                      value={newGoal.unit}
                      onChange={(e) => setNewGoal(prev => ({ ...prev, unit: e.target.value }))}
                      className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-control text-gray-800 dark:text-white placeholder-text-muted dark:placeholder-gray-500 focus:outline-none"
                      placeholder={t('goals.unitPlaceholder', 'e.g., words, minutes')}
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button onClick={() => setShowCreateModal(false)} variant="outline" size="lg" fullWidth>
                  {t('goals.cancel', 'Cancel')}
                </Button>
                <Button variant="ghost" onClick={handleCreateGoal} disabled={!newGoal.title.trim()} size="lg" fullWidth>
                  {t('goals.create', 'Create')}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
