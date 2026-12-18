import {
  getSearchAnalyticsSummary,
  trackSearch as trackSearchAnalytics,
  trackSearchDuration,
  type SearchAnalyticsSummary,
} from './searchAnalytics';
import {
  isFullTextWorkerResponse,
  type FullTextReadyInfo,
  type FullTextWorkerProgress,
  type FullTextWorkerRequest,
  type FullTextWorkerSearchOutcome,
  type FullTextWorkerSearchResult,
} from './searchWorkerProtocol';

export type {
  FullTextReadyInfo,
  FullTextWorkerProgress,
  FullTextWorkerSearchOutcome,
  FullTextWorkerSearchResult,
};

export type FullTextProgressListener = (progress: FullTextWorkerProgress) => void;

/** Raised when the caller cancels an in-flight index build / search. */
export class FullTextCancelledError extends Error {
  constructor(message = '全文索引构建已取消') {
    super(message);
    this.name = 'FullTextCancelledError';
  }
}

/** Raised when the worker cannot be created, crashes, or reports an error. */
export class FullTextWorkerError extends Error {
  constructor(message: string, cause?: unknown) {
    super(message);
    this.name = 'FullTextWorkerError';
    if (cause !== undefined) {
      (this as { cause?: unknown }).cause = cause;
    }
  }
}

export function isFullTextCancelledError(error: unknown): error is FullTextCancelledError {
  if (error instanceof FullTextCancelledError) return true;
  return (
    !!error &&
    typeof error === 'object' &&
    (error as { name?: string }).name === 'FullTextCancelledError'
  );
}

export type FullTextWorkerFactory = () => Worker;

interface PendingInit {
  id: number;
  resolve: (info: FullTextReadyInfo) => void;
  reject: (error: Error) => void;
}

interface PendingSearch {
  query: string;
  resolve: (outcome: FullTextWorkerSearchOutcome) => void;
  reject: (error: Error) => void;
}

function createBrowserWorker(): Worker {
  // Vite detects this exact pattern and emits a dedicated worker chunk.
  return new Worker(new URL('./searchWorker.ts', import.meta.url), { type: 'module' });
}

/**
 * Async, worker-backed full-text search client.
 *
 * The main thread only exchanges small structured-clone messages with the
 * worker; corpus construction and inverted-index building happen in
 * `searchWorker.ts`. On cancel/error the worker is terminated and every pending
 * promise is rejected, so late results can never overwrite newer UI state.
 */
export class FullTextWorkerClient {
  private readonly createWorker: FullTextWorkerFactory;
  private worker: Worker | null = null;
  private readyInfo: FullTextReadyInfo | null = null;
  private readyPromise: Promise<FullTextReadyInfo> | null = null;
  private pendingInit: PendingInit | null = null;
  private readonly pendingSearches = new Map<number, PendingSearch>();
  private readonly progressListeners = new Set<FullTextProgressListener>();
  private nextRequestId = 1;

  constructor(options: { createWorker?: FullTextWorkerFactory } = {}) {
    this.createWorker = options.createWorker ?? createBrowserWorker;
  }

  static isSupported(): boolean {
    return typeof Worker !== 'undefined';
  }

  get isReady(): boolean {
    return this.readyInfo !== null && this.worker !== null;
  }

  get info(): FullTextReadyInfo | null {
    return this.readyInfo;
  }

  /**
   * Start (or join) the corpus/index build in the worker.
   * Resolves with document/term counts once the inverted index is ready.
   */
  ensureReady(onProgress?: FullTextProgressListener): Promise<FullTextReadyInfo> {
    if (this.readyInfo) return Promise.resolve(this.readyInfo);
    if (onProgress) this.progressListeners.add(onProgress);
    if (this.readyPromise) return this.readyPromise;

    let worker: Worker;
    try {
      worker = this.createWorker();
    } catch (error) {
      this.progressListeners.clear();
      return Promise.reject(new FullTextWorkerError('无法创建全文索引 Worker', error));
    }
    if (!worker) {
      this.progressListeners.clear();
      return Promise.reject(new FullTextWorkerError('全文索引 Worker 不可用'));
    }

    const initId = this.nextRequestId++;
    const promise = new Promise<FullTextReadyInfo>((resolve, reject) => {
      this.pendingInit = { id: initId, resolve, reject };
    });
    this.worker = worker;
    this.readyPromise = promise;

    worker.onmessage = (event: MessageEvent) => {
      this.handleMessage(event?.data);
    };
    worker.onerror = (event: ErrorEvent) => {
      this.handleWorkerFailure(event?.message || '全文索引 Worker 运行出错');
    };
    worker.onmessageerror = () => {
      this.handleWorkerFailure('全文索引 Worker 消息解析失败');
    };

    try {
      this.postMessage({ id: initId, type: 'init' });
    } catch (error) {
      this.handleWorkerFailure(
        error instanceof Error ? error.message : '无法向全文索引 Worker 发送初始化请求',
        error
      );
    }

    return promise;
  }

  /**
   * Run a full-text query in the worker. Waits for the index build to finish
   * first, then sends a search request. Analytics are recorded on the main
   * thread so the existing stats panel keeps working.
   */
  search(query: string, limit = 24): Promise<FullTextWorkerSearchOutcome> {
    const trimmed = typeof query === 'string' ? query.trim() : '';
    if (!trimmed) {
      return Promise.resolve({
        results: [],
        durationMs: 0,
        totalDocuments: this.readyInfo?.totalDocuments ?? 0,
        stats: readAnalyticsSummary(),
      });
    }

    const safeLimit = Math.min(Math.max(1, Math.floor(limit)), 100);
    return this.ensureReady().then(
      () =>
        new Promise<FullTextWorkerSearchOutcome>((resolve, reject) => {
          if (!this.worker) {
            reject(new FullTextWorkerError('全文索引 Worker 不可用'));
            return;
          }
          const id = this.nextRequestId++;
          this.pendingSearches.set(id, { query: trimmed, resolve, reject });
          try {
            this.postMessage({ id, type: 'search', query: trimmed, limit: safeLimit });
          } catch (error) {
            this.pendingSearches.delete(id);
            reject(
              error instanceof Error
                ? error
                : new FullTextWorkerError('无法向全文索引 Worker 发送检索请求')
            );
          }
        })
    );
  }

  /**
   * Terminate the worker and reject every in-flight request with
   * `FullTextCancelledError`. A later `ensureReady()` starts a fresh worker.
   */
  cancel(): void {
    const init = this.pendingInit;
    const pending = Array.from(this.pendingSearches.values());
    this.pendingInit = null;
    this.pendingSearches.clear();
    this.progressListeners.clear();
    this.readyPromise = null;
    this.readyInfo = null;
    this.terminateWorker();

    const error = new FullTextCancelledError();
    init?.reject(error);
    for (const item of pending) item.reject(error);
  }

  dispose(): void {
    this.cancel();
  }

  private postMessage(request: FullTextWorkerRequest): void {
    if (!this.worker) throw new FullTextWorkerError('全文索引 Worker 不可用');
    this.worker.postMessage(request);
  }

  private handleMessage(raw: unknown): void {
    if (!isFullTextWorkerResponse(raw)) return;
    const message = raw;

    switch (message.type) {
      case 'progress': {
        if (!this.pendingInit || message.id !== this.pendingInit.id) return;
        const progress: FullTextWorkerProgress = {
          stage: message.stage,
          progress: message.progress,
          message: message.message,
          documentsDone: message.documentsDone,
          documentsTotal: message.documentsTotal,
        };
        for (const listener of this.progressListeners) {
          try {
            listener(progress);
          } catch {
            // A faulty progress listener must never break the protocol.
          }
        }
        return;
      }
      case 'ready': {
        const init = this.pendingInit;
        if (!init || message.id !== init.id) return;
        this.pendingInit = null;
        const info: FullTextReadyInfo = {
          totalDocuments: message.totalDocuments,
          termsCount: message.termsCount,
          durationMs: message.durationMs,
        };
        this.readyInfo = info;
        this.progressListeners.clear();
        init.resolve(info);
        return;
      }
      case 'results': {
        const pending = this.pendingSearches.get(message.id);
        if (!pending) return;
        this.pendingSearches.delete(message.id);
        const results = Array.isArray(message.results) ? message.results : [];
        const query = typeof message.query === 'string' && message.query ? message.query : pending.query;
        try {
          trackSearchAnalytics(query, results.length);
          trackSearchDuration(query, message.durationMs);
        } catch {
          // Analytics is best-effort and must not break search.
        }
        pending.resolve({
          results,
          durationMs: Number.isFinite(message.durationMs) ? message.durationMs : 0,
          totalDocuments: Number.isFinite(message.totalDocuments) ? message.totalDocuments : 0,
          stats: readAnalyticsSummary(),
        });
        return;
      }
      case 'error': {
        const error = new FullTextWorkerError(message.message || '全文索引 Worker 返回错误');
        if (this.pendingInit && message.id === this.pendingInit.id) {
          this.handleWorkerFailure(error.message, error);
          return;
        }
        const pending = this.pendingSearches.get(message.id);
        if (pending) {
          this.pendingSearches.delete(message.id);
          pending.reject(error);
        }
        return;
      }
    }
  }

  private handleWorkerFailure(message: string, cause?: unknown): void {
    const error =
      cause instanceof FullTextWorkerError
        ? cause
        : new FullTextWorkerError(message, cause);
    const init = this.pendingInit;
    const pending = Array.from(this.pendingSearches.values());
    this.pendingInit = null;
    this.pendingSearches.clear();
    this.progressListeners.clear();
    this.readyPromise = null;
    this.readyInfo = null;
    this.terminateWorker();

    init?.reject(error);
    for (const item of pending) item.reject(error);
  }

  private terminateWorker(): void {
    const worker = this.worker;
    this.worker = null;
    if (!worker) return;
    try {
      worker.onmessage = null;
      worker.onerror = null;
      worker.onmessageerror = null;
    } catch {
      // Some Worker implementations expose read-only handlers.
    }
    try {
      worker.terminate();
    } catch {
      // Termination is best-effort; the worker is already detached.
    }
  }
}

function readAnalyticsSummary(): SearchAnalyticsSummary | null {
  try {
    return getSearchAnalyticsSummary();
  } catch {
    return null;
  }
}

export function isFullTextWorkerSupported(): boolean {
  return typeof Worker !== 'undefined';
}

let sharedClient: FullTextWorkerClient | null = null;

/** Shared client so navigating away and back reuses the warm worker/index. */
export function getSharedFullTextClient(): FullTextWorkerClient {
  if (!sharedClient) sharedClient = new FullTextWorkerClient();
  return sharedClient;
}

export function peekSharedFullTextClient(): FullTextWorkerClient | null {
  return sharedClient;
}

/** Cancel + drop the shared client (used by tests and hard resets). */
export function resetSharedFullTextClient(): void {
  if (sharedClient) sharedClient.cancel();
  sharedClient = null;
}
