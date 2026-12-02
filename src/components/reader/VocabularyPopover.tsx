import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Star, Layers, BookOpen, X, Check } from 'lucide-react';
import type { VocabularyItem } from '../../types';
import { addFavoriteWord, isWordFavorited } from '../../utils/storage';
import { addCardsToSchedule, recordReview } from '../../services/srs/scheduler';
import Button from '../ui/Button';


interface VocabularyPopoverProps {
  word: string;
  vocab: VocabularyItem;
  articleTitle: string;
  position: { x: number; y: number };
  darkMode?: boolean;
  onClose: () => void;
  onOpenDictionary: (word: string) => void;
  onMessage?: (message: string) => void;
}

function guessPartOfSpeech(word: string): string {
  const lower = word.toLowerCase();
  if (/(tion|sion|ment|ness|ity|ance|ence|ship)$/.test(lower)) return 'n.';
  if (/(ize|ise|ify|ate|en)$/.test(lower)) return 'v.';
  if (/(ous|ful|ive|able|ible|ial|ic|less)$/.test(lower)) return 'adj.';
  if (/ly$/.test(lower)) return 'adv.';
  return 'n./v.';
}

function guessCefr(word: string): string {
  const length = word.replace(/\s/g, '').length;
  if (length <= 4) return 'A1';
  if (length <= 6) return 'A2';
  if (length <= 8) return 'B1';
  if (length <= 10) return 'B2';
  return 'C1';
}

/** Enhanced vocabulary popover with audio, tags and one-click deck saving. */
const VocabularyPopover: React.FC<VocabularyPopoverProps> = ({
  word,
  vocab,
  articleTitle,
  position,
  darkMode = false,
  onClose,
  onOpenDictionary,
  onMessage,
}) => {
  const popoverRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [favorited, setFavorited] = useState(() => isWordFavorited(word));
  const [inDeck, setInDeck] = useState(false);
  const [showExampleGloss, setShowExampleGloss] = useState(false);

  useEffect(() => {
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
      if (event.key !== 'Tab' || !popoverRef.current) return;
      const focusable = Array.from(
        popoverRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input, [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const handleOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) onClose();
    };
    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('mousedown', handleOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, [onClose]);

  const speak = () => {
    try {
      if (!window.speechSynthesis) {
        onMessage?.('当前浏览器不支持发音');
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    } catch {
      onMessage?.('发音失败');
    }
  };

  const handleFavorite = () => {
    try {
      if (!favorited) {
        addFavoriteWord({
          id: `fav_${Date.now()}`,
          word,
          phonetic: vocab.phonetic,
          definition: vocab.meaning,
          partOfSpeech: guessPartOfSpeech(word),
          exampleSentence: vocab.example ?? '',
          articleTitle,
          createdAt: new Date().toISOString(),
        });
        setFavorited(true);
        onMessage?.('已加入收藏单词');
      }
      // FSRS scheduling is tied to favoriting so a saved word starts reviewing.
      const created = addCardsToSchedule([
        {
          word,
          phonetic: vocab.phonetic,
          definition: vocab.meaning,
          example: vocab.example,
        },
      ]);
      if (created.length > 0) recordReview(created[0].id, 3);
      setInDeck(true);
    } catch {
      onMessage?.('保存失败，请重试');
    }
  };

  return (
    <div
      ref={popoverRef}
      role="dialog"
      aria-modal="false"
      aria-label={`单词释义：${word}`}
      className={`fixed z-[70] w-72 max-w-[calc(100vw-1rem)] rounded-control border p-4 shadow-2xl ${
        darkMode
          ? 'border-gray-600 bg-gray-800 text-gray-100'
          : 'border-gray-200 bg-white text-gray-800'
      }`}
      style={{
        left: Math.min(Math.max(position.x, 148), window.innerWidth - 148),
        top: Math.min(position.y, window.innerHeight - 280),
        transform: 'translateX(-50%)',
      }}
      onMouseDown={(event) => event.stopPropagation()}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="truncate text-lg font-bold text-indigo-600 dark:text-indigo-300">
              {vocab.word}
            </h4>
            <Button variant="ghost"
              type="button"
              onClick={speak}
              className="rounded-full p-1 text-indigo-500 hover:bg-indigo-50 dark:hover:bg-gray-700"
              title="朗读发音"
              aria-label="朗读发音"
            >
              <Volume2 className="h-4 w-4" />
            </Button>
          </div>
          <p className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
            {vocab.phonetic}
          </p>
        </div>
        <Button variant="ghost"
          ref={closeRef}
          type="button"
          onClick={onClose}
          className={`rounded-full p-1 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
          aria-label="关闭单词卡片"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="mb-2 flex flex-wrap gap-1.5">
        <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-2xs font-medium text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
          {guessPartOfSpeech(word)}
        </span>
        <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-2xs font-medium text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
          CEFR {guessCefr(word)}
        </span>
      </div>

      <p className={`mb-2 text-sm ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
        {vocab.meaning}
      </p>

      {vocab.example && (
        <div
          className={`rounded-lg p-2 text-xs ${
            darkMode ? 'bg-gray-700 text-text-muted' : 'bg-indigo-50 text-indigo-700'
          }`}
        >
          <p className="italic">{vocab.example}</p>
          <Button variant="ghost"
            type="button"
            onClick={() => setShowExampleGloss((prev) => !prev)}
            className="mt-1 text-2xs font-medium text-indigo-500 underline"
          >
            {showExampleGloss ? '隐藏参考释义' : '查看例句参考释义'}
          </Button>
          {showExampleGloss && (
            <p className="mt-1 border-t border-indigo-200 pt-1 dark:border-gray-600">
              参考：{vocab.meaning}
            </p>
          )}
        </div>
      )}

      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button variant="ghost"
          type="button"
          onClick={handleFavorite}
          className={`flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors ${
            favorited
              ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
              : darkMode
                ? 'bg-gray-700 hover:bg-gray-600'
                : 'bg-gray-100 hover:bg-gray-200'
          }`}
        >
          {favorited ? <Check className="h-3.5 w-3.5" /> : <Star className="h-3.5 w-3.5" />}
          {favorited ? '已收藏' : '收藏'}
        </Button>
        <Button variant="primary"
          type="button"
          onClick={() => onOpenDictionary(word)}
          className="flex items-center justify-center gap-1 rounded-lg bg-indigo-500 px-2 py-1.5 text-xs font-medium text-white hover:bg-indigo-600"
        >
          <BookOpen className="h-3.5 w-3.5" />
          详细释义
        </Button>
      </div>

      <div className="mt-2 flex items-center justify-between text-2xs text-text-muted">
        <span className="flex items-center gap-1">
          <Layers className="h-3 w-3" />
          {inDeck ? '已加入 FSRS 复习卡组' : '收藏后自动加入复习计划'}
        </span>
      </div>
    </div>
  );
};

export default VocabularyPopover;
