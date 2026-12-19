import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import { useTranslation } from 'react-i18next';
import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, Trash2, RefreshCw, Filter, Sparkles, ClipboardList , PencilLine, BookOpen, Volume2, FileText, Brain, RotateCcw } from 'lucide-react';
import Header from '../components/Header';
import WrongWordRetryDialog from '../components/wrongbook/WrongWordRetryDialog';
import { WrongWord, WrongType, WRONG_TYPE_LABELS } from '../types';
import {
  getWrongWords,
  markWrongWordMastered,
  markWrongWordNotMastered,
  deleteWrongWord,
  clearAllWrongWords,
  getUnmasteredWrongWordCount,
  recordWrongWordRetry,
} from '../utils/storage';
import { addCard, type UnifiedCardType } from '../services/srs/unifiedDeck';
import Button from '../components/ui/Button';

const wrongTypeToCardType = (wrongType: WrongType): UnifiedCardType => {
  if (wrongType === 'grammar') return 'grammar';
  if (wrongType === 'pronunciation') return 'listening';
  return 'wrong-answer';
};

const WrongBookPage: React.FC = () => {
  const { t } = useTranslation();
  const [wrongWords, setWrongWords] = useState<WrongWord[]>([]);
  const [filterType, setFilterType] = useState<WrongType | 'all'>('all');
  const [showMastered, setShowMastered] = useState<boolean>(true);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [addedToReview, setAddedToReview] = useState<Set<string>>(new Set());
  const [reviewMessage, setReviewMessage] = useState('');
  const [retrySession, setRetrySession] = useState<{ items: WrongWord[]; pool: WrongWord[] } | null>(null);

  useEffect(() => {
    loadWrongWords();
  }, []);

  const loadWrongWords = () => {
    const words = getWrongWords();
    setWrongWords(words);
  };

  const handleAddToReview = (word: WrongWord) => {
    addCard({
      type: wrongTypeToCardType(word.wrongType),
      front: word.word,
      back: `正确：${word.correctAnswer}｜你的答案：${word.wrongAnswer}`,
      source: '错题本',
    });
    setAddedToReview((prev) => new Set(prev).add(word.id));
    setReviewMessage(`已将「${word.word}」加入统一复习队列`);
  };

  const handleAddAllToReview = () => {
    const pending = wrongWords.filter((word) => !addedToReview.has(word.id));
    pending.forEach((word) => {
      addCard({
        type: wrongTypeToCardType(word.wrongType),
        front: word.word,
        back: `正确：${word.correctAnswer}｜你的答案：${word.wrongAnswer}`,
        source: '错题本',
      });
    });
    setAddedToReview(new Set(wrongWords.map((word) => word.id)));
    setReviewMessage(`已将 ${pending.length} 道错题加入统一复习队列`);
  };

  const filteredWords = wrongWords.filter(w => {
    if (filterType !== 'all' && w.wrongType !== filterType) return false;
    if (!showMastered && w.mastered) return false;
    return true;
  });

  const unmasteredCount = getUnmasteredWrongWordCount();

  const handleToggleMastered = (word: WrongWord) => {
    if (word.mastered) {
      markWrongWordNotMastered(word.id);
    } else {
      markWrongWordMastered(word.id);
    }
    loadWrongWords();
  };

  const handleDelete = (wordId: string) => {
    deleteWrongWord(wordId);
    loadWrongWords();
  };

  const handleClearAll = () => {
    clearAllWrongWords();
    setWrongWords([]);
    setShowClearConfirm(false);
  };

  // ===== 重练模式 =====
  const handleStartRetry = () => {
    const unmastered = wrongWords.filter((word) => !word.mastered);
    if (unmastered.length === 0) return;
    setRetrySession({ items: unmastered, pool: unmastered });
  };

  const handleRetryAnswer = (word: WrongWord, correct: boolean, shouldMarkMastered: boolean) => {
    recordWrongWordRetry(word.id, correct);
    if (correct && shouldMarkMastered) {
      markWrongWordMastered(word.id);
    }
    loadWrongWords();
  };

  const handleRetryMarkMastered = (wordId: string) => {
    markWrongWordMastered(wordId);
    loadWrongWords();
  };

  const handleCloseRetry = () => {
    setRetrySession(null);
    loadWrongWords();
  };

  const getWrongTypeLabel = (type: WrongType) => {
    const labels: Record<WrongType, { name: string; nameZh: string; Icon: typeof PencilLine }> = {
      spelling: { name: 'Spelling', nameZh: '拼写', Icon: PencilLine },
      meaning: { name: 'Meaning', nameZh: '词义', Icon: BookOpen },
      pronunciation: { name: 'Pronunciation', nameZh: '发音', Icon: Volume2 },
      grammar: { name: 'Grammar', nameZh: '语法', Icon: FileText },
    };
    return labels[type];
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title="错题本" />

      <PageContainer width="wide">
        <PageHeader
          title={t('wrongBook.title', '错题本')}
          subtitle={t('wrongBook.subtitle', '高效学习，每天进步一点点')}
          icon={<Sparkles className="w-5 h-5" />}
          actions={
            <Button
              variant="primary"
              size="lg"
              onClick={handleStartRetry}
              disabled={unmasteredCount === 0}
              icon={<RotateCcw className="w-4 h-4" aria-hidden="true" />}
              className="min-h-touch whitespace-nowrap px-4 sm:px-5"
              title={unmasteredCount === 0 ? t('wrongBook.startRetryDisabledHint', '暂无待复习的错题') : undefined}
            >
              {t('wrongBook.startRetry', '开始重练')}
            </Button>
          }
        />

        {/* 统计卡片 */}
        <div className="grid grid-cols-3 gap-3 xl:gap-4 mb-5 sm:mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-control p-3 sm:p-4 shadow-e1 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center space-x-2 mb-1 sm:mb-2">
              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-3 sm:w-4 h-3 sm:h-4 text-red-600" />
              </div>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">{wrongWords.length}</p>
            <p className="text-xs text-text-muted">总错题</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-control p-3 sm:p-4 shadow-e1 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center space-x-2 mb-1 sm:mb-2">
              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <RefreshCw className="w-3 sm:w-4 h-3 sm:h-4 text-orange-600" />
              </div>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">{unmasteredCount}</p>
            <p className="text-xs text-text-muted">待复习</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-control p-3 sm:p-4 shadow-e1 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center space-x-2 mb-1 sm:mb-2">
              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-3 sm:w-4 h-3 sm:h-4 text-green-600" />
              </div>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">{wrongWords.filter(w => w.mastered).length}</p>
            <p className="text-xs text-text-muted">已掌握</p>
          </div>
        </div>

        {/* 筛选栏 */}
        <div className="bg-white dark:bg-gray-800 rounded-control p-3 shadow-e1 border border-gray-100 dark:border-gray-700 mb-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-text-muted" />
              <span className="text-sm text-gray-600">筛选</span>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="soft"
                onClick={() => setShowMastered(!showMastered)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  showMastered
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'bg-gray-100 text-text-muted'
                }`}
              >
                {showMastered ? '显示已掌握' : '隐藏已掌握'}
              </Button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="ghost"
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                filterType === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              全部
            </Button>
            {(Object.keys(WRONG_TYPE_LABELS) as WrongType[]).map((type) => {
              const label = getWrongTypeLabel(type);
              return (
                <Button variant="ghost"
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors flex items-center space-x-1 ${
                    filterType === type
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <label.Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{label.nameZh}</span>
                </Button>
              );
            })}
          </div>
        </div>

        {/* 清空按钮 */}
        {wrongWords.length > 0 && (
          <div className="flex flex-wrap items-center justify-end gap-2 mb-4">
            <Button variant="soft"
              onClick={handleAddAllToReview}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg"
              icon={<Brain className="w-4 h-4" />}
            >
              <span className="text-sm">全部加入复习</span>
            </Button>
            <Button variant="ghost"
              onClick={() => setShowClearConfirm(true)}
              className="flex items-center space-x-1 px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span className="text-sm">清空全部</span>
            </Button>
          </div>
        )}

        {reviewMessage && (
          <p className="text-xs text-indigo-600 dark:text-indigo-300 mb-3" role="status" aria-live="polite">
            {reviewMessage}
          </p>
        )}

        {/* 错题列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
          {filteredWords.length > 0 ? (
            filteredWords.map((word) => {
              const label = getWrongTypeLabel(word.wrongType);
              return (
                <div
                  key={word.id}
                  className={`bg-white dark:bg-gray-800 rounded-control p-4 shadow-e1 border transition-all ${
                    word.mastered
                      ? 'border-green-200 bg-green-50/50'
                      : 'border-gray-100 dark:border-gray-700 hover:border-red-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-semibold text-gray-800 dark:text-gray-100">{word.word}</span>
                      <span className={`px-2 py-0.5 rounded text-xs flex items-center space-x-1 ${
                        word.mastered
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        <label.Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{label.nameZh}</span>
                      </span>
                      {word.mastered && (
                        <span className="px-2 py-0.5 rounded text-xs bg-green-500 text-white flex items-center space-x-1">
                          <CheckCircle className="w-3 h-3" />
                          <span>已掌握</span>
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost"
                        onClick={() => handleAddToReview(word)}
                        disabled={addedToReview.has(word.id)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          addedToReview.has(word.id)
                            ? 'text-indigo-400'
                            : 'text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30'
                        }`}
                        title={addedToReview.has(word.id) ? '已加入复习' : '加入复习'}
                        aria-label={`${addedToReview.has(word.id) ? '已加入复习' : '加入复习'} ${word.word}`}
                      >
                        <Brain className="w-5 h-5" />
                      </Button>
                      <Button variant="ghost"
                        onClick={() => handleToggleMastered(word)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          word.mastered
                            ? 'text-green-600 hover:bg-green-100'
                            : 'text-text-muted hover:bg-gray-100'
                        }`}
                        title={word.mastered ? '标记为未掌握' : '标记为已掌握'}
                      >
                        <CheckCircle className="w-5 h-5" />
                      </Button>
                      <Button variant="ghost"
                        onClick={() => handleDelete(word.id)}
                        className="p-1.5 rounded-lg text-text-muted hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="删除"
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>

                  <div className="text-sm space-y-1">
                    <div className="flex items-start">
                      <span className="text-text-muted w-16 flex-shrink-0">错误答案：</span>
                      <span className="text-red-600 line-through">{word.wrongAnswer}</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-text-muted w-16 flex-shrink-0">正确答案：</span>
                      <span className="text-green-600 font-medium">{word.correctAnswer}</span>
                    </div>
                  </div>

                  <div className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-700 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs text-text-muted">
                    <span>
                      复习次数：{word.reviewCount}
                      {typeof word.retryAttempts === 'number' && word.retryAttempts > 0 && (
                        <> · 重练答对 {word.retryCorrectCount ?? 0}/{word.retryAttempts}</>
                      )}
                    </span>
                    <span>添加时间：{new Date(word.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full">
              <EmptyState
                icon={<ClipboardList className="w-12 h-12" />}
                title={wrongWords.length === 0 ? t('wrongBook.emptyTitle', '错题本为空') : t('wrongBook.noMatch', '没有符合条件的错题')}
                description={wrongWords.length === 0
                  ? t('wrongBook.emptyDesc', '在测试中答错的题目会自动添加到错题本')
                  : t('wrongBook.noMatchDesc', '尝试调整筛选条件查看更多错题')}
              />
            </div>
          )}
        </div>
      </PageContainer>

      {/* 错题重练模式 */}
      {retrySession && (
        <WrongWordRetryDialog
          items={retrySession.items}
          pool={retrySession.pool}
          onAnswer={handleRetryAnswer}
          onMarkMastered={handleRetryMarkMastered}
          onClose={handleCloseRetry}
        />
      )}

      {/* 清空确认弹窗 */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-card p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">确认清空</h3>
            <p className="text-gray-600 text-sm mb-4">
              确定要清空所有错题吗？此操作不可撤销。
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost"
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 dark:text-gray-200 rounded-control font-medium hover:bg-gray-200 transition-colors"
              >
                取消
              </Button>
              <Button variant="ghost"
                onClick={handleClearAll}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-control font-medium hover:bg-red-700 transition-colors"
              >
                清空
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default WrongBookPage;
