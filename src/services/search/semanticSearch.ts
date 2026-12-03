interface SemanticSearchConfig {
  embeddingEndpoint?: string;
  vectorStoreUrl?: string;
  topK?: number;
  threshold?: number;
}

interface SearchResult {
  id: string;
  text: string;
  score: number;
  metadata?: Record<string, unknown>;
  highlight?: string;
}

interface EmbeddingRequest {
  texts: string[];
}

interface VectorDocument {
  id: string;
  embedding: number[];
  text: string;
  metadata: Record<string, unknown>;
}

let config: SemanticSearchConfig = {
  topK: 10,
  threshold: 0.5,
};

const embeddingCache = new Map<string, number[]>();
const MAX_CACHE_SIZE = 1000;

export function initSemanticSearch(userConfig: SemanticSearchConfig): void {
  config = { ...config, ...userConfig };
}

async function getEmbeddings(texts: string[]): Promise<number[][]> {
  const uncachedTexts: string[] = [];
  const results: (number[] | null)[] = texts.map((text) => {
    const cached = embeddingCache.get(text);
    if (cached) return cached;
    uncachedTexts.push(text);
    return null;
  });

  if (uncachedTexts.length > 0 && config.embeddingEndpoint) {
    try {
      const response = await fetch(config.embeddingEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texts: uncachedTexts } as EmbeddingRequest),
      });

      if (!response.ok) throw new Error('Embedding request failed');

      const data = await response.json();
      const embeddings: number[][] = data.embeddings;

      let cacheIdx = 0;
      for (let i = 0; i < results.length; i++) {
        if (results[i] === null) {
          results[i] = embeddings[cacheIdx];
          if (embeddingCache.size < MAX_CACHE_SIZE) {
            embeddingCache.set(uncachedTexts[cacheIdx], embeddings[cacheIdx]);
          }
          cacheIdx++;
        }
      }
    } catch (error) {
      console.error('Embedding request failed:', error);
    }
  }

  return results.map((r) => r || []);
}

function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) return 0;

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  const denominator = Math.sqrt(normA) * Math.sqrt(normB);
  return denominator === 0 ? 0 : dotProduct / denominator;
}

export async function search(
  query: string,
  documents: VectorDocument[]
): Promise<SearchResult[]> {
  const [queryEmbedding] = await getEmbeddings([query]);

  if (queryEmbedding.length === 0) return [];

  const results: SearchResult[] = documents
    .map((doc) => ({
      id: doc.id,
      text: doc.text,
      score: cosineSimilarity(queryEmbedding, doc.embedding),
      metadata: doc.metadata,
    }))
    .filter((result) => result.score >= (config.threshold || 0))
    .sort((a, b) => b.score - a.score)
    .slice(0, config.topK || 10);

  return results;
}

export async function indexDocument(doc: {
  id: string;
  text: string;
  metadata?: Record<string, unknown>;
}): Promise<VectorDocument | null> {
  const [embedding] = await getEmbeddings([doc.text]);

  if (embedding.length === 0) return null;

  const vectorDoc: VectorDocument = {
    id: doc.id,
    embedding,
    text: doc.text,
    metadata: doc.metadata || {},
  };

  if (config.vectorStoreUrl) {
    try {
      await fetch(`${config.vectorStoreUrl}/upsert`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(vectorDoc),
      });
    } catch (error) {
      console.error('Failed to upsert document:', error);
    }
  }

  return vectorDoc;
}

export async function batchIndexDocuments(
  docs: { id: string; text: string; metadata?: Record<string, unknown> }[]
): Promise<VectorDocument[]> {
  const texts = docs.map((d) => d.text);
  const embeddings = await getEmbeddings(texts);

  const vectorDocs: VectorDocument[] = docs
    .map((doc, i) => ({
      id: doc.id,
      embedding: embeddings[i],
      text: doc.text,
      metadata: doc.metadata || {},
    }))
    .filter((doc) => doc.embedding.length > 0);

  if (config.vectorStoreUrl && vectorDocs.length > 0) {
    try {
      await fetch(`${config.vectorStoreUrl}/upsert`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(vectorDocs),
      });
    } catch (error) {
      console.error('Failed to batch upsert documents:', error);
    }
  }

  return vectorDocs;
}

export function clearEmbeddingCache(): void {
  embeddingCache.clear();
}

export function highlightMatch(text: string, query: string): string {
  const words = query
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 2);

  let highlighted = text;
  for (const word of words) {
    const regex = new RegExp(`(${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    highlighted = highlighted.replace(regex, '<mark>$1</mark>');
  }
  return highlighted;
}

export default {
  initSemanticSearch,
  search,
  indexDocument,
  batchIndexDocuments,
  clearEmbeddingCache,
  highlightMatch,
};
