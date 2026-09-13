import { getTextEmbedding, cosineSimilarity } from './bertEmbeddings';

export type PathNodeType =
  | 'lesson'
  | 'exercise'
  | 'vocabulary'
  | 'grammar'
  | 'reading'
  | 'listening'
  | 'speaking'
  | 'writing'
  | 'review'
  | 'assessment'
  | 'milestone'
  | 'practice'
  | 'challenge';

export type LearnerLevel = 'beginner' | 'elementary' | 'intermediate' | 'upper-intermediate' | 'advanced' | 'proficient';

export interface LearnerProfile {
  userId: string;
  level: LearnerLevel;
  targetLevel: LearnerLevel;
  goals: string[];
  weakAreas: string[];
  strongAreas: string[];
  preferredStyles: string[];
  weeklyStudyMinutes: number;
  completedNodes: string[];
  performance: Record<string, number>;
}

export interface PathSearchNode {
  id: string;
  title: string;
  titleZh: string;
  type: PathNodeType;
  description: string;
  descriptionZh: string;
  skill: string;
  difficulty: number;
  duration: number;
  prerequisites: string[];
  tags: string[];
  relevanceScore: number;
  personalizedScore: number;
  estimatedGain: number;
  matchReasons: string[];
}

export interface PathSearchResult {
  query: string;
  userId?: string;
  recommendations: PathSearchNode[];
  totalNodes: number;
  matchedSkills: string[];
  suggestedOrder: string[];
  estimatedDuration: number;
  personalizationLevel: number;
  generatedAt: number;
}

export interface PathQuery {
  text: string;
  userId?: string;
  skills?: string[];
  level?: LearnerLevel;
  maxResults?: number;
  duration?: number;
  excludeCompleted?: boolean;
  prioritizeWeak?: boolean;
}

const LEARNING_NODE_CORPUS: Omit<PathSearchNode, 'relevanceScore' | 'personalizedScore' | 'estimatedGain' | 'matchReasons'>[] = [
  {
    id: 'lp-001', title: 'Present Simple Tense Basics', titleZh: '一般现在时基础', type: 'grammar',
    description: 'Learn the fundamentals of present simple tense including regular verbs, third person singular, and negative forms.',
    descriptionZh: '学习一般现在时的基础，包括规则动词、第三人称单数和否定形式。',
    skill: 'grammar', difficulty: 0.2, duration: 45, prerequisites: [],
    tags: ['grammar', 'beginner', 'tense', 'present', '基础语法'],
  },
  {
    id: 'lp-002', title: 'Present Continuous Tense', titleZh: '现在进行时', type: 'grammar',
    description: 'Master the present continuous tense for actions happening now.',
    descriptionZh: '掌握表示现在发生的动作的现在进行时。',
    skill: 'grammar', difficulty: 0.25, duration: 40, prerequisites: ['lp-001'],
    tags: ['grammar', 'beginner', 'tense', 'continuous'],
  },
  {
    id: 'lp-003', title: 'Past Simple Tense', titleZh: '一般过去时', type: 'grammar',
    description: 'Learn past simple tense for completed actions in the past.',
    descriptionZh: '学习表示过去完成动作的一般过去时。',
    skill: 'grammar', difficulty: 0.3, duration: 50, prerequisites: ['lp-001'],
    tags: ['grammar', 'beginner', 'tense', 'past'],
  },
  {
    id: 'lp-004', title: 'Present Perfect Tense', titleZh: '现在完成时', type: 'grammar',
    description: 'Master the present perfect tense for actions with present relevance.',
    descriptionZh: '掌握表示与现在相关的动作的现在完成时。',
    skill: 'grammar', difficulty: 0.5, duration: 60, prerequisites: ['lp-003'],
    tags: ['grammar', 'intermediate', 'tense', 'perfect'],
  },
  {
    id: 'lp-005', title: 'Past Perfect Tense', titleZh: '过去完成时', type: 'grammar',
    description: 'Learn the past perfect tense for actions completed before another past action.',
    descriptionZh: '学习表示在另一个过去动作之前完成的动作的过去完成时。',
    skill: 'grammar', difficulty: 0.55, duration: 55, prerequisites: ['lp-004'],
    tags: ['grammar', 'intermediate', 'tense', 'perfect'],
  },
  {
    id: 'lp-006', title: 'Future Tenses Overview', titleZh: '将来时态概览', type: 'grammar',
    description: 'Comprehensive coverage of will, going to, future continuous, and future perfect.',
    descriptionZh: '全面覆盖will、going to、将来进行时和将来完成时。',
    skill: 'grammar', difficulty: 0.5, duration: 70, prerequisites: ['lp-004'],
    tags: ['grammar', 'intermediate', 'tense', 'future'],
  },
  {
    id: 'lp-007', title: 'First Conditional Sentences', titleZh: '第一条件句', type: 'grammar',
    description: 'Learn real or likely conditional situations.',
    descriptionZh: '学习真实或可能的条件情境。',
    skill: 'grammar', difficulty: 0.45, duration: 50, prerequisites: ['lp-001'],
    tags: ['grammar', 'conditional', 'intermediate'],
  },
  {
    id: 'lp-008', title: 'Second Conditional Sentences', titleZh: '第二条件句', type: 'grammar',
    description: 'Learn hypothetical conditional situations.',
    descriptionZh: '学习假设的条件情境。',
    skill: 'grammar', difficulty: 0.55, duration: 55, prerequisites: ['lp-007'],
    tags: ['grammar', 'conditional', 'intermediate'],
  },
  {
    id: 'lp-009', title: 'Third Conditional Sentences', titleZh: '第三条件句', type: 'grammar',
    description: 'Master unreal past conditionals.',
    descriptionZh: '掌握不真实的过去条件句。',
    skill: 'grammar', difficulty: 0.7, duration: 65, prerequisites: ['lp-008'],
    tags: ['grammar', 'conditional', 'advanced'],
  },
  {
    id: 'lp-010', title: 'Passive Voice Mastery', titleZh: '被动语态精通', type: 'grammar',
    description: 'Master all tenses in the passive voice.',
    descriptionZh: '掌握被动语态的所有时态。',
    skill: 'grammar', difficulty: 0.6, duration: 75, prerequisites: ['lp-004'],
    tags: ['grammar', 'voice', 'intermediate'],
  },
  {
    id: 'lp-011', title: 'Reported Speech', titleZh: '间接引语', type: 'grammar',
    description: 'Learn to report what others have said.',
    descriptionZh: '学习转述他人所说的话。',
    skill: 'grammar', difficulty: 0.6, duration: 60, prerequisites: ['lp-003'],
    tags: ['grammar', 'speech', 'intermediate'],
  },
  {
    id: 'lp-012', title: 'Modal Verbs Deep Dive', titleZh: '情态动词深入学习', type: 'grammar',
    description: 'Master modal verbs: can, could, may, might, must, should, would.',
    descriptionZh: '掌握情态动词：can、could、may、might、must、should、would。',
    skill: 'grammar', difficulty: 0.55, duration: 80, prerequisites: ['lp-001'],
    tags: ['grammar', 'modals', 'intermediate'],
  },
  {
    id: 'lp-013', title: 'Phrasal Verbs Collection', titleZh: '短语动词合集', type: 'vocabulary',
    description: 'Learn the most common English phrasal verbs.',
    descriptionZh: '学习最常见的英语短语动词。',
    skill: 'vocabulary', difficulty: 0.5, duration: 90, prerequisites: [],
    tags: ['vocabulary', 'phrasal', 'intermediate'],
  },
  {
    id: 'lp-014', title: 'Common Idioms', titleZh: '常用习语', type: 'vocabulary',
    description: 'Master common English idioms and expressions.',
    descriptionZh: '掌握常用英语习语和表达。',
    skill: 'vocabulary', difficulty: 0.6, duration: 70, prerequisites: ['lp-013'],
    tags: ['vocabulary', 'idioms', 'intermediate'],
  },
  {
    id: 'lp-015', title: 'Academic Word List', titleZh: '学术词汇表', type: 'vocabulary',
    description: 'Learn the 570 most important academic words.',
    descriptionZh: '学习570个最重要的学术词汇。',
    skill: 'vocabulary', difficulty: 0.7, duration: 120, prerequisites: [],
    tags: ['vocabulary', 'academic', 'advanced'],
  },
  {
    id: 'lp-016', title: 'Business Vocabulary', titleZh: '商务词汇', type: 'vocabulary',
    description: 'Essential vocabulary for business settings.',
    descriptionZh: '商务环境的基本词汇。',
    skill: 'vocabulary', difficulty: 0.5, duration: 90, prerequisites: [],
    tags: ['vocabulary', 'business', 'intermediate'],
  },
  {
    id: 'lp-017', title: 'Reading Strategies', titleZh: '阅读策略', type: 'reading',
    description: 'Master skimming, scanning, and detailed reading.',
    descriptionZh: '掌握略读、扫读和细读。',
    skill: 'reading', difficulty: 0.4, duration: 60, prerequisites: [],
    tags: ['reading', 'strategy', 'intermediate'],
  },
  {
    id: 'lp-018', title: 'Inference Skills', titleZh: '推断技巧', type: 'reading',
    description: 'Learn to make inferences from text.',
    descriptionZh: '学会从文本中进行推断。',
    skill: 'reading', difficulty: 0.55, duration: 50, prerequisites: ['lp-017'],
    tags: ['reading', 'inference', 'intermediate'],
  },
  {
    id: 'lp-019', title: 'Critical Reading', titleZh: '批判性阅读', type: 'reading',
    description: 'Develop critical analysis skills for academic texts.',
    descriptionZh: '培养学术文本的批判性分析能力。',
    skill: 'reading', difficulty: 0.7, duration: 80, prerequisites: ['lp-018'],
    tags: ['reading', 'critical', 'advanced'],
  },
  {
    id: 'lp-020', title: 'Essay Introduction Writing', titleZh: '作文开头写作', type: 'writing',
    description: 'Master essay introductions that hook readers.',
    descriptionZh: '掌握吸引读者的作文开头。',
    skill: 'writing', difficulty: 0.5, duration: 60, prerequisites: [],
    tags: ['writing', 'essay', 'intermediate'],
  },
  {
    id: 'lp-021', title: 'Paragraph Structure', titleZh: '段落结构', type: 'writing',
    description: 'Learn the components of a strong paragraph.',
    descriptionZh: '学习强力段落的组成部分。',
    skill: 'writing', difficulty: 0.4, duration: 45, prerequisites: [],
    tags: ['writing', 'paragraph', 'beginner'],
  },
  {
    id: 'lp-022', title: 'Thesis Statements', titleZh: '论点陈述', type: 'writing',
    description: 'Craft clear thesis statements for essays.',
    descriptionZh: '为作文打造清晰的论点陈述。',
    skill: 'writing', difficulty: 0.55, duration: 55, prerequisites: ['lp-020'],
    tags: ['writing', 'thesis', 'intermediate'],
  },
  {
    id: 'lp-023', title: 'Essay Conclusion Techniques', titleZh: '作文结尾技巧', type: 'writing',
    description: 'Write powerful essay conclusions.',
    descriptionZh: '写出有力的作文结尾。',
    skill: 'writing', difficulty: 0.5, duration: 50, prerequisites: ['lp-022'],
    tags: ['writing', 'conclusion', 'intermediate'],
  },
  {
    id: 'lp-024', title: 'Listening Note-Taking', titleZh: '听力笔记', type: 'listening',
    description: 'Develop effective note-taking strategies.',
    descriptionZh: '培养有效的笔记策略。',
    skill: 'listening', difficulty: 0.45, duration: 50, prerequisites: [],
    tags: ['listening', 'notes', 'intermediate'],
  },
  {
    id: 'lp-025', title: 'Listening for Gist', titleZh: '听力主旨', type: 'listening',
    description: 'Identify the main ideas in audio content.',
    descriptionZh: '识别音频内容的主要观点。',
    skill: 'listening', difficulty: 0.4, duration: 40, prerequisites: [],
    tags: ['listening', 'gist', 'beginner'],
  },
  {
    id: 'lp-026', title: 'Pronunciation Fundamentals', titleZh: '发音基础', type: 'speaking',
    description: 'Master English pronunciation basics.',
    descriptionZh: '掌握英语发音基础。',
    skill: 'speaking', difficulty: 0.3, duration: 60, prerequisites: [],
    tags: ['speaking', 'pronunciation', 'beginner'],
  },
  {
    id: 'lp-027', title: 'Intonation Patterns', titleZh: '语调模式', type: 'speaking',
    description: 'Learn English intonation for natural speech.',
    descriptionZh: '学习英语语调以实现自然演讲。',
    skill: 'speaking', difficulty: 0.55, duration: 50, prerequisites: ['lp-026'],
    tags: ['speaking', 'intonation', 'intermediate'],
  },
  {
    id: 'lp-028', title: 'IELTS Speaking Part 1', titleZh: '雅思口语第一部分', type: 'speaking',
    description: 'Prepare for IELTS Speaking Part 1 questions.',
    descriptionZh: '准备雅思口语第一部分的问题。',
    skill: 'speaking', difficulty: 0.6, duration: 90, prerequisites: ['lp-026'],
    tags: ['speaking', 'ielts', 'exam', 'intermediate'],
  },
  {
    id: 'lp-029', title: 'IELTS Speaking Part 2', titleZh: '雅思口语第二部分', type: 'speaking',
    description: 'Master the cue card section of IELTS Speaking.',
    descriptionZh: '掌握雅思口语的题卡部分。',
    skill: 'speaking', difficulty: 0.65, duration: 100, prerequisites: ['lp-028'],
    tags: ['speaking', 'ielts', 'exam', 'intermediate'],
  },
  {
    id: 'lp-030', title: 'IELTS Speaking Part 3', titleZh: '雅思口语第三部分', type: 'speaking',
    description: 'Tackle abstract discussion questions in IELTS.',
    descriptionZh: '应对雅思口语中的抽象讨论问题。',
    skill: 'speaking', difficulty: 0.75, duration: 110, prerequisites: ['lp-029'],
    tags: ['speaking', 'ielts', 'exam', 'advanced'],
  },
  {
    id: 'lp-031', title: 'IELTS Writing Task 1', titleZh: '雅思写作任务1', type: 'writing',
    description: 'Write effective graph and chart descriptions.',
    descriptionZh: '写出有效的图表描述。',
    skill: 'writing', difficulty: 0.65, duration: 120, prerequisites: ['lp-020'],
    tags: ['writing', 'ielts', 'exam', 'intermediate'],
  },
  {
    id: 'lp-032', title: 'IELTS Writing Task 2', titleZh: '雅思写作任务2', type: 'writing',
    description: 'Write structured IELTS essays.',
    descriptionZh: '写出结构化的雅思作文。',
    skill: 'writing', difficulty: 0.7, duration: 150, prerequisites: ['lp-031'],
    tags: ['writing', 'ielts', 'exam', 'advanced'],
  },
  {
    id: 'lp-033', title: 'TOEFL Reading Practice', titleZh: '托福阅读练习', type: 'reading',
    description: 'Practice TOEFL-style academic reading passages.',
    descriptionZh: '练习托福风格的学术阅读文章。',
    skill: 'reading', difficulty: 0.7, duration: 100, prerequisites: ['lp-017'],
    tags: ['reading', 'toefl', 'exam', 'advanced'],
  },
  {
    id: 'lp-034', title: 'Business Email Writing', titleZh: '商务邮件写作', type: 'writing',
    description: 'Write professional business emails.',
    descriptionZh: '撰写专业的商务邮件。',
    skill: 'writing', difficulty: 0.5, duration: 70, prerequisites: ['lp-016'],
    tags: ['writing', 'business', 'intermediate'],
  },
  {
    id: 'lp-035', title: 'Business Meeting Participation', titleZh: '商务会议参与', type: 'speaking',
    description: 'Participate confidently in business meetings.',
    descriptionZh: '自信地参与商务会议。',
    skill: 'speaking', difficulty: 0.6, duration: 80, prerequisites: ['lp-016'],
    tags: ['speaking', 'business', 'intermediate'],
  },
  {
    id: 'lp-036', title: 'GRE Verbal Prep', titleZh: 'GRE语文备考', type: 'vocabulary',
    description: 'Prepare for GRE Verbal Reasoning section.',
    descriptionZh: '准备GRE语文推理部分。',
    skill: 'vocabulary', difficulty: 0.8, duration: 180, prerequisites: ['lp-015'],
    tags: ['vocabulary', 'gre', 'exam', 'advanced'],
  },
  {
    id: 'lp-037', title: 'Collocations in Writing', titleZh: '写作中的搭配', type: 'writing',
    description: 'Use natural English collocations in writing.',
    descriptionZh: '在写作中使用自然的英语搭配。',
    skill: 'writing', difficulty: 0.55, duration: 60, prerequisites: ['lp-016'],
    tags: ['writing', 'collocations', 'intermediate'],
  },
  {
    id: 'lp-038', title: 'Storytelling Techniques', titleZh: '讲故事技巧', type: 'speaking',
    description: 'Tell engaging stories in English.',
    descriptionZh: '用英语讲引人入胜的故事。',
    skill: 'speaking', difficulty: 0.6, duration: 75, prerequisites: ['lp-027'],
    tags: ['speaking', 'storytelling', 'intermediate'],
  },
  {
    id: 'lp-039', title: 'Debate and Argumentation', titleZh: '辩论与论证', type: 'speaking',
    description: 'Develop arguments and debate effectively.',
    descriptionZh: '发展论点并有效地辩论。',
    skill: 'speaking', difficulty: 0.75, duration: 100, prerequisites: ['lp-038'],
    tags: ['speaking', 'debate', 'advanced'],
  },
  {
    id: 'lp-040', title: 'Cultural Fluency', titleZh: '文化流利度', type: 'vocabulary',
    description: 'Understand English-speaking cultures.',
    descriptionZh: '理解英语国家的文化。',
    skill: 'vocabulary', difficulty: 0.5, duration: 60, prerequisites: [],
    tags: ['culture', 'intermediate'],
  },
];

function getLearnerProfile(userId?: string): LearnerProfile | null {
  if (!userId) return null;
  try {
    const raw = localStorage.getItem(`linguaread_learner_profile_${userId}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function computeRelevanceScore(node: typeof LEARNING_NODE_CORPUS[0], query: string): number {
  const queryLower = query.toLowerCase();
  const queryWords = queryLower.split(/\s+/).filter(w => w.length > 1);

  let score = 0;
  for (const word of queryWords) {
    if (node.title.toLowerCase().includes(word)) score += 0.3;
    if (node.titleZh.includes(word)) score += 0.25;
    if (node.description.toLowerCase().includes(word)) score += 0.15;
    if (node.descriptionZh.includes(word)) score += 0.12;
    if (node.tags.some(t => t.toLowerCase().includes(word) || word.includes(t))) score += 0.2;
    if (node.skill.toLowerCase().includes(word)) score += 0.2;
  }

  return Math.min(1, score);
}

function computePersonalizationScore(node: typeof LEARNING_NODE_CORPUS[0], profile: LearnerProfile | null): number {
  if (!profile) return 0.5;

  let score = 0.5;

  const userLevel = levelToNumber(profile.level);
  const targetLevel = levelToNumber(profile.targetLevel);
  const nodeDifficulty = node.difficulty;

  const idealDifficulty = (userLevel + targetLevel) / 2;
  const difficultyMatch = 1 - Math.abs(idealDifficulty - nodeDifficulty);
  score += difficultyMatch * 0.25;

  if (profile.weakAreas.includes(node.skill)) {
    score += 0.2;
  }
  if (profile.strongAreas.includes(node.skill)) {
    score -= 0.1;
  }

  if (profile.goals.some(g => node.tags.some(t => t.toLowerCase().includes(g.toLowerCase())))) {
    score += 0.15;
  }

  return Math.max(0, Math.min(1, score));
}

function levelToNumber(level: LearnerLevel): number {
  const map: Record<LearnerLevel, number> = {
    beginner: 0.1,
    elementary: 0.25,
    intermediate: 0.5,
    'upper-intermediate': 0.65,
    advanced: 0.8,
    proficient: 0.95,
  };
  return map[level];
}

function numberToLevel(num: number): LearnerLevel {
  if (num < 0.2) return 'beginner';
  if (num < 0.4) return 'elementary';
  if (num < 0.6) return 'intermediate';
  if (num < 0.75) return 'upper-intermediate';
  if (num < 0.9) return 'advanced';
  return 'proficient';
}

function generateMatchReasons(node: typeof LEARNING_NODE_CORPUS[0], profile: LearnerProfile | null, query: string): string[] {
  const reasons: string[] = [];

  if (profile) {
    if (profile.weakAreas.includes(node.skill)) {
      reasons.push(`Strengthens your weak area: ${node.skill}`);
    }
    if (profile.strongAreas.includes(node.skill)) {
      reasons.push(`Builds on your strength in ${node.skill}`);
    }
    if (profile.goals.some(g => node.tags.includes(g))) {
      reasons.push(`Aligns with your goal`);
    }
  }

  if (query && node.tags.some(t => query.toLowerCase().includes(t.toLowerCase()))) {
    reasons.push('Matches your search query');
  }

  if (reasons.length === 0) {
    reasons.push('Recommended for learners at your level');
  }

  return reasons.slice(0, 3);
}

function estimateLearningGain(node: typeof LEARNING_NODE_CORPUS[0], profile: LearnerProfile | null): number {
  let gain = 0.5;
  if (profile) {
    const userLevel = levelToNumber(profile.level);
    if (node.difficulty > userLevel + 0.1) gain += 0.2;
    if (profile.weakAreas.includes(node.skill)) gain += 0.15;
  }
  return Math.min(1, gain);
}

function suggestOptimalOrder(nodes: PathSearchNode[]): string[] {
  const sorted = [...nodes].sort((a, b) => {
    if (a.difficulty !== b.difficulty) return a.difficulty - b.difficulty;
    if (a.estimatedGain !== b.estimatedGain) return b.estimatedGain - a.estimatedGain;
    return a.duration - b.duration;
  });
  return sorted.map(n => n.id);
}

export async function searchLearningPath(query: PathQuery): Promise<PathSearchResult> {
  const { text, userId, skills, level, maxResults = 8, excludeCompleted = true, prioritizeWeak = true } = query;

  const profile = getLearnerProfile(userId);
  const normalized = text.toLowerCase().trim();

  const candidates = LEARNING_NODE_CORPUS.filter(node => {
    if (skills && skills.length > 0 && !skills.includes(node.skill)) return false;
    if (level && node.difficulty > levelToNumber(level) + 0.2) return false;
    if (excludeCompleted && profile?.completedNodes.includes(node.id)) return false;
    return true;
  });

  const queryEmbedding = getTextEmbedding(normalized);

  const scored: PathSearchNode[] = candidates.map(node => {
    const relevanceScore = computeRelevanceScore(node, normalized);
    const nodeText = `${node.title} ${node.titleZh} ${node.description}`;
    const nodeEmbedding = getTextEmbedding(nodeText);
    const semanticSimilarity = cosineSimilarity(queryEmbedding, nodeEmbedding);

    const combinedRelevance = relevanceScore * 0.5 + semanticSimilarity * 0.5;

    const personalizedScore = computePersonalizationScore(node, profile);
    const estimatedGain = estimateLearningGain(node, profile);
    const matchReasons = generateMatchReasons(node, profile, normalized);

    let finalScore = combinedRelevance;
    if (prioritizeWeak && profile?.weakAreas.includes(node.skill)) {
      finalScore *= 1.3;
    }
    finalScore = finalScore * 0.6 + personalizedScore * 0.3 + estimatedGain * 0.1;

    return {
      ...node,
      relevanceScore: combinedRelevance,
      personalizedScore,
      estimatedGain,
      matchReasons,
      relevanceScore2: finalScore,
    } as PathSearchNode & { relevanceScore2: number };
  });

  scored.sort((a, b) => (b as any).relevanceScore2 - (a as any).relevanceScore2);

  const top = scored.slice(0, maxResults).map(node => {
    const { relevanceScore2, ...rest } = node as any;
    return rest;
  });

  const matchedSkills = Array.from(new Set(top.map(n => n.skill)));
  const suggestedOrder = suggestOptimalOrder(top);
  const estimatedDuration = top.reduce((sum, n) => sum + n.duration, 0);
  const personalizationLevel = profile ? Math.min(1, top.reduce((sum, n) => sum + n.personalizedScore, 0) / top.length) : 0;

  return {
    query: text,
    userId,
    recommendations: top,
    totalNodes: LEARNING_NODE_CORPUS.length,
    matchedSkills,
    suggestedOrder,
    estimatedDuration,
    personalizationLevel,
    generatedAt: Date.now(),
  };
}

export function getAllLearningNodes(): typeof LEARNING_NODE_CORPUS {
  return LEARNING_NODE_CORPUS;
}

export function getLearningNodeById(id: string): typeof LEARNING_NODE_CORPUS[0] | undefined {
  return LEARNING_NODE_CORPUS.find(n => n.id === id);
}

export function getNodesBySkill(skill: string): typeof LEARNING_NODE_CORPUS {
  return LEARNING_NODE_CORPUS.filter(n => n.skill === skill);
}

export function getNodesByType(type: PathNodeType): typeof LEARNING_NODE_CORPUS {
  return LEARNING_NODE_CORPUS.filter(n => n.type === type);
}

export function getNodePrerequisites(id: string): typeof LEARNING_NODE_CORPUS {
  const node = getLearningNodeById(id);
  if (!node) return [];
  return node.prerequisites
    .map(pid => getLearningNodeById(pid))
    .filter((n): n is typeof LEARNING_NODE_CORPUS[0] => n !== undefined);
}

export function getNextNodes(id: string): typeof LEARNING_NODE_CORPUS {
  return LEARNING_NODE_CORPUS.filter(n => n.prerequisites.includes(id));
}

export function calculatePathDifficulty(nodeIds: string[]): number {
  const nodes = nodeIds.map(id => getLearningNodeById(id)).filter((n): n is typeof LEARNING_NODE_CORPUS[0] => n !== undefined);
  if (nodes.length === 0) return 0;
  return nodes.reduce((sum, n) => sum + n.difficulty, 0) / nodes.length;
}

export function calculatePathDuration(nodeIds: string[]): number {
  const nodes = nodeIds.map(id => getLearningNodeById(id)).filter((n): n is typeof LEARNING_NODE_CORPUS[0] => n !== undefined);
  return nodes.reduce((sum, n) => sum + n.duration, 0);
}

export const LEARNING_PATH_SEARCH_VERSION = '1.0.0';