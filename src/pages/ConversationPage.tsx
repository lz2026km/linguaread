import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MessageCircle, BookOpen, Volume2, PenTool, Globe } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import ConversationSimulator from '../components/ui/ConversationSimulator';
import { useApp } from '../context/useApp';
import Button from '../components/ui/Button';

type Topic = 'grammar' | 'vocabulary' | 'pronunciation' | 'writing' | 'general' | 'culture';

const TOPICS: Array<{ id: Topic; label: string; labelZh: string; icon: React.ReactNode; color: string }> = [
  { id: 'general', label: 'General', labelZh: '通用对话', icon: <MessageCircle className="w-5 h-5" />, color: 'bg-indigo-100 text-indigo-700' },
  { id: 'grammar', label: 'Grammar', labelZh: '语法讨论', icon: <BookOpen className="w-5 h-5" />, color: 'bg-green-100 text-green-700' },
  { id: 'vocabulary', label: 'Vocabulary', labelZh: '词汇学习', icon: <Globe className="w-5 h-5" />, color: 'bg-indigo-100 text-indigo-700' },
  { id: 'pronunciation', label: 'Pronunciation', labelZh: '发音练习', icon: <Volume2 className="w-5 h-5" />, color: 'bg-violet-100 text-violet-700' },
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
  const { t } = useTranslation();
  const [selectedTopic, setSelectedTopic] = useState<Topic>('general');
  const [selectedLevel, setSelectedLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate');
  const [isStarted, setIsStarted] = useState(false);

  if (isStarted) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <Header showBack={true} title={t('conversation.title', 'AI 对话')} />
        <PageContainer width="narrow" className="!max-w-2xl xl:max-w-4xl h-[calc(100vh-8rem)]">
          <PageHeader title={t('conversation.heading', 'AI 对话练习')} icon={<MessageCircle />} />
          <ConversationSimulator
            topic={selectedTopic}
            userLevel={selectedLevel}
            onClose={() => setIsStarted(false)}
          />
        </PageContainer>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header showBack={true} title={t('conversation.practiceTitle', '对话练习')} />
      <PageContainer width="narrow" className="!max-w-2xl xl:max-w-4xl">
        <PageHeader
          title={t('conversation.heading', 'AI 对话练习')}
          subtitle={t('conversation.subtitle', '与 AI 导师练习英语对话')}
          icon={<MessageCircle />}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className={`rounded-card p-6 shadow-e1 ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>

            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-text-muted' : 'text-gray-700'}`}>
                  Topic 话题
                </label>
                <div className="grid grid-cols-2 xl:grid-cols-3 gap-2">
                  {TOPICS.map((topic) => (
                    <Button
                      key={topic.id}
                      onClick={() => setSelectedTopic(topic.id)}
                      variant="outline"
                      className={`!h-auto !p-3 !rounded-control !justify-start flex-col !items-start text-left transition-all ${
                        selectedTopic === topic.id
                          ? 'ring-2 ring-indigo-500 ' + (darkMode ? '!bg-gray-700' : '!bg-gray-50')
                          : darkMode ? '!bg-gray-700/50 hover:!bg-gray-700' : '!bg-gray-50 hover:!bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={topic.color}>{topic.icon}</span>
                        <div>
                          <p className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                            {t('conversation.topic.' + topic.id, topic.labelZh)}
                          </p>
                          <p className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                            {topic.label}
                          </p>
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-text-muted' : 'text-gray-700'}`}>
                  Level 水平
                </label>
                <div className="flex gap-2">
                  {LEVELS.map((level) => (
                    <Button
                      key={level.id}
                      onClick={() => setSelectedLevel(level.id)}
                      variant={selectedLevel === level.id ? 'primary' : 'secondary'}
                      size="sm"
                      className={`flex-1 !h-auto !py-2.5 !rounded-control !text-sm ${
                        darkMode ? 'dark:bg-gray-700 dark:text-text-muted' : ''
                      }`}
                    >
                      {t('conversation.level.' + level.id, level.labelZh)}
                    </Button>
                  ))}
                </div>
              </div>

              <Button variant="ghost" onClick={() => setIsStarted(true)} size="lg" fullWidth>
                {t('conversation.start', '开始对话')}
              </Button>
            </div>
          </div>

          <div className={`rounded-card p-4 shadow-e1 ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h3 className={`text-sm font-medium mb-3 ${darkMode ? 'text-text-muted' : 'text-gray-700'}`}>
              Features 功能
            </h3>
            <ul className={`space-y-2 text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                Multi-turn context awareness 多轮对话上下文感知
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                Grammar correction feedback 语法纠正反馈
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                Topic tracking 话题追踪
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                Adaptive difficulty 自适应难度
              </li>
            </ul>
          </div>
        </motion.div>
      </PageContainer>
    </div>
  );
};

export default ConversationPage;
