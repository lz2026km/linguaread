import React, { startTransition, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Volume2, Star, Layers, BookOpen, X, Check, Clock } from 'lucide-react';
import type { VocabularyItem } from '../../types';
import {
  addFavoriteWord,
  getFavoriteWords,
  isWordFavorited,
  removeFavoriteWord,
} from '../../utils/storage';
import {
  addCardsToSchedule,
  loadSchedule,
  recordReview,
  removeCardFromSchedule,
} from '../../services/srs/scheduler';
import { getTTSKaraokeService } from '../../services/ttsKaraoke';
import { copyText } from './clipboard';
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

interface VocabularyMeta {
  partOfSpeech?: string;
  level?: string;
  definitionZh?: string;
  exampleZh?: string;
}

let vocabularyMetaIndex: Map<string, VocabularyMeta> | null = null;
let vocabularyMetaIndexPromise: Promise<Map<string, VocabularyMeta>> | null = null;

/**
 * Vocabulary metadata is optional popover garnish: load the (large) corpus
 * lazily on first use instead of blocking the reader's main thread.
 */
function loadVocabularyMetaIndex(): Promise<Map<string, VocabularyMeta>> {
  if (vocabularyMetaIndex) return Promise.resolve(vocabularyMetaIndex);
  if (!vocabularyMetaIndexPromise) {
    vocabularyMetaIndexPromise = import('../../data/vocabulary')
      .then(({ getAllVocabulary }) => {
        const index = new Map<string, VocabularyMeta>();
        for (const entry of getAllVocabulary()) {
          const key = entry.word.trim().toLowerCase();
          if (!key || index.has(key)) continue;
          index.set(key, {
            partOfSpeech: entry.partOfSpeech,
            level: entry.level,
            definitionZh: entry.definitionZh,
            exampleZh: entry.exampleZh,
          });
        }
        vocabularyMetaIndex = index;
        return index;
      })
      .catch(() => new Map<string, VocabularyMeta>())
      .finally(() => {
        vocabularyMetaIndexPromise = null;
      });
  }
  return vocabularyMetaIndexPromise;
}

function readTtsSettings(): { voiceURI: string; rate: number; pitch: number } {
  try {
    const raw = localStorage.getItem('linguaread_reader_tts');
    if (raw) {
      const parsed = JSON.parse(raw) as { voiceURI?: string; speed?: number; pitch?: number };
      return {
        voiceURI: parsed.voiceURI ?? '',
        rate: typeof parsed.speed === 'number' ? parsed.speed : 1,
        pitch: typeof parsed.pitch === 'number' ? parsed.pitch : 1,
      };
    }
  } catch {
    // fall through
  }
  return { voiceURI: '', rate: 1, pitch: 1 };
}

/** Enhanced vocabulary popover with real dictionary metadata and deck controls. */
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
  const [meta, setMeta] = useState<VocabularyMeta | null>(null);
  useEffect(() => {
    let cancelled = false;
    setMeta(null);
    void loadVocabularyMetaIndex().then((index) => {
      if (cancelled) return;
      const value = index.get(word.trim().toLowerCase()) ?? null;
      // 低优先级更新：不打断弹窗打开/定位等交互。
      startTransition(() => setMeta(value));
    });
    return () => {
      cancelled = true;
    };
  }, [word]);
  const deckCard = useMemo(
    () => loadSchedule().find((card) => card.word.toLowerCase() === word.toLowerCase()) ?? null,
    [word]
  );
  const [favorited, setFavorited] = useState(() => isWordFavorited(word));
  const [deckCardId, setDeckCardId] = useState<string | null>(deckCard?.id ?? null);
  const [showExampleGloss, setShowExampleGloss] = useState(false);
  const [coords, setCoords] = useState(() => ({
    left: Math.min(Math.max(position.x, 148), window.innerWidth - 148),
    top: Math.min(position.y, window.innerHeight - 280),
    transform: 'translateX(-50%)',
  }));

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

  // Measure the real popover height before final positioning so it never
  // overflows off-screen (flip above / clamp horizontally).
  useLayoutEffect(() => {
    const node = popoverRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const margin = 8;
    let left = position.x;
    left = Math.min(Math.max(left, rect.width / 2 + margin), window.innerWidth - rect.width / 2 - margin);
    let top = position.y;
    let transform = 'translateX(-50%)';
    if (top + rect.height > window.innerHeight - margin) {
      top = Math.max(margin, position.y - rect.height - 24);
      transform = 'translate(-50%, -100%)';
    }
    setCoords({ left, top, transform });
  }, [position.x, position.y, word]);

  const speak = () => {
    const settings = readTtsSettings();
    const ok = getTTSKaraokeService().speakOnce(word, {
      voiceURI: settings.voiceURI,
      rate: Math.min(1.2, settings.rate),
      pitch: settings.pitch,
      lang: 'en-US',
    });
    if (!ok) onMessage?.('当前浏览器不支持发音');
  };

  const handleFavorite = () => {
    try {
      if (favorited) {
        const match = getFavoriteWords().find(
          (item) => item.word.toLowerCase() === word.toLowerCase()
        );
        if (match) removeFavoriteWord(match.id);
        setFavorited(false);
        onMessage?.('已取消收藏');
      } else {
        addFavoriteWord({
          id: `fav_${Date.now()}`,
          word,
          phonetic: vocab.phonetic,
          definition: meta?.definitionZh || vocab.meaning,
          partOfSpeech: meta?.partOfSpeech || '',
          exampleSentence: vocab.example ?? '',
          articleTitle,
          createdAt: new Date().toISOString(),
        });
        setFavorited(true);
        onMessage?.('已加入收藏单词');
      }
    } catch {
      onMessage?.('保存失败，请重试');
    }
  };

  const handleToggleDeck = () => {
    try {
      if (deckCardId) {
        removeCardFromSchedule(deckCardId);
        setDeckCardId(null);
        onMessage?.('已从复习卡组移除');
        return;
      }
      const created = addCardsToSchedule([
        {
          word,
          phonetic: vocab.phonetic,
          definition: meta?.definitionZh || vocab.meaning,
          example: vocab.example,
        },
      ]);
      if (created.length > 0) {
        setDeckCardId(created[0].id);
        onMessage?.('已加入 FSRS 复习卡组');
      } else {
        const existing = loadSchedule().find(
          (card) => card.word.toLowerCase() === word.toLowerCase()
        );
        setDeckCardId(existing?.id ?? null);
        onMessage?.('该单词已在复习卡组中');
      }
    } catch {
      onMessage?.('操作失败，请重试');
    }
  };

  const handleReviewNow = () => {
    if (!deckCardId) {
      handleToggleDeck();
      return;
    }
    try {
      recordReview(deckCardId, 3);
      onMessage?.('已记录一次复习');
    } catch {
      onMessage?.('记录复习失败');
    }
  };

  const handleCopy = async () => {
    const example = vocab.example ? `\n${vocab.example}` : '';
    const ok = await copyText(`${word} ${vocab.phonetic}\n${vocab.meaning}${example}`);
    onMessage?.(ok ? '词条已复制' : '复制失败');
  };

  const exampleGloss = meta?.exampleZh || meta?.definitionZh || vocab.meaning;

  return (
    <div
      ref={popoverRef}
      role="dialog"
      aria-modal="false"
      aria-label={`单词释义：${word}`}
      className={`fixed z-[70] w-80 max-w-[calc(100vw-1rem)] rounded-control border p-4 shadow-2xl ${
        darkMode
          ? 'border-gray-600 bg-gray-800 text-gray-100'
          : 'border-gray-200 bg-white text-gray-800'
      }`}
      style={{ left: coords.left, top: coords.top, transform: coords.transform }}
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
              className="flex h-11 w-11 items-center justify-center rounded-full text-indigo-500 hover:bg-indigo-50 dark:hover:bg-gray-700"
              title="朗读发音"
              aria-label="朗读发音"
            >
              <Volume2 className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-text-muted">
            {vocab.phonetic}
          </p>
        </div>
        <Button variant="ghost"
          ref={closeRef}
          type="button"
          onClick={onClose}
          className={`flex h-11 w-11 items-center justify-center rounded-full ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
          aria-label="关闭单词卡片"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="mb-2 flex flex-wrap gap-1.5">
        {meta?.partOfSpeech && (
          <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-2xs font-medium text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
            {meta.partOfSpeech}
          </span>
        )}
        {meta?.level && (
          <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-2xs font-medium text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
            CEFR {meta.level}
          </span>
        )}
        {!meta && (
          <span className="rounded bg-gray-100 px-1.5 py-0.5 text-2xs text-text-muted dark:bg-gray-700">
            词库中暂无词性/等级数据
          </span>
        )}
      </div>

      <p className={`mb-2 text-sm ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
        {meta?.definitionZh || vocab.meaning}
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
            aria-expanded={showExampleGloss}
          >
            {showExampleGloss ? '隐藏例句参考释义' : '查看例句参考释义'}
          </Button>
          {showExampleGloss && (
            <p className="mt-1 border-t border-indigo-200 pt-1 dark:border-gray-600">
              参考：{exampleGloss}
            </p>
          )}
        </div>
      )}

      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button variant="ghost"
          type="button"
          onClick={handleFavorite}
          className={`flex min-h-11 items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-medium transition-colors ${
            favorited
              ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
              : darkMode
                ? 'bg-gray-700 hover:bg-gray-600'
                : 'bg-gray-100 hover:bg-gray-200'
          }`}
          aria-pressed={favorited}
        >
          {favorited ? <Check className="h-3.5 w-3.5" /> : <Star className="h-3.5 w-3.5" />}
          {favorited ? '取消收藏' : '收藏'}
        </Button>
        <Button variant="primary"
          type="button"
          onClick={() => onOpenDictionary(word)}
          className="flex min-h-11 items-center justify-center gap-1 rounded-lg bg-indigo-500 px-2 py-2 text-xs font-medium text-white hover:bg-indigo-600"
        >
          <BookOpen className="h-3.5 w-3.5" />
          详细释义
        </Button>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2">
        <Button variant="ghost"
          type="button"
          onClick={handleToggleDeck}
          className={`flex min-h-11 items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-medium ${
            deckCardId
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
              : darkMode
                ? 'bg-gray-700 hover:bg-gray-600'
                : 'bg-gray-100 hover:bg-gray-200'
          }`}
          aria-pressed={!!deckCardId}
        >
          <Layers className="h-3.5 w-3.5" />
          {deckCardId ? '移出复习' : '加入复习'}
        </Button>
        <Button variant="ghost"
          type="button"
          onClick={handleReviewNow}
          className="flex min-h-11 items-center justify-center gap-1 rounded-lg bg-gray-100 px-2 py-2 text-xs font-medium hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600"
        >
          <Clock className="h-3.5 w-3.5" />
          {deckCardId ? '复习一次' : '稍后复习'}
        </Button>
      </div>

      <div className="mt-2 flex items-center justify-between text-2xs text-text-muted">
        <span>{deckCardId ? '已在 FSRS 复习卡组' : '可独立加入复习卡组'}</span>
        <Button variant="ghost" type="button" onClick={() => void handleCopy()} className="underline">
          复制词条
        </Button>
      </div>
    </div>
  );
};

export default VocabularyPopover;
