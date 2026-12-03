import React, { useState, useMemo, useEffect } from 'react';
import { Filter, BookOpen, ChevronDown, ChevronUp, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import { GrammarSkeletonFrame } from '../components/ui/Skeletons';
import { GRAMMAR_CATEGORIES } from '../types';
import { getGrammarByCategory, getGrammarById } from '../data/grammar';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import Button from '../components/ui/Button';

const GrammarPage: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState('elementary');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { speak, stop } = useSpeechSynthesis();
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  // Deep links from search use /grammar?id=<contentId>; corpus entries prefix
  // grammar ids with "grammar-", so strip that prefix before looking up.
  const sourceId = searchParams.get('id');
  const grammarId = sourceId?.startsWith('grammar-') ? sourceId.slice('grammar-'.length) : sourceId;
  const linkedGrammar = useMemo(() => grammarId ? getGrammarById(grammarId) : undefined, [grammarId]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsLoading(false));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!linkedGrammar) return;
    setSelectedLevel(linkedGrammar.level);
    setSelectedCategory(GRAMMAR_CATEGORIES.some(c => c.id === linkedGrammar.category) ? linkedGrammar.category : 'all');
    setExpandedId(linkedGrammar.id);
  }, [linkedGrammar]);

  const grammarItems = useMemo(() => {
    return getGrammarByCategory(selectedLevel, selectedCategory);
  }, [selectedLevel, selectedCategory]);

  const levels = [
    { id: 'elementary', name: '小学', color: 'bg-green-500' },
    { id: 'junior', name: '初中', color: 'bg-indigo-500' },
    { id: 'senior', name: '高中', color: 'bg-violet-500' },
    { id: 'university', name: '大学', color: 'bg-amber-500' },
  ];

  const getLevelColor = (level: string): string => {
    switch (level) {
      case 'elementary': return 'bg-green-100 text-green-700';
      case 'junior': return 'bg-indigo-100 text-indigo-700';
      case 'senior': return 'bg-violet-100 text-violet-700';
      case 'university': return 'bg-amber-100 text-amber-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const playExample = (example: string) => {
    stop();
    speak(example);
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Header title="语法学习" />

      <PageContainer width="wide">
        <PageHeader
          title={t('grammar.title', '语法学习')}
          subtitle={t('grammar.subtitle', '系统掌握各阶段语法要点')}
          icon={<BookOpen />}
          count={t('grammar.count', '共 ' + grammarItems.length + ' 条')}
          className="mb-4 sm:mb-6"
        />
        {sourceId && (
          <p role="status" className="mb-4 rounded-lg bg-indigo-50 p-3 text-xs text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
            {linkedGrammar
              ? t('grammar.sourceNote', '来源：{{id}}（已定位到「{{title}}」，可继续切换筛选条件）', { id: sourceId, title: linkedGrammar.titleZh || linkedGrammar.title })
              : t('grammar.sourceMissingNote', '来源：{{id}}（未找到对应语法条目，以下为默认列表）', { id: sourceId })}
          </p>
        )}
        {/* 等级选择 */}
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center space-x-2 mb-3">
            <Filter className="w-4 h-4 text-text-muted" />
            <span className="text-sm text-text-muted">选择年级</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {levels.map((level) => (
              <Button
                key={level.id}
                onClick={() => setSelectedLevel(level.id)}
                variant={selectedLevel === level.id ? 'primary' : 'outline'}
                size="sm"
                className="!rounded-full !h-auto !py-2 !px-4 whitespace-nowrap flex-shrink-0"
              >
                {level.id === 'elementary' ? t('level.elementary', '小学') : level.id === 'junior' ? t('level.junior', '初中') : level.id === 'senior' ? t('level.senior', '高中') : t('level.university', '大学')}
              </Button>
            ))}
          </div>
        </div>

        {/* 分类筛选 */}
        <div className="mb-4 sm:mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {GRAMMAR_CATEGORIES.map((category) => (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                variant={selectedCategory === category.id ? 'primary' : 'outline'}
                size="xs"
                className="!rounded-full !h-auto !py-1.5 !px-3 whitespace-nowrap flex-shrink-0"
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* 语法列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 xl:gap-4" aria-busy={isLoading}>
          {isLoading ? (
            <>
              {[0, 1, 2].map((i) => <GrammarSkeletonFrame key={i} />)}
            </>
          ) : grammarItems.length > 0 ? (
            grammarItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="bg-white dark:bg-gray-800 rounded-card shadow-e1 border border-gray-100 dark:border-gray-700 overflow-hidden transition-shadow hover:shadow-md"
              >
                <Button
                  onClick={() => toggleExpand(item.id)}
                  variant="ghost"
                  className="!w-full !h-auto !p-4 !rounded-none flex items-center justify-between text-left"
                  aria-expanded={expandedId === item.id}
                  aria-label={t('grammar.toggleDetail', '展开或收起语法详情')}
                >
                  <div className="flex-1 pr-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${getLevelColor(item.level)}`}>
                        {item.level === 'elementary' ? '小学' : item.level === 'junior' ? '初中' : item.level === 'senior' ? '高中' : '大学'}
                      </span>
                      <span className="text-xs text-text-muted">
                        {GRAMMAR_CATEGORIES.find(c => c.id === item.category)?.name}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-gray-800">{item.titleZh}</h3>
                    <p className="text-sm text-text-muted">{item.title}</p>
                  </div>
                  <div className="text-text-muted">
                    {expandedId === item.id ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </Button>

                {expandedId === item.id && (
                  <div className="px-4 pb-4 border-t border-gray-100 animate-fadeIn">
                    <div className="pt-4">
                      <div className="prose prose-sm max-w-none text-gray-600 whitespace-pre-line mb-4">
                        {item.content}
                      </div>
                      {item.contentZh && (
                        <div className="text-sm text-text-muted whitespace-pre-line bg-gray-50 rounded-lg p-3 mb-4">
                          {item.contentZh}
                        </div>
                      )}
                      {item.examples && item.examples.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">例句：</h4>
                          <ul className="space-y-2">
                            {item.examples.map((example, index) => (
                              <li key={index} className="flex items-center justify-between text-sm text-gray-600 pl-3 border-l-2 border-indigo-200 py-1">
                                <span>{example}</span>
                                <Button
                                  onClick={() => playExample(example)}
                                  variant="soft"
                                  size="xs"
                                  className="ml-2 !rounded-full !px-1.5"
                                  aria-label={t('grammar.playAudio', '播放读音')}
                                  title={t('grammar.playAudio', '播放读音')}
                                >
                                  <Volume2 className="w-4 h-4" />
                                </Button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            ))
          ) : (
            <EmptyState
              className="col-span-full"
              icon={<BookOpen />}
              title={t('grammar.empty', '暂无语法内容')}
              description={t('grammar.emptyHint', '该分类下还没有语法内容，试试切换条件')}
              action={{ label: t('grammar.reset', '重置筛选'), onClick: () => { setSelectedLevel('elementary'); setSelectedCategory('all'); } }}
            />
          )}
        </div>
      </PageContainer>

    </div>
  );
};

export default GrammarPage;
