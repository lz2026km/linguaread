export interface EmbeddingVector {
  values: number[];
  dimension: number;
}

export interface EmbeddingResult {
  id: string;
  text: string;
  embedding: EmbeddingVector;
  timestamp: number;
}

export interface SimilarityResult {
  id: string;
  text: string;
  score: number;
  rank: number;
}

const DEFAULT_DIMENSION = 64;
const CHAR_NGRAM_SIZE = 3;
const WORD_EMBEDDING_DIM = 32;
const MAX_VOCAB_SIZE = 10000;

const CHINESE_CHAR_REGEX = /[\u4e00-\u9fff]/;
const ENGLISH_WORD_REGEX = /[a-zA-Z]+/g;

const vocabularyMap: Map<string, number> = new Map();
const embeddingCache: Map<string, EmbeddingVector> = new Map();
let isInitialized = false;

function generateDeterministicRandom(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return (Math.abs(hash) % 10000) / 10000;
}

function initializeVocabulary(): void {
  if (isInitialized) return;

  const commonEnglishWords = [
    'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
    'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
    'should', 'may', 'might', 'shall', 'can', 'need', 'dare', 'ought',
    'used', 'to', 'of', 'in', 'for', 'on', 'with', 'at', 'by', 'from',
    'as', 'into', 'through', 'during', 'before', 'after', 'above', 'below',
    'between', 'out', 'off', 'over', 'under', 'again', 'further', 'then',
    'once', 'here', 'there', 'when', 'where', 'why', 'how', 'all', 'each',
    'every', 'both', 'few', 'more', 'most', 'other', 'some', 'such', 'no',
    'not', 'only', 'own', 'same', 'so', 'than', 'too', 'very', 'just',
    'because', 'but', 'and', 'or', 'if', 'while', 'that', 'this', 'these',
    'those', 'what', 'which', 'who', 'whom', 'whose', 'read', 'write',
    'speak', 'listen', 'learn', 'study', 'teach', 'word', 'sentence',
    'grammar', 'vocabulary', 'pronunciation', 'fluency', 'comprehension',
    'language', 'english', 'chinese', 'practice', 'exercise', 'test',
    'exam', 'score', 'level', 'beginner', 'intermediate', 'advanced',
    'book', 'text', 'passage', 'article', 'story', 'essay', 'report',
    'school', 'university', 'college', 'student', 'teacher', 'class',
    'education', 'knowledge', 'skill', 'ability', 'talent', 'success',
    'time', 'day', 'week', 'month', 'year', 'morning', 'afternoon',
    'evening', 'night', 'today', 'tomorrow', 'yesterday', 'now', 'then',
    'always', 'never', 'sometimes', 'often', 'usually', 'rarely', 'new',
    'old', 'young', 'good', 'bad', 'big', 'small', 'long', 'short',
    'great', 'important', 'different', 'same', 'first', 'last', 'next',
    'right', 'wrong', 'easy', 'hard', 'difficult', 'simple', 'complex',
  ];

  const commonChineseChars = [
    '的', '了', '在', '是', '我', '有', '和', '就', '不', '人', '都', '一',
    '一个', '上', '也', '很', '到', '说', '要', '去', '你', '会', '着', '没有',
    '看', '好', '自己', '这', '他', '她', '它', '们', '那', '里', '年', '为',
    '什么', '来', '个', '们', '中', '大', '来', '以', '生', '时', '出', '对',
    '能', '下', '过', '年', '天', '地', '而', '子', '后', '自', '之', '发',
  ];

  let index = 0;
  for (const word of commonEnglishWords) {
    if (!vocabularyMap.has(word) && index < MAX_VOCAB_SIZE) {
      vocabularyMap.set(word, index++);
    }
  }

  for (const char of commonChineseChars) {
    if (!vocabularyMap.has(char) && index < MAX_VOCAB_SIZE) {
      vocabularyMap.set(char, index++);
    }
  }

  isInitialized = true;
}

function extractCharNGrams(text: string, n: number): string[] {
  const ngrams: string[] = [];
  const normalized = text.toLowerCase();
  for (let i = 0; i <= normalized.length - n; i++) {
    ngrams.push(normalized.substring(i, i + n));
  }
  return ngrams;
}

function extractWords(text: string): string[] {
  const words: string[] = [];
  const englishWords = text.match(ENGLISH_WORD_REGEX);
  if (englishWords) {
    words.push(...englishWords.map(w => w.toLowerCase()));
  }

  for (const char of text) {
    if (CHINESE_CHAR_REGEX.test(char)) {
      words.push(char);
    }
  }

  return words;
}

function computeSeedHash(seed: string): number {
  let hash = 5381;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) + hash) + seed.charCodeAt(i);
    hash = hash & 0x7FFFFFFF;
  }
  return hash;
}

function generateEmbedding(text: string, dimension: number = DEFAULT_DIMENSION): EmbeddingVector {
  const cached = embeddingCache.get(text);
  if (cached && cached.dimension === dimension) return cached;

  const values = new Array(dimension).fill(0);
  const charNGrams = extractCharNGrams(text, CHAR_NGRAM_SIZE);
  const words = extractWords(text);

  for (const ngram of charNGrams) {
    const seed = computeSeedHash(ngram);
    for (let i = 0; i < dimension; i++) {
      const hash = computeSeedHash(ngram + '_' + i);
      values[i] += (hash % 1000) / 1000 - 0.5;
    }
  }

  initializeVocabulary();
  for (const word of words) {
    const vocabIndex = vocabularyMap.get(word);
    if (vocabIndex !== undefined) {
      for (let i = 0; i < Math.min(WORD_EMBEDDING_DIM, dimension); i++) {
        const hash = computeSeedHash(word + '_emb_' + i);
        values[i] += (hash % 1000) / 1000 - 0.5;
      }
    }
  }

  let magnitude = 0;
  for (let i = 0; i < dimension; i++) {
    magnitude += values[i] * values[i];
  }
  magnitude = Math.sqrt(magnitude);

  if (magnitude > 0) {
    for (let i = 0; i < dimension; i++) {
      values[i] /= magnitude;
    }
  }

  const embedding: EmbeddingVector = { values, dimension };
  embeddingCache.set(text, embedding);
  return embedding;
}

export function cosineSimilarity(a: EmbeddingVector, b: EmbeddingVector): number {
  if (a.dimension !== b.dimension) return 0;

  let dotProduct = 0;
  let magA = 0;
  let magB = 0;

  for (let i = 0; i < a.dimension; i++) {
    dotProduct += a.values[i] * b.values[i];
    magA += a.values[i] * a.values[i];
    magB += b.values[i] * b.values[i];
  }

  magA = Math.sqrt(magA);
  magB = Math.sqrt(magB);

  if (magA === 0 || magB === 0) return 0;
  return dotProduct / (magA * magB);
}

export function euclideanDistance(a: EmbeddingVector, b: EmbeddingVector): number {
  if (a.dimension !== b.dimension) return Infinity;

  let sum = 0;
  for (let i = 0; i < a.dimension; i++) {
    const diff = a.values[i] - b.values[i];
    sum += diff * diff;
  }

  return Math.sqrt(sum);
}

export function manhattanDistance(a: EmbeddingVector, b: EmbeddingVector): number {
  if (a.dimension !== b.dimension) return Infinity;

  let sum = 0;
  for (let i = 0; i < a.dimension; i++) {
    sum += Math.abs(a.values[i] - b.values[i]);
  }

  return sum;
}

export function getTextEmbedding(text: string, dimension: number = DEFAULT_DIMENSION): EmbeddingVector {
  return generateEmbedding(text, dimension);
}

export function getWordEmbeddings(text: string): Map<string, EmbeddingVector> {
  const words = extractWords(text);
  const uniqueWords = [...new Set(words)];
  const wordEmbeddings = new Map<string, EmbeddingVector>();

  for (const word of uniqueWords) {
    wordEmbeddings.set(word, generateEmbedding(word, WORD_EMBEDDING_DIM));
  }

  return wordEmbeddings;
}

export function findSimilarTexts(
  query: string,
  candidates: string[],
  topK: number = 10,
  threshold: number = 0.1
): SimilarityResult[] {
  const queryEmbedding = getTextEmbedding(query);
  const results: SimilarityResult[] = [];

  for (const candidate of candidates) {
    const candidateEmbedding = getTextEmbedding(candidate);
    const score = cosineSimilarity(queryEmbedding, candidateEmbedding);

    if (score >= threshold) {
      results.push({
        id: candidate.substring(0, 50),
        text: candidate,
        score,
        rank: 0,
      });
    }
  }

  results.sort((a, b) => b.score - a.score);
  results.forEach((r, i) => { r.rank = i + 1; });

  return results.slice(0, topK);
}

export function batchEmbedTexts(
  texts: string[],
  dimension: number = DEFAULT_DIMENSION
): EmbeddingResult[] {
  const results: EmbeddingResult[] = [];

  for (const text of texts) {
    results.push({
      id: text.substring(0, 50),
      text,
      embedding: generateEmbedding(text, dimension),
      timestamp: Date.now(),
    });
  }

  return results;
}

export function clusterEmbeddings(
  embeddings: EmbeddingResult[],
  numClusters: number = 3
): Map<number, EmbeddingResult[]> {
  const clusters = new Map<number, EmbeddingResult[]>();
  for (let i = 0; i < numClusters; i++) {
    clusters.set(i, []);
  }

  if (embeddings.length === 0) return clusters;

  const centroids: EmbeddingVector[] = [];
  for (let i = 0; i < Math.min(numClusters, embeddings.length); i++) {
    centroids.push({ ...embeddings[i].embedding });
  }

  for (let iteration = 0; iteration < 10; iteration++) {
    for (let i = 0; i < numClusters; i++) {
      clusters.get(i)!.length = 0;
    }

    for (const emb of embeddings) {
      let minDist = Infinity;
      let closestCluster = 0;

      for (let c = 0; c < numClusters; c++) {
        const dist = euclideanDistance(emb.embedding, centroids[c]);
        if (dist < minDist) {
          minDist = dist;
          closestCluster = c;
        }
      }

      clusters.get(closestCluster)!.push(emb);
    }

    for (let c = 0; c < numClusters; c++) {
      const clusterMembers = clusters.get(c)!;
      if (clusterMembers.length === 0) continue;

      const dim = clusterMembers[0].embedding.dimension;
      const newCentroid = new Array(dim).fill(0);

      for (const member of clusterMembers) {
        for (let d = 0; d < dim; d++) {
          newCentroid[d] += member.embedding.values[d];
        }
      }

      for (let d = 0; d < dim; d++) {
        newCentroid[d] /= clusterMembers.length;
      }

      centroids[c] = { values: newCentroid, dimension: dim };
    }
  }

  return clusters;
}

export function computeEmbeddingSimilarityMatrix(
  embeddings: EmbeddingResult[]
): number[][] {
  const n = embeddings.length;
  const matrix: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));

  for (let i = 0; i < n; i++) {
    for (let j = i; j < n; j++) {
      if (i === j) {
        matrix[i][j] = 1.0;
      } else {
        const sim = cosineSimilarity(embeddings[i].embedding, embeddings[j].embedding);
        matrix[i][j] = sim;
        matrix[j][i] = sim;
      }
    }
  }

  return matrix;
}

export function interpolateEmbeddings(
  a: EmbeddingVector,
  b: EmbeddingVector,
  alpha: number
): EmbeddingVector {
  if (a.dimension !== b.dimension) return a;

  const values = new Array(a.dimension);
  for (let i = 0; i < a.dimension; i++) {
    values[i] = a.values[i] * (1 - alpha) + b.values[i] * alpha;
  }

  return { values, dimension: a.dimension };
}

export function getEmbeddingDimension(): number {
  return DEFAULT_DIMENSION;
}

export function clearEmbeddingCache(): void {
  embeddingCache.clear();
}

export function getCacheSize(): number {
  return embeddingCache.size;
}
