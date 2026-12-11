import React, { useRef, useState, useEffect } from 'react';
import { X, Volume2, Star, Check, Loader2, Languages, SearchX } from 'lucide-react';
import { WordDefinition, FavoriteWord } from '../types';
import { fetchWordDefinition, playPronunciation, getChineseTranslation } from '../utils/dictionary';
import { addWordLookup } from '../services/wordLookup';
import { useApp } from '../context/useApp';
import Button from './ui/Button';


interface DictionaryModalProps {
  word: string;
  sentence: string;
  articleTitle: string;
  onClose: () => void;
  /** 可选：使用阅读器共享 TTS 服务朗读，避免与文章播放重叠。 */
  onSpeak?: (word: string) => boolean | void;
}

const DictionaryModal: React.FC<DictionaryModalProps> = ({ word, sentence, articleTitle, onClose, onSpeak }) => {
  const [definition, setDefinition] = useState<WordDefinition | null>(null);
  const [chineseTranslation, setChineseTranslation] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [audioError, setAudioError] = useState('');
  const { addToFavorites, isFavorited } = useApp();

  const isFavoritedWord = isFavorited(word);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // 对话框：Esc 关闭，打开时把焦点移到关闭按钮。
  useEffect(() => {
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    const abortController = new AbortController();

    const fetchDefinition = async () => {
      setLoading(true);
      setError(null);
      setChineseTranslation(null);

      try {
        // 同时获取单词释义和中文翻译
        const [result, cnTranslation] = await Promise.allSettled([
          fetchWordDefinition(word),
          getChineseTranslation(word),
        ]);

        if (abortController.signal.aborted) return;

        if (result.status === 'fulfilled' && result.value) {
          setDefinition(result.value);
          try {
            addWordLookup(
              result.value.word,
              result.value.phonetic || result.value.phonetics[0]?.text,
              result.value.meanings[0]?.definitions[0]?.definition || '',
              result.value.meanings[0]?.partOfSpeech
            );
          } catch {
            // 查词历史写入失败时不影响查词结果展示
          }
        } else {
          setError('未找到该单词的释义');
        }

        if (cnTranslation.status === 'fulfilled' && cnTranslation.value) {
          setChineseTranslation(cnTranslation.value);
        }
      } catch {
        if (!abortController.signal.aborted) {
          setError('获取释义时发生错误，请稍后再试');
        }
      } finally {
        if (!abortController.signal.aborted) {
          setLoading(false);
        }
      }
    };

    if (word) {
      fetchDefinition();
    }

    return () => {
      abortController.abort();
    };
  }, [word]);

  const handlePlayAudio = () => {
    setAudioError('');
    if (onSpeak) {
      const ok = onSpeak(word);
      if (ok === false) setAudioError('当前浏览器不支持语音合成');
      return;
    }
    const audioUrl = definition?.phonetics?.find(p => p.audio)?.audio;
    playPronunciation(word, audioUrl, setAudioError);
  };

  const handleFavorite = () => {
    if (!definition) return;

    const favoriteWord: FavoriteWord = {
      id: Date.now().toString(),
      word: definition.word,
      phonetic: definition.phonetic || definition.phonetics[0]?.text,
      definition: definition.meanings[0]?.definitions[0]?.definition || '',
      partOfSpeech: definition.meanings[0]?.partOfSpeech || '',
      exampleSentence: sentence,
      articleTitle: articleTitle,
      createdAt: new Date().toISOString(),
    };

    addToFavorites(favoriteWord);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label="词条详情">
      {/* 遮罩层 */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />

      {/* 弹窗内容 */}
      <div className="relative bg-white rounded-t-3xl w-full max-w-2xl max-h-[85vh] sm:max-h-[80vh] overflow-hidden animate-slideUp">
        {/* 拖拽指示条 */}
        <div className="flex justify-center py-2 sm:py-3">
          <div className="w-10 sm:w-12 h-1.5 bg-gray-200 rounded-full" />
        </div>

        {/* 关闭按钮 */}
        <Button variant="ghost"
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="关闭词条"
          className="absolute top-3 sm:top-4 right-3 sm:right-4 p-2 text-text-muted hover:text-gray-600 transition-colors active:scale-95 touch-manipulation"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </Button>

        {/* 词典内容区域 */}
        <div className="px-4 sm:px-6 pb-6 sm:pb-8 overflow-y-auto max-h-[calc(85vh-40px)] sm:max-h-[calc(80vh-60px)]">
          {loading && (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-3" />
              <p className="text-text-muted">加载中...</p>
            </div>
          )}

          {error && !loading && (
            <div className="flex flex-col items-center justify-center py-12">
              <SearchX className="w-12 h-12 mx-auto mb-3 text-indigo-500" aria-hidden="true" />
              <p className="text-gray-600 mb-2">{error}</p>
              <p className="text-sm text-text-muted">可以尝试查询其他单词</p>
            </div>
          )}

          {definition && !loading && (
            <div>
              {/* 单词释义头部 */}
              <div className="mb-3 sm:mb-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-0.5 sm:mb-1">{definition.word}</h2>
                    {definition.phonetic && (
                      <p className="text-base sm:text-lg text-text-muted">{definition.phonetic}</p>
                    )}
                  </div>
                  <div className="flex items-center space-x-1 sm:space-x-2">
                    <Button variant="ghost"
                      onClick={handlePlayAudio}
                      aria-label="播放发音"
                      className="p-2.5 sm:p-3 bg-indigo-100 text-indigo-600 rounded-full hover:bg-indigo-200 transition-colors active:scale-95 touch-manipulation"
                    >
                      <Volume2 className="w-4 sm:w-5 h-4 sm:h-5" aria-hidden="true" />
                    </Button>
                    <Button variant="ghost"
                      onClick={handleFavorite}
                      aria-label={isFavoritedWord ? '取消收藏' : '收藏单词'}
                      className={`p-2.5 sm:p-3 rounded-full transition-colors active:scale-95 touch-manipulation ${
                        isFavoritedWord
                          ? 'bg-amber-100 text-amber-500'
                          : 'bg-gray-100 text-text-muted hover:bg-gray-200'
                      }`}
                    >
                      <Star className={`w-4 sm:w-5 h-4 sm:h-5 ${isFavoritedWord ? 'fill-current' : ''}`} />
                    </Button>
                  </div>
                </div>

                {/* 显式朗读入口：点击单词后即可听到发音 */}
                <button
                  type="button"
                  onClick={handlePlayAudio}
                  aria-label={`朗读单词 ${word}`}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700 hover:bg-indigo-100 active:scale-95 transition-colors"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  朗读单词
                </button>
                {audioError && (
                  <p role="status" className="mt-2 text-xs text-amber-600">{audioError}</p>
                )}
                {/* 中文翻译展示区域 */}
                {chineseTranslation && (
                  <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-control border border-green-100">
                    <div className="flex items-center gap-2 mb-1">
                      <Languages className="w-4 h-4 text-green-600" />
                      <span className="text-xs font-medium text-green-600 uppercase tracking-wide">中文释义</span>
                    </div>
                    <p className="text-lg sm:text-xl text-green-800 font-medium leading-relaxed">{chineseTranslation}</p>
                  </div>
                )}
              </div>

              {/* 已收藏提示 */}
              {isFavoritedWord && (
                <div className="flex items-center space-x-2 text-sm text-amber-600 mb-3 sm:mb-4">
                  <Check className="w-4 h-4" />
                  <span>已添加到收藏夹</span>
                </div>
              )}

              {/* 释义列表 */}
              <div className="space-y-3 sm:space-y-4">
                {definition.meanings.map((meaning, index) => (
                  <div key={index} className="border-l-4 border-indigo-200 pl-3 sm:pl-4">
                    <span className="inline-block px-2 py-0.5 bg-indigo-100 text-indigo-700 text-xs font-medium rounded mb-1.5 sm:mb-2">
                      {meaning.partOfSpeech}
                    </span>
                    <ul className="space-y-1.5 sm:space-y-2">
                      {meaning.definitions.slice(0, 3).map((def, defIndex) => (
                        <li key={defIndex} className="text-gray-700 text-sm sm:text-base">
                          <p className="leading-relaxed">{def.definition}</p>
                          {def.example && (
                            <p className="text-xs sm:text-sm text-text-muted mt-1 italic">
                              "{def.example}"
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* 上下文 */}
              {sentence && (
                <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-gray-50 rounded-control">
                  <p className="text-xs text-text-muted mb-1.5 sm:mb-2">上下文</p>
                  <p className="text-sm sm:text-base text-gray-700 italic">"{sentence}"</p>
                  <p className="text-xs sm:text-sm text-text-muted mt-1.5 sm:mt-2">选自「{articleTitle}」</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DictionaryModal;
