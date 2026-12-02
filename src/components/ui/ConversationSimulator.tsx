import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mic, MicOff, RotateCcw, Sparkles } from 'lucide-react';
import TypewriterText from './TypewriterText';
import { useApp } from '../../context/useApp';
import {

  createSession,
  processMessage,
  saveSession,
  type ConversationSession,
  type ConversationMessage,
  type ConversationResponse,
} from '../../services/ai/conversationEngine';
import Button from './Button';

interface ConversationSimulatorProps {
  topic?: 'grammar' | 'vocabulary' | 'pronunciation' | 'writing' | 'general' | 'culture';
  userLevel?: 'beginner' | 'intermediate' | 'advanced';
  onClose?: () => void;
}

const ConversationSimulator: React.FC<ConversationSimulatorProps> = ({
  topic = 'general',
  userLevel = 'intermediate',
  onClose,
}) => {
  const { darkMode } = useApp();
  const [session, setSession] = useState<ConversationSession>(() =>
    createSession(topic, userLevel)
  );
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [corrections, setCorrections] = useState<NonNullable<ConversationResponse['corrections']>>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [session.messages]);

  const handleSend = useCallback(() => {
    if (!input.trim() || isTyping) return;

    const userMsg: ConversationMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    };

    const updatedSession = {
      ...session,
      messages: [...session.messages, userMsg],
      lastActivity: Date.now(),
    };

    setSession(updatedSession);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = processMessage(updatedSession, input.trim());
      const finalSession = {
        ...updatedSession,
        messages: [...updatedSession.messages, response.message],
        context: {
          ...updatedSession.context,
          currentTopic: response.topicShift || updatedSession.context.currentTopic,
          turnCount: updatedSession.context.turnCount + 1,
        },
        lastActivity: Date.now(),
      };

      setSession(finalSession);
      setIsTyping(false);
      if (response.corrections) {
        setCorrections(prev => [...prev, ...response.corrections!]);
      }
      saveSession(finalSession);
    }, 800 + Math.random() * 1200);
  }, [input, isTyping, session]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleReset = () => {
    const newSession = createSession(topic, userLevel);
    setSession(newSession);
    setCorrections([]);
    setIsTyping(false);
    saveSession(newSession);
  };

  const handleSuggestion = (suggestion: string) => {
    setInput(suggestion);
    inputRef.current?.focus();
  };

  return (
    <div className={`flex flex-col h-full rounded-card overflow-hidden border ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      <div className={`flex items-center justify-between px-4 py-3 border-b ${
        darkMode ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <div className="flex items-center gap-2">
          <Sparkles className={`w-5 h-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
          <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
            AI Conversation
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${
            darkMode ? 'bg-gray-700 text-text-muted' : 'bg-gray-100 text-text-muted'
          }`}>
            {session.context.currentTopic}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost"
            onClick={handleReset}
            className={`p-2 rounded-lg transition-colors ${
              darkMode ? 'hover:bg-gray-700 text-text-muted' : 'hover:bg-gray-100 text-text-muted'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
          {onClose && (
            <Button variant="ghost"
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-gray-700 text-text-muted' : 'hover:bg-gray-100 text-text-muted'
              }`}
            >
              <span className="sr-only">Close</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </Button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {session.messages.length === 0 && (
          <div className="text-center py-8">
            <Sparkles className={`w-12 h-12 mx-auto mb-3 ${darkMode ? 'text-gray-600' : 'text-text-muted'}`} />
            <p className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              Start a conversation to practice your {session.context.currentTopic} skills!
            </p>
          </div>
        )}

        <AnimatePresence>
          {session.messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] rounded-card px-4 py-2.5 ${
                msg.role === 'user'
                  ? darkMode
                    ? 'bg-indigo-600 text-white'
                    : 'bg-indigo-500 text-white'
                  : darkMode
                    ? 'bg-gray-700 text-gray-200'
                    : 'bg-gray-100 text-gray-700'
              }`}>
                {msg.role === 'assistant' ? (
                  <TypewriterText text={msg.content} speed={15} className="text-sm leading-relaxed" />
                ) : (
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className={`rounded-card px-4 py-3 ${
              darkMode ? 'bg-gray-700' : 'bg-gray-100'
            }`}>
              <div className="flex gap-1.5">
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    className={`w-2 h-2 rounded-full ${darkMode ? 'bg-gray-500' : 'bg-gray-400'}`}
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {corrections.length > 0 && (
        <div className={`px-4 py-2 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="space-y-1">
            {corrections.slice(-2).map((c, i) => (
              <div key={i} className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                <span className="line-through">{c.original}</span>
                <span className="mx-1">&rarr;</span>
                <span className={`font-medium ${darkMode ? 'text-green-400' : 'text-green-600'}`}>{c.corrected}</span>
                <span className="ml-1">{c.explanation}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className={`px-4 py-3 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className={`flex-1 px-4 py-2.5 rounded-control text-sm outline-none transition-colors ${
              darkMode
                ? 'bg-gray-700 text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500'
                : 'bg-gray-100 text-gray-800 placeholder-text-muted focus:ring-2 focus:ring-indigo-500'
            }`}
            disabled={isTyping}
          />
          <Button variant="ghost"
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className={`p-2.5 rounded-control transition-colors ${
              input.trim() && !isTyping
                ? 'bg-indigo-500 text-white hover:bg-indigo-600'
                : darkMode
                  ? 'bg-gray-700 text-text-muted'
                  : 'bg-gray-200 text-text-muted'
            }`}
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConversationSimulator;

