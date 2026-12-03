export interface SkillGap {
  skill: string;
  currentLevel: number;
  targetLevel: number;
  gapSize: number;
  priority: 'high' | 'medium' | 'low';
  recommendedActivities: string[];
}

export interface LearningPathNode {
  id: string;
  title: string;
  titleZh: string;
  type: 'module' | 'exercise' | 'assessment' | 'review';
  skill: string;
  difficulty: number;
  estimatedDuration: number;
  prerequisites: string[];
  completed: boolean;
  score?: number;
}

export interface LearningPath {
  id: string;
  name: string;
  nameZh: string;
  description: string;
  descriptionZh: string;
  nodes: LearningPathNode[];
  totalDuration: number;
  difficulty: number;
  targetSkill: string;
}

export interface AdaptiveRecommendation {
  id: string;
  title: string;
  titleZh: string;
  type: 'lesson' | 'exercise' | 'review' | 'challenge';
  skill: string;
  difficulty: number;
  relevanceScore: number;
  reason: string;
  reasonZh: string;
}

const SKILL_GRAPH: Record<string, string[]> = {
  'reading': ['vocabulary', 'grammar', 'critical_thinking'],
  'writing': ['grammar', 'vocabulary', 'organization'],
  'listening': ['vocabulary', 'pronunciation', 'context_clues'],
  'speaking': ['pronunciation', 'grammar', 'vocabulary', 'fluency'],
  'grammar': ['vocabulary', 'sentence_structure'],
  'vocabulary': ['word_building', 'context'],
};

const DIFFICULTY_PROGRESSION: Record<string, number[]> = {
  'reading': [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9],
  'writing': [0.2, 0.35, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95],
  'listening': [0.15, 0.25, 0.35, 0.5, 0.6, 0.7, 0.8, 0.9],
  'speaking': [0.1, 0.25, 0.4, 0.55, 0.65, 0.75, 0.85, 0.95],
  'grammar': [0.2, 0.3, 0.4, 0.55, 0.65, 0.75, 0.85, 0.95],
  'vocabulary': [0.15, 0.3, 0.45, 0.55, 0.65, 0.75, 0.85, 0.95],
};

function getStoredScores(): Record<string, number> {
  try {
    const raw = localStorage.getItem('linguaread_skill_scores');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function storeScores(scores: Record<string, number>): void {
  try {
    localStorage.setItem('linguaread_skill_scores', JSON.stringify(scores));
  } catch (error) {
   console.warn('[personalizedPath.ts] Ignored error:', error);
 }
}

function getStoredProgress(): string[] {
  try {
    const raw = localStorage.getItem('linguaread_completed_modules');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function storeProgress(completed: string[]): void {
  try {
    localStorage.setItem('linguaread_completed_modules', JSON.stringify(completed));
  } catch (error) {
   console.warn('[personalizedPath.ts] Ignored error:', error);
 }
}

export function analyzeSkillGaps(
  targetScores: Record<string, number>
): SkillGap[] {
  const currentScores = getStoredScores();
  const gaps: SkillGap[] = [];

  for (const [skill, targetLevel] of Object.entries(targetScores)) {
    const currentLevel = currentScores[skill] || 0;
    const gapSize = Math.max(0, targetLevel - currentLevel);

    let priority: 'high' | 'medium' | 'low' = 'low';
    if (gapSize > 0.4) priority = 'high';
    else if (gapSize > 0.2) priority = 'medium';

    const recommendedActivities: string[] = [];
    const subSkills = SKILL_GRAPH[skill] || [];
    for (const sub of subSkills) {
      const subLevel = currentScores[sub] || 0;
      if (subLevel < targetLevel * 0.7) {
        recommendedActivities.push(`practice_${sub}`);
      }
    }

    if (priority !== 'low') {
      recommendedActivities.push(`focus_${skill}_exercises`);
    }

    gaps.push({
      skill,
      currentLevel,
      targetLevel,
      gapSize,
      priority,
      recommendedActivities,
    });
  }

  gaps.sort((a, b) => b.gapSize - a.gapSize);
  return gaps;
}

export function generateLearningPath(
  targetSkill: string,
  targetLevel: number,
  currentLevel?: number
): LearningPath {
  const scores = getStoredScores();
  const actualCurrentLevel = currentLevel || scores[targetSkill] || 0;

  const progression = DIFFICULTY_PROGRESSION[targetSkill] || [0.2, 0.4, 0.6, 0.8];
  const nodes: LearningPathNode[] = [];

  let nodeId = 0;
  for (let i = 0; i < progression.length; i++) {
    const difficulty = progression[i];
    if (difficulty > targetLevel) break;
    if (difficulty < actualCurrentLevel - 0.1) continue;

    const isCompleted = difficulty <= actualCurrentLevel;

    nodes.push({
      id: `${targetSkill}_${nodeId++}`,
      title: `${targetSkill.charAt(0).toUpperCase() + targetSkill.slice(1)} Level ${i + 1}`,
      titleZh: `${targetSkill === 'reading' ? '阅读' : targetSkill === 'writing' ? '写作' : targetSkill === 'listening' ? '听力' : targetSkill === 'speaking' ? '口语' : targetSkill === 'grammar' ? '语法' : '词汇'} 第${i + 1}级`,
      type: i % 3 === 2 ? 'assessment' : 'module',
      skill: targetSkill,
      difficulty,
      estimatedDuration: 15 + i * 5,
      prerequisites: i > 0 ? [`${targetSkill}_${nodeId - 2}`] : [],
      completed: isCompleted,
    });
  }

  const totalDuration = nodes.reduce((sum, n) => sum + n.estimatedDuration, 0);

  return {
    id: `path_${targetSkill}_${Date.now()}`,
    name: `${targetSkill.charAt(0).toUpperCase() + targetSkill.slice(1)} Mastery Path`,
    nameZh: `${targetSkill === 'reading' ? '阅读' : targetSkill === 'writing' ? '写作' : targetSkill === 'listening' ? '听力' : targetSkill === 'speaking' ? '口语' : targetSkill === 'grammar' ? '语法' : '词汇'}精通之路`,
    description: `A structured path to improve your ${targetSkill} skills from ${actualCurrentLevel.toFixed(0)} to ${targetLevel.toFixed(0)}`,
    descriptionZh: `从${actualCurrentLevel.toFixed(0)}提高到${targetLevel.toFixed(0)}的${targetSkill === 'reading' ? '阅读' : targetSkill === 'writing' ? '写作' : targetSkill === 'listening' ? '听力' : targetSkill === 'speaking' ? '口语' : targetSkill === 'grammar' ? '语法' : '词汇'}技能的结构化路径`,
    nodes,
    totalDuration,
    difficulty: (actualCurrentLevel + targetLevel) / 2,
    targetSkill,
  };
}

export function getAdaptiveRecommendations(
  currentSkill: string,
  maxRecommendations: number = 5
): AdaptiveRecommendation[] {
  const scores = getStoredScores();
  const currentLevel = scores[currentSkill] || 0;
  const completed = getStoredProgress();

  const recommendations: AdaptiveRecommendation[] = [];

  const subSkills = SKILL_GRAPH[currentSkill] || [];
  for (const sub of subSkills) {
    const subLevel = scores[sub] || 0;
    if (subLevel < 0.7) {
      recommendations.push({
        id: `rec_${sub}_${Date.now()}`,
        title: `Strengthen ${sub}`,
        titleZh: `加强${sub === 'vocabulary' ? '词汇' : sub === 'grammar' ? '语法' : sub === 'pronunciation' ? '发音' : sub === 'fluency' ? '流利度' : sub === 'critical_thinking' ? '批判性思维' : sub}`,
        type: 'lesson',
        skill: sub,
        difficulty: Math.min(0.9, subLevel + 0.15),
        relevanceScore: (0.7 - subLevel) + 0.3,
        reason: `Your ${sub} level is ${subLevel.toFixed(2)}, below the 0.7 threshold`,
        reasonZh: `你的${sub === 'vocabulary' ? '词汇' : sub === 'grammar' ? '语法' : sub}水平为${subLevel.toFixed(2)}，低于0.7阈值`,
      });
    }
  }

  if (currentLevel > 0.3 && currentLevel < 0.8) {
    recommendations.push({
      id: `review_${currentSkill}_${Date.now()}`,
      title: `Review ${currentSkill} fundamentals`,
      titleZh: `复习${currentSkill === 'reading' ? '阅读' : currentSkill === 'writing' ? '写作' : currentSkill === 'listening' ? '听力' : currentSkill === 'speaking' ? '口语' : currentSkill === 'grammar' ? '语法' : '词汇'}基础`,
      type: 'review',
      skill: currentSkill,
      difficulty: currentLevel * 0.8,
      relevanceScore: 0.6,
      reason: 'Reinforce your current level before advancing',
      reasonZh: '在进阶前巩固你当前的水平',
    });
  }

  if (currentLevel > 0.6) {
    recommendations.push({
      id: `challenge_${currentSkill}_${Date.now()}`,
      title: `Challenge: Advanced ${currentSkill}`,
      titleZh: `挑战：高级${currentSkill === 'reading' ? '阅读' : currentSkill === 'writing' ? '写作' : currentSkill === 'listening' ? '听力' : currentSkill === 'speaking' ? '口语' : currentSkill === 'grammar' ? '语法' : '词汇'}`,
      type: 'challenge',
      skill: currentSkill,
      difficulty: Math.min(0.95, currentLevel + 0.2),
      relevanceScore: 0.5,
      reason: 'You are ready for more challenging content',
      reasonZh: '你已准备好接受更有挑战性的内容',
    });
  }

  recommendations.sort((a, b) => b.relevanceScore - a.relevanceScore);
  return recommendations.slice(0, maxRecommendations);
}

export function getDifficultyProgression(skill: string): number[] {
  return DIFFICULTY_PROGRESSION[skill] || [0.2, 0.4, 0.6, 0.8];
}

export function getNextDifficulty(skill: string, currentScore: number): number {
  const progression = getDifficultyProgression(skill);
  for (const level of progression) {
    if (level > currentScore + 0.05) return level;
  }
  return progression[progression.length - 1];
}

export function getPrerequisites(skill: string): string[] {
  return SKILL_GRAPH[skill] || [];
}

export function updateSkillScore(skill: string, score: number): void {
  const scores = getStoredScores();
  const existing = scores[skill] || 0;
  scores[skill] = existing * 0.7 + score * 0.3;
  storeScores(scores);
}

export function markModuleCompleted(moduleId: string, score: number): void {
  const completed = getStoredProgress();
  if (!completed.includes(moduleId)) {
    completed.push(moduleId);
    storeProgress(completed);
  }
}

export function getCompletedModules(): string[] {
  return getStoredProgress();
}

export function getPathProgress(pathId: string, totalNodes: number): number {
  const completed = getStoredProgress();
  const pathNodes = completed.filter(id => id.startsWith(pathId.replace('path_', '')));
  return totalNodes > 0 ? pathNodes.length / totalNodes : 0;
}
