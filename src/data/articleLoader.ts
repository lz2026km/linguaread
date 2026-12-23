import type { Article } from '../types'
import { createShardCorpus } from './shardCorpus'
import { articleShardManifest, articleShards } from 'virtual:linguaread-article-shards'

/** Adapt the generated shard loaders to plain article arrays. */
const articleShardLoaders: Record<number, () => Promise<readonly Article[]>> = {}
for (const [shard, load] of Object.entries(articleShards)) {
  articleShardLoaders[Number(shard)] = () => load().then((module) => module.articles)
}

const articleCorpus = createShardCorpus<string, Article>(
  articleShardManifest,
  articleShardLoaders,
  (article) => article.id,
)

/**
 * Resolve one article from its shard. Only the shard containing `id` is
 * downloaded and parsed; the shard promise is shared by every article in it.
 * Resolves `undefined` when the id is not part of the bundled corpus.
 */
export function loadArticleById(id: string): Promise<Article | undefined> {
  return articleCorpus.load(id)
}
