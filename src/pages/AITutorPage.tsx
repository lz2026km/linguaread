import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { History, Sparkles, MessageCircle, Mic, Send, RotateCw } from 'lucide-react';
import {
  conversationScenarios,
  getScenarioById,
  getRandomPrompt,
  getScenariosByCategory,
  scenarioCategories,
} from '../services/ai/tutorScenarios';
import { analyzeText } from '../services/ai/correctionEngine';
import {
  answerLocalTutor,
  buildLocalTutorContext,
  createAIProvider,
  createConversationPrompt,
  LOCAL_TUTOR_QUICK_PROMPTS,
  type AIProviderConfig,
} from '../services/ai';
import ScenarioCard from '../components/tutor/ScenarioCard';
import ChatBubble from '../components/tutor/ChatBubble';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/skeletons/Skeleton';
import LocalEngineBadge from '../components/ai/LocalEngineBadge';
import type { ConversationScenario } from '../services/ai/tutorScenarios';
import type { Correction } from '../services/ai/correctionEngine';
import { safeGet, safeSet } from '../utils/storage';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  corrections: Correction[];
  score?: number;
}

interface ConversationHistory {
  id: string;
  scenarioId: string;
  date: Date;
  messageCount: number;
  averageScore: number;
}

type View = 'selection' | 'chat' | 'history';

type SpeechRecognitionEventLike = {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
};
type SpeechRecognitionCtor = new () => {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: (event: SpeechRecognitionEventLike) => void;
  onerror: () => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

const STORAGE_KEY = 'linguaread-tutor-history';
const AI_SETTINGS_KEY = 'linguaread_ai_settings';

function loadAIConfig(): AIProviderConfig {
  try {
    const raw = localStorage.getItem(AI_SETTINGS_KEY);
    return raw ? { ...(JSON.parse(raw) as AIProviderConfig) } : { type: 'mock' };
  } catch {
    return { type: 'mock' };
  }
}

export default function AITutorPage() {
  const { t } = useTranslation();
  const [view, setView] = useState<View>('selection');
  const [selectedScenario, setSelectedScenario] = useState<ConversationScenario | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [history, setHistory] = useState<ConversationHistory[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsLoading(false));
    return () => cancelAnimationFrame(id);
  }, []);
  const [recommendedScenario, setRecommendedScenario] = useState<ConversationScenario | null>(() => {
    try {
      if (conversationScenarios.length === 0) return null;
      return conversationScenarios[Math.floor(Math.random() * conversationScenarios.length)];
    } catch {
      return null;
    }
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<InstanceType<SpeechRecognitionCtor> | null>(null);

  useEffect(() => {
    const saved = safeGet<ConversationHistory[]>(STORAGE_KEY, []);
    if (saved.length > 0) setHistory(saved);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const saveHistory = useCallback((entry: ConversationHistory) => {
    setHistory(prev => {
      const updated = [entry, ...prev].slice(0, 50);
      safeSet(STORAGE_KEY, updated);
      return updated;
    });
  }, []);

  const handleSendMessage = useCallback(async () => {
    if (!inputText.trim() || !selectedScenario) return;

    const userText = inputText;
    const analysis = analyzeText(userText);

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      text: userText,
      isUser: true,
      timestamp: new Date(),
      corrections: analysis.corrections,
      score: analysis.score,
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    const localContext = buildLocalTutorContext(
      `AI 导师 · ${selectedScenario.id}`,
      { localVocabulary: selectedScenario.vocabularyHints.slice(0, 12) }
    );
    let aiResponseText: string;
    try {
      // Reuse the provider configured on AISettingsPage. Without a runtime key
      // this is the local engine: grounded in the scenario and what the learner
      // actually typed, and explicitly labelled as on-device.
      const provider = createAIProvider(loadAIConfig(), localContext);
      const prompt = createConversationPrompt(userText);
      const historyMessages = [...messages, userMessage]
        .slice(-10)
        .map(m => ({ role: m.isUser ? 'user' : 'assistant', content: m.text }));
      const response = await provider.sendMessage([
        { role: 'system', content: prompt.system },
        ...historyMessages,
        { role: 'user', content: prompt.user },
      ]);
      aiResponseText = provider.isRealProvider
        ? `${response.content}\n（外部模型回复，已配置 API Key）`
        : response.content;
    } catch {
      aiResponseText = answerLocalTutor(userText, {
        ...localContext,
        history: [...messages, userMessage].map(m => ({
          role: m.isUser ? 'user' as const : 'assistant' as const,
          content: m.text,
        })),
      }).text;
    }

    const aiMessage: Message = {
      id: `msg-${Date.now() + 1}`,
      text: aiResponseText,
      isUser: false,
      timestamp: new Date(),
      corrections: [],
    };
    setMessages(prev => [...prev, aiMessage]);
    setIsTyping(false);
  }, [inputText, selectedScenario, messages]);

  const handleScenarioSelect = useCallback((scenario: ConversationScenario) => {
    setSelectedScenario(scenario);
    setMessages([
      {
        id: 'welcome',
        text: `Welcome to the ${scenario.id} scenario! ${scenario.prompts[0]} Let's practice this conversation together. What would you like to say?`,
        isUser: false,
        timestamp: new Date(),
        corrections: [],
      },
    ]);
    setView('chat');
  }, []);

  const handleEndConversation = useCallback(() => {
    if (!selectedScenario) return;

    const avgScore =
      messages.filter(m => m.isUser && m.score !== undefined).reduce((sum, m) => sum + (m.score || 0), 0) /
      Math.max(1, messages.filter(m => m.isUser && m.score !== undefined).length);

    const entry: ConversationHistory = {
      id: `hist-${Date.now()}`,
      scenarioId: selectedScenario.id,
      date: new Date(),
      messageCount: messages.length,
      averageScore: Math.round(avgScore),
    };

    saveHistory(entry);
    setView('selection');
    setSelectedScenario(null);
    setMessages([]);
  }, [selectedScenario, messages, saveHistory]);

  const toggleVoiceInput = useCallback(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert(t('aiTutor.speechNotSupported', 'Speech recognition is not supported in this browser.'));
      return;
    }
    setIsListening(prev => !prev);
    if (!isListening) {
      const speechWindow = window as Window & {
        SpeechRecognition?: SpeechRecognitionCtor;
        webkitSpeechRecognition?: SpeechRecognitionCtor;
      };
      const SpeechRecognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
      if (!SpeechRecognition) {
        setIsListening(false);
        return;
      }
      recognitionRef.current?.abort();
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        const transcript = event.results[0][0].transcript;
        setInputText(prev => prev + (prev ? ' ' : '') + transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      recognition.start();
    }
  }, [isListening, t]);

  // 离开页面时释放语音识别，避免麦克风与会话泄漏。
  useEffect(() => () => {
    recognitionRef.current?.abort();
    recognitionRef.current = null;
  }, []);

  const filteredScenarios = conversationScenarios.filter(s => {
    const matchesCategory = activeCategory === 'all' || s.category === activeCategory;
    const matchesSearch = !searchQuery || s.titleKey.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ['all', ...new Set(conversationScenarios.map(s => s.category))];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    try {
      for (const category of scenarioCategories) {
        counts[category.id] = getScenariosByCategory(category.id).length;
      }
    } catch (error) {
      console.warn('[AITutorPage] Could not compute scenario category counts:', error);
    }
    return counts;
  }, []);

  const shuffleRecommended = useCallback(() => {
    try {
      const pool = conversationScenarios.filter(s => s.id !== recommendedScenario?.id);
      const candidates = pool.length > 0 ? pool : conversationScenarios;
      if (candidates.length === 0) {
        setRecommendedScenario(null);
        return;
      }
      setRecommendedScenario(candidates[Math.floor(Math.random() * candidates.length)]);
    } catch {
      setRecommendedScenario(null);
    }
  }, [recommendedScenario]);

  let recommendedPrompt: string | undefined;
  if (recommendedScenario) {
    try {
      recommendedPrompt = getRandomPrompt(recommendedScenario.id);
    } catch {
      recommendedPrompt = undefined;
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <Header title={t('aiTutor.pageTitle', 'AI导师')} />
      <PageContainer width="wide">
        <PageHeader
          title={t('aiTutor.title', 'AI Tutor')}
          subtitle={t('aiTutor.subtitle', 'Practice conversations with AI')}
          icon={<MessageCircle />}
          actions={
            <>
              <Button
                onClick={() => setView('history')}
                variant={view === 'history' ? 'primary' : 'outline'}
                size="sm"
                icon={<History className="w-4 h-4" />}
              >
                {t('aiTutor.history', 'History')}
              </Button>
              {view === 'chat' && (
                <Button onClick={handleEndConversation} variant="danger" size="sm">
                  {t('aiTutor.endSession', 'End Session')}
                </Button>
              )}
            </>
          }
        />

      {/* Content */}
        <AnimatePresence mode="wait">
          {/* Scenario Selection */}
          {view === 'selection' && (
            <motion.div
              key="selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Recommended practice */}
              <div className="mb-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 className="flex items-center gap-2 text-sm font-semibold text-gray-800 dark:text-white">
                    <Sparkles className="w-4 h-4 text-amber-500" aria-hidden="true" /> {t('aiTutor.recommended', '推荐练习')}
                  </h2>
                  <Button
                    onClick={shuffleRecommended}
                    variant="ghost"
                    size="xs"
                    className="!rounded-lg"
                    icon={<RotateCw className="w-3.5 h-3.5" />}
                  >
                    {t('aiTutor.shuffle', '换个推荐')}
                  </Button>
                </div>
                {recommendedScenario ? (
                  <div className="flex flex-col gap-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 p-3 sm:flex-row sm:items-center">
                    <div
                      className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg text-2xl"
                      style={{ backgroundColor: recommendedScenario.color + '20' }}
                    >
                      {recommendedScenario.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-medium text-gray-800 dark:text-white">
                        {t(recommendedScenario.titleKey, recommendedScenario.id)}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-300">
                        {t(recommendedScenario.descriptionKey, recommendedScenario.category)}
                      </p>
                      {recommendedPrompt && (
                        <p className="mt-1 truncate text-xs text-indigo-600 dark:text-indigo-300"><MessageCircle className="inline w-3.5 h-3.5 mr-1" aria-hidden="true" />"{recommendedPrompt}"</p>
                      )}
                    </div>
                    <Button
                      onClick={() => handleScenarioSelect(recommendedScenario)}
                      variant="primary"
                      size="sm"
                      className="flex-shrink-0"
                    >
                      {t('aiTutor.startPractice', '开始练习')}
                    </Button>
                  </div>
                ) : (
                  <EmptyState size="sm" icon={<MessageCircle />} title={t('aiTutor.noScenarios', '暂无可用练习场景')} description={t('aiTutor.retryLater', '请稍后再试。')} />
                )}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {scenarioCategories.map((category) => (
                    <Button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      variant={activeCategory === category.id ? 'primary' : 'outline'}
                      size="xs"
                      className="!rounded-full !h-auto !py-1 !px-2.5"
                    >
                      {t(category.nameKey, category.id)} · {categoryCounts[category.id] ?? 0}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Search */}
              <div className="mb-6">
                <input
                  type="text"
                  placeholder={t('aiTutor.searchScenarios', 'Search scenarios...')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              {/* Categories */}
              <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {categories.map((cat) => (
                  <Button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    variant={activeCategory === cat ? 'primary' : 'outline'}
                    size="sm"
                    className="!rounded-full !h-auto !py-2 !px-4 whitespace-nowrap"
                  >
                    {cat === 'all' ? t('aiTutor.all', 'All') : t(`category.${cat}`, cat)}
                  </Button>
                ))}
              </div>

              {/* Scenarios Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4" aria-busy={isLoading}>
                {isLoading
                  ? Array.from({ length: 6 }).map((_, i) => (
                      <div key={`tutor-skeleton-${i}`} className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
                        <Skeleton className="w-12 h-12 rounded-lg mb-3" />
                        <Skeleton className="h-4 w-3/4 mb-2" />
                        <Skeleton className="h-3 w-full mb-2" />
                        <Skeleton className="h-3 w-2/3" />
                      </div>
                    ))
                  : filteredScenarios.map((scenario) => (
                      <ScenarioCard
                        key={scenario.id}
                        scenario={scenario}
                        onSelect={handleScenarioSelect}
                      />
                    ))}
              </div>

              {!isLoading && filteredScenarios.length === 0 && (
                <EmptyState icon={<MessageCircle />} title={t('aiTutor.noResults', 'No scenarios found')} description={t('aiTutor.noResultsHint', '试试其他关键词或分类')} />
              )}
            </motion.div>
          )}

          {/* Chat Interface */}
          {view === 'chat' && selectedScenario && (
            <motion.div
              key="chat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col h-[calc(100vh-180px)]"
            >
              {/* Scenario Info Bar */}
              <div className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-xl mb-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                  style={{ backgroundColor: selectedScenario.color + '20' }}
                >
                  {selectedScenario.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800 dark:text-white">
                    {t(selectedScenario.titleKey)}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-300">
                    {selectedScenario.vocabularyHints.slice(0, 4).join(' • ')}
                  </p>
                </div>
                <div className="text-right text-xs text-gray-500 dark:text-gray-300">
                  {messages.filter(m => m.isUser).length} messages
                </div>
              </div>

              <div className="mb-3">
                <LocalEngineBadge>
                  {t('aiTutor.localEngineNote', '本地引擎：根据场景词表和你的输入生成追问；语法提示来自本地规则，未连接外部模型。')}
                </LocalEngineBadge>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto pr-2 space-y-2">
                {messages.map((msg) => (
                  <ChatBubble
                    key={msg.id}
                    message={msg.text}
                    isUser={msg.isUser}
                    timestamp={msg.timestamp}
                    corrections={msg.corrections}
                    score={msg.score}
                  />
                ))}
                {isTyping && (
                  <ChatBubble message="" isUser={false} isTyping />
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="mb-2 flex flex-wrap items-center gap-1.5" aria-label="本地导师快捷提问">
                  <span className="text-[11px] text-gray-500 dark:text-gray-300">本地导师快捷提问：</span>
                  {LOCAL_TUTOR_QUICK_PROMPTS.slice(0, 5).map(promptItem => (
                    <Button
                      key={promptItem.id}
                      type="button"
                      variant="ghost"
                      size="xs"
                      className="!h-auto !rounded-full !py-1 !px-2.5 !text-[11px]"
                      title={promptItem.hintZh}
                      onClick={() => {
                        setInputText(promptItem.prompt);
                        inputRef.current?.focus();
                      }}
                    >
                      {promptItem.labelZh}
                    </Button>
                  ))}
                </div>
                <div className="flex items-end gap-2">
                  <Button
                    onClick={toggleVoiceInput}
                    variant={isListening ? 'danger' : 'outline'}
                    className="flex-shrink-0 !w-10 !px-0 !rounded-full"
                    aria-label={t('aiTutor.voiceInput', '语音输入')}
                  >
                    <Mic className="w-4 h-4" />
                  </Button>

                  <textarea
                    ref={inputRef}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder={t('aiTutor.typeMessage', 'Type your message...')}
                    rows={1}
                    className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-800 dark:text-white placeholder-gray-500 resize-none focus:outline-none focus:border-indigo-500 transition-colors"
                  />

                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputText.trim()}
                    variant="primary"
                    className="flex-shrink-0 !w-10 !px-0 !rounded-full"
                    aria-label={t('aiTutor.send', '发送消息')}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {/* History View */}
          {view === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                {t('aiTutor.conversationHistory', 'Conversation History')}
              </h2>

              {history.length === 0 ? (
                <EmptyState icon={<History />} title={t('aiTutor.noHistory', 'No conversations yet')} description={t('aiTutor.noHistoryHint', '开始一段对话后会显示在这里')} />
              ) : (
                <div className="space-y-3">
                  {history.map((entry) => {
                    const scenario = getScenarioById(entry.scenarioId);
                    return (
                      <div
                        key={entry.id}
                        className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center gap-4"
                      >
                        <div className="text-2xl">{scenario?.icon || '💬'}</div>
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-800 dark:text-white">
                            {scenario ? t(scenario.titleKey) : entry.scenarioId}
                          </h3>
                          <p className="text-xs text-gray-500 dark:text-gray-300">
                            {new Date(entry.date).toLocaleDateString()} • {entry.messageCount} messages
                          </p>
                        </div>
                        <div className={`text-lg font-bold ${
                          entry.averageScore >= 80
                            ? 'text-emerald-400'
                            : entry.averageScore >= 60
                            ? 'text-amber-400'
                            : 'text-red-400'
                        }`}>
                          {entry.averageScore}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </PageContainer>

    </div>
  );
}
