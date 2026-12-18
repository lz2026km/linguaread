import type { SearchResult as EngineSearchResult } from './fullTextSearch';

/**
 * Typed protocol between the main thread (`fullTextClient.ts`) and the
 * full-text indexing worker (`searchWorker.ts`).
 *
 * All heavy corpus modules are statically imported by the worker only; the
 * main thread never evaluates them when the worker path is active.
 */

export type FullTextWorkerStage = 'loading' | 'corpus' | 'indexing';

export interface FullTextWorkerProgress {
  stage: FullTextWorkerStage;
  /** Normalised 0..1 progress when known; null means indeterminate. */
  progress: number | null;
  message: string;
  documentsDone?: number;
  documentsTotal?: number;
}

export interface FullTextReadyInfo {
  totalDocuments: number;
  termsCount: number;
  durationMs: number;
}

export type FullTextWorkerSearchResult = EngineSearchResult;

export interface FullTextWorkerSearchOutcome {
  results: FullTextWorkerSearchResult[];
  durationMs: number;
  totalDocuments: number;
  stats: import('./searchAnalytics').SearchAnalyticsSummary | null;
}

export type FullTextWorkerRequest =
  | { id: number; type: 'init' }
  | { id: number; type: 'search'; query: string; limit?: number };

export type FullTextWorkerResponse =
  | ({ id: number; type: 'progress' } & FullTextWorkerProgress)
  | ({ id: number; type: 'ready' } & FullTextReadyInfo)
  | {
      id: number;
      type: 'results';
      query: string;
      results: FullTextWorkerSearchResult[];
      durationMs: number;
      totalDocuments: number;
    }
  | { id: number; type: 'error'; phase: 'init' | 'search'; message: string };

const RESPONSE_TYPES = new Set(['progress', 'ready', 'results', 'error']);

export function isFullTextWorkerResponse(value: unknown): value is FullTextWorkerResponse {
  if (!value || typeof value !== 'object') return false;
  const record = value as { id?: unknown; type?: unknown };
  return typeof record.id === 'number' && typeof record.type === 'string' && RESPONSE_TYPES.has(record.type);
}

export function isFullTextWorkerRequest(value: unknown): value is FullTextWorkerRequest {
  if (!value || typeof value !== 'object') return false;
  const record = value as { id?: unknown; type?: unknown };
  return (
    typeof record.id === 'number' && (record.type === 'init' || record.type === 'search')
  );
}
