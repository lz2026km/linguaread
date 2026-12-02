import React, { useEffect, useState } from 'react';
import { BookMarked, RotateCcw, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import {
  getAvailableStories,
  startStory,
  makeChoice,
  getCurrentNode,
  getCurrentState,
  resetStory,
  type StoryTemplate,
  type StoryNode,
  type StoryState,
} from '../services/ai/storyGenerator';

/**
 * 完整故事播放器：StoryLibraryPage（其他 agent 拥有）可链接到 /story-player
 * 或把本组件中的播放器部分嵌入自己的详情页。
 */
const StoryPlayerPage: React.FC = () => {
  const stories = getAvailableStories();
  const [story, setStory] = useState<StoryTemplate | null>(null);
  const [node, setNode] = useState<StoryNode | null>(null);
  const [state, setState] = useState<StoryState | null>(null);

  useEffect(() => {
    const current = getCurrentNode();
    const savedState = getCurrentState();
    if (current && savedState) {
      setNode(current);
      setState(savedState);
    }
  }, []);

  const start = (id: string) => {
    const result = startStory(id);
    if (!result) return;
    setStory(result.story);
    setState(result.state);
    const firstNode = getCurrentNode();
    setNode(firstNode);
  };

  const choose = (choiceId: string) => {
    const result = makeChoice(choiceId);
    if (!result) return;
    setNode(result.node);
    setState(result.state);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-950 pb-20">
      <Header showBack title="故事播放器" />
      <div className="pt-20 px-3 sm:px-4 max-w-3xl mx-auto space-y-5">
        <div className="flex items-center gap-3">
          <BookMarked className="w-7 h-7 text-indigo-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">互动故事</h1>
            <p className="text-sm text-gray-500">{stories.length} 个故事 · 分支剧情与状态追踪</p>
          </div>
        </div>

        {!story && (
          <div className="grid sm:grid-cols-2 gap-3">
            {stories.map(item => (
              <button key={item.id} onClick={() => start(item.id)}
                className="text-left bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:border-indigo-300">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-semibold text-gray-800 dark:text-white">{item.titleZh}</h2>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300">
                    {item.difficulty}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">{item.title}</p>
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">{item.descriptionZh}</p>
              </button>
            ))}
          </div>
        )}

        {story && node && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">{story.titleZh}</h2>
              <button onClick={() => { resetStory(); setStory(null); setNode(null); setState(null); }}
                className="flex items-center gap-1 text-xs text-gray-500 hover:text-indigo-600">
                <RotateCcw className="w-3.5 h-3.5" />重新开始
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-1">{story.descriptionZh}</p>

            {state && (
              <div className="flex flex-wrap gap-2 mt-3">
                {Object.entries(state.stats).map(([key, value]) => (
                  <span key={key} className="px-2 py-1 rounded-full text-[10px] bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                    {key}: {value}
                  </span>
                ))}
                <span className="px-2 py-1 rounded-full text-[10px] bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300">
                  已访问 {state.visitedNodes.length} 个节点
                </span>
              </div>
            )}

            <div className="mt-5 rounded-xl bg-gray-50 dark:bg-gray-700/50 p-4 text-sm leading-relaxed whitespace-pre-wrap text-gray-800 dark:text-white">
              {node.text}
            </div>

            {node.isEnding ? (
              <div className="mt-4 flex items-center gap-2 text-emerald-600">
                <Sparkles className="w-4 h-4" />
                <span>结局：{node.endingType || 'neutral'}</span>
              </div>
            ) : (
              <div className="mt-4 space-y-2">
                {node.choices.map(choice => (
                  <button key={choice.id} onClick={() => choose(choice.id)}
                    className="w-full text-left rounded-xl border border-gray-200 dark:border-gray-600 p-3 text-sm text-gray-800 dark:text-white hover:border-indigo-400">
                    {choice.textZh || choice.text}
                    <span className="block text-xs text-gray-500 mt-0.5">{choice.text}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default StoryPlayerPage;
