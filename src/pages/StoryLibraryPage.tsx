import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Play, ArrowLeft, Star, Zap, Trophy } from 'lucide-react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import StoryModePlayer from '../components/ui/StoryModePlayer';
import { useApp } from '../context/useApp';
import { getAvailableStories, type StoryTemplate } from '../services/ai/storyGenerator';

const CATEGORY_COLORS: Record<string, string> = {
  mystery: 'bg-blue-100 text-blue-700',
  'sci-fi': 'bg-purple-100 text-purple-700',
  horror: 'bg-red-100 text-red-700',
  adventure: 'bg-green-100 text-green-700',
  romance: 'bg-pink-100 text-pink-700',
};

const StoryLibraryPage: React.FC = () => {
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
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <Header showBack={true} title="Story Mode" />
        <main className="pt-20 pb-24 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-2xl xl:max-w-3xl mx-auto">
          <div className="mb-4">
            <button
              onClick={() => setSelectedStoryId(null)}
              className={`flex items-center gap-1 text-sm ${darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-600'}`}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Library
            </button>
          </div>
          <StoryModePlayer storyId={selectedStoryId} onClose={() => setSelectedStoryId(null)} />
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <Header showBack={true} title="Story Library" />
        <main className="pt-20 pb-24 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-4xl xl:max-w-6xl 2xl:max-w-[1600px] mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          <div className="text-center mb-6">
            <BookOpen className={`w-12 h-12 mx-auto mb-3 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
            <h1 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
              故事图书馆            </h1>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Choose an interactive story and make choices
            </p>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-all ${
                  filter === cat
                    ? 'bg-indigo-500 text-white'
                    : darkMode
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat === 'all' ? 'All' : cat}
              </button>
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
                className={`w-full text-left rounded-2xl overflow-hidden border transition-all ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 hover:border-indigo-500'
                    : 'bg-white border-gray-200 hover:border-indigo-400'
                }`}
              >
                <div className={`h-2 ${
                  story.difficulty === 'easy' ? 'bg-green-500' :
                  story.difficulty === 'medium' ? 'bg-yellow-500' : 'bg-red-500'
                }`} />
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-bold text-lg ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
                        {story.titleZh}
                      </h3>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {story.title}
                      </p>
                    </div>
                    <Play className={`w-6 h-6 flex-shrink-0 ml-3 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                  </div>

                  <p className={`text-sm mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {story.descriptionZh}
                  </p>

                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      CATEGORY_COLORS[story.category] || 'bg-gray-100 text-gray-700'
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
                    <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      {Object.keys(story.nodes).length} scenes
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {filteredStories.length === 0 && (
            <div className="text-center py-8">
              <BookOpen className={`w-12 h-12 mx-auto mb-3 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`} />
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                No stories found in this category
              </p>
            </div>
          )}

          <div className={`rounded-2xl p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h3 className={`text-sm font-medium mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              How it works 工作原理
            </h3>
            <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              <li className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500" />
                Make choices that affect the story 做出影响故事的选择
              </li>
              <li className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-blue-500" />
                Your stats change based on decisions 你的属性随决策变化
              </li>
              <li className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-purple-500" />
                Multiple endings to discover 发现多种结局
              </li>
            </ul>
          </div>
        </motion.div>
      </main>
      <BottomNav />
    </div>
  );
};

export default StoryLibraryPage;

