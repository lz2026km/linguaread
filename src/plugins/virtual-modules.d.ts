declare module 'virtual:linguaread-reading-corpus' {
  import type { ReadingComprehension } from '../data/reading/readingComprehensions'

  export const readingCorpus: ReadingComprehension[]
  export const READING_LEVELS: Array<{ id: string; name: string; nameZh: string }>
}

declare module 'virtual:linguaread-reading-index' {
  import type { ReadingIndexEntry } from './readingCorpusPlugin'

  export const readingIndex: ReadingIndexEntry[]
  export const READING_LEVELS: Array<{ id: string; name: string; nameZh: string }>
}

declare module 'virtual:linguaread-article-shards' {
  import type { Article } from '../types'

  /** Article id -> shard index. */
  export const articleShardManifest: Record<string, number>
  /** Shard index -> loader for that shard's articles. */
  export const articleShards: Record<number, () => Promise<{ articles: Article[] }>>
}

declare module 'virtual:linguaread-article-shard-*' {
  import type { Article } from '../types'

  export const articles: Article[]
}

declare module 'virtual:linguaread-course-shards' {
  import type { Course } from '../types'
  import type { CourseIndexEntry } from './shardedCorpusPlugin'

  /** Course id -> shard index. */
  export const courseShardManifest: Record<string, number>
  /** Shard index -> loader for that shard's courses (each with its units). */
  export const courseShards: Record<number, () => Promise<{ courses: Course[] }>>
  /** Metadata-only rows for the course list page (no unit bodies). */
  export const coursesIndex: CourseIndexEntry[]
}

declare module 'virtual:linguaread-course-shard-*' {
  import type { Course } from '../types'

  export const courses: Course[]
}
