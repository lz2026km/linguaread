import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, RotateCcw, ChevronRight, Trophy, Star, Zap } from 'lucide-react';
import { useApp } from '../../context/useApp';
import {

  getAvailableStories,
  startStory,
  makeChoice,
  resetStory,
  type StoryTemplate,
  type StoryNode,
  type StoryState,
} from '../../services/ai/storyGenerator';
import Button from './Button';
import { useTranslation } from 'react-i18next';

interface StoryModePlayerProps {
  storyId?: string;
  onClose?: () => void;
}

const StoryModePlayer: React.FC<StoryModePlayerProps> = () => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const [selectedStory, setSelectedStory] = useState<StoryTemplate | null>(null);
  const [currentNode, setCurrentNode] = useState<StoryNode | null>(null);
  const [storyState, setStoryState] = useState<StoryState | null>(null);
  const [history, setHistory] = useState<Array<{ node: StoryNode; choiceId: string }>>([]);

  const stories = getAvailableStories();

  const handleStartStory = (id: string) => {
    const result = startStory(id);
    if (result) {
      setSelectedStory(result.story);
      setStoryState(result.state);
      const node = result.story.nodes[result.story.startNodeId];
      setCurrentNode(node);
      setHistory([{ node, choiceId: '' }]);
    }
  };

  const handleChoice = (choiceId: string) => {
    if (!storyState) return;
    const result = makeChoice(choiceId);
    if (result) {
      setStoryState(result.state);
      setCurrentNode(result.node);
      setHistory(prev => [...prev, { node: result.node, choiceId }]);
    }
  };

  const handleRestart = () => {
    resetStory();
    setSelectedStory(null);
    setCurrentNode(null);
    setStoryState(null);
    setHistory([]);
  };

  const handleBack = () => {
    if (history.length <= 1) {
      handleRestart();
    }
  };

  if (!selectedStory) {
    return (
      <div className={`rounded-card overflow-hidden border ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <div className={`px-4 py-3 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center gap-2">
            <BookOpen className={`w-5 h-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
            <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{t('miscUi.storyLibrary', 'Story Library')}</span>
          </div>
        </div>
        <div className="p-4 space-y-3">
          {stories.map((story) => (
            <Button variant="ghost"
              key={story.id}
              onClick={() => handleStartStory(story.id)}
              className={`w-full text-left p-4 rounded-control border transition-all ${
                darkMode
                  ? 'bg-gray-700 border-gray-600 hover:border-indigo-500'
                  : 'bg-gray-50 border-gray-200 hover:border-indigo-400'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                    {story.titleZh}
                  </h3>
                  <p className={`text-sm mt-1 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                    {story.descriptionZh}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      story.difficulty === 'easy'
                        ? 'bg-green-100 text-green-700'
                        : story.difficulty === 'medium'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                    }`}>
                      {story.difficulty}
                    </span>
                    <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                      {story.category}
                    </span>
                  </div>
                </div>
                <ChevronRight className={`w-5 h-5 flex-shrink-0 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`} />
              </div>
            </Button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-card overflow-hidden border ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      <div className={`px-4 py-3 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost"
              onClick={handleBack}
              aria-label="返回故事列表"
              className={`p-1.5 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
            >
              <ChevronRight className="w-4 h-4 rotate-180" aria-hidden="true" />
            </Button>
            <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              {selectedStory.titleZh}
            </span>
          </div>
          <Button variant="ghost"
            onClick={handleRestart}
            aria-label="重新开始"
            className={`p-1.5 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {storyState && (
        <div className={`px-4 py-2 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex gap-3">
            {Object.entries(storyState.stats).map(([stat, value]) => (
              <div key={stat} className="flex items-center gap-1">
                {stat === 'courage' && <Star className="w-3 h-3 text-yellow-500" />}
                {stat === 'intelligence' && <Zap className="w-3 h-3 text-indigo-500" />}
                {stat === 'sanity' && <Trophy className="w-3 h-3 text-violet-500" />}
                {stat === 'resources' && <BookOpen className="w-3 h-3 text-green-500" />}
                {stat === 'clue' && <ChevronRight className="w-3 h-3 text-orange-500" />}
                <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                  {stat}: {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="p-4">
        {currentNode && (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentNode.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <p className={`text-sm leading-relaxed mb-4 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                {currentNode.text}
              </p>

              {currentNode.isEnding && (
                <div className={`mb-4 p-3 rounded-control ${
                  currentNode.endingType === 'good'
                    ? 'bg-green-50 border border-green-200'
                    : currentNode.endingType === 'bad'
                      ? 'bg-red-50 border border-red-200'
                      : 'bg-yellow-50 border border-yellow-200'
                }`}>
                  <p className={`text-sm font-medium ${
                    currentNode.endingType === 'good'
                      ? 'text-green-700'
                      : currentNode.endingType === 'bad'
                        ? 'text-red-700'
                        : 'text-yellow-700'
                  }`}>
                    {currentNode.endingType === 'good' ? 'Great ending!' :
                     currentNode.endingType === 'bad' ? 'Not the best outcome...' :
                     'An interesting ending.'}
                  </p>
                </div>
              )}

              {currentNode.choices.length > 0 && (
                <div className="space-y-2">
                  {currentNode.choices.map((choice, index) => {
                    const isDisabled = choice.requirement && storyState &&
                      (choice.requirement.minValue !== undefined &&
                        (storyState.stats[choice.requirement.stat] || 0) < choice.requirement.minValue);
                    return (
                      <motion.button
                        key={choice.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => handleChoice(choice.id)}
                        disabled={isDisabled}
                        className={`w-full text-left p-3 rounded-control border transition-all ${
                          isDisabled
                            ? darkMode
                              ? 'bg-gray-700/50 border-gray-600 text-text-muted cursor-not-allowed'
                              : 'bg-gray-50 border-gray-200 text-text-muted cursor-not-allowed'
                            : darkMode
                              ? 'bg-gray-700 border-gray-600 hover:border-indigo-500 hover:bg-gray-650'
                              : 'bg-gray-50 border-gray-200 hover:border-indigo-400 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm">{choice.textZh}</span>
                          {choice.effects && choice.effects.length > 0 && (
                            <div className="flex gap-1">
                              {choice.effects.map((effect, i) => (
                                <span key={i} className={`text-xs ${
                                  effect.delta > 0 ? 'text-green-500' : 'text-red-500'
                                }`}>
                                  {effect.delta > 0 ? '+' : ''}{effect.delta} {effect.stat.slice(0, 3)}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <p className={`text-xs mt-1 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                          {choice.text}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default StoryModePlayer;

