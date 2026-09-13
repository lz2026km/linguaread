import { getTextEmbedding, cosineSimilarity } from './bertEmbeddings';

export type EntityType =
  | 'concept'
  | 'topic'
  | 'skill'
  | 'person'
  | 'place'
  | 'event'
  | 'term'
  | 'rule'
  | 'pattern'
  | 'phrase'
  | 'idiom'
  | 'genre'
  | 'theory'
  | 'method'
  | 'work'
  | 'organization'
  | 'language'
  | 'course'
  | 'lesson'
  | 'exercise';

export type RelationType =
  | 'is_a'
  | 'part_of'
  | 'related_to'
  | 'depends_on'
  | 'contrasts'
  | 'used_in'
  | 'created_by'
  | 'located_in'
  | 'similar_to'
  | 'opposite_of'
  | 'prerequisite_of'
  | 'derived_from'
  | 'applied_to'
  | 'measured_by'
  | 'taught_in'
  | 'evaluates'
  | 'extends';

export interface KGEntity {
  id: string;
  name: string;
  nameZh: string;
  type: EntityType;
  description: string;
  descriptionZh: string;
  synonyms: string[];
  relatedEntities: string[];
  properties: Record<string, string>;
  weight: number;
  embedding?: number[];
}

export interface KGRelation {
  id: string;
  sourceId: string;
  targetId: string;
  type: RelationType;
  weight: number;
  bidirectional: boolean;
  properties?: Record<string, string>;
}

export interface KGPath {
  sourceId: string;
  targetId: string;
  nodes: string[];
  edges: KGRelation[];
  length: number;
  totalWeight: number;
  semanticStrength: number;
}

export interface KGConceptCluster {
  id: string;
  label: string;
  labelZh: string;
  entities: string[];
  coherence: number;
  centroid: number[];
}

export interface KGInference {
  premise: string[];
  conclusion: string;
  confidence: number;
  rule: string;
}

export interface KGStats {
  entityCount: number;
  relationCount: number;
  entityTypes: number;
  relationTypes: number;
  averageDegree: number;
  density: number;
  clusters: number;
}

const entities: Map<string, KGEntity> = new Map();
const relations: Map<string, KGRelation> = new Map();
const adjacencyList: Map<string, Array<{ targetId: string; relation: KGRelation }>> = new Map();
const entityEmbeddings: Map<string, number[]> = new Map();
let initialized = false;

function buildEntity(data: Omit<KGEntity, 'embedding'>): KGEntity {
  const embedding = getTextEmbedding(`${data.name} ${data.description} ${data.synonyms.join(' ')}`).values;
  const entity: KGEntity = { ...data, embedding };
  entities.set(entity.id, entity);
  entityEmbeddings.set(entity.id, embedding);
  return entity;
}

function buildRelation(sourceId: string, targetId: string, type: RelationType, weight: number = 0.5, bidirectional: boolean = false, properties?: Record<string, string>): void {
  if (!entities.has(sourceId) || !entities.has(targetId)) return;
  const id = `rel_${sourceId}_${targetId}_${type}`;
  const relation: KGRelation = {
    id,
    sourceId,
    targetId,
    type,
    weight,
    bidirectional,
    properties,
  };
  relations.set(id, relation);

  if (!adjacencyList.has(sourceId)) {
    adjacencyList.set(sourceId, []);
  }
  adjacencyList.get(sourceId)!.push({ targetId, relation });

  if (bidirectional) {
    if (!adjacencyList.has(targetId)) {
      adjacencyList.set(targetId, []);
    }
    adjacencyList.get(targetId)!.push({ targetId: sourceId, relation });
  }
}

function initializeV2(): void {
  if (initialized) return;

  buildEntity({
    id: 'concept_growth_mindset', name: 'Growth Mindset', nameZh: '成长型思维', type: 'concept',
    description: 'The belief that abilities can be developed through dedication and hard work.',
    descriptionZh: '相信能力可以通过奉献和努力工作来发展。',
    synonyms: ['growth mentality', 'learning mindset'],
    relatedEntities: ['skill_persistence', 'concept_learning'],
    properties: { domain: 'psychology' },
    weight: 0.85,
  });

  buildEntity({
    id: 'concept_metacognition', name: 'Metacognition', nameZh: '元认知', type: 'concept',
    description: 'Awareness and understanding of one\'s own thought processes.',
    descriptionZh: '对自己思维过程的意识和理解。',
    synonyms: ['thinking about thinking'],
    relatedEntities: ['skill_self_reflection'],
    properties: { domain: 'cognitive_science' },
    weight: 0.82,
  });

  buildEntity({
    id: 'theory_constructivism', name: 'Constructivism', nameZh: '建构主义', type: 'theory',
    description: 'Theory that learners construct knowledge through experiences.',
    descriptionZh: '学习者通过经验构建知识的理论。',
    synonyms: ['constructivist learning'],
    relatedEntities: ['concept_active_learning'],
    properties: { domain: 'education' },
    weight: 0.78,
  });

  buildEntity({
    id: 'method_srs', name: 'Spaced Repetition System', nameZh: '间隔重复系统', type: 'method',
    description: 'Method of reviewing information at increasing intervals.',
    descriptionZh: '以递增间隔复习信息的方法。',
    synonyms: ['SRS', 'spaced learning'],
    relatedEntities: ['concept_memory_retention'],
    properties: { domain: 'learning_science' },
    weight: 0.9,
  });

  buildEntity({
    id: 'method_active_recall', name: 'Active Recall', nameZh: '主动回忆', type: 'method',
    description: 'Technique of actively stimulating memory during learning.',
    descriptionZh: '在学习过程中主动激发记忆的技巧。',
    synonyms: ['retrieval practice'],
    relatedEntities: ['method_srs'],
    properties: { domain: 'learning_science' },
    weight: 0.88,
  });

  buildEntity({
    id: 'method_immersion', name: 'Language Immersion', nameZh: '语言沉浸', type: 'method',
    description: 'Learning language through full immersion in environment.',
    descriptionZh: '通过完全沉浸在环境中学习语言。',
    synonyms: ['immersive learning'],
    relatedEntities: ['concept_acquisition'],
    properties: { domain: 'language_learning' },
    weight: 0.85,
  });

  buildEntity({
    id: 'place_language_school', name: 'Language School', nameZh: '语言学校', type: 'place',
    description: 'Institution dedicated to teaching languages.',
    descriptionZh: '专门教授语言的教育机构。',
    synonyms: ['language institute'],
    relatedEntities: ['organization_accredited_school'],
    properties: { domain: 'education' },
    weight: 0.6,
  });

  buildEntity({
    id: 'organization_accredited_school', name: 'Accredited Institution', nameZh: '认证机构', type: 'organization',
    description: 'Institution officially recognized by educational authorities.',
    descriptionZh: '获得教育当局正式认可的机构。',
    synonyms: ['accredited school'],
    relatedEntities: ['place_language_school'],
    properties: { domain: 'education' },
    weight: 0.6,
  });

  buildEntity({
    id: 'event_language_exam', name: 'Language Proficiency Exam', nameZh: '语言能力考试', type: 'event',
    description: 'Standardized test measuring language ability.',
    descriptionZh: '衡量语言能力的标准化测试。',
    synonyms: ['proficiency test'],
    relatedEntities: ['work_ielts', 'work_toefl'],
    properties: { domain: 'assessment' },
    weight: 0.85,
  });

  buildEntity({
    id: 'work_ielts', name: 'IELTS', nameZh: '雅思考试', type: 'work',
    description: 'International English Language Testing System.',
    descriptionZh: '国际英语语言测试系统。',
    synonyms: ['IELTS test'],
    relatedEntities: ['event_language_exam', 'course_ielts_prep'],
    properties: { domain: 'exam', difficulty: 'advanced' },
    weight: 0.95,
  });

  buildEntity({
    id: 'work_toefl', name: 'TOEFL', nameZh: '托福考试', type: 'work',
    description: 'Test of English as a Foreign Language.',
    descriptionZh: '英语作为外语的考试。',
    synonyms: ['TOEFL test'],
    relatedEntities: ['event_language_exam', 'course_toefl_prep'],
    properties: { domain: 'exam', difficulty: 'advanced' },
    weight: 0.95,
  });

  buildEntity({
    id: 'course_ielts_prep', name: 'IELTS Preparation Course', nameZh: '雅思备考课程', type: 'course',
    description: 'Comprehensive course preparing for IELTS.',
    descriptionZh: '全面准备雅思考试的课程。',
    synonyms: ['IELTS prep'],
    relatedEntities: ['work_ielts'],
    properties: { domain: 'exam_prep' },
    weight: 0.88,
  });

  buildEntity({
    id: 'course_toefl_prep', name: 'TOEFL Preparation Course', nameZh: '托福备考课程', type: 'course',
    description: 'Comprehensive course preparing for TOEFL.',
    descriptionZh: '全面准备托福考试的课程。',
    synonyms: ['TOEFL prep'],
    relatedEntities: ['work_toefl'],
    properties: { domain: 'exam_prep' },
    weight: 0.88,
  });

  buildEntity({
    id: 'genre_fantasy', name: 'Fantasy Literature', nameZh: '奇幻文学', type: 'genre',
    description: 'Literary genre involving magical and supernatural elements.',
    descriptionZh: '涉及魔法和超自然元素的文学体裁。',
    synonyms: ['fantasy fiction'],
    relatedEntities: ['genre_science_fiction'],
    properties: { domain: 'literature' },
    weight: 0.7,
  });

  buildEntity({
    id: 'genre_science_fiction', name: 'Science Fiction', nameZh: '科幻文学', type: 'genre',
    description: 'Genre exploring futuristic concepts and technology.',
    descriptionZh: '探索未来概念和技术的体裁。',
    synonyms: ['sci-fi'],
    relatedEntities: ['genre_fantasy'],
    properties: { domain: 'literature' },
    weight: 0.7,
  });

  buildEntity({
    id: 'language_english', name: 'English', nameZh: '英语', type: 'language',
    description: 'West Germanic language widely spoken globally.',
    descriptionZh: '全球广泛使用的西日耳曼语。',
    synonyms: ['English language'],
    relatedEntities: ['language_chinese', 'language_spanish'],
    properties: { domain: 'linguistics' },
    weight: 1.0,
  });

  buildEntity({
    id: 'language_chinese', name: 'Mandarin Chinese', nameZh: '普通话', type: 'language',
    description: 'Most spoken language in the world.',
    descriptionZh: '世界上使用人数最多的语言。',
    synonyms: ['Mandarin', 'Chinese'],
    relatedEntities: ['language_english'],
    properties: { domain: 'linguistics' },
    weight: 0.95,
  });

  buildEntity({
    id: 'language_spanish', name: 'Spanish', nameZh: '西班牙语', type: 'language',
    description: 'Romance language spoken widely in Americas and Europe.',
    descriptionZh: '在美洲和欧洲广泛使用的罗曼语。',
    synonyms: ['Castilian'],
    relatedEntities: ['language_english'],
    properties: { domain: 'linguistics' },
    weight: 0.8,
  });

  buildEntity({
    id: 'phrase_greeting', name: 'Greeting Phrase', nameZh: '问候语', type: 'phrase',
    description: 'Common phrase used to greet someone.',
    descriptionZh: '用于问候某人的常用短语。',
    synonyms: ['hello phrase'],
    relatedEntities: ['phrase_introduction'],
    properties: { domain: 'conversation' },
    weight: 0.7,
  });

  buildEntity({
    id: 'phrase_introduction', name: 'Self-Introduction Phrase', nameZh: '自我介绍短语', type: 'phrase',
    description: 'Phrase used to introduce oneself.',
    descriptionZh: '用于自我介绍的短语。',
    synonyms: ['introduction phrase'],
    relatedEntities: ['phrase_greeting'],
    properties: { domain: 'conversation' },
    weight: 0.7,
  });

  buildEntity({
    id: 'idiom_piece_of_cake', name: 'A Piece of Cake', nameZh: '小菜一碟', type: 'idiom',
    description: 'Idiom meaning something is very easy.',
    descriptionZh: '表示某事非常容易的习语。',
    synonyms: ['easy as pie'],
    relatedEntities: ['idiom_break_a_leg'],
    properties: { domain: 'idioms' },
    weight: 0.6,
  });

  buildEntity({
    id: 'idiom_break_a_leg', name: 'Break a Leg', nameZh: '大获成功', type: 'idiom',
    description: 'Idiom meaning good luck, especially before a performance.',
    descriptionZh: '表示祝好运的习语，尤其在表演前。',
    synonyms: ['good luck'],
    relatedEntities: ['idiom_piece_of_cake'],
    properties: { domain: 'idioms' },
    weight: 0.6,
  });

  buildEntity({
    id: 'rule_active_passive', name: 'Active-Passive Transformation Rule', nameZh: '主动被动转换规则', type: 'rule',
    description: 'Grammatical rule for transforming active voice to passive.',
    descriptionZh: '将主动语态转换为被动语态的语法规则。',
    synonyms: ['passive transformation'],
    relatedEntities: ['rule_subject_verb_agreement'],
    properties: { domain: 'grammar' },
    weight: 0.7,
  });

  buildEntity({
    id: 'rule_subject_verb_agreement', name: 'Subject-Verb Agreement', nameZh: '主谓一致规则', type: 'rule',
    description: 'Rule requiring subject and verb to agree in number.',
    descriptionZh: '要求主语和动词在数量上一致的规则。',
    synonyms: ['S-V agreement'],
    relatedEntities: ['rule_active_passive'],
    properties: { domain: 'grammar' },
    weight: 0.8,
  });

  buildEntity({
    id: 'pattern_thematic_progression', name: 'Thematic Progression Pattern', nameZh: '主位推进模式', type: 'pattern',
    description: 'Discourse pattern showing how themes develop across sentences.',
    descriptionZh: '展示主题在句子之间发展的语篇模式。',
    synonyms: ['theme progression'],
    relatedEntities: ['pattern_coherence'],
    properties: { domain: 'discourse' },
    weight: 0.6,
  });

  buildEntity({
    id: 'pattern_coherence', name: 'Coherence Pattern', nameZh: '连贯模式', type: 'pattern',
    description: 'Pattern ensuring logical flow in text.',
    descriptionZh: '确保文本逻辑流畅的模式。',
    synonyms: ['text coherence'],
    relatedEntities: ['pattern_thematic_progression'],
    properties: { domain: 'discourse' },
    weight: 0.65,
  });

  buildEntity({
    id: 'skill_active_listening', name: 'Active Listening', nameZh: '积极倾听', type: 'skill',
    description: 'Skill of fully concentrating on what is being said.',
    descriptionZh: '完全专注于正在说的内容的技能。',
    synonyms: ['attentive listening'],
    relatedEntities: ['skill_empathy'],
    properties: { domain: 'communication' },
    weight: 0.85,
  });

  buildEntity({
    id: 'skill_empathy', name: 'Empathy', nameZh: '同理心', type: 'skill',
    description: 'Ability to understand and share feelings of others.',
    descriptionZh: '理解并分享他人感受的能力。',
    synonyms: ['compassion'],
    relatedEntities: ['skill_active_listening'],
    properties: { domain: 'soft_skills' },
    weight: 0.8,
  });

  buildEntity({
    id: 'skill_critical_thinking', name: 'Critical Thinking', nameZh: '批判性思维', type: 'skill',
    description: 'Ability to analyze facts and form judgments.',
    descriptionZh: '分析事实并形成判断的能力。',
    synonyms: ['analytical thinking'],
    relatedEntities: ['skill_problem_solving'],
    properties: { domain: 'cognitive' },
    weight: 0.9,
  });

  buildEntity({
    id: 'skill_problem_solving', name: 'Problem Solving', nameZh: '问题解决', type: 'skill',
    description: 'Ability to find solutions to difficult issues.',
    descriptionZh: '寻找困难问题解决方案的能力。',
    synonyms: ['troubleshooting'],
    relatedEntities: ['skill_critical_thinking'],
    properties: { domain: 'cognitive' },
    weight: 0.88,
  });

  buildEntity({
    id: 'lesson_intro_to_grammar', name: 'Introduction to Grammar', nameZh: '语法入门', type: 'lesson',
    description: 'Foundational lesson introducing grammar concepts.',
    descriptionZh: '介绍语法概念的基础课程。',
    synonyms: ['grammar basics'],
    relatedEntities: ['lesson_advanced_grammar'],
    properties: { domain: 'education' },
    weight: 0.75,
  });

  buildEntity({
    id: 'lesson_advanced_grammar', name: 'Advanced Grammar', nameZh: '高级语法', type: 'lesson',
    description: 'Advanced lesson covering complex grammar topics.',
    descriptionZh: '涵盖复杂语法主题的高级课程。',
    synonyms: ['advanced grammar'],
    relatedEntities: ['lesson_intro_to_grammar'],
    properties: { domain: 'education' },
    weight: 0.78,
  });

  buildEntity({
    id: 'exercise_cloze', name: 'Cloze Exercise', nameZh: '完形填空练习', type: 'exercise',
    description: 'Exercise where words are removed from a passage.',
    descriptionZh: '从文章中删除单词的练习。',
    synonyms: ['fill in the blank'],
    relatedEntities: ['exercise_reading_comp'],
    properties: { domain: 'assessment' },
    weight: 0.7,
  });

  buildEntity({
    id: 'exercise_reading_comp', name: 'Reading Comprehension Exercise', nameZh: '阅读理解练习', type: 'exercise',
    description: 'Exercise testing reading understanding.',
    descriptionZh: '测试阅读理解的练习。',
    synonyms: ['reading test'],
    relatedEntities: ['exercise_cloze'],
    properties: { domain: 'assessment' },
    weight: 0.75,
  });

  buildEntity({
    id: 'concept_learning', name: 'Learning', nameZh: '学习', type: 'concept',
    description: 'Process of acquiring knowledge or skills.',
    descriptionZh: '获得知识或技能的过程。',
    synonyms: ['acquisition'],
    relatedEntities: ['concept_memory_retention'],
    properties: { domain: 'education' },
    weight: 0.95,
  });

  buildEntity({
    id: 'concept_memory_retention', name: 'Memory Retention', nameZh: '记忆保持', type: 'concept',
    description: 'Ability to retain learned information over time.',
    descriptionZh: '随时间保留已学习信息的能力。',
    synonyms: ['memory persistence'],
    relatedEntities: ['concept_learning'],
    properties: { domain: 'cognitive' },
    weight: 0.85,
  });

  buildEntity({
    id: 'concept_active_learning', name: 'Active Learning', nameZh: '主动学习', type: 'concept',
    description: 'Approach engaging students directly in learning process.',
    descriptionZh: '让学生直接参与学习过程的方法。',
    synonyms: ['engaged learning'],
    relatedEntities: ['concept_learning'],
    properties: { domain: 'education' },
    weight: 0.8,
  });

  buildEntity({
    id: 'concept_acquisition', name: 'Language Acquisition', nameZh: '语言习得', type: 'concept',
    description: 'Process by which humans acquire language.',
    descriptionZh: '人类习得语言的过程。',
    synonyms: ['L1/L2 acquisition'],
    relatedEntities: ['concept_learning'],
    properties: { domain: 'linguistics' },
    weight: 0.85,
  });

  buildEntity({
    id: 'skill_persistence', name: 'Persistence', nameZh: '坚持', type: 'skill',
    description: 'Quality of continuing despite difficulties.',
    descriptionZh: '尽管困难仍继续的品质。',
    synonyms: ['perseverance'],
    relatedEntities: ['skill_self_reflection'],
    properties: { domain: 'soft_skills' },
    weight: 0.75,
  });

  buildEntity({
    id: 'skill_self_reflection', name: 'Self-Reflection', nameZh: '自我反思', type: 'skill',
    description: 'Practice of examining one\'s own thoughts and actions.',
    descriptionZh: '审视自己思想和行为的实践。',
    synonyms: ['introspection'],
    relatedEntities: ['concept_metacognition'],
    properties: { domain: 'soft_skills' },
    weight: 0.78,
  });

  buildRelation('concept_growth_mindset', 'skill_persistence', 'related_to', 0.8, true);
  buildRelation('concept_growth_mindset', 'concept_learning', 'related_to', 0.75);
  buildRelation('concept_metacognition', 'skill_self_reflection', 'related_to', 0.85, true);
  buildRelation('theory_constructivism', 'concept_active_learning', 'is_a', 0.9, true);
  buildRelation('method_srs', 'concept_memory_retention', 'applied_to', 0.95, true);
  buildRelation('method_active_recall', 'concept_memory_retention', 'applied_to', 0.92, true);
  buildRelation('method_srs', 'method_active_recall', 'related_to', 0.88);
  buildRelation('method_immersion', 'concept_acquisition', 'applied_to', 0.85, true);
  buildRelation('place_language_school', 'organization_accredited_school', 'part_of', 0.7, true);
  buildRelation('event_language_exam', 'work_ielts', 'is_a', 0.95, true);
  buildRelation('event_language_exam', 'work_toefl', 'is_a', 0.95, true);
  buildRelation('course_ielts_prep', 'work_ielts', 'prerequisite_of', 0.9);
  buildRelation('course_toefl_prep', 'work_toefl', 'prerequisite_of', 0.9);
  buildRelation('genre_fantasy', 'genre_science_fiction', 'related_to', 0.7, true);
  buildRelation('language_english', 'language_chinese', 'contrasts', 0.6, true);
  buildRelation('language_english', 'language_spanish', 'contrasts', 0.6, true);
  buildRelation('phrase_greeting', 'phrase_introduction', 'related_to', 0.8, true);
  buildRelation('idiom_piece_of_cake', 'idiom_break_a_leg', 'related_to', 0.6);
  buildRelation('rule_active_passive', 'rule_subject_verb_agreement', 'related_to', 0.75);
  buildRelation('pattern_thematic_progression', 'pattern_coherence', 'part_of', 0.85, true);
  buildRelation('skill_active_listening', 'skill_empathy', 'related_to', 0.8, true);
  buildRelation('skill_critical_thinking', 'skill_problem_solving', 'related_to', 0.9, true);
  buildRelation('lesson_intro_to_grammar', 'lesson_advanced_grammar', 'prerequisite_of', 0.95);
  buildRelation('exercise_cloze', 'exercise_reading_comp', 'related_to', 0.7, true);
  buildRelation('concept_learning', 'concept_memory_retention', 'related_to', 0.85, true);
  buildRelation('concept_learning', 'concept_active_learning', 'related_to', 0.8);
  buildRelation('concept_active_learning', 'concept_acquisition', 'similar_to', 0.7);
  buildRelation('skill_persistence', 'skill_self_reflection', 'related_to', 0.7);
  buildRelation('concept_growth_mindset', 'concept_metacognition', 'related_to', 0.75);
  buildRelation('language_chinese', 'language_spanish', 'contrasts', 0.5);
  buildRelation('method_active_recall', 'method_srs', 'used_in', 0.85);
  buildRelation('concept_metacognition', 'concept_learning', 'applied_to', 0.78);
  buildRelation('skill_critical_thinking', 'method_active_recall', 'used_in', 0.7);
  buildRelation('genre_fantasy', 'language_english', 'used_in', 0.6);
  buildRelation('genre_science_fiction', 'language_english', 'used_in', 0.6);

  initialized = true;
}

export function extractEntitiesV2(text: string): KGEntity[] {
  initializeV2();
  const results: KGEntity[] = [];
  const lower = text.toLowerCase();

  for (const entity of entities.values()) {
    if (lower.includes(entity.name.toLowerCase()) || text.includes(entity.nameZh)) {
      results.push(entity);
    }
  }

  return results;
}

export function getRelatedConceptsV2(entityId: string, maxDepth: number = 2): KGEntity[] {
  initializeV2();
  const visited = new Set<string>();
  const queue: Array<{ id: string; depth: number }> = [{ id: entityId, depth: 0 }];
  const result: KGEntity[] = [];

  while (queue.length > 0) {
    const { id, depth } = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);

    if (id !== entityId) {
      const entity = entities.get(id);
      if (entity) result.push(entity);
    }

    if (depth >= maxDepth) continue;

    const neighbors = adjacencyList.get(id) || [];
    for (const { targetId } of neighbors) {
      if (!visited.has(targetId)) {
        queue.push({ id: targetId, depth: depth + 1 });
      }
    }
  }

  return result;
}

export function findShortestPathV2(sourceId: string, targetId: string): KGPath | null {
  initializeV2();
  if (!entities.has(sourceId) || !entities.has(targetId)) return null;
  if (sourceId === targetId) {
    return { sourceId, targetId, nodes: [sourceId], edges: [], length: 0, totalWeight: 0, semanticStrength: 1 };
  }

  const queue: Array<{ id: string; path: string[]; edges: KGRelation[] }> = [{
    id: sourceId,
    path: [sourceId],
    edges: [],
  }];
  const visited = new Set<string>([sourceId]);

  while (queue.length > 0) {
    const current = queue.shift()!;
    const neighbors = adjacencyList.get(current.id) || [];

    for (const { targetId: neighborId, relation } of neighbors) {
      if (visited.has(neighborId)) continue;
      visited.add(neighborId);

      const newPath = [...current.path, neighborId];
      const newEdges = [...current.edges, relation];

      if (neighborId === targetId) {
        const totalWeight = newEdges.reduce((sum, e) => sum + e.weight, 0) / newEdges.length;
        const sourceEntity = entities.get(sourceId);
        const targetEntity = entities.get(targetId);
        let semanticStrength = 0;
        if (sourceEntity?.embedding && targetEntity?.embedding) {
          semanticStrength = cosineSimilarity(
            { values: sourceEntity.embedding, dimension: sourceEntity.embedding.length },
            { values: targetEntity.embedding, dimension: targetEntity.embedding.length }
          );
        }
        return {
          sourceId,
          targetId,
          nodes: newPath,
          edges: newEdges,
          length: newPath.length - 1,
          totalWeight,
          semanticStrength,
        };
      }

      queue.push({ id: neighborId, path: newPath, edges: newEdges });
    }
  }

  return null;
}

export function findConceptChainsV2(startId: string, endId: string, maxLength: number = 5): KGPath[] {
  initializeV2();
  const allPaths: KGPath[] = [];
  const visited = new Set<string>();
  const queue: Array<{ id: string; path: string[]; edges: KGRelation[] }> = [{
    id: startId,
    path: [startId],
    edges: [],
  }];

  while (queue.length > 0 && allPaths.length < 10) {
    const current = queue.shift()!;
    if (current.path.length > maxLength) continue;

    const neighbors = adjacencyList.get(current.id) || [];
    for (const { targetId: neighborId, relation } of neighbors) {
      if (current.path.includes(neighborId) && neighborId !== endId) continue;
      const newPath = [...current.path, neighborId];
      const newEdges = [...current.edges, relation];

      if (neighborId === endId) {
        const totalWeight = newEdges.reduce((sum, e) => sum + e.weight, 0) / newEdges.length;
        allPaths.push({
          sourceId: startId,
          targetId: endId,
          nodes: newPath,
          edges: newEdges,
          length: newPath.length - 1,
          totalWeight,
          semanticStrength: 0,
        });
      } else if (newPath.length < maxLength) {
        queue.push({ id: neighborId, path: newPath, edges: newEdges });
      }
    }
  }

  return allPaths.sort((a, b) => b.totalWeight - a.totalWeight);
}

export function getEntityNeighborsV2(entityId: string): Array<{ neighbor: KGEntity; relation: KGRelation }> {
  initializeV2();
  const neighbors = adjacencyList.get(entityId) || [];
  return neighbors
    .map(({ targetId, relation }) => {
      const neighbor = entities.get(targetId);
      return neighbor ? { neighbor, relation } : null;
    })
    .filter((n): n is { neighbor: KGEntity; relation: KGRelation } => n !== null);
}

export function getEntityByIdV2(id: string): KGEntity | undefined {
  initializeV2();
  return entities.get(id);
}

export function getAllEntitiesV2(): KGEntity[] {
  initializeV2();
  return Array.from(entities.values());
}

export function getAllRelationsV2(): KGRelation[] {
  initializeV2();
  return Array.from(relations.values());
}

export function getEntitiesByTypeV2(type: EntityType): KGEntity[] {
  initializeV2();
  return Array.from(entities.values()).filter(e => e.type === type);
}

export function getEntitiesByNameV2(name: string): KGEntity[] {
  initializeV2();
  const lower = name.toLowerCase();
  return Array.from(entities.values()).filter(e =>
    e.name.toLowerCase().includes(lower) ||
    e.nameZh.includes(name) ||
    e.synonyms.some(s => s.toLowerCase().includes(lower))
  );
}

export function clusterEntitiesV2(maxClusters: number = 5): KGConceptCluster[] {
  initializeV2();
  const allEntities = Array.from(entities.values());

  const byType = new Map<EntityType, KGEntity[]>();
  for (const entity of allEntities) {
    if (!byType.has(entity.type)) byType.set(entity.type, []);
    byType.get(entity.type)!.push(entity);
  }

  const clusters: KGConceptCluster[] = [];
  let clusterId = 0;

  for (const [type, typeEntities] of byType) {
    if (typeEntities.length === 0) continue;

    const centroid = new Array(typeEntities[0].embedding?.length || 8).fill(0);
    for (const entity of typeEntities) {
      if (entity.embedding) {
        for (let i = 0; i < centroid.length; i++) {
          centroid[i] += entity.embedding[i] || 0;
        }
      }
    }
    for (let i = 0; i < centroid.length; i++) {
      centroid[i] /= typeEntities.length;
    }

    let totalSimilarity = 0;
    let pairCount = 0;
    for (let i = 0; i < typeEntities.length; i++) {
      for (let j = i + 1; j < typeEntities.length; j++) {
        if (typeEntities[i].embedding && typeEntities[j].embedding) {
          totalSimilarity += cosineSimilarity(
            { values: typeEntities[i].embedding!, dimension: centroid.length },
            { values: typeEntities[j].embedding!, dimension: centroid.length }
          );
          pairCount++;
        }
      }
    }
    const coherence = pairCount > 0 ? totalSimilarity / pairCount : 0.5;

    clusters.push({
      id: `cluster_${clusterId++}`,
      label: type,
      labelZh: getTypeLabelZh(type),
      entities: typeEntities.map(e => e.id),
      coherence,
      centroid,
    });
  }

  return clusters.sort((a, b) => b.entities.length - a.entities.length).slice(0, maxClusters);
}

function getTypeLabelZh(type: EntityType): string {
  const map: Record<EntityType, string> = {
    concept: '概念', topic: '主题', skill: '技能', person: '人物', place: '地点',
    event: '事件', term: '术语', rule: '规则', pattern: '模式', phrase: '短语',
    idiom: '习语', genre: '体裁', theory: '理论', method: '方法', work: '作品',
    organization: '组织', language: '语言', course: '课程', lesson: '课程',
    exercise: '练习',
  };
  return map[type];
}

export function inferRelationsV2(premiseIds: string[]): KGInference[] {
  initializeV2();
  const inferences: KGInference[] = [];

  for (const id of premiseIds) {
    const neighbors = getEntityNeighborsV2(id);
    for (const { neighbor, relation } of neighbors) {
      if (relation.type === 'is_a' || relation.type === 'part_of') {
        inferences.push({
          premise: [id, relation.targetId],
          conclusion: `${entities.get(id)?.name} is related to ${neighbor.name}`,
          confidence: relation.weight,
          rule: `Transitive inference via ${relation.type}`,
        });
      }
    }
  }

  return inferences.slice(0, 10);
}

export function computeConceptSimilarityV2(entityAId: string, entityBId: string): number {
  initializeV2();
  const a = entities.get(entityAId);
  const b = entities.get(entityBId);
  if (!a?.embedding || !b?.embedding) return 0;
  return cosineSimilarity(
    { values: a.embedding, dimension: a.embedding.length },
    { values: b.embedding, dimension: b.embedding.length }
  );
}

export function traverseGraphV2(startId: string, maxDepth: number = 3, relationFilter?: RelationType[]): Array<{ entity: KGEntity; depth: number; path: string[] }> {
  initializeV2();
  const results: Array<{ entity: KGEntity; depth: number; path: string[] }> = [];
  const visited = new Set<string>();
  const queue: Array<{ id: string; depth: number; path: string[] }> = [{ id: startId, depth: 0, path: [startId] }];

  while (queue.length > 0) {
    const { id, depth, path } = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);

    const entity = entities.get(id);
    if (entity) results.push({ entity, depth, path });

    if (depth >= maxDepth) continue;

    const neighbors = adjacencyList.get(id) || [];
    for (const { targetId, relation } of neighbors) {
      if (relationFilter && !relationFilter.includes(relation.type)) continue;
      if (!visited.has(targetId)) {
        queue.push({ id: targetId, depth: depth + 1, path: [...path, targetId] });
      }
    }
  }

  return results;
}

export function getStatsV2(): KGStats {
  initializeV2();
  const entityArr = Array.from(entities.values());
  const relationArr = Array.from(relations.values());

  const entityTypes = new Set(entityArr.map(e => e.type)).size;
  const relationTypes = new Set(relationArr.map(r => r.type)).size;
  const averageDegree = entityArr.length > 0 ? (relationArr.length * 2) / entityArr.length : 0;
  const maxPossibleEdges = entityArr.length * (entityArr.length - 1);
  const density = maxPossibleEdges > 0 ? relationArr.length / maxPossibleEdges : 0;

  return {
    entityCount: entityArr.length,
    relationCount: relationArr.length,
    entityTypes,
    relationTypes,
    averageDegree,
    density,
    clusters: clusterEntitiesV2().length,
  };
}

export function findInfluencersV2(minDegree: number = 3): KGEntity[] {
  initializeV2();
  const degrees = new Map<string, number>();
  for (const relation of relations.values()) {
    degrees.set(relation.sourceId, (degrees.get(relation.sourceId) || 0) + 1);
    if (relation.bidirectional) {
      degrees.set(relation.targetId, (degrees.get(relation.targetId) || 0) + 1);
    }
  }

  return Array.from(entities.values())
    .filter(e => (degrees.get(e.id) || 0) >= minDegree)
    .sort((a, b) => (degrees.get(b.id) || 0) - (degrees.get(a.id) || 0));
}

export function getLearningSequenceV2(targetId: string): KGEntity[] {
  initializeV2();
  const path = findShortestPathV2('concept_learning', targetId);
  if (!path) return [];
  return path.nodes
    .map(id => entities.get(id))
    .filter((e): e is KGEntity => e !== undefined);
}

export function clearGraphCacheV2(): void {
  entities.clear();
  relations.clear();
  adjacencyList.clear();
  entityEmbeddings.clear();
  initialized = false;
}

export const KNOWLEDGE_GRAPH_V2_VERSION = '2.0.0';