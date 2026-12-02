/**
 * Social widget hub for the article reader and club pages.
 * Mounts the four standalone social components with a single import.
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import CommentsThread from './CommentsThread';
import ParagraphReactions from './ParagraphReactions';
import ReadingListsWidget from './ReadingListsWidget';
import StudyGroupsWidget from './StudyGroupsWidget';

interface SocialWidgetsProps {
  articleId: string;
  mode?: 'reader' | 'clubs';
}

const SocialWidgets: React.FC<SocialWidgetsProps> = ({ articleId, mode = 'reader' }) => {
  const { t } = useTranslation();
  return (
    <section data-testid={`social-widgets-${mode}`} className="space-y-4" aria-label={t('social.title', '社交互动')}>
      {mode === 'reader' ? (
        <>
          <CommentsThread articleId={articleId} />
          <ParagraphReactions articleId={articleId} paragraphId="p1" currentUserId="You" />
        </>
      ) : (
        <StudyGroupsWidget />
      )}
      <ReadingListsWidget />
    </section>
  );
};

export default SocialWidgets;
