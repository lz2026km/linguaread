import type { Course, CourseUnit } from '../types'
import { createShardCorpus } from './shardCorpus'
import {
  courseShardManifest,
  courseShards,
  coursesIndex,
} from 'virtual:linguaread-course-shards'

/**
 * Metadata-only course rows (id/title/level/unit count/unit titles…) for the
 * list page. Importing this never pulls a single unit body into the bundle.
 */
export { coursesIndex }

/** Adapt the generated shard loaders to plain course arrays. */
const courseShardLoaders: Record<number, () => Promise<readonly Course[]>> = {}
for (const [shard, load] of Object.entries(courseShards)) {
  courseShardLoaders[Number(shard)] = () => load().then((module) => module.courses)
}

const courseCorpus = createShardCorpus<string, Course>(
  courseShardManifest,
  courseShardLoaders,
  (course) => course.id,
)

/**
 * Resolve one full course (with its units) from its shard. Each course lives
 * in its own shard, so opening a course never parses the other ~17 MB.
 */
export function loadCourseById(id: string): Promise<Course | undefined> {
  return courseCorpus.load(id)
}

/** Resolve one unit inside a course (loads only that course's shard). */
export async function loadUnitById(
  courseId: string,
  unitId: string,
): Promise<CourseUnit | undefined> {
  const course = await loadCourseById(courseId)
  return course?.units.find((unit) => unit.id === unitId)
}
