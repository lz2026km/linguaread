import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, BookOpen, Volume2, PenTool, Globe } from 'lucide-react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import ConversationSimulator from '../components/ui/ConversationSimulator';
import { useApp } from '../context/useApp';

type Topic = 'grammar' | 'vocabulary' | 'pronunciation' | 'writing' | 'general' | 'culture';

const TOPICS: Array<{ id: Topic; label: string; labelZh: string; icon: React.ReactNode; color: string }> = [
  { id: 'general', label: 'General', labelZh: '通用对话', icon: <MessageCircle className="w-5 h-5" />, color: 'bg-indigo-100 text-indigo-700' },
  { id: 'grammar', label: 'Grammar', labelZh: '语法讨论', icon: <BookOpen className="w-5 h-5" />, color: 'bg-green-100 text-green-700' },
  { id: 'vocabulary', label: 'Vocabulary', labelZh: '词汇学习', icon: <Globe className="w-5 h-5" />, color: 'bg-blue-100 text-blue-700' },
  { id: 'pronunciation', label: 'Pronunciation', labelZh: '发音练习', icon: <Volume2 className="w-5 h-5" />, color: 'bg-purple-100 text-purple-700' },
  { id: 'writing', label: 'Writing', labelZh: '写作指导', icon: <PenTool className="w-5 h-5" />, color: 'bg-orange-100 text-orange-700' },
  { id: 'culture', label: 'Culture', labelZh: '文化话题', icon: <Globe className="w-5 h-5" />, color: 'bg-pink-100 text-pink-700' },
];

const LEVELS: Array<{ id: 'beginner' | 'intermediate' | 'advanced'; label: string; labelZh: string }> = [
  { id: 'beginner', label: 'Beginner', labelZh: '初级' },
  { id: 'intermediate', label: 'Intermediate', labelZh: '中级' },
  { id: 'advanced', label: 'Advanced', labelZh: '高级' },
];

const ConversationPage: React.FC = () => {
  const { darkMode } = useApp();
  const [selectedTopic, setSelectedTopic] = useState<Topic>('general');
  const [selectedLevel, setSelectedLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate');
  const [isStarted, setIsStarted] = useState(false);

  if (isStarted) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <Header showBack={true} title="AI Conversation" />
        <main className="pt-20 pb-24 px-3 sm:px-4 max-w-2xl mx-auto h-[calc(100vh-8rem)]">
          <ConversationSimulator
            topic={selectedTopic}
            userLevel={selectedLevel}
            onClose={() => setIsStarted(false)}
          />
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header showBack={true} title="Conversation Practice" />
      <main className="pt-20 pb-24 px-3 sm:px-4 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="text-center mb-6">
              <MessageCircle className={`w-12 h-12 mx-auto mb-3 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
              <h1 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
                AI 对话练习
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Practice English conversation with AI tutor
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Topic 话题
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {TOPICS.map((topic) => (
                    <button
                      key={topic.id}
                      onClick={() => setSelectedTopic(topic.id)}
                      className={`p-3 rounded-xl text-left transition-all ${
                        selectedTopic === topic.id
                          ? 'ring-2 ring-indigo-500 ' + (darkMode ? 'bg-gray-700' : 'bg-gray-50')
                          : darkMode
                            ? 'bg-gray-700/50 hover:bg-gray-700'
                            : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={topic.color}>{topic.icon}</span>
                        <div>
                          <p className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                            {topic.labelZh}
                          </p>
                          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            {topic.label}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Level 水平
                </label>
                <div className="flex gap-2">
                  {LEVELS.map((level) => (
                    <button
                      key={level.id}
                      onClick={() => setSelectedLevel(level.id)}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        selectedLevel === level.id
                          ? 'bg-indigo-500 text-white'
                          : darkMode
                            ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {level.labelZh}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setIsStarted(true)}
                className={`w-full py-3 rounded-xl font-medium transition-all ${
                  darkMode
                    ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                    : 'bg-indigo-500 text-white hover:bg-indigo-600'
                }`}
              >
                Start Conversation 开始对话
              </button>
            </div>
          </div>

          <div className={`rounded-2xl p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h3 className={`text-sm font-medium mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Features 功能
            </h3>
            <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                Multi-turn context awareness 多轮对话上下文感知
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                Grammar correction feedback 语法纠正反馈
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                Topic tracking 话题追踪
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                Adaptive difficulty 自适应难度
              </li>
            </ul>
          </div>
        </motion.div>
      </main>
      <BottomNav />
    </div>
  );
};

export default ConversationPage;
