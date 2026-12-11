declare module 'virtual:linguaread-reading-corpus' {
  import type { ReadingComprehension } from '../data/reading/readingComprehensions'

  export const readingCorpus: ReadingComprehension[]
  export const READING_LEVELS: Array<{ id: string; name: string; nameZh: string }>
}
