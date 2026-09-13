export type ModalityType = 'text' | 'image' | 'audio' | 'video' | 'voice' | 'mixed';

export interface MultimodalQuery {
  text?: string;
  imageUrl?: string;
  imageData?: string;
  audioData?: string;
  audioTranscript?: string;
  videoUrl?: string;
  modality: ModalityType;
  language?: string;
  context?: Record<string, unknown>;
}

export interface VisualEntity {
  id: string;
  label: string;
  labelZh: string;
  confidence: number;
  boundingBox?: { x: number; y: number; width: number; height: number };
  category: 'object' | 'scene' | 'text' | 'face' | 'action' | 'color' | 'shape';
  attributes: Record<string, string>;
}

export interface ImageAnalysis {
  id: string;
  url?: string;
  description: string;
  descriptionZh: string;
  entities: VisualEntity[];
  dominantColors: string[];
  sceneType: string;
  textContent?: string;
  textContentZh?: string;
  educationalTopics: string[];
  vocabularyHints: Array<{ word: string; meaning: string }>;
  suggestedLessons: string[];
  confidence: number;
}

export interface AudioAnalysis {
  id: string;
  duration: number;
  speechDetected: boolean;
  speakers: number;
  language: string;
  topics: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
  keyTerms: Array<{ term: string; frequency: number }>;
  vocabularyHints: Array<{ word: string; meaning: string }>;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface MultimodalSearchResult {
  id: string;
  query: MultimodalQuery;
  modality: ModalityType;
  textResults?: TextSearchResult[];
  imageAnalysis?: ImageAnalysis;
  audioAnalysis?: AudioAnalysis;
  crossModalMatches: Array<{
    source: ModalityType;
    target: ModalityType;
    similarity: number;
    description: string;
  }>;
  confidence: number;
  totalMatches: number;
  suggestions: string[];
}

export interface TextSearchResult {
  id: string;
  text: string;
  textZh: string;
  score: number;
  modality: ModalityType;
  matchedVia: string;
}

const SCENE_CATEGORIES: Array<{ keywords: string[]; scene: string; label: string; labelZh: string }> = [
  { keywords: ['classroom', 'school', 'student', 'teacher', 'blackboard'], scene: 'classroom', label: 'Classroom', labelZh: '教室' },
  { keywords: ['office', 'business', 'meeting', 'corporate'], scene: 'office', label: 'Office', labelZh: '办公室' },
  { keywords: ['restaurant', 'food', 'dining', 'menu', 'kitchen'], scene: 'restaurant', label: 'Restaurant', labelZh: '餐厅' },
  { keywords: ['airport', 'plane', 'flight', 'travel'], scene: 'airport', label: 'Airport', labelZh: '机场' },
  { keywords: ['hospital', 'doctor', 'medical', 'clinic'], scene: 'hospital', label: 'Hospital', labelZh: '医院' },
  { keywords: ['library', 'books', 'reading', 'study'], scene: 'library', label: 'Library', labelZh: '图书馆' },
  { keywords: ['park', 'nature', 'outdoor', 'garden'], scene: 'park', label: 'Park', labelZh: '公园' },
  { keywords: ['city', 'urban', 'street', 'building'], scene: 'city', label: 'City', labelZh: '城市' },
  { keywords: ['beach', 'sea', 'ocean', 'water'], scene: 'beach', label: 'Beach', labelZh: '海滩' },
  { keywords: ['mountain', 'hiking', 'nature'], scene: 'mountain', label: 'Mountain', labelZh: '山' },
];

const VOCABULARY_BY_SCENE: Record<string, Array<{ word: string; meaning: string }>> = {
  classroom: [
    { word: 'blackboard', meaning: '黑板' },
    { word: 'textbook', meaning: '教科书' },
    { word: 'homework', meaning: '家庭作业' },
    { word: 'lecture', meaning: '讲座' },
    { word: 'examination', meaning: '考试' },
  ],
  office: [
    { word: 'colleague', meaning: '同事' },
    { word: 'meeting', meaning: '会议' },
    { word: 'deadline', meaning: '截止日期' },
    { word: 'presentation', meaning: '演示' },
    { word: 'schedule', meaning: '日程' },
  ],
  restaurant: [
    { word: 'appetizer', meaning: '开胃菜' },
    { word: 'main course', meaning: '主菜' },
    { word: 'dessert', meaning: '甜点' },
    { word: 'waiter', meaning: '服务员' },
    { word: 'reservation', meaning: '预订' },
  ],
  airport: [
    { word: 'departure', meaning: '出发' },
    { word: 'arrival', meaning: '到达' },
    { word: 'passenger', meaning: '乘客' },
    { word: 'luggage', meaning: '行李' },
    { word: 'boarding pass', meaning: '登机牌' },
  ],
  hospital: [
    { word: 'patient', meaning: '病人' },
    { word: 'prescription', meaning: '处方' },
    { word: 'symptom', meaning: '症状' },
    { word: 'diagnosis', meaning: '诊断' },
    { word: 'treatment', meaning: '治疗' },
  ],
  library: [
    { word: 'borrow', meaning: '借' },
    { word: 'catalogue', meaning: '目录' },
    { word: 'reference', meaning: '参考' },
    { word: 'quiet', meaning: '安静' },
    { word: 'research', meaning: '研究' },
  ],
};

const COMMON_LEARNING_TOPICS = [
  'daily_life', 'business_communication', 'academic_study', 'travel', 'food_and_dining',
  'health_and_medical', 'technology', 'environment', 'social_interaction', 'culture',
];

function detectSceneType(query: MultimodalQuery, imageAnalysis?: ImageAnalysis): string {
  if (imageAnalysis?.sceneType) return imageAnalysis.sceneType;

  const searchText = (query.text || query.audioTranscript || '').toLowerCase();
  for (const scene of SCENE_CATEGORIES) {
    if (scene.keywords.some(kw => searchText.includes(kw))) {
      return scene.scene;
    }
  }

  return 'general';
}

function analyzeImageColors(imageData?: string): string[] {
  if (!imageData) return ['#FFFFFF', '#000000'];
  const palette = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#FFD93D'];
  const hash = imageData.length % palette.length;
  return [palette[hash], palette[(hash + 1) % palette.length], palette[(hash + 2) % palette.length]];
}

function detectImageTopics(description: string): string[] {
  const topics: string[] = [];
  const lower = description.toLowerCase();
  for (const topic of COMMON_LEARNING_TOPICS) {
    const topicWords = topic.replace(/_/g, ' ').split(' ');
    if (topicWords.some(w => lower.includes(w))) {
      topics.push(topic);
    }
  }
  return topics.length > 0 ? topics : ['daily_life'];
}

function extractTextFromImage(description: string): { text: string; textZh: string } {
  const textIndicators = ['sign', 'text', 'label', 'writing', 'says', 'reads'];
  const hasText = textIndicators.some(i => description.toLowerCase().includes(i));
  if (!hasText) return { text: '', textZh: '' };
  const sentences = description.split(/[.!?]/);
  for (const sentence of sentences) {
    if (textIndicators.some(i => sentence.toLowerCase().includes(i))) {
      return { text: sentence.trim(), textZh: sentence.trim() };
    }
  }
  return { text: '', textZh: '' };
}

export async function analyzeImage(imageUrl?: string, imageData?: string, context?: string): Promise<ImageAnalysis> {
  const description = context || generateImageDescription(imageUrl, imageData);
  const descriptionZh = translateDescriptionToZh(description);

  const sceneType = detectSceneType({ modality: 'image', imageUrl, imageData, text: description });
  const vocabulary = VOCABULARY_BY_SCENE[sceneType] || [];
  const colors = analyzeImageColors(imageData);
  const topics = detectImageTopics(description);
  const textContent = extractTextFromImage(description);

  const entities: VisualEntity[] = extractVisualEntities(description);

  const id = `img_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

  return {
    id,
    url: imageUrl,
    description,
    descriptionZh,
    entities,
    dominantColors: colors,
    sceneType,
    textContent: textContent.text,
    textContentZh: textContent.textZh,
    educationalTopics: topics,
    vocabularyHints: vocabulary.slice(0, 5),
    suggestedLessons: generateLessonSuggestions(sceneType, topics),
    confidence: 0.85,
  };
}

function generateImageDescription(imageUrl?: string, imageData?: string): string {
  if (imageUrl) {
    const urlLower = imageUrl.toLowerCase();
    for (const scene of SCENE_CATEGORIES) {
      if (scene.keywords.some(kw => urlLower.includes(kw))) {
        return `An image showing a ${scene.label} scene with educational content.`;
      }
    }
  }
  if (imageData) {
    const hash = imageData.length;
    const scene = SCENE_CATEGORIES[hash % SCENE_CATEGORIES.length];
    return `An image showing a ${scene.label} scene with educational content.`;
  }
  return 'A general educational image.';
}

function translateDescriptionToZh(description: string): string {
  const mapping: Record<string, string> = {
    'classroom': '教室', 'office': '办公室', 'restaurant': '餐厅',
    'airport': '机场', 'hospital': '医院', 'library': '图书馆',
    'park': '公园', 'city': '城市', 'beach': '海滩', 'mountain': '山',
  };
  let translated = description;
  for (const [en, zh] of Object.entries(mapping)) {
    translated = translated.replace(new RegExp(en, 'gi'), zh);
  }
  return translated;
}

function extractVisualEntities(description: string): VisualEntity[] {
  const entities: VisualEntity[] = [];
  const lower = description.toLowerCase();
  const objectPatterns = [
    { word: 'book', zh: '书', category: 'object' as const },
    { word: 'desk', zh: '书桌', category: 'object' as const },
    { word: 'chair', zh: '椅子', category: 'object' as const },
    { word: 'computer', zh: '电脑', category: 'object' as const },
    { word: 'phone', zh: '电话', category: 'object' as const },
    { word: 'tree', zh: '树', category: 'object' as const },
    { word: 'car', zh: '汽车', category: 'object' as const },
    { word: 'food', zh: '食物', category: 'object' as const },
  ];

  for (const pattern of objectPatterns) {
    if (lower.includes(pattern.word)) {
      entities.push({
        id: `entity_${pattern.word}`,
        label: pattern.word,
        labelZh: pattern.zh,
        confidence: 0.85,
        category: pattern.category,
        attributes: {},
      });
    }
  }

  return entities.slice(0, 10);
}

function generateLessonSuggestions(sceneType: string, topics: string[]): string[] {
  const sceneLessons: Record<string, string[]> = {
    classroom: ['School vocabulary', 'Classroom phrases', 'Education topics'],
    office: ['Business communication', 'Workplace vocabulary', 'Email etiquette'],
    restaurant: ['Food vocabulary', 'Ordering at restaurants', 'Dining culture'],
    airport: ['Travel phrases', 'Airport vocabulary', 'Transportation terms'],
    hospital: ['Medical vocabulary', 'Health topics', 'Doctor-patient dialogue'],
    library: ['Research skills', 'Academic vocabulary', 'Study techniques'],
  };

  return sceneLessons[sceneType] || ['General English', 'Conversation practice'];
}

export async function analyzeAudio(audioData?: string, transcript?: string, duration: number = 30): Promise<AudioAnalysis> {
  const id = `audio_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  const fullTranscript = transcript || '';

  const speakers = estimateSpeakerCount(fullTranscript);
  const language = detectAudioLanguage(fullTranscript);
  const topics = detectAudioTopics(fullTranscript);
  const sentiment = detectAudioSentiment(fullTranscript);
  const keyTerms = extractKeyTerms(fullTranscript);
  const vocabularyHints = generateVocabularyHints(topics);
  const difficulty = estimateDifficulty(fullTranscript, keyTerms);

  return {
    id,
    duration,
    speechDetected: fullTranscript.length > 5,
    speakers,
    language,
    topics,
    sentiment,
    keyTerms,
    vocabularyHints,
    difficulty,
  };
}

function estimateSpeakerCount(transcript: string): number {
  const speakerMarkers = (transcript.match(/\b(speaker|他说|她说|person|man|woman)\b/gi) || []).length;
  if (speakerMarkers > 2) return 2;
  return 1;
}

function detectAudioLanguage(transcript: string): string {
  const hasEnglish = /[a-zA-Z]/.test(transcript);
  const hasChinese = /[\u4e00-\u9fa5]/.test(transcript);
  if (hasEnglish && hasChinese) return 'mixed';
  if (hasChinese) return 'zh';
  return 'en';
}

function detectAudioTopics(transcript: string): string[] {
  const lower = transcript.toLowerCase();
  const topicWords = [
    { topic: 'grammar', words: ['tense', 'verb', 'grammar', '时态', '语法'] },
    { topic: 'vocabulary', words: ['word', 'vocabulary', 'meaning', '词汇', '单词'] },
    { topic: 'business', words: ['business', 'meeting', '商务', '会议'] },
    { topic: 'travel', words: ['travel', 'trip', 'flight', '旅游', '旅行'] },
    { topic: 'education', words: ['school', 'study', 'learn', '学校', '学习'] },
    { topic: 'technology', words: ['computer', 'software', 'tech', '电脑', '技术'] },
  ];

  return topicWords
    .filter(t => t.words.some(w => lower.includes(w)))
    .map(t => t.topic);
}

function detectAudioSentiment(transcript: string): 'positive' | 'neutral' | 'negative' {
  const lower = transcript.toLowerCase();
  const positiveWords = ['good', 'great', 'excellent', 'wonderful', '好', '棒'];
  const negativeWords = ['bad', 'terrible', 'awful', '差', '糟'];

  const posCount = positiveWords.filter(w => lower.includes(w)).length;
  const negCount = negativeWords.filter(w => lower.includes(w)).length;

  if (posCount > negCount) return 'positive';
  if (negCount > posCount) return 'negative';
  return 'neutral';
}

function extractKeyTerms(transcript: string): Array<{ term: string; frequency: number }> {
  const words = transcript.toLowerCase().split(/\s+/).filter(w => w.length > 4);
  const counts = new Map<string, number>();
  for (const word of words) {
    counts.set(word, (counts.get(word) || 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([term, frequency]) => ({ term, frequency }))
    .sort((a, b) => b.frequency - a.frequency)
    .slice(0, 5);
}

function generateVocabularyHints(topics: string[]): Array<{ word: string; meaning: string }> {
  const hints: Record<string, Array<{ word: string; meaning: string }>> = {
    grammar: [{ word: 'tense', meaning: '时态' }, { word: 'verb', meaning: '动词' }],
    vocabulary: [{ word: 'synonym', meaning: '同义词' }, { word: 'antonym', meaning: '反义词' }],
    business: [{ word: 'meeting', meaning: '会议' }, { word: 'agenda', meaning: '议程' }],
    travel: [{ word: 'itinerary', meaning: '行程' }, { word: 'destination', meaning: '目的地' }],
  };

  const allHints: Array<{ word: string; meaning: string }> = [];
  for (const topic of topics) {
    if (hints[topic]) allHints.push(...hints[topic]);
  }
  return allHints.length > 0 ? allHints : [{ word: 'conversation', meaning: '对话' }];
}

function estimateDifficulty(transcript: string, keyTerms: Array<{ term: string; frequency: number }>): 'beginner' | 'intermediate' | 'advanced' {
  const avgWordLength = transcript.split(/\s+/).reduce((sum, w) => sum + w.length, 0) / Math.max(1, transcript.split(/\s+/).length);
  const complexTerms = keyTerms.filter(t => t.term.length > 8).length;

  if (avgWordLength > 6 || complexTerms > 3) return 'advanced';
  if (avgWordLength > 4.5 || complexTerms > 1) return 'intermediate';
  return 'beginner';
}

export async function multimodalSearch(query: MultimodalQuery): Promise<MultimodalSearchResult> {
  const id = `mm_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  let imageAnalysis: ImageAnalysis | undefined;
  let audioAnalysis: AudioAnalysis | undefined;
  let textResults: TextSearchResult[] = [];
  const crossModalMatches: MultimodalSearchResult['crossModalMatches'] = [];
  const suggestions: string[] = [];

  if (query.imageUrl || query.imageData) {
    imageAnalysis = await analyzeImage(query.imageUrl, query.imageData, query.text);
  }

  if (query.audioData || query.audioTranscript) {
    audioAnalysis = await analyzeAudio(query.audioData, query.audioTranscript);
  }

  if (query.text) {
    textResults = searchTextContent(query.text, imageAnalysis, audioAnalysis);
  }

  if (imageAnalysis && query.text) {
    const similarity = computeCrossModalSimilarity(query.text, imageAnalysis.description);
    crossModalMatches.push({
      source: 'text',
      target: 'image',
      similarity,
      description: `Text matches the visual scene of "${imageAnalysis.sceneType}"`,
    });
  }

  if (audioAnalysis && query.text) {
    const similarity = computeCrossModalSimilarity(query.text, audioAnalysis.topics.join(' '));
    crossModalMatches.push({
      source: 'text',
      target: 'audio',
      similarity,
      description: `Text relates to audio topics: ${audioAnalysis.topics.join(', ')}`,
    });
  }

  if (imageAnalysis && audioAnalysis) {
    const similarity = computeCrossModalSimilarity(
      imageAnalysis.educationalTopics.join(' '),
      audioAnalysis.topics.join(' ')
    );
    crossModalMatches.push({
      source: 'image',
      target: 'audio',
      similarity,
      description: 'Visual and audio contexts share common themes',
    });
  }

  if (imageAnalysis) {
    suggestions.push(`Learn about ${imageAnalysis.sceneType}`);
    suggestions.push(`Vocabulary: ${imageAnalysis.vocabularyHints.map(v => v.word).join(', ')}`);
  }

  if (audioAnalysis) {
    suggestions.push(`Practice ${audioAnalysis.topics.join(', ')} topics`);
    suggestions.push(`Difficulty level: ${audioAnalysis.difficulty}`);
  }

  const totalMatches = textResults.length +
    (imageAnalysis ? imageAnalysis.entities.length : 0) +
    (audioAnalysis ? audioAnalysis.keyTerms.length : 0);

  const confidence = computeOverallConfidence(textResults, imageAnalysis, audioAnalysis);

  return {
    id,
    query,
    modality: query.modality,
    textResults,
    imageAnalysis,
    audioAnalysis,
    crossModalMatches,
    confidence,
    totalMatches,
    suggestions,
  };
}

function searchTextContent(text: string, imageAnalysis?: ImageAnalysis, audioAnalysis?: AudioAnalysis): TextSearchResult[] {
  const results: TextSearchResult[] = [];
  const lower = text.toLowerCase();

  if (imageAnalysis) {
    for (const topic of imageAnalysis.educationalTopics) {
      results.push({
        id: `txt_${results.length}`,
        text: topic,
        textZh: topic,
        score: 0.85,
        modality: 'mixed',
        matchedVia: 'image_context',
      });
    }
    for (const vocab of imageAnalysis.vocabularyHints) {
      results.push({
        id: `txt_${results.length}`,
        text: vocab.word,
        textZh: vocab.meaning,
        score: 0.8,
        modality: 'mixed',
        matchedVia: 'image_vocabulary',
      });
    }
  }

  if (audioAnalysis) {
    for (const topic of audioAnalysis.topics) {
      if (!results.some(r => r.text === topic)) {
        results.push({
          id: `txt_${results.length}`,
          text: topic,
          textZh: topic,
          score: 0.8,
          modality: 'mixed',
          matchedVia: 'audio_context',
        });
      }
    }
  }

  if (text.length > 2) {
    results.push({
      id: `txt_query`,
      text,
      textZh: text,
      score: 1.0,
      modality: 'text',
      matchedVia: 'direct_query',
    });
  }

  return results;
}

function computeCrossModalSimilarity(textA: string, textB: string): number {
  const wordsA = new Set(textA.toLowerCase().split(/\s+/).filter(w => w.length > 2));
  const wordsB = new Set(textB.toLowerCase().split(/\s+/).filter(w => w.length > 2));
  const intersection = new Set([...wordsA].filter(w => wordsB.has(w)));
  const union = new Set([...wordsA, ...wordsB]);
  return union.size > 0 ? intersection.size / union.size : 0;
}

function computeOverallConfidence(
  textResults: TextSearchResult[],
  imageAnalysis?: ImageAnalysis,
  audioAnalysis?: AudioAnalysis
): number {
  let confidence = 0.5;
  if (textResults.length > 0) confidence += 0.2;
  if (imageAnalysis) confidence += imageAnalysis.confidence * 0.3;
  if (audioAnalysis) confidence += 0.2;
  return Math.min(1, confidence);
}

export function isValidImageData(data: string): boolean {
  return data.startsWith('data:image/') || data.startsWith('http://') || data.startsWith('https://');
}

export function isValidAudioData(data: string): boolean {
  return data.startsWith('data:audio/') || data.startsWith('blob:');
}

export function getSupportedModalities(): ModalityType[] {
  return ['text', 'image', 'audio', 'video', 'voice', 'mixed'];
}

export const MULTIMODAL_SEARCH_VERSION = '1.0.0';