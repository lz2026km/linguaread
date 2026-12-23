import { createRequire } from 'node:module'
import path from 'node:path'
import type { Plugin } from 'vite'
import type { Article, Course } from '../types'
import type { ExamPaper } from '../data/exams'
import { getPracticeExamPapers } from '../data/exams/paperEnhancer'

/**
 * Sharded article/course/exam corpora.
 *
 * `src/data/articles.ts` (~17.7 MB after its preparation passes),
 * `src/data/courses.ts` (~17 MB) and `src/data/exams.ts` (~15 MB) are
 * evaluated ONCE at build/serve start. Their final runtime arrays are split
 * into small chunks and exposed as virtual modules:
 *
 *  - `virtual:linguaread-article-shards`
 *      `articleShardManifest` (article id -> shard) and `articleShards`
 *      (shard -> `() => import('virtual:linguaread-article-shard-<n>')`)
 *  - `virtual:linguaread-article-shard-<n>`     one shard's `articles`
 *  - `virtual:linguaread-course-shards`
 *      `courseShardManifest`, `courseShards` and `coursesIndex` (the
 *      metadata-only rows used by the course list page)
 *  - `virtual:linguaread-course-shard-<n>`      one shard's `courses`
 *  - `virtual:linguaread-exam-shards`
 *      `examShardManifest`, `examShards`, `examsIndex` and
 *      `practiceExamsIndex` (metadata-only rows for both exam list pages)
 *  - `virtual:linguaread-exam-shard-<n>`        one shard's `exams`
 *
 * Opening one article, course or exam paper now parses a few hundred KB
 * instead of the whole corpus. Source data and page behaviour are unchanged.
 */
export const ARTICLE_SHARD_COUNT = 64
export const EXAM_SHARD_COUNT = 64

const ARTICLE_SHARDS_VIRTUAL_ID = 'virtual:linguaread-article-shards'
const COURSE_SHARDS_VIRTUAL_ID = 'virtual:linguaread-course-shards'
const EXAM_SHARDS_VIRTUAL_ID = 'virtual:linguaread-exam-shards'
const ARTICLE_SHARD_PREFIX = 'virtual:linguaread-article-shard-'
const COURSE_SHARD_PREFIX = 'virtual:linguaread-course-shard-'
const EXAM_SHARD_PREFIX = 'virtual:linguaread-exam-shard-'

// ---------------------------------------------------------------------------
// Pure shard planning (unit-tested without Vite)
// ---------------------------------------------------------------------------

export interface ShardEntry {
  key: string
  /** Relative weight used to balance shards (serialized length). */
  size: number
}

export interface ShardPlan {
  /** key -> shard index. Insertion order is sorted by key. */
  manifest: Record<string, number>
  shardCount: number
}

export interface ArticleShardPlan {
  manifest: Record<string, number>
  shards: Article[][]
}

export interface CourseShardPlan {
  manifest: Record<string, number>
  shards: Course[][]
}

export interface ExamShardPlan {
  manifest: Record<string, number>
  shards: ExamPaper[][]
}

/**
 * Metadata-only exam row for the paper list pages. It carries exactly what
 * the list cards read and never question bodies.
 */
export interface ExamIndexEntry {
  id: string
  title: string
  titleZh: string
  level: ExamPaper['level']
  levelName: string
  duration?: number
  questionCount: number
}

/**
 * Metadata-only course row for the list page. It must stay complete for the
 * page but never carry unit bodies: `unitTitles` is only id -> Chinese title.
 */
export interface CourseIndexEntry {
  id: string
  title: string
  titleZh: string
  level: Course['level']
  grade: string
  publisher: string
  coverColor: string
  description: string
  unitCount: number
  totalWordCount: number
  unitTitles: Record<string, string>
}

function compareKeys(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0
}

/**
 * Assign every entry to a shard, deterministically.
 *
 * Entries are sorted by key first, then each one goes to the currently
 * smallest shard (ties pick the lowest index). Same input -> same manifest,
 * regardless of the order callers pass entries in. With equal sizes the
 * shards end up within one item of each other; with mixed sizes the byte
 * spread is bounded by the largest single entry.
 */
export function planShards(entries: readonly ShardEntry[], requestedShards: number): ShardPlan {
  const sorted = [...entries].sort((a, b) => compareKeys(a.key, b.key))
  const seen = new Set<string>()
  for (const entry of sorted) {
    if (seen.has(entry.key)) throw new Error(`[sharded-corpus] duplicate shard key: ${entry.key}`)
    seen.add(entry.key)
  }

  const shardCount =
    sorted.length === 0 ? 0 : Math.min(Math.max(1, Math.floor(requestedShards) || 1), sorted.length)
  const sizes = new Array<number>(shardCount).fill(0)
  const manifest: Record<string, number> = {}
  for (const entry of sorted) {
    let target = 0
    for (let index = 1; index < shardCount; index += 1) {
      if (sizes[index] < sizes[target]) target = index
    }
    manifest[entry.key] = target
    sizes[target] += Math.max(0, entry.size)
  }
  return { manifest, shardCount }
}

function jsonSize(value: unknown): number {
  return JSON.stringify(value)?.length ?? 0
}

function shardItems<Item>(
  items: readonly Item[],
  keyOf: (item: Item) => string,
  shardCount: number,
): { manifest: Record<string, number>; shards: Item[][] } {
  const plan = planShards(
    items.map((item) => ({ key: keyOf(item), size: jsonSize(item) })),
    shardCount,
  )
  const shards: Item[][] = Array.from({ length: plan.shardCount }, () => [])
  for (const item of items) {
    const shard = plan.manifest[keyOf(item)]
    if (shard === undefined) continue
    shards[shard].push(item)
  }
  // Stable order inside every shard, independent of source order.
  for (const shard of shards) shard.sort((a, b) => compareKeys(keyOf(a), keyOf(b)))
  return { manifest: plan.manifest, shards }
}

export function buildArticleShards(
  articles: readonly Article[],
  shardCount: number = ARTICLE_SHARD_COUNT,
): ArticleShardPlan {
  return shardItems(articles, (article) => article.id, shardCount)
}

/** One shard per course: opening a course loads only that course. */
export function buildCourseShards(courses: readonly Course[]): CourseShardPlan {
  return shardItems(courses, (course) => course.id, courses.length)
}

/** Split exam papers into balanced shards keyed by paper id. */
export function buildExamShards(
  exams: readonly ExamPaper[],
  shardCount: number = EXAM_SHARD_COUNT,
): ExamShardPlan {
  return shardItems(exams, (exam) => exam.id, shardCount)
}

/** Project full courses down to the fields the list page actually reads. */
export function toCourseIndex(courses: readonly Course[]): CourseIndexEntry[] {
  return courses.map((course) => ({
    id: course.id,
    title: course.title,
    titleZh: course.titleZh,
    level: course.level,
    grade: course.grade,
    publisher: course.publisher,
    coverColor: course.coverColor,
    description: course.description,
    unitCount: course.units.length,
    totalWordCount: course.units.reduce((sum, unit) => sum + (unit.wordCount || 0), 0),
    unitTitles: Object.fromEntries(course.units.map((unit) => [unit.id, unit.titleZh])),
  }))
}

/**
 * Project full exam papers down to the fields the list pages read. Question
 * bodies (stems, options, explanations) are deliberately dropped.
 */
export function toExamIndex(exams: readonly ExamPaper[]): ExamIndexEntry[] {
  return exams.map((exam) => ({
    id: exam.id,
    title: exam.title,
    titleZh: exam.titleZh,
    level: exam.level,
    levelName: exam.levelName,
    duration: exam.duration,
    questionCount: Array.isArray(exam.questions) ? exam.questions.length : 0,
  }))
}

// ---------------------------------------------------------------------------
// Code generation
// ---------------------------------------------------------------------------

function jsonLiteral(value: unknown): string {
  return JSON.stringify(value).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')
}

function articleShardModuleCode(articles: readonly Article[]): string {
  return `export const articles = ${jsonLiteral(articles)};\n`
}

function articleShardsModuleCode(plan: ArticleShardPlan): string {
  const loaders = plan.shards
    .map(
      (_, index) =>
        `  ${index}: () => import('${ARTICLE_SHARD_PREFIX}${index}').then((m) => ({ articles: m.articles })),`,
    )
    .join('\n')
  return [
    `export const articleShardManifest = ${jsonLiteral(plan.manifest)};`,
    'export const articleShards = {',
    loaders,
    '};',
    '',
  ].join('\n')
}

function courseShardModuleCode(courses: readonly Course[]): string {
  return `export const courses = ${jsonLiteral(courses)};\n`
}

function courseShardsModuleCode(plan: CourseShardPlan, index: CourseIndexEntry[]): string {
  const loaders = plan.shards
    .map(
      (_, shard) =>
        `  ${shard}: () => import('${COURSE_SHARD_PREFIX}${shard}').then((m) => ({ courses: m.courses })),`,
    )
    .join('\n')
  return [
    `export const courseShardManifest = ${jsonLiteral(plan.manifest)};`,
    'export const courseShards = {',
    loaders,
    '};',
    `export const coursesIndex = ${jsonLiteral(index)};`,
    '',
  ].join('\n')
}

function examShardModuleCode(exams: readonly ExamPaper[]): string {
  return `export const exams = ${jsonLiteral(exams)};\n`
}

function examShardsModuleCode(
  plan: ExamShardPlan,
  index: ExamIndexEntry[],
  practiceIndex: ExamIndexEntry[],
): string {
  const loaders = plan.shards
    .map(
      (_, shard) =>
        `  ${shard}: () => import('${EXAM_SHARD_PREFIX}${shard}').then((m) => ({ exams: m.exams })),`,
    )
    .join('\n')
  return [
    `export const examShardManifest = ${jsonLiteral(plan.manifest)};`,
    'export const examShards = {',
    loaders,
    '};',
    `export const examsIndex = ${jsonLiteral(index)};`,
    `export const practiceExamsIndex = ${jsonLiteral(practiceIndex)};`,
    '',
  ].join('\n')
}

interface GeneratedShardedCorpus {
  articleShardsCode: string
  articleShardCodes: string[]
  courseShardsCode: string
  courseShardCodes: string[]
  examShardsCode: string
  examShardCodes: string[]
  articleCount: number
  courseCount: number
  examCount: number
}

interface DataModuleShim {
  exports: Record<string, unknown>
}

/**
 * Bundle + evaluate one data module in Node and return its exports. This is
 * the same technique `readingCorpusPlugin` uses, so the generated shards
 * contain the FINAL runtime data (after prepareArticles / enhancers), not the
 * raw source literals.
 */
function evaluateDataModule<T>(entryRelPath: string, projectRequire: NodeRequire): T {
  // Resolve esbuild from Vite's own dependency tree (pnpm-friendly).
  const esbuild = createRequire(projectRequire.resolve('vite'))('esbuild') as {
    buildSync: (opts: Record<string, unknown>) => { outputFiles: Array<{ text: string }> }
  }
  const built = esbuild.buildSync({
    entryPoints: [path.join(process.cwd(), entryRelPath)],
    bundle: true,
    format: 'cjs',
    platform: 'node',
    target: 'node18',
    write: false,
    logLevel: 'silent',
    define: { 'import.meta.env.MODE': '"production"' },
  })
  const moduleShim: DataModuleShim = { exports: {} }
  new Function('module', 'exports', 'require', built.outputFiles[0]?.text ?? '')(
    moduleShim,
    moduleShim.exports,
    projectRequire,
  )
  return moduleShim.exports as T
}

export function generateShardedCorpus(): GeneratedShardedCorpus {
  const projectRequire = createRequire(path.join(process.cwd(), 'vite.config.ts'))

  const articlesModule = evaluateDataModule<{ articles?: Article[] }>(
    'src/data/articles.ts',
    projectRequire,
  )
  const articles = Array.isArray(articlesModule.articles) ? articlesModule.articles : []
  if (articles.length === 0) throw new Error('[sharded-corpus] articles corpus is empty')

  const coursesModule = evaluateDataModule<{ courses?: Course[] }>(
    'src/data/courses.ts',
    projectRequire,
  )
  const courses = Array.isArray(coursesModule.courses) ? coursesModule.courses : []
  if (courses.length === 0) throw new Error('[sharded-corpus] courses corpus is empty')

  const examsModule = evaluateDataModule<{ exams?: ExamPaper[] }>(
    'src/data/exams.ts',
    projectRequire,
  )
  const exams = Array.isArray(examsModule.exams) ? examsModule.exams : []
  if (exams.length === 0) throw new Error('[sharded-corpus] exams corpus is empty')

  const articlePlan = buildArticleShards(articles)
  const coursePlan = buildCourseShards(courses)
  const examPlan = buildExamShards(exams)

  return {
    articleShardsCode: articleShardsModuleCode(articlePlan),
    articleShardCodes: articlePlan.shards.map(articleShardModuleCode),
    courseShardsCode: courseShardsModuleCode(coursePlan, toCourseIndex(courses)),
    courseShardCodes: coursePlan.shards.map(courseShardModuleCode),
    examShardsCode: examShardsModuleCode(
      examPlan,
      toExamIndex(exams),
      // Exactly the rows ExamsPage lists: the final corpus is already
      // enhanced, so this is the same filter the page used to run at runtime.
      toExamIndex(getPracticeExamPapers(exams)),
    ),
    examShardCodes: examPlan.shards.map(examShardModuleCode),
    articleCount: articles.length,
    courseCount: courses.length,
    examCount: exams.length,
  }
}

// ---------------------------------------------------------------------------
// Vite plugin
// ---------------------------------------------------------------------------

function shardedCorpusPlugin(): Plugin {
  let cached: GeneratedShardedCorpus | null = null
  const get = () => (cached ??= generateShardedCorpus())

  const resolvedArticleShard = (id: string): number | null => {
    if (!id.startsWith(ARTICLE_SHARD_PREFIX)) return null
    const raw = id.slice(ARTICLE_SHARD_PREFIX.length)
    return /^\d+$/.test(raw) ? Number(raw) : null
  }
  const resolvedCourseShard = (id: string): number | null => {
    if (!id.startsWith(COURSE_SHARD_PREFIX)) return null
    const raw = id.slice(COURSE_SHARD_PREFIX.length)
    return /^\d+$/.test(raw) ? Number(raw) : null
  }
  const resolvedExamShard = (id: string): number | null => {
    if (!id.startsWith(EXAM_SHARD_PREFIX)) return null
    const raw = id.slice(EXAM_SHARD_PREFIX.length)
    return /^\d+$/.test(raw) ? Number(raw) : null
  }

  return {
    name: 'linguaread-sharded-corpus',
    buildStart() {
      try {
        const generated = get()
        console.log(
          `[sharded-corpus] precomputed ${generated.articleCount} articles in ` +
            `${generated.articleShardCodes.length} shards, ${generated.courseCount} courses in ` +
            `${generated.courseShardCodes.length} shards, ${generated.examCount} exam papers in ` +
            `${generated.examShardCodes.length} shards`,
        )
      } catch (error) {
        console.warn('[sharded-corpus] could not precompute corpora:', error)
      }
    },
    resolveId(id) {
      if (id === ARTICLE_SHARDS_VIRTUAL_ID) return `\0${ARTICLE_SHARDS_VIRTUAL_ID}`
      if (id === COURSE_SHARDS_VIRTUAL_ID) return `\0${COURSE_SHARDS_VIRTUAL_ID}`
      if (id === EXAM_SHARDS_VIRTUAL_ID) return `\0${EXAM_SHARDS_VIRTUAL_ID}`
      if (resolvedArticleShard(id) !== null) return `\0${id}`
      if (resolvedCourseShard(id) !== null) return `\0${id}`
      if (resolvedExamShard(id) !== null) return `\0${id}`
      return null
    },
    load(id) {
      if (id === `\0${ARTICLE_SHARDS_VIRTUAL_ID}`) return get().articleShardsCode
      if (id === `\0${COURSE_SHARDS_VIRTUAL_ID}`) return get().courseShardsCode
      if (id === `\0${EXAM_SHARDS_VIRTUAL_ID}`) return get().examShardsCode
      if (id.startsWith(`\0${ARTICLE_SHARD_PREFIX}`)) {
        const shard = resolvedArticleShard(id.slice(1))
        return shard === null ? null : (get().articleShardCodes[shard] ?? null)
      }
      if (id.startsWith(`\0${COURSE_SHARD_PREFIX}`)) {
        const shard = resolvedCourseShard(id.slice(1))
        return shard === null ? null : (get().courseShardCodes[shard] ?? null)
      }
      if (id.startsWith(`\0${EXAM_SHARD_PREFIX}`)) {
        const shard = resolvedExamShard(id.slice(1))
        return shard === null ? null : (get().examShardCodes[shard] ?? null)
      }
      return null
    },
  }
}

export default shardedCorpusPlugin
