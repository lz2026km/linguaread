import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EmptyState from '../components/ui/EmptyState';
import VocabularySkeleton from '../components/skeletons/VocabularySkeleton';
import { BookOpen, Calendar, Lightbulb, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import VocabularyList from '../components/VocabularyList';
import { useApp } from '../context/useApp';

const NewWordsPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { favorites, removeFromFavorites } = useApp();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 200);
    return () => clearTimeout(timer);
  }, []);

  // 今日新增单词
  const todayCount = favorites.filter(f => {
    const today = new Date().toDateString();
    return new Date(f.createdAt).toDateString() === today;
  }).length;

  const handleDeleteWord = (wordId: string) => {
    removeFromFavorites(wordId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="生词词本" />

      <PageContainer width="wide">
        <PageHeader title={t('newWords.title', '生词词本')} subtitle={t('newWords.subtitle', '高效学习，每天进步一点点')} icon={<Sparkles className="w-5 h-5" />} />

        {/* 统计卡片 */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 xl:gap-4 mb-5 sm:mb-6">
          <div className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 xl:col-span-2">
            <div className="flex items-center space-x-2 mb-1 sm:mb-2">
              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-3 sm:w-4 h-3 sm:h-4 text-green-600" />
              </div>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-gray-800">{favorites.length}</p>
            <p className="text-xs text-gray-500">总计生词</p>
          </div>
          <div className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 xl:col-span-2">
            <div className="flex items-center space-x-2 mb-1 sm:mb-2">
              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-amber-600" />
              </div>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-gray-800">{todayCount}</p>
            <p className="text-xs text-gray-500">今日新增</p>
          </div>
        </div>

        {/* 提示信息 */}
        {favorites.length > 0 && (
          <div className="mb-4 p-3 bg-amber-50 border border-amber-100 rounded-xl">
            <p className="text-sm text-amber-700 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 shrink-0" />点击单词可听发音，点击删除按钮可移除生词
            </p>
          </div>
        )}

        {/* 生词列表 */}
        {loading ? (
          <VocabularySkeleton />
        ) : favorites.length > 0 ? (
          <VocabularyList favorites={favorites} onDelete={handleDeleteWord} />
        ) : (
          <EmptyState
            icon={<BookOpen className="w-12 h-12" />}
            title={t('newWords.emptyTitle', '生词本为空')}
            description={t('newWords.emptyDesc', '阅读文章时点击不认识的单词，即可加入生词本')}
            action={{ label: t('newWords.goRead', '去阅读'), onClick: () => navigate('/articles') }}
          />
        )}
      </PageContainer>

    </div>
  );
};

export default NewWordsPage;

