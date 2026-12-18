import type { CorpusEntry } from './corpus';
import { buildIndex, searchIndex, type InvertedIndex } from './searchIndex';
import { searchCorpus } from './fullTextSearch';
import type {
  FullTextReadyInfo,
  FullTextWorkerProgress,
  FullTextWorkerRequest,
  FullTextWorkerResponse,
  FullTextWorkerSearchResult,
} from './searchWorkerProtocol';
import { isFullTextWorkerRequest } from './searchWorkerProtocol';

/**
 * Full-text indexing worker.
 *
 * Builds the corpus/inverted index off the main thread and answers queries via
 * the typed protocol in `searchWorkerProtocol.ts`.
 *
 * Corpus loading:
 * - Production: fetches `assets/search-corpus.json`, a snapshot built from
 *   `corpus.ts` at build time by `src/plugins/lightweightIndexesPlugin.ts`.
 *   This keeps the worker chunk tiny (the ~15 MB+ of content modules are not
 *   bundled a second time into a worker graph) and lets JSON parsing happen in
 *   the worker.
 * - Development: imports `corpus.ts` on demand through Vite's dev server.
 *
 * NOTE: Dedicated workers do not expose `window`/`document`/`localStorage`;
 * only APIs available in workers are used here.
 */

interface WorkerScope {
  postMessage(message: FullTextWorkerResponse): void;
  addEventListener(
    type: 'message',
    listener: (event: MessageEvent<FullTextWorkerRequest>) => void
  ): void;
}

const scope = globalThis as unknown as WorkerScope;

const PROGRESS_THROTTLE_MS = 100;
const DEFAULT_SEARCH_LIMIT = 24;
const MAX_SEARCH_LIMIT = 100;
const CORPUS_SNAPSHOT_FILENAME = 'search-corpus.json';

let corpus: CorpusEntry[] | null = null;
let index: InvertedIndex | null = null;
let buildDurationMs: number | null = null;
let lastProgressAt = 0;
let buildPromise: Promise<{ corpus: CorpusEntry[]; index: InvertedIndex }> | null = null;
let requestQueue: Promise<void> = Promise.resolve();

function post(message: FullTextWorkerResponse): void {
  scope.postMessage(message);
}

function postProgress(id: number, progress: FullTextWorkerProgress): void {
  post({ id, type: 'progress', ...progress });
}

async function loadCorpusEntries(): Promise<CorpusEntry[]> {
  if (import.meta.env.DEV) {
    // Dev server compiles TS modules on demand. The specifier is a variable so
    // the production worker bundle never pulls the heavy corpus modules in.
    const devCorpusModulePath = './corpus.ts';
    const corpusModule = (await import(/* @vite-ignore */ devCorpusModulePath)) as {
      buildCorpus: (options?: { persist?: boolean }) => CorpusEntry[];
    };
    return corpusModule.buildCorpus({ persist: false });
  }

  const workerUrl = typeof self !== 'undefined' && self.location ? self.location.href : import.meta.url;
  const snapshotUrl = new URL(CORPUS_SNAPSHOT_FILENAME, workerUrl).href;
  const response = await fetch(snapshotUrl);
  if (!response.ok) {
    throw new Error(`全文语料快照加载失败（HTTP ${response.status}）`);
  }
  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('全文语料快照格式无效');
  }
  return data as CorpusEntry[];
}

async function ensureIndex(progressId: number | null): Promise<FullTextReadyInfo> {
  if (corpus && index) {
    return {
      totalDocuments: corpus.length,
      termsCount: index.terms.size,
      durationMs: buildDurationMs ?? 0,
    };
  }

  if (!buildPromise) {
    const startedAt = performance.now();
    buildPromise = (async () => {
      if (progressId !== null) {
        postProgress(progressId, {
          stage: 'loading',
          progress: 0,
          message: '正在加载全文语料…',
        });
      }

      const entries = await loadCorpusEntries();

      if (progressId !== null) {
        postProgress(progressId, {
          stage: 'corpus',
          progress: 0.12,
          message: '语料已就绪，正在构建倒排索引…',
          documentsDone: 0,
          documentsTotal: entries.length,
        });
      }

      lastProgressAt = 0;
      const builtIndex = buildIndex(entries, (done, docsTotal) => {
        if (progressId === null) return;
        const now = performance.now();
        if (done < docsTotal && now - lastProgressAt < PROGRESS_THROTTLE_MS) return;
        lastProgressAt = now;
        const ratio = docsTotal > 0 ? done / docsTotal : 1;
        postProgress(progressId, {
          stage: 'indexing',
          progress: 0.12 + ratio * 0.86,
          message: '正在构建倒排索引…',
          documentsDone: done,
          documentsTotal: docsTotal,
        });
      });

      corpus = entries;
      index = builtIndex;
      buildDurationMs = Math.round(performance.now() - startedAt);
      return { corpus: entries, index: builtIndex };
    })().catch((error: unknown) => {
      // Allow a later retry (e.g. transient network failure) to rebuild.
      buildPromise = null;
      throw error;
    });
  }

  const built = await buildPromise;
  return {
    totalDocuments: built.corpus.length,
    termsCount: built.index.terms.size,
    durationMs: buildDurationMs ?? 0,
  };
}

function handleSearch(id: number, query: string, limit?: number): void {
  const startedAt = performance.now();
  if (!corpus || !index) {
    throw new Error('全文索引尚未就绪');
  }

  const trimmed = typeof query === 'string' ? query.trim() : '';
  const safeLimit = Math.min(
    Math.max(1, typeof limit === 'number' && Number.isFinite(limit) ? Math.floor(limit) : DEFAULT_SEARCH_LIMIT),
    MAX_SEARCH_LIMIT
  );

  let results: FullTextWorkerSearchResult[] = [];
  if (trimmed) {
    // Mirror the primary engine path (`services/search/index.ts`): inverted
    // index first, linear BM25 scan only when the index returns nothing.
    results = searchIndex(index, trimmed, corpus)
      .slice(0, safeLimit)
      .map(result => ({
        entry: result.entry,
        score: result.score,
        highlights: [],
        snippet: result.entry.content.slice(0, 200),
      }));

    if (results.length === 0) {
      results = searchCorpus(corpus, { query: trimmed, limit: safeLimit });
    }
  }

  post({
    id,
    type: 'results',
    query: trimmed,
    results,
    durationMs: Math.max(0, Math.round(performance.now() - startedAt)),
    totalDocuments: corpus.length,
  });
}

async function handleRequest(request: FullTextWorkerRequest): Promise<void> {
  try {
    if (request.type === 'init') {
      const info = await ensureIndex(request.id);
      post({ id: request.id, type: 'ready', ...info });
      return;
    }

    if (!corpus || !index) {
      await ensureIndex(null);
    }
    handleSearch(request.id, request.query, request.limit);
  } catch (error) {
    post({
      id: request.id,
      type: 'error',
      phase: request.type === 'init' ? 'init' : 'search',
      message: error instanceof Error ? error.message : String(error),
    });
  }
}

scope.addEventListener('message', (event: MessageEvent<FullTextWorkerRequest>) => {
  const request: unknown = event.data;
  if (!isFullTextWorkerRequest(request)) return;
  // Serialise requests so init/search never race on shared corpus/index state.
  requestQueue = requestQueue.then(() => handleRequest(request));
});
