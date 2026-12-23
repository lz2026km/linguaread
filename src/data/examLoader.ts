import type { ExamPaper } from './exams'
import { createShardCorpus } from './shardCorpus'
import {
  examShardManifest,
  examShards,
  examsIndex,
  practiceExamsIndex,
} from 'virtual:linguaread-exam-shards'

/**
 * Metadata-only exam rows for the paper list pages (id/title/level/question
 * count/duration…). Importing these never pulls a question body into the
 * bundle.
 */
export { examsIndex, practiceExamsIndex }

/** Adapt the generated shard loaders to plain exam paper arrays. */
const examShardLoaders: Record<number, () => Promise<readonly ExamPaper[]>> = {}
for (const [shard, load] of Object.entries(examShards)) {
  examShardLoaders[Number(shard)] = () => load().then((module) => module.exams)
}

const examCorpus = createShardCorpus<string, ExamPaper>(
  examShardManifest,
  examShardLoaders,
  (exam) => exam.id,
)

/**
 * Resolve one full exam paper (with its questions) from its shard. Only the
 * shard containing `id` is downloaded and parsed; the shard promise is shared
 * by every paper in it. Resolves `undefined` when the id is unknown.
 */
export function loadExamById(id: string): Promise<ExamPaper | undefined> {
  return examCorpus.load(id)
}

/** Resolve one shard by index (memoised, shared with `loadExamById`). */
export function loadExamShard(shard: number): Promise<readonly ExamPaper[]> {
  return examCorpus.loadShard(shard)
}
