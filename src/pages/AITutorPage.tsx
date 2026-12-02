import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  conversationScenarios,
  getScenarioById,
  getRandomPrompt,
  getScenariosByCategory,
  scenarioCategories,
} from '../services/ai/tutorScenarios';
import { analyzeText } from '../services/ai/correctionEngine';
import { createAIProvider, createConversationPrompt } from '../services/ai';
import ScenarioCard from '../components/tutor/ScenarioCard';
import ChatBubble from '../components/tutor/ChatBubble';
import Header from '../components/Header';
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

const STORAGE_KEY = 'linguaread-tutor-history';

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

  const aiProvider = useMemo(() => createAIProvider({ type: 'openai' }), []);

  const buildFallbackResponse = useCallback((userMessage: string, scenario: ConversationScenario): string => {
    const responses = [
      `That's a good attempt! In ${scenario.id} situations, people often say things differently. Let me suggest: "${userMessage.replace(/\bi\b/g, 'I')}". Can you try again with a slightly different phrasing?`,
      `Great effort! Here's a more natural way to express that: "${userMessage.charAt(0).toUpperCase() + userMessage.slice(1)}." In this scenario, you might also want to add more details.`,
      `You're making progress! Consider using more specific vocabulary. For example, in a ${scenario.id} setting, words like "${scenario.vocabularyHints[Math.floor(Math.random() * scenario.vocabularyHints.length)]}" would be very appropriate.`,
      `Nice work! Let me help you refine that. Try structuring your sentence like this: greeting → main request → polite closing. This makes your conversation sound more natural.`,
      `That's getting better! Remember, in this scenario, it's polite to ask follow-up questions. Try saying something like "Could you also help me with..." or "One more thing..."`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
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

    let aiResponseText: string;
    try {
      const prompt = createConversationPrompt(userText);
      const historyMessages = [...messages, userMessage]
        .slice(-10)
        .map(m => ({ role: m.isUser ? 'user' : 'assistant', content: m.text }));
      const response = await aiProvider.sendMessage([
        { role: 'system', content: prompt.system },
        ...historyMessages,
        { role: 'user', content: prompt.user },
      ]);
      aiResponseText = response.content;
    } catch {
      aiResponseText = buildFallbackResponse(userText, selectedScenario);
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
  }, [inputText, selectedScenario, messages, aiProvider, buildFallbackResponse]);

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
      alert('Speech recognition is not supported in this browser.');
      return;
    }
    setIsListening(prev => !prev);
    if (!isListening) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(prev => prev + (prev ? ' ' : '') + transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      recognition.start();
    }
  }, [isListening]);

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
    } catch {
      // keep the counts collected so far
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
      <Header title="AI导师" />
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 pt-20">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-500 bg-clip-text text-transparent">
                {t('aiTutor.title', 'AI Tutor')}
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                {t('aiTutor.subtitle', 'Practice conversations with AI')}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setView('history')}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  view === 'history'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-50 dark:bg-gray-800/50 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                📜 {t('aiTutor.history', 'History')}
              </button>
              {view === 'chat' && (
                <button
                  onClick={handleEndConversation}
                  className="px-3 py-1.5 rounded-lg text-sm bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-600/20 dark:text-red-400 dark:hover:bg-red-600/30 transition-colors"
                >
                  {t('aiTutor.endSession', 'End Session')}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 pt-6 pb-24">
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
                    <span>✨</span> 推荐练习
                  </h2>
                  <button
                    onClick={shuffleRecommended}
                    className="rounded-lg bg-gray-50 dark:bg-gray-800/50 px-3 py-1 text-xs text-gray-600 dark:text-gray-300 transition-colors hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    换个推荐
                  </button>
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
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {t(recommendedScenario.descriptionKey, recommendedScenario.category)}
                      </p>
                      {recommendedPrompt && (
                        <p className="mt-1 truncate text-xs text-indigo-600 dark:text-indigo-300">💬 "{recommendedPrompt}"</p>
                      )}
                    </div>
                    <button
                      onClick={() => handleScenarioSelect(recommendedScenario)}
                      className="flex-shrink-0 rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white transition-colors hover:bg-indigo-500"
                    >
                      开始练习
                    </button>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 dark:text-gray-400">暂无可用练习场景，请稍后再试。</p>
                )}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {scenarioCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`rounded-full px-2.5 py-1 text-xs transition-colors ${
                        activeCategory === category.id
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-50 dark:bg-gray-800/50 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      {category.icon} {t(category.nameKey, category.id)} · {categoryCounts[category.id] ?? 0}
                    </button>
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
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                      activeCategory === cat
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-50 dark:bg-gray-800/50 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    {cat === 'all' ? t('aiTutor.all', 'All') : t(`category.${cat}`, cat)}
                  </button>
                ))}
              </div>

              {/* Scenarios Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredScenarios.map((scenario) => (
                  <ScenarioCard
                    key={scenario.id}
                    scenario={scenario}
                    onSelect={handleScenarioSelect}
                  />
                ))}
              </div>

              {filteredScenarios.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <p className="text-4xl mb-4">🔍</p>
                  <p>{t('aiTutor.noResults', 'No scenarios found')}</p>
                </div>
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
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {selectedScenario.vocabularyHints.slice(0, 4).join(' • ')}
                  </p>
                </div>
                <div className="text-right text-xs text-gray-500 dark:text-gray-400">
                  {messages.filter(m => m.isUser).length} messages
                </div>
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
                <div className="flex items-end gap-2">
                  <button
                    onClick={toggleVoiceInput}
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      isListening
                        ? 'bg-red-500 text-white animate-pulse'
                        : 'bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    🎤
                  </button>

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

                  <button
                    onClick={handleSendMessage}
                    disabled={!inputText.trim()}
                    className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    ➤
                  </button>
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
                <div className="text-center py-12 text-gray-500">
                  <p className="text-4xl mb-4">📜</p>
                  <p>{t('aiTutor.noHistory', 'No conversations yet')}</p>
                </div>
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
                          <p className="text-xs text-gray-500 dark:text-gray-400">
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
      </div>

    </div>
  );
}
