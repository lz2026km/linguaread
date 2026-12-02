import React, { useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import SkillNode from './SkillNode';

interface Skill {
  id: string;
  title: string;
  titleZh: string;
  icon: string;
  level: number;
  status: 'locked' | 'available' | 'in-progress' | 'completed';
  xpRequired: number;
  xpCurrent: number;
  prerequisites: string[];
}

interface SkillTreeProps {
  skills: Skill[];
  onSkillClick?: (id: string) => void;
  darkMode?: boolean;
}

const LEVEL_Y_SPACING = 120;
const NODE_X_SPACING = 100;

const SkillTree: React.FC<SkillTreeProps> = ({
  skills,
  onSkillClick,
  darkMode = false,
}) => {
  const levels = useMemo(() => {
    const map = new Map<number, Skill[]>();
    skills.forEach(skill => {
      const levelSkills = map.get(skill.level) || [];
      levelSkills.push(skill);
      map.set(skill.level, levelSkills);
    });
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [skills]);

  const svgWidth = Math.max(...levels.map(([, skills]) => skills.length)) * NODE_X_SPACING + 60;
  const svgHeight = levels.length * LEVEL_Y_SPACING + 40;

  const getNodePosition = useCallback((level: number, index: number, totalInLevel: number) => {
    const y = level * LEVEL_Y_SPACING + 30;
    const totalWidth = (totalInLevel - 1) * NODE_X_SPACING;
    const startX = (svgWidth - totalWidth) / 2;
    const x = startX + index * NODE_X_SPACING;
    return { x, y };
  }, [svgWidth]);

  const lines = useMemo(() => {
    const result: Array<{ x1: number; y1: number; x2: number; y2: number; completed: boolean }> = [];
    const nodePositions = new Map<string, { x: number; y: number }>();

    levels.forEach(([, levelSkills], levelIndex) => {
      levelSkills.forEach((skill, index) => {
        const pos = getNodePosition(levelIndex, index, levelSkills.length);
        nodePositions.set(skill.id, { x: pos.x, y: pos.y });
      });
    });

    skills.forEach(skill => {
      const toPos = nodePositions.get(skill.id);
      if (!toPos) return;
      skill.prerequisites.forEach(preId => {
        const fromPos = nodePositions.get(preId);
        if (fromPos) {
          result.push({
            x1: fromPos.x,
            y1: fromPos.y + 40,
            x2: toPos.x,
            y2: toPos.y - 10,
            completed: skill.status === 'completed',
          });
        }
      });
    });

    return result;
  }, [levels, skills, getNodePosition]);

  return (
    <div className="overflow-x-auto">
      <svg
        width={svgWidth}
        height={svgHeight}
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="mx-auto"
      >
        {/* Connection lines */}
        {lines.map((line, i) => (
          <line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke={line.completed ? 'var(--color-success)' : 'var(--border-strong)'}
            strokeWidth="2"
            strokeDasharray={line.completed ? 'none' : '4 4'}
          />
        ))}

        {/* Level labels */}
        {levels.map(([level], index) => (
          <text
            key={level}
            x={10}
            y={index * LEVEL_Y_SPACING + 35}
            className="text-xs fill-gray-400"
            fontSize="10"
          >
            Level {level + 1}
          </text>
        ))}
      </svg>

      {/* Skill nodes (HTML overlays) */}
      <div className="relative" style={{ marginTop: `-${svgHeight}px`, height: svgHeight }}>
        {levels.map(([level, levelSkills], levelIndex) =>
          levelSkills.map((skill, index) => {
            const pos = getNodePosition(levelIndex, index, levelSkills.length);
            return (
              <div
                key={skill.id}
                className="absolute"
                style={{
                  left: pos.x - 40,
                  top: pos.y - 30,
                }}
              >
                <SkillNode
                  {...skill}
                  onClick={onSkillClick}
                  darkMode={darkMode}
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default SkillTree;
