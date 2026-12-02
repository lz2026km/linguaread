import { motion } from 'framer-motion';
import type { Correction } from '../../services/ai/correctionEngine';

interface ChatBubbleProps {
  message: string;
  isUser: boolean;
  timestamp?: Date;
  corrections?: Correction[];
  score?: number;
  isTyping?: boolean;
}

const severityStyles: Record<string, string> = {
  error: 'bg-red-500/20 text-red-300 border border-red-500/30',
  warning: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
  suggestion: 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30',
};

const typeIcons: Record<string, string> = {
  grammar: '📝',
  spelling: '🔤',
  punctuation: '❓',
  vocabulary: '📖',
  style: '✨',
  'word-order': '🔄',
};

export default function ChatBubble({
  message,
  isUser,
  timestamp,
  corrections = [],
  score,
  isTyping,
}: ChatBubbleProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
    >
      <div className={`max-w-[80%] ${isUser ? 'order-2' : 'order-1'}`}>
        {/* Avatar */}
        <div className={`flex items-end gap-2 ${isUser ? 'flex-row-reverse' : ''}`}>
          <div
            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              isUser
                ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white'
                : 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white'
            }`}
          >
            {isUser ? 'U' : 'AI'}
          </div>

          <div className="flex-1">
            {/* Message bubble */}
            <div
              className={`rounded-card px-4 py-3 ${
                isUser
                  ? 'bg-indigo-600 text-white rounded-br-md'
                  : 'bg-white/10 text-gray-100 rounded-bl-md'
              }`}
            >
              {isTyping ? (
                <div className="flex items-center gap-1">
                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                    className="w-2 h-2 bg-gray-400 rounded-full"
                  />
                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                    className="w-2 h-2 bg-gray-400 rounded-full"
                  />
                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                    className="w-2 h-2 bg-gray-400 rounded-full"
                  />
                </div>
              ) : (
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
              )}
            </div>

            {/* Timestamp */}
            {timestamp && (
              <p className={`text-xs text-text-muted mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
                {formatTime(timestamp)}
              </p>
            )}

            {/* Score badge */}
            {score !== undefined && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full text-xs font-medium ${
                  score >= 80
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : score >= 60
                    ? 'bg-amber-500/20 text-amber-400'
                    : 'bg-red-500/20 text-red-400'
                }`}
              >
                {score >= 80 ? '🎯' : score >= 60 ? '📝' : '📚'}
                Score: {score}/100
              </motion.div>
            )}

            {/* Corrections */}
            {corrections.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-2 space-y-1"
              >
                <p className="text-xs text-text-muted font-medium">Corrections:</p>
                {corrections.map((correction) => (
                  <div
                    key={correction.id}
                    className={`px-2 py-1 rounded text-xs ${severityStyles[correction.severity]}`}
                  >
                    <span className="mr-1">{typeIcons[correction.type]}</span>
                    <span className="line-through opacity-60">{correction.original}</span>
                    <span className="mx-1">→</span>
                    <span className="font-medium">{correction.corrected}</span>
                    <span className="block text-2xs opacity-70 mt-0.5">
                      {correction.explanation}
                    </span>
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
