import { buildCorpus, type CorpusEntry } from './corpus';
import { searchCorpus, type SearchOptions, type SearchResult } from './fullTextSearch';

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const RATE_LIMIT = 30;
const RATE_WINDOW = 60 * 1000;
const rateLimitMap = new Map<string, RateLimitEntry>();

function checkRateLimit(clientId = 'default'): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(clientId);

  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(clientId, { count: 1, resetTime: now + RATE_WINDOW });
    return true;
  }

  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  return true;
}

function simulateDelay(min = 150, max = 450): Promise<void> {
  const delay = Math.random() * (max - min) + min;
  return new Promise(resolve => setTimeout(resolve, delay));
}

function shouldSimulateError(): boolean {
  return Math.random() < 0.02;
}

export async function searchEndpoint(
  query: string,
  options: SearchOptions = { query: '' },
  clientId = 'default'
): Promise<{ results: SearchResult[]; total: number; query: string }> {
  if (!checkRateLimit(clientId)) {
    throw new Error('RATE_LIMITED');
  }

  await simulateDelay();

  if (shouldSimulateError()) {
    throw new Error('SEARCH_ERROR');
  }

  const corpus = buildCorpus();
  const searchOptions: SearchOptions = {
    ...options,
    query,
    limit: options.limit || 20,
    offset: options.offset || 0,
  };

  const results = searchCorpus(corpus, searchOptions);

  return {
    results,
    total: results.length,
    query,
  };
}

export async function autocompleteEndpoint(
  query: string,
  limit = 5
): Promise<string[]> {
  if (!checkRateLimit()) return [];

  await simulateDelay(100, 200);

  const corpus = buildCorpus();
  const lower = query.toLowerCase();

  return corpus
    .filter(e =>
      e.title.toLowerCase().includes(lower) ||
      e.titleZh.includes(query)
    )
    .map(e => e.title)
    .slice(0, limit);
}

export function resetRateLimit(clientId = 'default'): void {
  rateLimitMap.delete(clientId);
}
