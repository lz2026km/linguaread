interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

interface CacheOptions {
  maxSize: number;
  defaultTTL: number;
}

export class LRUCache<T = unknown> {
  private cache: Map<string, CacheEntry<T>> = new Map();
  private maxSize: number;
  private defaultTTL: number;
  private hits = 0;
  private misses = 0;

  constructor(options: Partial<CacheOptions> = {}) {
    this.maxSize = options.maxSize ?? 100;
    this.defaultTTL = options.defaultTTL ?? 5 * 60 * 1000;
  }

  generateKey(url: string, params?: Record<string, string | number | boolean | undefined>): string {
    const base = url;
    if (!params || Object.keys(params).length === 0) return base;
    const sorted = Object.entries(params)
      .filter(([, v]) => v !== undefined)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}=${v}`)
      .join('&');
    return `${base}?${sorted}`;
  }

  get(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) {
      this.misses++;
      return null;
    }
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      this.misses++;
      return null;
    }
    this.hits++;
    this.cache.delete(key);
    this.cache.set(key, entry);
    return entry.data;
  }

  getStale(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;
    return entry.data;
  }

  set(key: string, data: T, ttl?: number): void {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey) this.cache.delete(firstKey);
    }
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl: ttl ?? this.defaultTTL,
    });
  }

  has(key: string): boolean {
    const entry = this.cache.get(key);
    if (!entry) return false;
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return false;
    }
    return true;
  }

  delete(key: string): boolean {
    return this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
    this.hits = 0;
    this.misses = 0;
  }

  getStats() {
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      hits: this.hits,
      misses: this.misses,
      hitRate: this.hits + this.misses > 0
        ? (this.hits / (this.hits + this.misses)) * 100
        : 0,
    };
  }

  prune(): number {
    let pruned = 0;
    const now = Date.now();
    for (const [key, entry] of this.cache) {
      if (now - entry.timestamp > entry.ttl) {
        this.cache.delete(key);
        pruned++;
      }
    }
    return pruned;
  }
}

let defaultCache: LRUCache | null = null;

export function getDefaultCache(): LRUCache {
  if (!defaultCache) {
    defaultCache = new LRUCache({ maxSize: 200, defaultTTL: 5 * 60 * 1000 });
  }
  return defaultCache;
}

export function cacheMiddleware<T>(
  url: string,
  fetcher: () => Promise<T>,
  options?: { ttl?: number; cache?: LRUCache }
): Promise<T> {
  const cache = options?.cache ?? getDefaultCache();
  const key = url;

  const cached = cache.get(key) as T | null;
  if (cached !== null) {
    return Promise.resolve(cached);
  }

  const stale = cache.getStale(key) as T | null;

  const promise = fetcher().then((data: T) => {
    cache.set(key, data, options?.ttl);
    return data;
  });

  if (stale !== null) {
    return promise.catch(() => stale);
  }

  return promise;
}
