import React from 'react';
import ArticleReaderSkeleton from '../skeletons/ArticleReaderSkeleton';
import ChartSkeleton from '../skeletons/ChartSkeleton';
import ExamRunnerSkeleton from '../skeletons/ExamRunnerSkeleton';
import GrammarSkeleton from '../skeletons/GrammarSkeleton';
import QuizSkeleton from '../skeletons/QuizSkeleton';
import SearchSkeleton from '../skeletons/SearchSkeleton';
import SettingsSkeleton from '../skeletons/SettingsSkeleton';
import TutorProfileSkeleton from '../skeletons/TutorProfileSkeleton';
import TutorSkeleton from '../skeletons/TutorSkeleton';
import VocabularySkeleton from '../skeletons/VocabularySkeleton';
import WordGameSkeleton from '../skeletons/WordGameSkeleton';
import BaseSkeleton from '../skeletons/Skeleton';

/**
 * Uniform API wrapper for the 12 skeletons in src/components/skeletons.
 * Each wrapper accepts `className`, so callers can size/position skeletons
 * consistently without editing the underlying skeleton files.
 */
export interface SkeletonFrameProps {
  className?: string;
}

type SkeletonComponent = React.ComponentType;

function withClassName(
  Component: SkeletonComponent,
  displayName: string
): React.FC<SkeletonFrameProps> {
  const Wrapped: React.FC<SkeletonFrameProps> = ({ className = '' }) => (
    <div className={className} aria-hidden="true">
      <Component />
    </div>
  );
  Wrapped.displayName = displayName;
  return Wrapped;
}

export const Skeleton = BaseSkeleton;
export const VocabularySkeletonFrame = withClassName(VocabularySkeleton, 'VocabularySkeletonFrame');
export const GrammarSkeletonFrame = withClassName(GrammarSkeleton, 'GrammarSkeletonFrame');
export const TutorSkeletonFrame = withClassName(TutorSkeleton, 'TutorSkeletonFrame');
export const TutorProfileSkeletonFrame = withClassName(TutorProfileSkeleton, 'TutorProfileSkeletonFrame');
export const QuizSkeletonFrame = withClassName(QuizSkeleton, 'QuizSkeletonFrame');
export const ChartSkeletonFrame = withClassName(ChartSkeleton, 'ChartSkeletonFrame');
export const SearchSkeletonFrame = withClassName(SearchSkeleton, 'SearchSkeletonFrame');
export const SettingsSkeletonFrame = withClassName(SettingsSkeleton, 'SettingsSkeletonFrame');
export const WordGameSkeletonFrame = withClassName(WordGameSkeleton, 'WordGameSkeletonFrame');
export const ExamRunnerSkeletonFrame = withClassName(ExamRunnerSkeleton, 'ExamRunnerSkeletonFrame');
export const ArticleReaderSkeletonFrame = withClassName(ArticleReaderSkeleton, 'ArticleReaderSkeletonFrame');
