/**
 * Exercise renderer hub.
 *
 * Mounts all six standalone exercise components behind one tabbed surface.
 * Used by the /exercises route and available to QuizPage/ReviewPage owners.
 */
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useApp } from '../../context/useApp';
import Tabs from '../ui/Tabs';
import DictationExercise from './DictationExercise';
import FillInBlank from './FillInBlank';
import ImageWordMatch from './ImageWordMatch';
import MatchPairs from './MatchPairs';
import SentenceBuilder from './SentenceBuilder';
import SortingExercise from './SortingExercise';

const PLACEHOLDER_IMAGE = (emoji: string) =>
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="90"><text x="50%" y="65%" font-size="54" text-anchor="middle">${emoji}</text></svg>`;

const ExercisesShowcase: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const [activeTab, setActiveTab] = useState('dictation');

  const tabs = useMemo(() => [
    { id: 'dictation', label: t('exercises.dictation', '听写') },
    { id: 'fill', label: t('exercises.fillInBlank', '填空') },
    { id: 'image', label: t('exercises.imageMatch', '图文匹配') },
    { id: 'pairs', label: t('exercises.matchPairs', '连线配对') },
    { id: 'builder', label: t('exercises.sentenceBuilder', '句子重组') },
    { id: 'sorting', label: t('exercises.sorting', '分类练习') },
  ], [t]);

  const onComplete = () => undefined;

  return (
    <section data-testid="exercises-showcase" className="space-y-4">
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
        {activeTab === 'dictation' && (
          <DictationExercise
            sentence="Practice makes perfect."
            sentenceZh="熟能生巧。"
            darkMode={darkMode}
            onComplete={onComplete}
          />
        )}
        {activeTab === 'fill' && (
          <FillInBlank
            sentence="She ___ to school every day."
            sentenceZh="她每天步行上学。"
            blank="___"
            options={['walk', 'walks', 'walking']}
            correctAnswer="walks"
            explanation="Use the third-person singular form with 'she'."
            explanationZh="主语是 she，谓语动词用第三人称单数形式。"
            darkMode={darkMode}
            onComplete={onComplete}
          />
        )}
        {activeTab === 'image' && (
          <ImageWordMatch
            word="apple"
            wordZh="苹果"
            options={[
              { id: 'i1', imageUrl: PLACEHOLDER_IMAGE('🍎'), label: 'apple', labelZh: '苹果', isCorrect: true },
              { id: 'i2', imageUrl: PLACEHOLDER_IMAGE('🍌'), label: 'banana', labelZh: '香蕉', isCorrect: false },
              { id: 'i3', imageUrl: PLACEHOLDER_IMAGE('🍇'), label: 'grape', labelZh: '葡萄', isCorrect: false },
            ]}
            darkMode={darkMode}
            onComplete={onComplete}
          />
        )}
        {activeTab === 'pairs' && (
          <MatchPairs
            pairs={[
              { id: 'p1', left: 'book', right: '书' },
              { id: 'p2', left: 'water', right: '水' },
              { id: 'p3', left: 'friend', right: '朋友' },
            ]}
            darkMode={darkMode}
            onComplete={onComplete}
          />
        )}
        {activeTab === 'builder' && (
          <SentenceBuilder
            sentence="I read an interesting article every morning."
            sentenceZh="我每天早上读一篇有趣的文章。"
            words={['I', 'read', 'an', 'interesting', 'article', 'every', 'morning']}
            darkMode={darkMode}
            onComplete={onComplete}
          />
        )}
        {activeTab === 'sorting' && (
          <SortingExercise
            categories={[
              { id: 'fruit', name: 'Fruit', nameZh: '水果', color: '#ef4444' },
              { id: 'animal', name: 'Animals', nameZh: '动物', color: '#3b82f6' },
            ]}
            items={[
              { id: 's1', word: 'apple', wordZh: '苹果', categoryId: 'fruit' },
              { id: 's2', word: 'tiger', wordZh: '老虎', categoryId: 'animal' },
              { id: 's3', word: 'banana', wordZh: '香蕉', categoryId: 'fruit' },
              { id: 's4', word: 'lion', wordZh: '狮子', categoryId: 'animal' },
            ]}
            darkMode={darkMode}
            onComplete={onComplete}
          />
        )}
      </Tabs>
    </section>
  );
};

export default ExercisesShowcase;
