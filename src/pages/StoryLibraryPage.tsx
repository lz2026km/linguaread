import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BookOpen, Play, ArrowLeft, Star, Zap, Trophy } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import EmptyBookIllustration from '../components/ui/illustrations/EmptyBookIllustration';
import StoryModePlayer from '../components/ui/StoryModePlayer';
import { useApp } from '../context/useApp';
import { getAvailableStories } from '../services/ai/storyGenerator';
import Button from '../components/ui/Button';

const CATEGORY_COLORS: Record<string, string> = {
  mystery: 'bg-indigo-100 text-indigo-700',
  'sci-fi': 'bg-violet-100 text-violet-700',
  horror: 'bg-red-100 text-red-700',
  adventure: 'bg-green-100 text-green-700',
  romance: 'bg-pink-100 text-pink-700',
};

const StoryLibraryPage: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const stories = getAvailableStories();
  const categories = ['all', ...new Set(stories.map(s => s.category))];

  const filteredStories = filter === 'all'
    ? stories
    : stories.filter(s => s.category === filter);

  if (selectedStoryId) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50 dark:bg-gray-900'}`}>
        <Header showBack={true} title={t('story.playerTitle', '故事模式')} />
        <PageContainer width="default" className="xl:px-12">
          <PageHeader
            title={t('story.playerTitle', '故事模式')}
            subtitle={t('story.playerSubtitle', '做出选择，改写故事结局')}
            icon={<Play className="w-5 h-5" />}
            actions={
              <Button
                onClick={() => setSelectedStoryId(null)}
                variant="ghost"
                size="sm"
                icon={<ArrowLeft className="w-4 h-4" />}
              >
                {t('story.backToLibrary', '返回故事库')}
              </Button>
            }
          />
          <StoryModePlayer storyId={selectedStoryId} onClose={() => setSelectedStoryId(null)} />
        </PageContainer>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50 dark:bg-gray-900'}`}>
        <Header showBack={true} title={t('story.libraryTitle', '故事图书馆')} />
        <PageContainer width="wide" className="xl:px-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          <PageHeader
            title={t('story.libraryTitle', '故事图书馆')}
            subtitle={t('story.librarySubtitle', '选择一个互动故事，做出你的选择')}
            icon={<BookOpen className="w-5 h-5" />}
          />

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <Button variant="ghost"
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-all ${
                  filter === cat
                    ? 'bg-indigo-500 text-white'
                    : darkMode
                      ? 'bg-gray-700 text-text-muted hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat === 'all' ? 'All' : cat}
              </Button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredStories.map((story, index) => (
              <motion.button
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedStoryId(story.id)}
                className={`w-full text-left rounded-card overflow-hidden border transition-all ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 hover:border-indigo-500'
                    : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-indigo-400'
                }`}
              >
                <div className={`h-2 ${
                  story.difficulty === 'easy' ? 'bg-green-500' :
                  story.difficulty === 'medium' ? 'bg-yellow-500' : 'bg-red-500'
                }`} />
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-bold text-lg ${darkMode ? 'text-gray-100' : 'text-gray-800 dark:text-gray-100'}`}>
                        {story.titleZh}
                      </h3>
                      <p className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                        {story.title}
                      </p>
                    </div>
                    <Play className={`w-6 h-6 flex-shrink-0 ml-3 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                  </div>

                  <p className={`text-sm mb-3 ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
                    {story.descriptionZh}
                  </p>

                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      CATEGORY_COLORS[story.category] || 'bg-gray-100 text-gray-700 dark:text-gray-200'
                    }`}>
                      {story.category}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      story.difficulty === 'easy'
                        ? 'bg-green-100 text-green-700'
                        : story.difficulty === 'medium'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                    }`}>
                      {story.difficulty}
                    </span>
                    <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                      {Object.keys(story.nodes).length} scenes
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {filteredStories.length === 0 && (
            <EmptyState
              illustration={<EmptyBookIllustration size={96} />}
              title={t('story.noStories', 'No stories found in this category')}
              description={t('story.noStoriesDesc', 'Try another category')}
              action={{ label: t('story.allCategories', 'All categories'), onClick: () => setFilter('all') }}
            />
          )}

          <div className={`rounded-card p-4 ${darkMode ? 'bg-gray-800' : 'bg-white dark:bg-gray-800'} border ${darkMode ? 'border-gray-700' : 'border-gray-200 dark:border-gray-700'}`}>
            <h3 className={`text-sm font-medium mb-3 ${darkMode ? 'text-text-muted' : 'text-gray-700 dark:text-gray-200'}`}>
              How it works 工作原理
            </h3>
            <ul className={`space-y-2 text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              <li className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500" />
                Make choices that affect the story 做出影响故事的选择
              </li>
              <li className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-indigo-500" />
                Your stats change based on decisions 你的属性随决策变化
              </li>
              <li className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-violet-500" />
                Multiple endings to discover 发现多种结局
              </li>
            </ul>
          </div>
        </motion.div>
        </PageContainer>
    </div>
  );
};

export default StoryLibraryPage;

