import Button from '../ui/Button';
import React, { useState, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { safeGet, safeSet } from '../../utils/storage';

interface ParagraphReaction {
  paragraphId: string;
  reactions: Record<string, { count: number; users: string[] }>;
}

interface ParagraphReactionsProps {
  articleId: string;
  paragraphId: string;
  currentUserId?: string;
}

const REACTIONS = [
  { emoji: '👍', label: 'Like' },
  { emoji: '❤️', label: 'Love' },
  { emoji: '😊', label: 'Happy' },
  { emoji: '🤔', label: 'Think' },
  { emoji: '💡', label: 'Insight' },
];

const STORAGE_KEY = 'linguaread-paragraph-reactions';

const ParagraphReactions: React.FC<ParagraphReactionsProps> = ({
  articleId,
  paragraphId,
  currentUserId = 'local-user',
}) => {
  const getStoredReactions = useCallback((): ParagraphReaction[] => {
    return safeGet<ParagraphReaction[]>(`${STORAGE_KEY}-${articleId}`, []);
  }, [articleId]);

  const [allReactions, setAllReactions] = useState<ParagraphReaction[]>(getStoredReactions);
  const [pickerOpen, setPickerOpen] = useState(false);

  const paragraphReaction = useMemo(() => {
    return allReactions.find((r) => r.paragraphId === paragraphId) || { paragraphId, reactions: {} };
  }, [allReactions, paragraphId]);

  const saveReactions = useCallback(
    (updated: ParagraphReaction[]) => {
      setAllReactions(updated);
      safeSet(`${STORAGE_KEY}-${articleId}`, updated);
    },
    [articleId]
  );

  const handleToggleReaction = useCallback(
    (emoji: string) => {
      setPickerOpen(false);
      const existing = paragraphReaction.reactions[emoji] || { count: 0, users: [] };
      const hasReacted = existing.users.includes(currentUserId);

      const updatedReactions = {
        ...paragraphReaction.reactions,
        [emoji]: {
          count: hasReacted ? existing.count - 1 : existing.count + 1,
          users: hasReacted
            ? existing.users.filter((u) => u !== currentUserId)
            : [...existing.users, currentUserId],
        },
      };

      if (updatedReactions[emoji].count <= 0) {
        delete updatedReactions[emoji];
      }

      const updatedParagraphs = allReactions.filter((r) => r.paragraphId !== paragraphId);
      updatedParagraphs.push({ paragraphId, reactions: updatedReactions });
      saveReactions(updatedParagraphs);
    },
    [paragraphReaction, allReactions, paragraphId, currentUserId, saveReactions]
  );

  const displayReactions = useMemo(() => {
    const entries = Object.entries(paragraphReaction.reactions);
    const sorted = entries
      .map(([emoji, data]) => ({
        emoji,
        count: data.count,
        reacted: data.users.includes(currentUserId),
      }))
      .sort((a, b) => b.count - a.count);

    return sorted.slice(0, 3);
  }, [paragraphReaction.reactions, currentUserId]);

  const totalReactions = useMemo(() => {
    return Object.values(paragraphReaction.reactions).reduce((sum, r) => sum + r.count, 0);
  }, [paragraphReaction.reactions]);

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {displayReactions.map((reaction) => (
        <motion.button
          key={reaction.emoji}
          whileTap={{ scale: 0.9 }}
          onClick={() => handleToggleReaction(reaction.emoji)}
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs transition-colors ${
            reaction.reacted
              ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-300 dark:ring-indigo-600'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          <span>{reaction.emoji}</span>
          <span className="font-medium">{reaction.count}</span>
        </motion.button>
      ))}

      <div className="relative">
        <Button variant="ghost" size="sm"
          type="button"
          aria-label="Add reaction"
          aria-expanded={pickerOpen}
          onClick={() => setPickerOpen((open) => !open)}
          className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-xs text-gray-500 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
          +
        </Button>

        {pickerOpen && (
          <div className="absolute bottom-full left-0 mb-1 flex items-center gap-1 p-1 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10">
            {REACTIONS.map((r) => (
              <Button variant="ghost" size="sm"
                key={r.emoji}
                type="button"
                onClick={() => handleToggleReaction(r.emoji)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center text-lg transition-colors"
                title={r.label}
                aria-label={r.label}
              >
                {r.emoji}
              </Button>
            ))}
          </div>
        )}
      </div>

      {totalReactions > 0 && (
        <span className="text-[10px] text-gray-600 dark:text-gray-300 dark:text-gray-500 ml-0.5">
          {totalReactions}
        </span>
      )}
    </div>
  );
};

export default ParagraphReactions;
