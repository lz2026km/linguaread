import { describe, expect, it, vi } from 'vitest';
import { createShardCorpus } from '../shardCorpus';

interface Item {
  id: string;
  text: string;
}

const item = (id: string, text = `body ${id}`): Item => ({ id, text });

const manifest = { a1: 0, a2: 0, b1: 1, b2: 1 };

function setup() {
  const loaders = {
    0: vi.fn(() => Promise.resolve([item('a1'), item('a2')])),
    1: vi.fn(() => Promise.resolve([item('b1'), item('b2')])),
  };
  const corpus = createShardCorpus<string, Item>(manifest, loaders, (entry) => entry.id);
  return { corpus, loaders };
}

describe('createShardCorpus', () => {
  it('loads one shard once for many keys that live in it', async () => {
    const { corpus, loaders } = setup();
    const [a1, a2] = await Promise.all([corpus.load('a1'), corpus.load('a2')]);
    expect(a1).toEqual(item('a1'));
    expect(a2).toEqual(item('a2'));
    expect(loaders[0]).toHaveBeenCalledTimes(1);
    expect(loaders[1]).not.toHaveBeenCalled();
  });

  it('caches resolved shards across calls', async () => {
    const { corpus, loaders } = setup();
    await corpus.load('a1');
    await corpus.load('a1');
    await corpus.load('a2');
    expect(loaders[0]).toHaveBeenCalledTimes(1);
  });

  it('loads different shards independently', async () => {
    const { corpus, loaders } = setup();
    await corpus.load('a1');
    await corpus.load('b1');
    expect(loaders[0]).toHaveBeenCalledTimes(1);
    expect(loaders[1]).toHaveBeenCalledTimes(1);
  });

  it('resolves unknown keys to undefined without touching a loader', async () => {
    const { corpus, loaders } = setup();
    await expect(corpus.load('nope')).resolves.toBeUndefined();
    // Inherited object properties must not be mistaken for manifest keys.
    await expect(corpus.load('toString')).resolves.toBeUndefined();
    expect(loaders[0]).not.toHaveBeenCalled();
    expect(loaders[1]).not.toHaveBeenCalled();
  });

  it('propagates a loader failure and retries on the next call', async () => {
    const loader = vi
      .fn<() => Promise<readonly Item[]>>()
      .mockRejectedValueOnce(new Error('network down'))
      .mockResolvedValueOnce([item('a1')]);
    const corpus = createShardCorpus<string, Item>({ a1: 0 }, { 0: loader }, (entry) => entry.id);

    await expect(corpus.load('a1')).rejects.toThrow('network down');
    await expect(corpus.load('a1')).resolves.toEqual(item('a1'));
    expect(loader).toHaveBeenCalledTimes(2);
  });

  it('shares one failing promise between concurrent callers, then retries', async () => {
    const loader = vi
      .fn<() => Promise<readonly Item[]>>()
      .mockRejectedValueOnce(new Error('boom'))
      .mockResolvedValueOnce([item('a1'), item('a2')]);
    const corpus = createShardCorpus<string, Item>(manifest, { 0: loader }, (entry) => entry.id);

    const first = corpus.load('a1');
    const second = corpus.load('a2');
    await expect(first).rejects.toThrow('boom');
    await expect(second).rejects.toThrow('boom');
    expect(loader).toHaveBeenCalledTimes(1);

    await expect(corpus.load('a2')).resolves.toEqual(item('a2'));
    expect(loader).toHaveBeenCalledTimes(2);
  });

  it('rejects when the manifest points at a shard without a loader', async () => {
    const corpus = createShardCorpus<string, Item>({ a1: 7 }, {}, (entry) => entry.id);
    await expect(corpus.load('a1')).rejects.toThrow(/no loader registered for shard 7/);
  });

  it('exposes loadShard sharing the same promise as load', async () => {
    const { corpus, loaders } = setup();
    const shard = await corpus.loadShard(0);
    expect(shard.map((entry) => entry.id)).toEqual(['a1', 'a2']);
    await expect(corpus.load('a2')).resolves.toEqual(item('a2'));
    expect(loaders[0]).toHaveBeenCalledTimes(1);
  });

  it('keeps the last item when a shard has duplicate keys', async () => {
    const corpus = createShardCorpus<string, Item>(
      { x: 0 },
      { 0: () => Promise.resolve([item('x', 'first'), item('x', 'second')]) },
      (entry) => entry.id,
    );
    await expect(corpus.load('x')).resolves.toEqual(item('x', 'second'));
  });
});
