import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  FullTextCancelledError,
  FullTextWorkerClient,
  FullTextWorkerError,
  getSharedFullTextClient,
  isFullTextCancelledError,
  peekSharedFullTextClient,
  resetSharedFullTextClient,
} from '../fullTextClient';
import { clearAnalytics, getSearchAnalyticsSummary } from '../searchAnalytics';
import type {
  FullTextWorkerRequest,
  FullTextWorkerResponse,
  FullTextWorkerSearchResult,
} from '../searchWorkerProtocol';

class FakeWorker {
  static instances: FakeWorker[] = [];

  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: ((event: ErrorEvent) => void) | null = null;
  onmessageerror: ((event: MessageEvent) => void) | null = null;
  posted: FullTextWorkerRequest[] = [];
  terminated = false;

  constructor() {
    FakeWorker.instances.push(this);
  }

  postMessage(request: FullTextWorkerRequest): void {
    this.posted.push(request);
  }

  terminate(): void {
    this.terminated = true;
  }

  emit(message: FullTextWorkerResponse): void {
    this.onmessage?.({ data: message } as MessageEvent);
  }

  fail(message: string): void {
    this.onerror?.({ message } as ErrorEvent);
  }
}

function makeResult(id: string, title: string): FullTextWorkerSearchResult {
  return {
    entry: {
      id,
      type: 'grammar',
      title,
      titleZh: '语法条目',
      content: `${title} grammar explanation for learners.`,
      level: 'junior',
      category: 'grammar',
      tags: ['grammar'],
      metadata: {},
    },
    score: 3.5,
    highlights: [],
    snippet: `${title} grammar explanation for learners.`,
  };
}

function createClient(): { client: FullTextWorkerClient; workers: FakeWorker[] } {
  const client = new FullTextWorkerClient({
    createWorker: () => new FakeWorker() as unknown as Worker,
  });
  return { client, workers: FakeWorker.instances };
}

async function flushMicrotasks(): Promise<void> {
  await Promise.resolve();
  await Promise.resolve();
}

describe('FullTextWorkerClient', () => {
  beforeEach(() => {
    FakeWorker.instances = [];
    clearAnalytics();
    resetSharedFullTextClient();
  });

  afterEach(() => {
    clearAnalytics();
    resetSharedFullTextClient();
  });

  it('posts init, forwards progress, resolves ready info and runs searches', async () => {
    const { client, workers } = createClient();
    const onProgress = vi.fn();

    const readyPromise = client.ensureReady(onProgress);
    expect(workers).toHaveLength(1);
    const worker = workers[0];
    expect(worker.posted).toEqual([{ id: 1, type: 'init' }]);

    worker.emit({
      id: 1,
      type: 'progress',
      stage: 'indexing',
      progress: 0.5,
      message: '正在构建倒排索引…',
      documentsDone: 50,
      documentsTotal: 100,
    });
    expect(onProgress).toHaveBeenCalledWith({
      stage: 'indexing',
      progress: 0.5,
      message: '正在构建倒排索引…',
      documentsDone: 50,
      documentsTotal: 100,
    });

    worker.emit({ id: 1, type: 'ready', totalDocuments: 100, termsCount: 4200, durationMs: 321 });
    await expect(readyPromise).resolves.toEqual({
      totalDocuments: 100,
      termsCount: 4200,
      durationMs: 321,
    });
    expect(client.isReady).toBe(true);
    expect(client.info?.totalDocuments).toBe(100);

    const searchPromise = client.search('grammar', 10);
    await flushMicrotasks();
    const searchRequest = worker.posted.find((request) => request.type === 'search');
    expect(searchRequest).toMatchObject({ type: 'search', query: 'grammar', limit: 10 });

    const result = makeResult('grammar-1', 'Grammar Basics');
    worker.emit({
      id: searchRequest!.id,
      type: 'results',
      query: 'grammar',
      results: [result],
      durationMs: 7,
      totalDocuments: 100,
    });

    const outcome = await searchPromise;
    expect(outcome.results).toHaveLength(1);
    expect(outcome.results[0].entry.id).toBe('grammar-1');
    expect(outcome.durationMs).toBe(7);
    expect(outcome.totalDocuments).toBe(100);
    expect(outcome.stats?.totalSearches).toBe(1);
    expect(outcome.stats?.averageResultsPerQuery).toBe(1);
    expect(getSearchAnalyticsSummary().totalSearches).toBe(1);
  });

  it('waits for the index build before sending a queued search request', async () => {
    const { client, workers } = createClient();
    const searchPromise = client.search('tense');
    expect(workers).toHaveLength(1);
    const worker = workers[0];
    // Only the init request is sent until the worker reports ready.
    expect(worker.posted).toEqual([{ id: 1, type: 'init' }]);
    await flushMicrotasks();
    expect(worker.posted.some((request) => request.type === 'search')).toBe(false);

    worker.emit({ id: 1, type: 'ready', totalDocuments: 12, termsCount: 99, durationMs: 40 });
    await flushMicrotasks();

    const searchRequest = worker.posted.find((request) => request.type === 'search');
    expect(searchRequest).toMatchObject({ type: 'search', query: 'tense', limit: 24 });
    worker.emit({
      id: searchRequest!.id,
      type: 'results',
      query: 'tense',
      results: [],
      durationMs: 3,
      totalDocuments: 12,
    });
    const outcome = await searchPromise;
    expect(outcome.results).toEqual([]);
    expect(outcome.totalDocuments).toBe(12);
  });

  it('does not create a worker for an empty query', async () => {
    const { client, workers } = createClient();
    const outcome = await client.search('   ');
    expect(outcome.results).toEqual([]);
    expect(outcome.durationMs).toBe(0);
    expect(workers).toHaveLength(0);
  });

  it('cancel terminates the worker, rejects pending init with a cancelled error, and allows a retry', async () => {
    const { client, workers } = createClient();
    const onProgress = vi.fn();
    const readyPromise = client.ensureReady(onProgress);

    client.cancel();

    await expect(readyPromise).rejects.toBeInstanceOf(FullTextCancelledError);
    await readyPromise.catch((error: unknown) => {
      expect(isFullTextCancelledError(error)).toBe(true);
    });
    const firstWorker = workers[0];
    expect(firstWorker.terminated).toBe(true);
    expect(firstWorker.onmessage).toBeNull();
    expect(client.isReady).toBe(false);

    const retryPromise = client.ensureReady();
    expect(workers).toHaveLength(2);
    const secondWorker = workers[1];
    expect(secondWorker.posted).toEqual([{ id: 2, type: 'init' }]);
    secondWorker.emit({
      id: 2,
      type: 'ready',
      totalDocuments: 5,
      termsCount: 20,
      durationMs: 10,
    });
    await expect(retryPromise).resolves.toMatchObject({ totalDocuments: 5 });
  });

  it('cancel rejects an in-flight search and ignores late worker messages', async () => {
    const { client, workers } = createClient();
    const readyPromise = client.ensureReady();
    const worker = workers[0];
    worker.emit({ id: 1, type: 'ready', totalDocuments: 3, termsCount: 9, durationMs: 5 });
    await readyPromise;

    const searchPromise = client.search('grammar');
    await flushMicrotasks();
    const searchRequest = worker.posted.find((request) => request.type === 'search');
    expect(searchRequest).toBeDefined();

    client.cancel();
    await expect(searchPromise).rejects.toBeInstanceOf(FullTextCancelledError);
    expect(worker.terminated).toBe(true);

    // Late results arriving after cancel are ignored.
    expect(() =>
      worker.emit({
        id: searchRequest!.id,
        type: 'results',
        query: 'grammar',
        results: [makeResult('grammar-9', 'Late')],
        durationMs: 1,
        totalDocuments: 3,
      })
    ).not.toThrow();
    expect(getSearchAnalyticsSummary().totalSearches).toBe(0);
  });

  it('rejects pending work when the worker crashes and retries on a new worker', async () => {
    const { client, workers } = createClient();
    const readyPromise = client.ensureReady();
    const firstWorker = workers[0];

    firstWorker.fail('worker crashed');

    await expect(readyPromise).rejects.toBeInstanceOf(FullTextWorkerError);
    await expect(readyPromise).rejects.toThrow('worker crashed');
    expect(firstWorker.terminated).toBe(true);
    expect(client.isReady).toBe(false);

    const retry = client.ensureReady();
    expect(workers).toHaveLength(2);
    workers[1].emit({ id: 2, type: 'ready', totalDocuments: 8, termsCount: 50, durationMs: 12 });
    await expect(retry).resolves.toMatchObject({ totalDocuments: 8, termsCount: 50 });
  });

  it('rejects when the worker reports an init error', async () => {
    const { client, workers } = createClient();
    const readyPromise = client.ensureReady();
    const worker = workers[0];

    worker.emit({ id: 1, type: 'error', phase: 'init', message: '语料加载失败' });

    await expect(readyPromise).rejects.toBeInstanceOf(FullTextWorkerError);
    await expect(readyPromise).rejects.toThrow('语料加载失败');
    expect(worker.terminated).toBe(true);
    expect(client.isReady).toBe(false);
  });

  it('surfaces search errors without killing the worker', async () => {
    const { client, workers } = createClient();
    const readyPromise = client.ensureReady();
    const worker = workers[0];
    worker.emit({ id: 1, type: 'ready', totalDocuments: 4, termsCount: 10, durationMs: 6 });
    await readyPromise;

    const searchPromise = client.search('grammar');
    await flushMicrotasks();
    const searchRequest = worker.posted.find((request) => request.type === 'search');
    worker.emit({ id: searchRequest!.id, type: 'error', phase: 'search', message: '检索失败' });

    await expect(searchPromise).rejects.toThrow('检索失败');
    expect(worker.terminated).toBe(false);
    expect(client.isReady).toBe(true);
  });

  it('rejects ensureReady when the Worker constructor throws', async () => {
    const client = new FullTextWorkerClient({
      createWorker: () => {
        throw new Error('Worker blocked by CSP');
      },
    });
    const readyPromise = client.ensureReady();
    await expect(readyPromise).rejects.toBeInstanceOf(FullTextWorkerError);
    await expect(readyPromise).rejects.toThrow('无法创建全文索引 Worker');
    expect(client.isReady).toBe(false);
  });

  it('exposes a resettable shared client singleton', () => {
    const first = getSharedFullTextClient();
    expect(getSharedFullTextClient()).toBe(first);
    expect(peekSharedFullTextClient()).toBe(first);

    resetSharedFullTextClient();
    expect(peekSharedFullTextClient()).toBeNull();
    const second = getSharedFullTextClient();
    expect(second).not.toBe(first);
  });
});
