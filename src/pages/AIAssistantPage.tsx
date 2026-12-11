import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, BookOpen, Lightbulb, Copy, Check, Volume2, Sparkles, Brain, BarChart3, BookMarked } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/skeletons/Skeleton';
import LocalEngineBadge from '../components/ai/LocalEngineBadge';
import {
  buildLocalTutorContext,
  createAIProvider,
  LOCAL_TUTOR_QUICK_PROMPTS,
  type AIProviderConfig,
} from '../services/ai';
import { getMasteryReport } from '../services/ai/adaptiveEngine';
import { getAvailableStories, type StoryTemplate } from '../services/ai/storyGenerator';
import { getUsageStats, trackUsage, type UsageStats } from '../services/ai/usageTracker';
import { useToast } from '../components/ui/useToast';

const AI_SETTINGS_KEY = 'linguaread_ai_settings';

function loadAIConfig(): AIProviderConfig {
  try {
    const raw = localStorage.getItem(AI_SETTINGS_KEY);
    return raw ? { ...(JSON.parse(raw) as AIProviderConfig) } : { type: 'mock' };
  } catch {
    return { type: 'mock' };
  }
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface QuickPrompt {
  id: string;
  label: string;
  prompt: string;
  icon: typeof BookOpen;
}

const aiPrompts: QuickPrompt[] = [
  { id: 'speaking', label: '如何提高口语', prompt: '如何提高口语', icon: Lightbulb },
  { id: 'study-plan', label: '推荐学习方法', prompt: '推荐学习方法', icon: Sparkles },
  ...LOCAL_TUTOR_QUICK_PROMPTS.map((item, index) => ({
    id: item.id,
    label: item.labelZh,
    prompt: item.prompt,
    icon: index % 2 === 0 ? BookOpen : Brain,
  })),
];

function getRecommendedDifficulty(report: { overallMastery: number; learningVelocity: number }): number {
  const adjustment = report.learningVelocity > 1.2 ? 1 : report.learningVelocity < 0.8 ? -1 : 0;
  return Math.max(1, Math.min(10, Math.round(report.overallMastery * 10 + adjustment)));
}

function getDifficultyLabel(level: number): string {
  if (level <= 3) return '入门';
  if (level <= 6) return '进阶';
  if (level <= 8) return '挑战';
  return '精通';
}

function formatNumber(value: number): string {
  return value.toLocaleString('zh-CN');
}

const AIAssistantPage: React.FC = () => {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: '你好！我是老刘爱英语的本地学习引擎。\n\n我可以在这台设备上帮你：\n• 按本地规则讲解语法、给出例句和练习\n• 用内置短语表做翻译提示\n• 讲单词用法与搭配\n• 检查你写的英文\n\n我不联网，也没有接入外部 AI；回答会标明依据。有什么英语学习问题都可以直接问我！',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);
  const [masteryReport, setMasteryReport] = useState<ReturnType<typeof getMasteryReport> | null>(null);
  const [usageStats, setUsageStats] = useState<UsageStats | null>(null);
  const [storyTopic, setStoryTopic] = useState('');
  const [storyMatches, setStoryMatches] = useState<StoryTemplate[] | null>(null);
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    try {
      setMasteryReport(getMasteryReport());
    } catch {
      setMasteryReport(null);
      toast({ description: '掌握度报告暂不可用', variant: 'warning' });
    }
    try {
      setUsageStats(getUsageStats());
    } catch {
      setUsageStats(null);
      toast({ description: '用量统计暂不可用', variant: 'warning' });
    }
  }, [toast]);

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return;
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText.trim(),
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);
    try {
      // Reuse the provider configured on AISettingsPage. Without a runtime key
      // this is the deterministic local engine, grounded in this device's
      // lookup history and adaptive level instead of canned demo replies.
      const config = loadAIConfig();
      const provider = createAIProvider(config, buildLocalTutorContext('AI 英语助手'));
      const response = await provider.sendMessage([
        ...messages.map(m => ({ role: m.role, content: m.content })),
        { role: 'user', content: userMessage.content }
      ]);
      const replyContent = provider.isRealProvider
        ? `${response.content}\n（外部模型回复，已配置 API Key）`
        : response.content;
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: replyContent,
        timestamp: new Date(response.timestamp),
      };
      setMessages(prev => [...prev, aiResponse]);
      try {
        const inputTokens = Math.ceil(userMessage.content.length / 4);
        const outputTokens = Math.ceil(replyContent.length / 4);
        trackUsage({
          model: config.model || 'local-rules',
          provider: provider.isRealProvider ? config.type : 'local',
          inputTokens,
          outputTokens,
          totalTokens: inputTokens + outputTokens,
        });
        setUsageStats(getUsageStats());
      } catch {
        toast({ description: '用量记录失败，不影响本次对话', variant: 'warning' });
      }
    } catch {
      toast({ description: 'AI 服务暂不可用，已返回降级提示', variant: 'error' });
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '抱歉，AI服务暂时不可用，请稍后再试。',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePromptClick = (promptText: string) => {
    setInputText(promptText);
    inputRef.current?.focus();
  };

  const handleCopy = async (content: string, id: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast({ description: '复制失败，请检查浏览器剪贴板权限', variant: 'error' });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleGenerateStory = () => {
    try {
      const keyword = storyTopic.trim().toLowerCase();
      const stories = getAvailableStories();
      const matches = keyword
        ? stories.filter(story =>
            story.title.toLowerCase().includes(keyword) ||
            story.titleZh.toLowerCase().includes(keyword) ||
            story.description.toLowerCase().includes(keyword) ||
            story.descriptionZh.toLowerCase().includes(keyword) ||
            story.category.toLowerCase().includes(keyword)
          )
        : stories;
      setStoryMatches(matches);
    } catch {
      setStoryMatches([]);
      toast({ description: '故事推荐暂不可用，请稍后重试', variant: 'warning' });
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const cleanText = text.replace(/\p{Emoji}/gu, '').trim();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const recommendedDifficulty = masteryReport && masteryReport.totalAttempts > 0
    ? getRecommendedDifficulty(masteryReport)
    : null;

  const providerUsage = usageStats
    ? Object.entries(usageStats.byProvider).sort((a, b) => b[1] - a[1])
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header />
      <PageContainer width="narrow" className="!max-w-2xl pb-40 sm:pb-44">
        {/* Title */}
        <PageHeader
          title={t('ai.title', 'AI 英语助手')}
          subtitle={t('ai.subtitle', '智能问答，语法解析，学习指导')}
          icon={<Bot />}
          className="pt-4 sm:pt-6"
        />
        <LocalEngineBadge className="mb-4" />

        {/* Quick prompts */}
        <div className="flex flex-wrap gap-2 mb-4 justify-center">
          {aiPrompts.map(prompt => (
            <Button
              key={prompt.id}
              onClick={() => handlePromptClick(prompt.prompt)}
              variant="outline"
              size="sm"
              className="!rounded-full !h-auto !py-1.5 !px-3 sm:!px-4 !text-xs sm:!text-sm shadow-sm"
              icon={<prompt.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
              aria-label={t('ai.quickPrompt', '快捷提问: ' + prompt.label)}
            >
              {prompt.label}
            </Button>
          ))}
        </div>

        <p className="mb-4 text-center text-xs text-gray-500 dark:text-gray-400">
          本地知识范围：语法易混点 · 高频搭配与语体 · 考试写作清单 · 规则批改（不联网，无外部模型）
        </p>

        {/* Messages */}
        <div className="space-y-4 mb-4 max-h-[50vh] overflow-y-auto">
          <AnimatePresence initial={false}>
            {messages.map(message => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white rounded-br-md'
                      : 'bg-white text-gray-800 rounded-bl-md shadow-sm border border-gray-100 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {message.role === 'assistant' && <Bot className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5 dark:text-indigo-400" />}
                    {message.role === 'user' && <User className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm sm:text-base whitespace-pre-wrap break-words leading-relaxed">
                        {message.content}
                      </p>
                    </div>
                  </div>
                  <div className={`flex items-center gap-2 mt-2 pt-2 border-t ${
                    message.role === 'user' ? 'border-white/20' : 'border-gray-100 dark:border-gray-700'
                  }`}>
                    {message.role === 'assistant' && (
                      <>
                        <Button
                          onClick={() => speakText(message.content)}
                          variant="ghost"
                          size="sm"
                          className="!px-1.5 !rounded-lg"
                          aria-label={t('ai.speak', '朗读')}
                        >
                          <Volume2 className="w-4 h-4" />
                        </Button>
                        <Button
                          onClick={() => void handleCopy(message.content, message.id)}
                          variant="ghost"
                          size="sm"
                          className="!px-1.5 !rounded-lg"
                          aria-label={t('ai.copy', '复制')}
                        >
                          {copiedId === message.id ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </>
                    )}
                    <span className={`text-xs ${message.role === 'user' ? 'text-white/85' : 'text-gray-600 dark:text-gray-300 dark:text-gray-500'} ml-auto`}>
                      {message.timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing indicator */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="bg-white rounded-2xl rounded-bl-md shadow-sm border border-gray-100 px-4 py-3 dark:bg-gray-800 dark:border-gray-700" role="status" aria-live="polite">
                <div className="flex items-center gap-3 text-gray-500 dark:text-gray-300">
                  <div className="flex gap-1">
                    <Skeleton className="w-2 h-2 rounded-full" />
                    <Skeleton className="w-2 h-2 rounded-full" />
                    <Skeleton className="w-2 h-2 rounded-full" />
                  </div>
                  <span className="text-sm">{t('ai.thinking', 'AI 正在思考...')}</span>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* AI Capability Center */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="mb-6"
          aria-label="AI 能力中心"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 shadow-sm">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-gray-800 dark:text-gray-100">AI 能力中心</h2>
            <span className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">自适应 · 创作 · 洞察</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* Adaptive difficulty */}
            <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <div className="flex items-center gap-2 mb-3">
                <Brain className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
                <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100">自适应难度</h3>
              </div>
              {masteryReport && masteryReport.totalAttempts > 0 && recommendedDifficulty !== null ? (
                <>
                  <div className="flex items-end justify-between mb-2">
                    <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">Lv.{recommendedDifficulty}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-300">推荐难度 / 10 · {getDifficultyLabel(recommendedDifficulty)}</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-700 mb-3">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600"
                      style={{ width: `${Math.round(masteryReport.overallMastery * 100)}%` }}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2 mb-3 text-center">
                    <div className="rounded-lg bg-gray-50 p-2 dark:bg-gray-700/50">
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{Math.round(masteryReport.overallMastery * 100)}%</p>
                      <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">掌握度</p>
                    </div>
                    <div className="rounded-lg bg-gray-50 p-2 dark:bg-gray-700/50">
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{Math.round(masteryReport.accuracy * 100)}%</p>
                      <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">正确率</p>
                    </div>
                    <div className="rounded-lg bg-gray-50 p-2 dark:bg-gray-700/50">
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{masteryReport.learningVelocity.toFixed(1)}x</p>
                      <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">学习速度</p>
                    </div>
                  </div>
                  {masteryReport.recommendations.length > 0 ? (
                    <ul className="space-y-1.5">
                      {masteryReport.recommendations.slice(0, 3).map((recommendation) => (
                        <li key={recommendation} className="flex items-start gap-1.5 text-xs text-gray-500 dark:text-gray-300">
                          <Lightbulb className="mt-0.5 w-3.5 h-3.5 flex-shrink-0 text-amber-500" />
                          <span>{recommendation}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">暂无额外建议，继续练习即可获得个性化推荐。</p>
                  )}
                </>
              ) : (
                <EmptyState
                  size="sm"
                  icon={<Brain />}
                  title={t('ai.noPracticeData', '暂无练习数据')}
                  description={t('ai.noPracticeHint', '完成测验或练习后，这里会显示推荐的题目难度。')}
                />
              )}
            </div>

            {/* Usage stats */}
            <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
                <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100">用量统计</h3>
              </div>
              {usageStats && usageStats.totalRequests > 0 ? (
                <>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div className="rounded-lg bg-gray-50 p-2 dark:bg-gray-700/50">
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{formatNumber(usageStats.totalRequests)}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">累计请求</p>
                    </div>
                    <div className="rounded-lg bg-gray-50 p-2 dark:bg-gray-700/50">
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{formatNumber(usageStats.todayRequests)}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">今日请求</p>
                    </div>
                    <div className="rounded-lg bg-gray-50 p-2 dark:bg-gray-700/50">
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{formatNumber(usageStats.totalTokens)}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">累计 Token</p>
                    </div>
                    <div className="rounded-lg bg-gray-50 p-2 dark:bg-gray-700/50">
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{formatNumber(usageStats.todayTokens)}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">今日 Token</p>
                    </div>
                  </div>
                  {providerUsage.length > 0 && (
                    <div className="space-y-1.5">
                      {providerUsage.slice(0, 3).map(([provider, tokens]) => (
                        <div key={provider} className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-300">
                          <span className="capitalize">{provider}</span>
                          <span>{formatNumber(tokens)} tokens</span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <EmptyState
                  size="sm"
                  icon={<BarChart3 />}
                  title={t('ai.noUsage', '暂无用量记录')}
                  description={t('ai.noUsageHint', '使用 AI 服务后，这里会显示 Token 与请求统计。')}
                />
              )}
            </div>

            {/* Story generation */}
            <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:col-span-2 dark:border-gray-700 dark:bg-gray-800">
              <div className="flex items-center gap-2 mb-3">
                <BookMarked className="w-5 h-5 text-violet-500 dark:text-violet-400" />
                <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100">故事生成</h3>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={storyTopic}
                  onChange={(e) => setStoryTopic(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleGenerateStory();
                    }
                  }}
                  placeholder="输入故事主题，如：侦探、太空、鬼屋"
                  className="flex-1 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-gray-700 dark:bg-gray-700/50 dark:text-gray-100 dark:placeholder-gray-500 dark:focus:ring-indigo-900/40"
                  aria-label="故事主题"
                />
                <Button
                  onClick={handleGenerateStory}
                  variant="primary"
                  size="sm"
                  icon={<Sparkles className="h-4 w-4" />}
                >
                  {t('ai.generateStory', '生成故事')}
                </Button>
              </div>
              <div className="mt-3">
                {storyMatches && storyMatches.length > 0 ? (
                  <div className="space-y-2">
                    {storyMatches.slice(0, 2).map((story) => {
                      const startNode = story.nodes[story.startNodeId];
                      return (
                        <div key={story.id} className="rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-700/40">
                          <div className="mb-1 flex items-center justify-between gap-2">
                            <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{story.titleZh}</h4>
                            <span className="flex-shrink-0 rounded-full bg-violet-100 px-2 py-0.5 text-xs text-violet-600 dark:bg-violet-900/40 dark:text-violet-300">
                              {story.difficulty === 'easy' ? '简单' : story.difficulty === 'medium' ? '中等' : '困难'}
                            </span>
                          </div>
                          <p className="mb-2 text-xs text-gray-500 dark:text-gray-300">{story.descriptionZh}</p>
                          {startNode && (
                            <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-300">{startNode.text}</p>
                          )}
                          {startNode && startNode.choices.length > 0 && (
                            <p className="mt-2 text-xs text-indigo-500 dark:text-indigo-400">共 {startNode.choices.length} 个分支选择 · 主题：{story.category}</p>
                          )}
                        </div>
                      );
                    })}
                    {storyMatches.length > 2 && (
                      <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">还有 {storyMatches.length - 2} 个相关故事，可前往故事库继续体验。</p>
                    )}
                  </div>
                ) : storyMatches ? (
                  <EmptyState
                    size="sm"
                    icon={<BookMarked />}
                    title={t('ai.noStory', '未找到相关的故事')}
                    description={t('ai.noStoryHint', '请尝试其他主题（如：侦探、太空、鬼屋）。')}
                  />
                ) : (
                  <EmptyState
                    size="sm"
                    icon={<BookMarked />}
                    title={t('ai.storyHintTitle', '发现故事创作')}
                    description={t('ai.storyHint', '输入主题后点击“生成故事”，即可查看故事开头与分支。')}
                  />
                )}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Input */}
        <div className="fixed bottom-16 sm:bottom-20 left-0 right-0 bg-white border-t border-gray-200 px-3 sm:px-4 py-3 dark:bg-gray-900 dark:border-gray-700">
          <div className="max-w-2xl mx-auto flex items-end gap-2">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="输入您的英语学习问题..."
                className="w-full px-4 py-3 pr-12 bg-gray-50 border border-gray-200 rounded-2xl resize-none text-sm sm:text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100 dark:placeholder-gray-500 dark:focus:ring-indigo-900/40"
                rows={1}
                style={{ minHeight: '48px', maxHeight: '120px' }}
                aria-label="输入英语学习问题"
              />
            </div>
            <Button
              onClick={handleSend}
              disabled={!inputText.trim() || isLoading}
              variant={inputText.trim() && !isLoading ? 'primary' : 'secondary'}
              className="!rounded-full !px-3"
              aria-label={t('ai.send', '发送消息')}
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};

export default AIAssistantPage;
