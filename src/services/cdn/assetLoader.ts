interface AssetManifest {
  [key: string]: {
    url: string;
    size: number;
    hash: string;
  };
}

interface PrefetchOptions {
  priority?: 'high' | 'low';
  timeout?: number;
  retries?: number;
}

interface LoadedAsset {
  url: string;
  loaded: boolean;
  error: boolean;
  timestamp: number;
}

class AssetLoader {
  private cache: Map<string, LoadedAsset> = new Map();
  private loading: Map<string, Promise<boolean>> = new Map();
  private manifest: AssetManifest = {};
  private baseUrl: string;

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl;
  }

  setManifest(manifest: AssetManifest) {
    this.manifest = manifest;
  }

  private getUrl(path: string): string {
    if (this.manifest[path]) {
      return this.manifest[path].url;
    }
    return `${this.baseUrl}${path}`;
  }

  async prefetch(path: string, options: PrefetchOptions = {}): Promise<boolean> {
    const url = this.getUrl(path);

    if (this.cache.has(url)) {
      return this.cache.get(url)!.loaded;
    }

    if (this.loading.has(url)) {
      return this.loading.get(url)!;
    }

    const promise = this.loadAsset(url, options);
    this.loading.set(url, promise);

    try {
      const result = await promise;
      return result;
    } finally {
      this.loading.delete(url);
    }
  }

  private async loadAsset(url: string, options: PrefetchOptions): Promise<boolean> {
    const { priority = 'low', timeout = 10000, retries = 2 } = options;

    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const success = await this.tryLoad(url, priority, timeout);
        this.cache.set(url, {
          url,
          loaded: success,
          error: !success,
          timestamp: Date.now(),
        });
        return success;
      } catch {
        if (attempt === retries) {
          this.cache.set(url, {
            url,
            loaded: false,
            error: true,
            timestamp: Date.now(),
          });
          return false;
        }
        await new Promise(r => setTimeout(r, 1000 * (attempt + 1)));
      }
    }
    return false;
  }

  private tryLoad(url: string, priority: string, timeout: number): Promise<boolean> {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error('Timeout'));
      }, timeout);

      if (url.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i)) {
        const img = new Image();
        img.onload = () => {
          clearTimeout(timer);
          resolve(true);
        };
        img.onerror = () => {
          clearTimeout(timer);
          reject(new Error('Failed to load image'));
        };
        img.src = url;
      } else if (url.match(/\.(woff|woff2|ttf|otf)$/i)) {
        const font = new FontFace('TempFont', `url(${url})`);
        font.load().then(() => {
          clearTimeout(timer);
          document.fonts.add(font);
          resolve(true);
        }).catch(() => {
          clearTimeout(timer);
          reject(new Error('Failed to load font'));
        });
      } else if (url.match(/\.(mp3|ogg|wav)$/i)) {
        const audio = new Audio();
        audio.oncanplaythrough = () => {
          clearTimeout(timer);
          resolve(true);
        };
        audio.onerror = () => {
          clearTimeout(timer);
          reject(new Error('Failed to load audio'));
        };
        audio.src = url;
      } else {
        fetch(url, {
          method: 'HEAD',
          priority: priority === 'high' ? 'high' : 'low',
        }).then(response => {
          clearTimeout(timer);
          resolve(response.ok);
        }).catch(() => {
          clearTimeout(timer);
          reject(new Error('Failed to fetch'));
        });
      }
    });
  }

  async prefetchMultiple(paths: string[], options: PrefetchOptions = {}): Promise<boolean[]> {
    const promises = paths.map(path => this.prefetch(path, options));
    return Promise.all(promises);
  }

  async warmup(paths: string[]) {
    const lowPriority = paths.slice(0, Math.ceil(paths.length / 2));
    const highPriority = paths.slice(Math.ceil(paths.length / 2));

    await Promise.all([
      this.prefetchMultiple(highPriority, { priority: 'high' }),
      this.prefetchMultiple(lowPriority, { priority: 'low' }),
    ]);
  }

  isLoaded(path: string): boolean {
    const url = this.getUrl(path);
    const cached = this.cache.get(url);
    return cached?.loaded === true;
  }

  clearCache() {
    this.cache.clear();
  }

  getStats() {
    const entries = Array.from(this.cache.values());
    return {
      total: entries.length,
      loaded: entries.filter(e => e.loaded).length,
      failed: entries.filter(e => e.error).length,
      loading: this.loading.size,
    };
  }
}

let instance: AssetLoader | null = null;

export const getAssetLoader = (baseUrl?: string): AssetLoader => {
  if (!instance) {
    instance = new AssetLoader(baseUrl);
  }
  return instance;
};

export const preloadImage = (url: string): Promise<boolean> => {
  return getAssetLoader().prefetch(url, { priority: 'high' });
};

export const preloadImages = (urls: string[]): Promise<boolean[]> => {
  return getAssetLoader().prefetchMultiple(urls, { priority: 'low' });
};

export type { AssetManifest, PrefetchOptions, LoadedAsset };
export default AssetLoader;
