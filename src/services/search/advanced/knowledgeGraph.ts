export interface KnowledgeEntity {
  id: string;
  name: string;
  nameZh: string;
  type: 'concept' | 'topic' | 'skill' | 'person' | 'place' | 'event' | 'term';
  description: string;
  descriptionZh: string;
  synonyms: string[];
  relatedEntities: string[];
  properties: Record<string, string>;
  weight: number;
}

export interface KnowledgeRelation {
  id: string;
  sourceId: string;
  targetId: string;
  type: 'is_a' | 'part_of' | 'related_to' | 'depends_on' | 'contrasts' | 'used_in' | 'created_by';
  weight: number;
  bidirectional: boolean;
}

export interface GraphNode {
  entity: KnowledgeEntity;
  neighbors: GraphEdge[];
  depth: number;
}

export interface GraphEdge {
  targetId: string;
  relation: KnowledgeRelation;
  strength: number;
}

export interface TraversalResult {
  path: string[];
  pathNames: string[];
  totalWeight: number;
  relations: string[];
}

export interface ConceptChain {
  from: string;
  to: string;
  chain: string[];
  strength: number;
}

const entities: Map<string, KnowledgeEntity> = new Map();
const relations: Map<string, KnowledgeRelation> = new Map();
const adjacencyList: Map<string, GraphEdge[]> = new Map();

function initializeKnowledgeBase(): void {
  if (entities.size > 0) return;

  const conceptEntities: KnowledgeEntity[] = [
    {
      id: 'grammar', name: 'Grammar', nameZh: '语法', type: 'concept',
      description: 'The set of structural rules governing the composition of clauses, phrases, and words',
      descriptionZh: '支配子句、短语和单词组合的结构规则集',
      synonyms: ['grammar rules', 'syntax rules', '语法规则'],
      relatedEntities: ['vocabulary', 'reading', 'writing', 'speaking'],
      properties: { domain: 'language', difficulty: 'intermediate' },
      weight: 0.9,
    },
    {
      id: 'vocabulary', name: 'Vocabulary', nameZh: '词汇', type: 'concept',
      description: 'The body of words used in a particular language',
      descriptionZh: '一种语言中使用的词汇集合',
      synonyms: ['lexicon', 'word list', '词汇表'],
      relatedEntities: ['grammar', 'reading', 'listening', 'speaking'],
      properties: { domain: 'language', difficulty: 'beginner' },
      weight: 0.85,
    },
    {
      id: 'reading', name: 'Reading Comprehension', nameZh: '阅读理解', type: 'skill',
      description: 'The ability to read text, process it, and understand its meaning',
      descriptionZh: '阅读文本、处理信息并理解其含义的能力',
      synonyms: ['comprehension', 'text understanding', '文本理解'],
      relatedEntities: ['vocabulary', 'grammar', 'writing', 'critical_thinking'],
      properties: { domain: 'language', difficulty: 'intermediate' },
      weight: 0.88,
    },
    {
      id: 'writing', name: 'Writing Skills', nameZh: '写作技能', type: 'skill',
      description: 'The ability to communicate ideas in written form',
      descriptionZh: '以书面形式表达思想的能力',
      synonyms: ['composition', 'essay writing', '作文'],
      relatedEntities: ['grammar', 'vocabulary', 'reading', 'critical_thinking'],
      properties: { domain: 'language', difficulty: 'advanced' },
      weight: 0.87,
    },
    {
      id: 'listening', name: 'Listening Comprehension', nameZh: '听力理解', type: 'skill',
      description: 'The ability to understand spoken language',
      descriptionZh: '理解口语的能力',
      synonyms: ['aural comprehension', '听力'],
      relatedEntities: ['vocabulary', 'speaking', 'pronunciation'],
      properties: { domain: 'language', difficulty: 'intermediate' },
      weight: 0.86,
    },
    {
      id: 'speaking', name: 'Speaking Skills', nameZh: '口语技能', type: 'skill',
      description: 'The ability to communicate ideas verbally',
      descriptionZh: '口头表达思想的能力',
      synonyms: ['oral communication', '口语', 'conversation'],
      relatedEntities: ['listening', 'pronunciation', 'vocabulary'],
      properties: { domain: 'language', difficulty: 'advanced' },
      weight: 0.84,
    },
    {
      id: 'pronunciation', name: 'Pronunciation', nameZh: '发音', type: 'skill',
      description: 'The way in which a word is pronounced',
      descriptionZh: '单词的发音方式',
      synonyms: ['articulation', 'phonetics', '语音'],
      relatedEntities: ['speaking', 'listening', 'vocabulary'],
      properties: { domain: 'language', difficulty: 'beginner' },
      weight: 0.75,
    },
    {
      id: 'critical_thinking', name: 'Critical Thinking', nameZh: '批判性思维', type: 'skill',
      description: 'The objective analysis and evaluation of an issue',
      descriptionZh: '对问题的客观分析和评估',
      synonyms: ['analysis', 'evaluation', '逻辑思维'],
      relatedEntities: ['reading', 'writing', 'problem_solving'],
      properties: { domain: 'cognitive', difficulty: 'advanced' },
      weight: 0.82,
    },
    {
      id: 'problem_solving', name: 'Problem Solving', nameZh: '问题解决', type: 'skill',
      description: 'The process of finding solutions to difficult problems',
      descriptionZh: '寻找困难问题解决方案的过程',
      synonyms: ['reasoning', 'analysis', '解决问题'],
      relatedEntities: ['critical_thinking', 'mathematics', 'logic'],
      properties: { domain: 'cognitive', difficulty: 'advanced' },
      weight: 0.8,
    },
    {
      id: 'tenses', name: 'Tenses', nameZh: '时态', type: 'concept',
      description: 'Grammatical categories expressing time reference',
      descriptionZh: '表达时间参照的语法类别',
      synonyms: ['verb tenses', '时间'],
      relatedEntities: ['grammar', 'past_tense', 'present_tense', 'future_tense'],
      properties: { domain: 'grammar', difficulty: 'intermediate' },
      weight: 0.78,
    },
    {
      id: 'past_tense', name: 'Past Tense', nameZh: '过去时', type: 'concept',
      description: 'Tense used to indicate events completed before the present',
      descriptionZh: '表示在现在之前已完成的事件的时态',
      synonyms: ['simple past', '过去式'],
      relatedEntities: ['tenses', 'grammar', 'irregular_verbs'],
      properties: { domain: 'grammar', difficulty: 'beginner' },
      weight: 0.72,
    },
    {
      id: 'present_tense', name: 'Present Tense', nameZh: '现在时', type: 'concept',
      description: 'Tense used to indicate events happening now or habitual actions',
      descriptionZh: '表示现在发生的事件或习惯性动作的时态',
      synonyms: ['simple present', '现在式'],
      relatedEntities: ['tenses', 'grammar', 'present_continuous'],
      properties: { domain: 'grammar', difficulty: 'beginner' },
      weight: 0.72,
    },
    {
      id: 'future_tense', name: 'Future Tense', nameZh: '将来时', type: 'concept',
      description: 'Tense used to indicate events that will happen',
      descriptionZh: '表示将要发生的事件的时态',
      synonyms: ['simple future', '将来式'],
      relatedEntities: ['tenses', 'grammar', 'will_vs_going_to'],
      properties: { domain: 'grammar', difficulty: 'beginner' },
      weight: 0.72,
    },
    {
      id: 'conditionals', name: 'Conditionals', nameZh: '条件句', type: 'concept',
      description: 'Sentences that express a condition and its result',
      descriptionZh: '表达条件和结果的句子',
      synonyms: ['if clauses', '条件从句'],
      relatedEntities: ['grammar', 'tenses', 'modal_verbs'],
      properties: { domain: 'grammar', difficulty: 'advanced' },
      weight: 0.76,
    },
    {
      id: 'modal_verbs', name: 'Modal Verbs', nameZh: '情态动词', type: 'concept',
      description: 'Auxiliary verbs expressing necessity, possibility, or ability',
      descriptionZh: '表示必要性、可能性或能力的助动词',
      synonyms: ['modals', '情态动词'],
      relatedEntities: ['grammar', 'conditionals', 'future_tense'],
      properties: { domain: 'grammar', difficulty: 'intermediate' },
      weight: 0.74,
    },
    {
      id: 'ielts', name: 'IELTS', nameZh: '雅思', type: 'term',
      description: 'International English Language Testing System',
      descriptionZh: '国际英语语言测试系统',
      synonyms: ['International English Language Testing System', '雅思考试'],
      relatedEntities: ['reading', 'listening', 'writing', 'speaking', 'exam_preparation'],
      properties: { domain: 'examination', level: 'advanced' },
      weight: 0.83,
    },
    {
      id: 'toefl', name: 'TOEFL', nameZh: '托福', type: 'term',
      description: 'Test of English as a Foreign Language',
      descriptionZh: '英语作为外语的考试',
      synonyms: ['Test of English as a Foreign Language', '托福考试'],
      relatedEntities: ['reading', 'listening', 'writing', 'speaking', 'exam_preparation'],
      properties: { domain: 'examination', level: 'advanced' },
      weight: 0.83,
    },
    {
      id: 'exam_preparation', name: 'Exam Preparation', nameZh: '考试准备', type: 'skill',
      description: 'The process of studying and preparing for an examination',
      descriptionZh: '为考试学习和准备的过程',
      synonyms: ['test prep', '备考'],
      relatedEntities: ['ielts', 'toefl', 'gre', 'sat', 'reading', 'writing'],
      properties: { domain: 'education', difficulty: 'advanced' },
      weight: 0.81,
    },
    {
      id: 'gre', name: 'GRE', nameZh: 'GRE', type: 'term',
      description: 'Graduate Record Examinations',
      descriptionZh: '研究生入学考试',
      synonyms: ['Graduate Record Examinations', 'GRE考试'],
      relatedEntities: ['vocabulary', 'reading', 'exam_preparation'],
      properties: { domain: 'examination', level: 'advanced' },
      weight: 0.8,
    },
    {
      id: 'sat', name: 'SAT', nameZh: 'SAT', type: 'term',
      description: 'Scholastic Assessment Test',
      descriptionZh: '学术能力评估测试',
      synonyms: ['Scholastic Assessment Test', 'SAT考试'],
      relatedEntities: ['reading', 'writing', 'vocabulary', 'exam_preparation'],
      properties: { domain: 'examination', level: 'senior' },
      weight: 0.8,
    },
    {
      id: 'academic_writing', name: 'Academic Writing', nameZh: '学术写作', type: 'skill',
      description: 'Formal writing used in scholarly publications and education',
      descriptionZh: '用于学术出版和教育的正式写作',
      synonyms: ['scholarly writing', '学术论文'],
      relatedEntities: ['writing', 'research', 'critical_thinking'],
      properties: { domain: 'language', difficulty: 'advanced' },
      weight: 0.79,
    },
    {
      id: 'research', name: 'Research Skills', nameZh: '研究技能', type: 'skill',
      description: 'The ability to conduct systematic investigation',
      descriptionZh: '进行系统调查的能力',
      synonyms: ['investigation', 'study', '研究'],
      relatedEntities: ['academic_writing', 'critical_thinking', 'data_analysis'],
      properties: { domain: 'cognitive', difficulty: 'advanced' },
      weight: 0.78,
    },
    {
      id: 'data_analysis', name: 'Data Analysis', nameZh: '数据分析', type: 'skill',
      description: 'The process of inspecting and modeling data',
      descriptionZh: '检查和建模数据的过程',
      synonyms: ['analytics', '统计分析'],
      relatedEntities: ['research', 'mathematics', 'critical_thinking'],
      properties: { domain: 'cognitive', difficulty: 'advanced' },
      weight: 0.77,
    },
    {
      id: 'mathematics', name: 'Mathematics', nameZh: '数学', type: 'concept',
      description: 'The study of numbers, quantity, and space',
      descriptionZh: '对数字、数量和空间的研究',
      synonyms: ['math', '数学'],
      relatedEntities: ['problem_solving', 'logic', 'data_analysis'],
      properties: { domain: 'academic', difficulty: 'intermediate' },
      weight: 0.85,
    },
    {
      id: 'logic', name: 'Logic', nameZh: '逻辑学', type: 'concept',
      description: 'The study of valid reasoning',
      descriptionZh: '对有效推理的研究',
      synonyms: ['reasoning', '逻辑'],
      relatedEntities: ['critical_thinking', 'mathematics', 'philosophy'],
      properties: { domain: 'academic', difficulty: 'advanced' },
      weight: 0.76,
    },
    {
      id: 'philosophy', name: 'Philosophy', nameZh: '哲学', type: 'concept',
      description: 'The study of fundamental questions about existence, knowledge, and ethics',
      descriptionZh: '对关于存在、知识和伦理的基本问题的研究',
      synonyms: ['哲学'],
      relatedEntities: ['logic', 'critical_thinking', 'ethics'],
      properties: { domain: 'academic', difficulty: 'advanced' },
      weight: 0.75,
    },
    {
      id: 'ethics', name: 'Ethics', nameZh: '伦理学', type: 'concept',
      description: 'The branch of philosophy dealing with right and wrong',
      descriptionZh: '处理对错的哲学分支',
      synonyms: ['morality', '伦理'],
      relatedEntities: ['philosophy', 'critical_thinking'],
      properties: { domain: 'academic', difficulty: 'advanced' },
      weight: 0.73,
    },
    {
      id: 'irregular_verbs', name: 'Irregular Verbs', nameZh: '不规则动词', type: 'concept',
      description: 'Verbs that do not follow standard conjugation patterns',
      descriptionZh: '不遵循标准变位模式的动词',
      synonyms: ['不规则动词'],
      relatedEntities: ['grammar', 'past_tense', 'vocabulary'],
      properties: { domain: 'grammar', difficulty: 'beginner' },
      weight: 0.68,
    },
    {
      id: 'present_continuous', name: 'Present Continuous', nameZh: '现在进行时', type: 'concept',
      description: 'Tense used for actions happening now or temporary situations',
      descriptionZh: '用于现在正在发生的动作或临时情况的时态',
      synonyms: ['present progressive', '现在进行时'],
      relatedEntities: ['grammar', 'present_tense', 'tenses'],
      properties: { domain: 'grammar', difficulty: 'beginner' },
      weight: 0.7,
    },
    {
      id: 'will_vs_going_to', name: 'Will vs Going To', nameZh: 'will与going to的区别', type: 'concept',
      description: 'The difference between future expressions in English',
      descriptionZh: '英语中将来时表达的区别',
      synonyms: ['future forms', '将来时形式'],
      relatedEntities: ['grammar', 'future_tense', 'modal_verbs'],
      properties: { domain: 'grammar', difficulty: 'intermediate' },
      weight: 0.69,
    },
  ];

  const knowledgeRelations: KnowledgeRelation[] = [
    { id: 'r1', sourceId: 'grammar', targetId: 'vocabulary', type: 'related_to', weight: 0.9, bidirectional: true },
    { id: 'r2', sourceId: 'grammar', targetId: 'writing', type: 'depends_on', weight: 0.85, bidirectional: false },
    { id: 'r3', sourceId: 'grammar', targetId: 'reading', type: 'related_to', weight: 0.8, bidirectional: true },
    { id: 'r4', sourceId: 'vocabulary', targetId: 'reading', type: 'depends_on', weight: 0.9, bidirectional: false },
    { id: 'r5', sourceId: 'vocabulary', targetId: 'listening', type: 'depends_on', weight: 0.85, bidirectional: false },
    { id: 'r6', sourceId: 'vocabulary', targetId: 'speaking', type: 'depends_on', weight: 0.85, bidirectional: false },
    { id: 'r7', sourceId: 'reading', targetId: 'writing', type: 'related_to', weight: 0.8, bidirectional: true },
    { id: 'r8', sourceId: 'listening', targetId: 'speaking', type: 'related_to', weight: 0.85, bidirectional: true },
    { id: 'r9', sourceId: 'listening', targetId: 'pronunciation', type: 'used_in', weight: 0.7, bidirectional: false },
    { id: 'r10', sourceId: 'speaking', targetId: 'pronunciation', type: 'depends_on', weight: 0.8, bidirectional: false },
    { id: 'r11', sourceId: 'reading', targetId: 'critical_thinking', type: 'used_in', weight: 0.75, bidirectional: true },
    { id: 'r12', sourceId: 'writing', targetId: 'critical_thinking', type: 'depends_on', weight: 0.8, bidirectional: false },
    { id: 'r13', sourceId: 'critical_thinking', targetId: 'problem_solving', type: 'related_to', weight: 0.85, bidirectional: true },
    { id: 'r14', sourceId: 'tenses', targetId: 'grammar', type: 'part_of', weight: 0.95, bidirectional: false },
    { id: 'r15', sourceId: 'past_tense', targetId: 'tenses', type: 'part_of', weight: 0.9, bidirectional: false },
    { id: 'r16', sourceId: 'present_tense', targetId: 'tenses', type: 'part_of', weight: 0.9, bidirectional: false },
    { id: 'r17', sourceId: 'future_tense', targetId: 'tenses', type: 'part_of', weight: 0.9, bidirectional: false },
    { id: 'r18', sourceId: 'conditionals', targetId: 'grammar', type: 'part_of', weight: 0.85, bidirectional: false },
    { id: 'r19', sourceId: 'modal_verbs', targetId: 'grammar', type: 'part_of', weight: 0.85, bidirectional: false },
    { id: 'r20', sourceId: 'conditionals', targetId: 'tenses', type: 'depends_on', weight: 0.7, bidirectional: false },
    { id: 'r21', sourceId: 'modal_verbs', targetId: 'future_tense', type: 'related_to', weight: 0.6, bidirectional: true },
    { id: 'r22', sourceId: 'ielts', targetId: 'reading', type: 'used_in', weight: 0.9, bidirectional: false },
    { id: 'r23', sourceId: 'ielts', targetId: 'listening', type: 'used_in', weight: 0.9, bidirectional: false },
    { id: 'r24', sourceId: 'ielts', targetId: 'writing', type: 'used_in', weight: 0.9, bidirectional: false },
    { id: 'r25', sourceId: 'ielts', targetId: 'speaking', type: 'used_in', weight: 0.9, bidirectional: false },
    { id: 'r26', sourceId: 'toefl', targetId: 'reading', type: 'used_in', weight: 0.9, bidirectional: false },
    { id: 'r27', sourceId: 'toefl', targetId: 'listening', type: 'used_in', weight: 0.9, bidirectional: false },
    { id: 'r28', sourceId: 'gre', targetId: 'vocabulary', type: 'used_in', weight: 0.9, bidirectional: false },
    { id: 'r29', sourceId: 'gre', targetId: 'reading', type: 'used_in', weight: 0.9, bidirectional: false },
    { id: 'r30', sourceId: 'sat', targetId: 'reading', type: 'used_in', weight: 0.85, bidirectional: false },
    { id: 'r31', sourceId: 'sat', targetId: 'writing', type: 'used_in', weight: 0.85, bidirectional: false },
    { id: 'r32', sourceId: 'exam_preparation', targetId: 'ielts', type: 'part_of', weight: 0.8, bidirectional: false },
    { id: 'r33', sourceId: 'exam_preparation', targetId: 'toefl', type: 'part_of', weight: 0.8, bidirectional: false },
    { id: 'r34', sourceId: 'exam_preparation', targetId: 'gre', type: 'part_of', weight: 0.8, bidirectional: false },
    { id: 'r35', sourceId: 'exam_preparation', targetId: 'sat', type: 'part_of', weight: 0.8, bidirectional: false },
    { id: 'r36', sourceId: 'academic_writing', targetId: 'writing', type: 'is_a', weight: 0.9, bidirectional: false },
    { id: 'r37', sourceId: 'academic_writing', targetId: 'research', type: 'depends_on', weight: 0.8, bidirectional: false },
    { id: 'r38', sourceId: 'academic_writing', targetId: 'critical_thinking', type: 'depends_on', weight: 0.85, bidirectional: false },
    { id: 'r39', sourceId: 'research', targetId: 'data_analysis', type: 'used_in', weight: 0.75, bidirectional: false },
    { id: 'r40', sourceId: 'research', targetId: 'critical_thinking', type: 'depends_on', weight: 0.85, bidirectional: false },
    { id: 'r41', sourceId: 'data_analysis', targetId: 'mathematics', type: 'depends_on', weight: 0.7, bidirectional: false },
    { id: 'r42', sourceId: 'data_analysis', targetId: 'critical_thinking', type: 'related_to', weight: 0.75, bidirectional: true },
    { id: 'r43', sourceId: 'mathematics', targetId: 'problem_solving', type: 'used_in', weight: 0.8, bidirectional: false },
    { id: 'r44', sourceId: 'mathematics', targetId: 'logic', type: 'related_to', weight: 0.85, bidirectional: true },
    { id: 'r45', sourceId: 'logic', targetId: 'critical_thinking', type: 'related_to', weight: 0.9, bidirectional: true },
    { id: 'r46', sourceId: 'logic', targetId: 'philosophy', type: 'part_of', weight: 0.8, bidirectional: false },
    { id: 'r47', sourceId: 'philosophy', targetId: 'ethics', type: 'part_of', weight: 0.85, bidirectional: false },
    { id: 'r48', sourceId: 'philosophy', targetId: 'critical_thinking', type: 'related_to', weight: 0.8, bidirectional: true },
    { id: 'r49', sourceId: 'ethics', targetId: 'critical_thinking', type: 'used_in', weight: 0.7, bidirectional: false },
    { id: 'r50', sourceId: 'irregular_verbs', targetId: 'grammar', type: 'part_of', weight: 0.9, bidirectional: false },
    { id: 'r51', sourceId: 'irregular_verbs', targetId: 'past_tense', type: 'related_to', weight: 0.8, bidirectional: true },
    { id: 'r52', sourceId: 'present_continuous', targetId: 'grammar', type: 'part_of', weight: 0.85, bidirectional: false },
    { id: 'r53', sourceId: 'present_continuous', targetId: 'present_tense', type: 'is_a', weight: 0.9, bidirectional: false },
    { id: 'r54', sourceId: 'will_vs_going_to', targetId: 'future_tense', type: 'related_to', weight: 0.85, bidirectional: true },
    { id: 'r55', sourceId: 'will_vs_going_to', targetId: 'modal_verbs', type: 'related_to', weight: 0.7, bidirectional: true },
  ];

  for (const entity of conceptEntities) {
    entities.set(entity.id, entity);
  }

  for (const relation of knowledgeRelations) {
    relations.set(relation.id, relation);

    if (!adjacencyList.has(relation.sourceId)) {
      adjacencyList.set(relation.sourceId, []);
    }
    adjacencyList.get(relation.sourceId)!.push({
      targetId: relation.targetId,
      relation,
      strength: relation.weight,
    });

    if (relation.bidirectional) {
      if (!adjacencyList.has(relation.targetId)) {
        adjacencyList.set(relation.targetId, []);
      }
      adjacencyList.get(relation.targetId)!.push({
        targetId: relation.sourceId,
        relation,
        strength: relation.weight,
      });
    }
  }
}

export function extractEntities(query: string): KnowledgeEntity[] {
  initializeKnowledgeBase();
  const lowerQuery = query.toLowerCase();
  const matched: KnowledgeEntity[] = [];

  for (const entity of entities.values()) {
    if (
      lowerQuery.includes(entity.name.toLowerCase()) ||
      lowerQuery.includes(entity.nameZh) ||
      entity.synonyms.some(s => lowerQuery.includes(s.toLowerCase()))
    ) {
      matched.push(entity);
    }
  }

  matched.sort((a, b) => b.weight - a.weight);
  return matched;
}

export function getRelatedConcepts(entityId: string, maxDepth: number = 2): KnowledgeEntity[] {
  initializeKnowledgeBase();
  const visited = new Set<string>();
  const related: KnowledgeEntity[] = [];

  function traverse(currentId: string, depth: number): void {
    if (depth > maxDepth || visited.has(currentId)) return;
    visited.add(currentId);

    const edges = adjacencyList.get(currentId) || [];
    for (const edge of edges) {
      const targetEntity = entities.get(edge.targetId);
      if (targetEntity && !visited.has(edge.targetId)) {
        related.push({ ...targetEntity, weight: targetEntity.weight * edge.strength });
        traverse(edge.targetId, depth + 1);
      }
    }
  }

  traverse(entityId, 0);
  related.sort((a, b) => b.weight - a.weight);
  return related;
}

export function findShortestPath(
  sourceId: string,
  targetId: string,
  maxDepth: number = 6
): TraversalResult | null {
  initializeKnowledgeBase();

  const visited = new Map<string, { parent: string; relation: string }>();
  const queue: string[] = [sourceId];
  visited.set(sourceId, { parent: '', relation: '' });

  while (queue.length > 0) {
    const current = queue.shift()!;
    const depth = getDepth(current, visited);

    if (depth > maxDepth) continue;

    if (current === targetId) {
      return reconstructPath(sourceId, targetId, visited);
    }

    const edges = adjacencyList.get(current) || [];
    for (const edge of edges) {
      if (!visited.has(edge.targetId)) {
        visited.set(edge.targetId, {
          parent: current,
          relation: edge.relation.type,
        });
        queue.push(edge.targetId);
      }
    }
  }

  return null;
}

function getDepth(nodeId: string, visited: Map<string, { parent: string; relation: string }>): number {
  let depth = 0;
  let current = nodeId;
  while (visited.has(current)) {
    const info = visited.get(current)!;
    if (!info.parent) break;
    current = info.parent;
    depth++;
  }
  return depth;
}

function reconstructPath(
  sourceId: string,
  targetId: string,
  visited: Map<string, { parent: string; relation: string }>
): TraversalResult {
  const path: string[] = [];
  const relations: string[] = [];
  let current = targetId;

  while (current !== sourceId) {
    const info = visited.get(current)!;
    path.unshift(current);
    relations.unshift(info.relation);
    current = info.parent;
  }
  path.unshift(sourceId);

  const pathNames = path.map(id => {
    const entity = entities.get(id);
    return entity ? entity.name : id;
  });

  const pathEntities = path.map(id => entities.get(id)).filter(Boolean) as KnowledgeEntity[];
  const totalWeight = pathEntities.reduce((sum, e) => sum + e.weight, 0) / pathEntities.length;

  return { path, pathNames, totalWeight, relations };
}

export function findConceptChains(
  fromId: string,
  toId: string,
  maxChains: number = 3
): ConceptChain[] {
  initializeKnowledgeBase();
  const chains: ConceptChain[] = [];

  function dfs(
    currentId: string,
    targetId: string,
    visited: Set<string>,
    currentPath: string[],
    currentStrength: number
  ): void {
    if (chains.length >= maxChains) return;
    if (currentId === targetId) {
      chains.push({
        from: fromId,
        to: toId,
        chain: [...currentPath],
        strength: currentStrength / currentPath.length,
      });
      return;
    }

    if (visited.has(currentId)) return;
    visited.add(currentId);

    const edges = adjacencyList.get(currentId) || [];
    for (const edge of edges) {
      if (!visited.has(edge.targetId)) {
        currentPath.push(edge.targetId);
        dfs(edge.targetId, targetId, visited, currentPath, currentStrength + edge.strength);
        currentPath.pop();
      }
    }

    visited.delete(currentId);
  }

  const visited = new Set<string>();
  dfs(fromId, toId, visited, [fromId], 0);

  chains.sort((a, b) => b.strength - a.strength);
  return chains;
}

export function traverseGraph(
  startId: string,
  maxDepth: number = 3
): GraphNode[] {
  initializeKnowledgeBase();
  const visited = new Set<string>();
  const nodes: GraphNode[] = [];

  function traverse(nodeId: string, depth: number): void {
    if (depth > maxDepth || visited.has(nodeId)) return;
    visited.add(nodeId);

    const entity = entities.get(nodeId);
    if (!entity) return;

    const edges = adjacencyList.get(nodeId) || [];
    nodes.push({
      entity,
      neighbors: edges.filter(e => !visited.has(e.targetId)),
      depth,
    });

    for (const edge of edges) {
      traverse(edge.targetId, depth + 1);
    }
  }

  traverse(startId, 0);
  return nodes;
}

export function computeConceptSimilarity(entityId1: string, entityId2: string): number {
  const related1 = getRelatedConcepts(entityId1, 2);
  const related2 = getRelatedConcepts(entityId2, 2);

  const set1 = new Set(related1.map(e => e.id));
  set1.add(entityId1);
  const set2 = new Set(related2.map(e => e.id));
  set2.add(entityId2);

  const intersection = new Set([...set1].filter(id => set2.has(id)));
  const union = new Set([...set1, ...set2]);

  return union.size > 0 ? intersection.size / union.size : 0;
}

export function getEntityById(id: string): KnowledgeEntity | undefined {
  initializeKnowledgeBase();
  return entities.get(id);
}

export function getAllEntities(): KnowledgeEntity[] {
  initializeKnowledgeBase();
  return Array.from(entities.values());
}

export function getAllRelations(): KnowledgeRelation[] {
  initializeKnowledgeBase();
  return Array.from(relations.values());
}

export function getEntitiesByType(type: KnowledgeEntity['type']): KnowledgeEntity[] {
  initializeKnowledgeBase();
  return Array.from(entities.values()).filter(e => e.type === type);
}

export function getStronglyRelatedEntities(entityId: string, threshold: number = 0.7): KnowledgeEntity[] {
  initializeKnowledgeBase();
  const edges = adjacencyList.get(entityId) || [];
  return edges
    .filter(e => e.strength >= threshold)
    .map(e => entities.get(e.targetId))
    .filter(Boolean) as KnowledgeEntity[];
}
