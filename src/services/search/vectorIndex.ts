import { buildEmbedding, cosineSimilarity, buildBatchEmbeddings } from './inBrowserEmbedding';

export interface VectorEntry {
  id: string;
  vector: number[];
  metadata: Record<string, unknown>;
  createdAt: number;
}

export interface SearchResult {
  id: string;
  score: number;
  metadata: Record<string, unknown>;
}

export interface VectorIndexConfig {
  vocabSize: number;
  dimension: number;
  similarityThreshold: number;
  maxEntries: number;
}

const DEFAULT_CONFIG: VectorIndexConfig = {
  vocabSize: 1024,
  dimension: 1024,
  similarityThreshold: 0.15,
  maxEntries: 10000,
};

const STORAGE_KEY = 'linguaread_vector_index';

export class VectorIndex {
  private entries: Map<string, VectorEntry> = new Map();
  private config: VectorIndexConfig;
  private isDirty = false;

  constructor(config: Partial<VectorIndexConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  add(id: string, text: string, metadata: Record<string, unknown> = {}): VectorEntry {
    const vector = buildEmbedding(text, this.config.vocabSize);
    const entry: VectorEntry = {
      id,
      vector,
      metadata: { ...metadata, text },
      createdAt: Date.now(),
    };
    this.entries.set(id, entry);
    this.isDirty = true;
    if (this.entries.size > this.config.maxEntries) {
      this.evictOldest();
    }
    return entry;
  }

  addBatch(items: Array<{ id: string; text: string; metadata?: Record<string, unknown> }>): VectorEntry[] {
    const texts = items.map(item => item.text);
    const vectors = buildBatchEmbeddings(texts, this.config.vocabSize);
    const entries: VectorEntry[] = [];
    for (let i = 0; i < items.length; i++) {
      const entry: VectorEntry = {
        id: items[i].id,
        vector: vectors[i],
        metadata: { ...(items[i].metadata || {}), text: items[i].text },
        createdAt: Date.now(),
      };
      this.entries.set(items[i].id, entry);
      entries.push(entry);
    }
    this.isDirty = true;
    if (this.entries.size > this.config.maxEntries) {
      this.evictOldest();
    }
    return entries;
  }

  remove(id: string): boolean {
    const deleted = this.entries.delete(id);
    if (deleted) this.isDirty = true;
    return deleted;
  }

  get(id: string): VectorEntry | undefined {
    return this.entries.get(id);
  }

  search(query: string, topK: number = 10, threshold?: number): SearchResult[] {
    const queryVector = buildEmbedding(query, this.config.vocabSize);
    const effectiveThreshold = threshold ?? this.config.similarityThreshold;
    const results: SearchResult[] = [];

    for (const entry of this.entries.values()) {
      const score = cosineSimilarity(queryVector, entry.vector);
      if (score >= effectiveThreshold) {
        results.push({
          id: entry.id,
          score,
          metadata: entry.metadata,
        });
      }
    }

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, topK);
  }

  searchByVector(queryVector: number[], topK: number = 10, threshold?: number): SearchResult[] {
    const effectiveThreshold = threshold ?? this.config.similarityThreshold;
    const results: SearchResult[] = [];

    for (const entry of this.entries.values()) {
      const score = cosineSimilarity(queryVector, entry.vector);
      if (score >= effectiveThreshold) {
        results.push({
          id: entry.id,
          score,
          metadata: entry.metadata,
        });
      }
    }

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, topK);
  }

  size(): number {
    return this.entries.size;
  }

  clear(): void {
    this.entries.clear();
    this.isDirty = true;
  }

  getIds(): string[] {
    return Array.from(this.entries.keys());
  }

  has(id: string): boolean {
    return this.entries.has(id);
  }

  update(id: string, text: string, metadata?: Record<string, unknown>): VectorEntry | null {
    const existing = this.entries.get(id);
    if (!existing) return null;

    const vector = buildEmbedding(text, this.config.vocabSize);
    const updated: VectorEntry = {
      ...existing,
      vector,
      metadata: { ...existing.metadata, ...(metadata || {}), text },
    };
    this.entries.set(id, updated);
    this.isDirty = true;
    return updated;
  }

  private evictOldest(): void {
    const entries = Array.from(this.entries.entries());
    entries.sort((a, b) => a[1].createdAt - b[1].createdAt);
    const toRemove = entries.slice(0, Math.floor(this.config.maxEntries / 4));
    for (const [id] of toRemove) {
      this.entries.delete(id);
    }
  }

  persist(): void {
    if (!this.isDirty) return;
    try {
      const data = {
        config: this.config,
        entries: Array.from(this.entries.entries()).map(([id, entry]) => ({
          id,
          vector: entry.vector,
          metadata: entry.metadata,
          createdAt: entry.createdAt,
        })),
        savedAt: Date.now(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      this.isDirty = false;
    } catch (error) {
   console.warn('[vectorIndex.ts] Ignored error:', error);
 }
  }

  load(): boolean {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;

      const data = JSON.parse(raw);
      this.config = { ...DEFAULT_CONFIG, ...data.config };
      this.entries.clear();

      for (const item of data.entries) {
        this.entries.set(item.id, {
          id: item.id,
          vector: item.vector,
          metadata: item.metadata,
          createdAt: item.createdAt,
        });
      }

      this.isDirty = false;
      return true;
    } catch {
      return false;
    }
  }

  getStats(): {
    totalEntries: number;
    avgVectorNorm: number;
    dimension: number;
    storageSize: string;
  } {
    let totalNorm = 0;
    for (const entry of this.entries.values()) {
      const norm = Math.sqrt(entry.vector.reduce((sum, v) => sum + v * v, 0));
      totalNorm += norm;
    }
    const avgVectorNorm = this.entries.size > 0 ? totalNorm / this.entries.size : 0;

    let storageSize = '0 B';
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const bytes = new Blob([raw]).size;
        if (bytes > 1024 * 1024) storageSize = `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
        else if (bytes > 1024) storageSize = `${(bytes / 1024).toFixed(1)} KB`;
        else storageSize = `${bytes} B`;
      }
    } catch { /* ignore */ }

    return {
      totalEntries: this.entries.size,
      avgVectorNorm,
      dimension: this.config.dimension,
      storageSize,
    };
  }
}

let defaultIndex: VectorIndex | null = null;

export function getDefaultIndex(): VectorIndex {
  if (!defaultIndex) {
    defaultIndex = new VectorIndex();
    defaultIndex.load();
  }
  return defaultIndex;
}

export function resetDefaultIndex(): void {
  if (defaultIndex) {
    defaultIndex.clear();
    defaultIndex.persist();
  }
  defaultIndex = null;
}
