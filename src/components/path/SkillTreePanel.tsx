/**
 * Skill tree panel: wires the standalone SkillTree component and the TreeView
 * UI primitive into the learning-path and knowledge-graph pages.
 */
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useApp } from '../../context/useApp';
import SkillTree from './SkillTree';
import TreeView from '../ui/TreeView';

const SKILLS = [
  { id: 'vocab', title: 'Vocabulary', titleZh: '词汇', icon: '📚', level: 1, status: 'completed' as const, xpRequired: 100, xpCurrent: 100, prerequisites: [] },
  { id: 'grammar', title: 'Grammar', titleZh: '语法', icon: '✍️', level: 2, status: 'in-progress' as const, xpRequired: 200, xpCurrent: 120, prerequisites: ['vocab'] },
  { id: 'reading', title: 'Reading', titleZh: '阅读', icon: '📖', level: 3, status: 'available' as const, xpRequired: 300, xpCurrent: 0, prerequisites: ['grammar'] },
  { id: 'writing', title: 'Writing', titleZh: '写作', icon: '✒️', level: 3, status: 'available' as const, xpRequired: 300, xpCurrent: 0, prerequisites: ['grammar'] },
  { id: 'speaking', title: 'Speaking', titleZh: '口语', icon: '🎤', level: 4, status: 'locked' as const, xpRequired: 500, xpCurrent: 0, prerequisites: ['reading', 'writing'] },
];

const SkillTreePanel: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const [selected, setSelected] = useState('grammar');

  return (
    <section data-testid="skill-tree-panel" className="space-y-4">
      <SkillTree skills={SKILLS} onSkillClick={setSelected} darkMode={darkMode} />
      <div className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
        <h3 className="text-sm font-semibold mb-2 text-gray-900 dark:text-white">
          {t('path.overview', 'Skill overview')}
        </h3>
        <TreeView
          nodes={SKILLS.map((skill) => ({
            id: skill.id,
            label: skill.title,
            labelZh: skill.titleZh,
          }))}
          selectedId={selected}
          onSelect={setSelected}
          defaultExpanded={['vocab']}
        />
      </div>
    </section>
  );
};

export default SkillTreePanel;
