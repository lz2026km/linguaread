import React from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import ExercisesShowcase from '../components/exercises/ExercisesShowcase';
import AnimationPresets from '../components/animations/AnimationPresets';
import Breadcrumbs from '../components/Breadcrumbs';

const ExercisesPage: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header title={t('exercises.title', '互动练习')} />
      <PageContainer width="wide" className="space-y-4">
        <Breadcrumbs />
        <PageHeader
          title={t('exercises.title', '互动练习')}
          subtitle={t('exercises.subtitle', 'Dictation, fill-in-the-blank, matching and more')}
        />
        <ExercisesShowcase />
        <details className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
          <summary className="cursor-pointer text-sm font-semibold text-gray-900 dark:text-white">{t('miscUi.animationPresets', 'Animation presets')}</summary>
          <AnimationPresets />
        </details>
      </PageContainer>
    </div>
  );
};

export default ExercisesPage;
