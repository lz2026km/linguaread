/**
 * Small helper for corpora that are split into independently loadable shards.
 *
 * A sharded corpus keeps the full content out of the first-load graph: the
 * caller only needs one key (an article id, a course id) and this helper
 * fetches the shard that contains it. Shard promises and per-shard key maps
 * are memoised, so opening five articles that live in the same shard
 * downloads and indexes that shard exactly once.
 */

/** Loads one shard's items (normally a dynamic `import()` of a chunk). */
export type ShardLoader<Item> = () => Promise<readonly Item[]>;

export interface ShardCorpus<Key extends string, Item> {
  /** Resolve one item by key. Resolves `undefined` when the key is unknown. */
  load: (key: Key) => Promise<Item | undefined>;
  /** Resolve one shard by index (memoised, shared with `load`). */
  loadShard: (shard: number) => Promise<readonly Item[]>;
}

function hasOwn(target: object, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(target, key);
}

/**
 * Create a sharded corpus reader.
 *
 * - `manifest` maps a key to its shard index.
 * - `loaders` maps a shard index to its loader.
 * - `extract` reads the key back out of a loaded item.
 *
 * Behaviour:
 * - One shard = one loader call. Concurrent and later callers share it.
 * - Unknown keys resolve to `undefined` without touching any loader.
 * - A loader rejection is propagated to every waiter, and the failed shard is
 *   evicted from the cache so the next call retries it from scratch.
 * - Duplicate keys inside one shard keep the last item (the map is filled in
 *   shard order).
 */
export function createShardCorpus<Key extends string, Item>(
  manifest: Readonly<Record<string, number>>,
  loaders: Readonly<Record<number, ShardLoader<Item>>>,
  extract: (item: Item) => Key,
): ShardCorpus<Key, Item> {
  const shardPromises = new Map<number, Promise<readonly Item[]>>();
  const shardIndexes = new Map<number, Map<Key, Item>>();

  const indexShard = (shard: number, items: readonly Item[]): Map<Key, Item> => {
    const cached = shardIndexes.get(shard);
    if (cached) return cached;
    const index = new Map<Key, Item>();
    for (const item of items) index.set(extract(item), item);
    shardIndexes.set(shard, index);
    return index;
  };

  const loadShard = (shard: number): Promise<readonly Item[]> => {
    const cached = shardPromises.get(shard);
    if (cached) return cached;

    const loader = hasOwn(loaders, String(shard)) ? loaders[shard] : undefined;
    if (typeof loader !== 'function') {
      return Promise.reject(new Error(`[shard-corpus] no loader registered for shard ${shard}`));
    }

    // Defer the loader so a synchronous throw is still reported as a rejection.
    const promise = Promise.resolve()
      .then(loader)
      .then((items) => {
        indexShard(shard, items);
        return items;
      })
      .catch((error: unknown) => {
        // Forget the failed attempt: a later call retries this shard.
        shardPromises.delete(shard);
        shardIndexes.delete(shard);
        throw error;
      });

    shardPromises.set(shard, promise);
    return promise;
  };

  const load = async (key: Key): Promise<Item | undefined> => {
    const shard = hasOwn(manifest, key) ? manifest[key] : undefined;
    if (typeof shard !== 'number') return undefined;

    const indexed = shardIndexes.get(shard);
    if (indexed) return indexed.get(key);

    const items = await loadShard(shard);
    return indexShard(shard, items).get(key);
  };

  return { load, loadShard };
}
