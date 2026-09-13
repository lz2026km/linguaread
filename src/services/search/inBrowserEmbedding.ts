const DEFAULT_VOCAB_SIZE = 1024;
const DEFAULT_NGRAM_SIZE = 3;
const MAX_CACHE_ENTRIES = 2000;

interface EmbeddingCache {
  text: string;
  embedding: number[];
  timestamp: number;
}

const embeddingCache = new Map<string, EmbeddingCache>();

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash + char) | 0;
  }
  return Math.abs(hash);
}

function extractNGrams(text: string, n: number): string[] {
  const lower = text.toLowerCase().replace(/[^\w\s\u4e00-\u9fff]/g, ' ').trim();
  const ngrams: string[] = [];
  for (let i = 0; i <= lower.length - n; i++) {
    const gram = lower.substring(i, i + n);
    if (gram.trim().length > 0) {
      ngrams.push(gram);
    }
  }
  const words = lower.split(/\s+/).filter(w => w.length > 0);
  for (const word of words) {
    if (word.length >= 2) {
      ngrams.push(word.substring(0, 2));
      if (word.length >= 3) ngrams.push(word.substring(0, 3));
    }
  }
  return ngrams;
}

function extractCharacterNGrams(text: string, n: number): string[] {
  const lower = text.toLowerCase().replace(/\s+/g, '');
  const grams: string[] = [];
  for (let i = 0; i <= lower.length - n; i++) {
    grams.push(lower.substring(i, i + n));
  }
  return grams;
}

function buildHashVector(grams: string[], vocabSize: number): number[] {
  const vector = new Array(vocabSize).fill(0) as number[];
  for (const gram of grams) {
    const idx = hashString(gram) % vocabSize;
    vector[idx] += 1;
  }
  return vector;
}

function applyTF(vector: number[]): number[] {
  const total = vector.reduce((sum, v) => sum + (v > 0 ? 1 : 0), 0);
  if (total === 0) return vector;
  return vector.map(v => v > 0 ? 1 + Math.log(1 + v) : 0);
}

function applyIDF(vectors: number[][], vocabSize: number): number[] {
  const docFreq = new Array(vocabSize).fill(0) as number[];
  for (const vec of vectors) {
    for (let i = 0; i < vocabSize; i++) {
      if (vec[i] > 0) docFreq[i] += 1;
    }
  }
  const n = vectors.length;
  return docFreq.map(df => {
    if (df === 0) return 0;
    return Math.log((n + 1) / (df + 1)) + 1;
  });
}

export function buildEmbedding(text: string, vocabSize: number = DEFAULT_VOCAB_SIZE): number[] {
  const cacheKey = `${text}_${vocabSize}`;
  const cached = embeddingCache.get(cacheKey);
  if (cached) return cached.embedding;

  const wordNGrams = extractNGrams(text, DEFAULT_NGRAM_SIZE);
  const charNGrams = extractCharacterNGrams(text, 2);
  const combined = [...wordNGrams, ...charNGrams];

  let vector = buildHashVector(combined, vocabSize);
  vector = applyTF(vector);

  const magnitude = Math.sqrt(vector.reduce((sum, v) => sum + v * v, 0));
  if (magnitude > 0) {
    vector = vector.map(v => v / magnitude);
  }

  embeddingCache.set(cacheKey, {
    text,
    embedding: vector,
    timestamp: Date.now(),
  });

  if (embeddingCache.size > MAX_CACHE_ENTRIES) {
    const entries = Array.from(embeddingCache.entries());
    entries.sort((a, b) => a[1].timestamp - b[1].timestamp);
    const toRemove = entries.slice(0, MAX_CACHE_ENTRIES / 4);
    for (const [key] of toRemove) {
      embeddingCache.delete(key);
    }
  }

  return vector;
}

export function cosineSimilarity(vec1: number[], vec2: number[]): number {
  if (vec1.length !== vec2.length || vec1.length === 0) return 0;

  let dotProduct = 0;
  let norm1 = 0;
  let norm2 = 0;

  for (let i = 0; i < vec1.length; i++) {
    dotProduct += vec1[i] * vec2[i];
    norm1 += vec1[i] * vec1[i];
    norm2 += vec2[i] * vec2[i];
  }

  const denom = Math.sqrt(norm1) * Math.sqrt(norm2);
  return denom === 0 ? 0 : dotProduct / denom;
}

export function buildBatchEmbeddings(
  texts: string[],
  vocabSize: number = DEFAULT_VOCAB_SIZE
): number[][] {
  return texts.map(text => buildEmbedding(text, vocabSize));
}

export function buildEmbeddingsWithIDF(
  texts: string[],
  vocabSize: number = DEFAULT_VOCAB_SIZE
): number[][] {
  const rawVectors = texts.map(text => {
    const wordNGrams = extractNGrams(text, DEFAULT_NGRAM_SIZE);
    const charNGrams = extractCharacterNGrams(text, 2);
    const combined = [...wordNGrams, ...charNGrams];
    return buildHashVector(combined, vocabSize);
  });

  const idfWeights = applyIDF(rawVectors, vocabSize);

  return rawVectors.map(vec => {
    const weighted = vec.map((v, i) => v * idfWeights[i]);
    const magnitude = Math.sqrt(weighted.reduce((sum, v) => sum + v * v, 0));
    if (magnitude > 0) return weighted.map(v => v / magnitude);
    return weighted;
  });
}

export function findMostSimilar(
  queryEmbedding: number[],
  embeddings: number[][],
  topK: number = 5
): Array<{ index: number; score: number }> {
  const results: Array<{ index: number; score: number }> = [];

  for (let i = 0; i < embeddings.length; i++) {
    const score = cosineSimilarity(queryEmbedding, embeddings[i]);
    results.push({ index: i, score });
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, topK);
}

export function clearEmbeddingCache(): void {
  embeddingCache.clear();
}

export function getEmbeddingCacheSize(): number {
  return embeddingCache.size;
}

export function getEmbeddingDimensions(vocabSize: number = DEFAULT_VOCAB_SIZE): number {
  return vocabSize;
}
