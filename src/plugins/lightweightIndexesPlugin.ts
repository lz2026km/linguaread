import crypto from 'node:crypto'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import zlib from 'node:zlib'
import type { Plugin } from 'vite'

/**
 * Build-time lightweight indexes.
 *
 * The full content banks (articles ~15 MB, listening ~11 MB, courses ~17 MB,
 * exams ~15 MB, grammar ~3.5 MB, quiz ~2.3 MB of bundled JS) are far too heavy
 * to parse before a list page can paint. This plugin evaluates those modules
 * ONCE at build/dev-server start and writes compact, metadata-only derived
 * modules under `src/data/generated/`:
 *
 * - articlesIndex.ts        — Article-shaped rows with short excerpts (list/home/search)
 * - listeningIndex.ts       — lesson metadata + level/category constants
 * - searchGrammarIndex.ts   — grammar quick-search rows (160-char excerpt)
 * - searchCoursesIndex.ts   — course unit quick-search rows
 * - searchExamsIndex.ts     — exam paper titles + question stems
 * - searchQuizIndex.ts      — quiz word/answer rows
 * - homeDigest.ts           — counts, course preview, quote/idiom compact lists
 *
 * The generated files are committed so Vitest (which does not run Vite plugins)
 * and fresh checkouts work immediately. A manifest keyed on the data-bank
 * file stats skips regeneration when nothing under `src/data` changed.
 *
 * Source data banks are never modified.
 *
 * In production builds it also emits `assets/search-corpus.json`, a snapshot of
 * the full-text corpus built by `src/services/search/corpus.ts`. The search
 * Web Worker fetches this snapshot at runtime instead of bundling the ~15 MB
 * (source) content modules a second time, which keeps the worker chunk tiny
 * and avoids doubling Rollup's memory peak during production builds.
 */
const GENERATOR_VERSION = 1
const GENERATED_DIR = path.join(process.cwd(), 'src/data/generated')
// Keep the freshness manifest out of source control (node_modules cache).
const MANIFEST_FILE = path.join(process.cwd(), 'node_modules/.cache/linguaread-lightweight-indexes.json')
const CORPUS_SNAPSHOT_FILE = path.join(process.cwd(), 'node_modules/.cache/linguaread-fulltext-corpus.json')
const CORPUS_SNAPSHOT_META_FILE = path.join(
  process.cwd(),
  'node_modules/.cache/linguaread-fulltext-corpus.meta.json',
)
const CORPUS_GENERATOR_VERSION = 1
const CORPUS_ASSET_FILE = 'assets/search-corpus.json'
const EXPECTED_FILES = [
  'articlesIndex.ts',
  'listeningIndex.ts',
  'searchGrammarIndex.ts',
  'searchCoursesIndex.ts',
  'searchExamsIndex.ts',
  'searchQuizIndex.ts',
  'homeDigest.ts',
]

let signatureLoaded = false
let lastSignature = ''

interface RawArticle {
  id: string
  title: string
  titleZh: string
  contentEn?: string
  contentZh?: string
  level: string
  category: string
  author: string
  wordCount: number
  difficulty: number
  createdAt: string
}

interface RawListeningLesson {
  id: string
  title: string
  titleZh: string
  level: string
  category: string
  categoryZh: string
  duration: number
  questions?: unknown[]
}

interface RawListeningModule {
  listeningLessons: RawListeningLesson[]
  LISTENING_LEVELS?: Array<{ id: string; name: string; nameZh: string }>
  LISTENING_CATEGORIES?: Array<{ id: string; name: string; nameZh: string }>
}

interface RawGrammarItem {
  id: string
  title: string
  titleZh: string
  content?: string
  level: string
  category: string
}

interface RawCourseUnit {
  id: string
  title: string
  titleZh: string
  contentEn?: string
  contentZh?: string
}

interface RawCourse {
  id: string
  titleZh: string
  level: string
  units?: RawCourseUnit[]
}

interface RawExamQuestion {
  id: string
  question: string
  questionZh: string
}

interface RawExamPaper {
  id: string
  title: string
  titleZh: string
  level: string
  questions?: RawExamQuestion[]
}

interface RawQuizQuestion {
  id: string
  word: string
  correctAnswer: string
  phonetic?: string
}

interface RawQuote {
  text: string
  author: string
}

interface RawIdiom {
  phrase: string
  meaning: string
}

function truncate(value: unknown, max: number): string {
  const text = typeof value === 'string' ? value : ''
  if (text.length <= max) return text
  const sliced = text.slice(0, max)
  const last = sliced.charCodeAt(sliced.length - 1)
  // Avoid leaving a dangling high surrogate when slicing emoji.
  if (last >= 0xd800 && last <= 0xdbff) return sliced.slice(0, -1)
  return sliced
}

function safeJson(value: unknown): string {
  return JSON.stringify(value).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')
}

function evaluateDataModule<T>(entryRelPath: string): T {
  const projectRequire = createRequire(path.join(process.cwd(), 'vite.config.ts'))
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
  const moduleShim = { exports: {} as Record<string, unknown> }
  new Function('module', 'exports', 'require', built.outputFiles[0]?.text ?? '')(
    moduleShim,
    moduleShim.exports,
    projectRequire,
  )
  return moduleShim.exports as T
}

function generateModules(): Record<string, string> {
  const moduleCache = new Map<string, unknown>()
  const load = <T>(rel: string): T => {
    if (!moduleCache.has(rel)) moduleCache.set(rel, evaluateDataModule<T>(rel))
    return moduleCache.get(rel) as T
  }

  const articlesModule = load<{ articles: RawArticle[] }>('src/data/articles.ts')
  const articles = Array.isArray(articlesModule.articles) ? articlesModule.articles : []
  if (articles.length === 0) throw new Error('articles corpus is empty')

  const articlesIndex = articles.map((article) => ({
    id: article.id,
    title: article.title,
    titleZh: article.titleZh,
    contentEn: truncate(article.contentEn, 160),
    contentZh: truncate(article.contentZh, 100),
    level: article.level,
    category: article.category,
    author: article.author,
    wordCount: article.wordCount,
    difficulty: article.difficulty,
    createdAt: article.createdAt,
  }))

  const articlesFile = [
    '// AUTO-GENERATED by src/plugins/lightweightIndexesPlugin.ts. Do not edit by hand.',
    "import type { Article } from '../../types';",
    '',
    `export const articlesIndex: Article[] = ${safeJson(articlesIndex)};`,
    '',
  ].join('\n')

  // ---- Listening index ----------------------------------------------------
  const listeningModule = load<RawListeningModule>('src/data/listening/listeningLessons.ts')
  const listeningLessons = Array.isArray(listeningModule.listeningLessons)
    ? listeningModule.listeningLessons
    : []
  const listeningIndex = listeningLessons.map((lesson) => ({
    id: lesson.id,
    title: lesson.title,
    titleZh: lesson.titleZh,
    level: lesson.level,
    category: lesson.category,
    categoryZh: lesson.categoryZh,
    duration: lesson.duration,
    questionCount: Array.isArray(lesson.questions) ? lesson.questions.length : 0,
  }))
  const listeningLevels = listeningModule.LISTENING_LEVELS ?? []
  const listeningCategories = listeningModule.LISTENING_CATEGORIES ?? []

  const listeningFile = [
    '// AUTO-GENERATED by src/plugins/lightweightIndexesPlugin.ts. Do not edit by hand.',
    '',
    'export interface ListeningIndexEntry {',
    '  id: string;',
    '  title: string;',
    '  titleZh: string;',
    '  level: string;',
    '  category: string;',
    '  categoryZh: string;',
    '  duration: number;',
    '  questionCount: number;',
    '}',
    '',
    `export const listeningIndex: ListeningIndexEntry[] = ${safeJson(listeningIndex)};`,
    '',
    `export const LISTENING_LEVELS: Array<{ id: string; name: string; nameZh: string }> = ${safeJson(listeningLevels)};`,
    '',
    `export const LISTENING_CATEGORIES: Array<{ id: string; name: string; nameZh: string }> = ${safeJson(listeningCategories)};`,
    '',
  ].join('\n')

  // ---- Search quick index: grammar ---------------------------------------
  const grammarModule = load<{ grammarData: RawGrammarItem[] }>('src/data/grammar.ts')
  const grammarData = Array.isArray(grammarModule.grammarData) ? grammarModule.grammarData : []
  const grammarQuickIndex = grammarData.map((item) => ({
    id: item.id,
    title: item.title,
    titleZh: item.titleZh,
    content: truncate(item.content, 160),
    level: item.level,
    category: item.category,
  }))

  const grammarFile = [
    '// AUTO-GENERATED by src/plugins/lightweightIndexesPlugin.ts. Do not edit by hand.',
    "import type { GrammarQuickEntry } from '../../services/search/quickIndex';",
    '',
    `export const grammarQuickIndex: GrammarQuickEntry[] = ${safeJson(grammarQuickIndex)};`,
    '',
  ].join('\n')

  // ---- Search quick index: courses ---------------------------------------
  const coursesModule = load<{ courses: RawCourse[] }>('src/data/courses.ts')
  const courses = Array.isArray(coursesModule.courses) ? coursesModule.courses : []
  const coursesQuickIndex = courses.flatMap((course) =>
    (Array.isArray(course.units) ? course.units : []).map((unit) => ({
      id: `${course.id}-${unit.id}`,
      title: unit.title,
      titleZh: unit.titleZh,
      en: truncate(unit.contentEn, 140),
      zh: truncate(unit.contentZh, 70),
    })),
  )

  const coursesFile = [
    '// AUTO-GENERATED by src/plugins/lightweightIndexesPlugin.ts. Do not edit by hand.',
    "import type { CourseQuickEntry } from '../../services/search/quickIndex';",
    '',
    `export const coursesQuickIndex: CourseQuickEntry[] = ${safeJson(coursesQuickIndex)};`,
    '',
  ].join('\n')

  // ---- Search quick index: exams -----------------------------------------
  const examsModule = load<{
    exams: RawExamPaper[]
    getExamLevels: () => Array<{ id: string; name: string; color: string }>
  }>('src/data/exams.ts')
  const exams = Array.isArray(examsModule.exams) ? examsModule.exams : []
  const examPapersQuickIndex: Array<[string, string, string]> = exams.map((exam) => [
    exam.id,
    exam.title,
    exam.titleZh,
  ])
  const examQuestionsQuickIndex: Array<[number, string, string, string]> = []
  exams.forEach((exam, examIndex) => {
    for (const question of Array.isArray(exam.questions) ? exam.questions : []) {
      examQuestionsQuickIndex.push([
        examIndex,
        question.id,
        truncate(question.question, 140),
        truncate(question.questionZh, 90),
      ])
    }
  })

  const examsFile = [
    '// AUTO-GENERATED by src/plugins/lightweightIndexesPlugin.ts. Do not edit by hand.',
    "import type { ExamPaperQuick, ExamQuestionQuick } from '../../services/search/quickIndex';",
    '',
    `export const examPapersQuickIndex: ExamPaperQuick[] = ${safeJson(examPapersQuickIndex)};`,
    '',
    `export const examQuestionsQuickIndex: ExamQuestionQuick[] = ${safeJson(examQuestionsQuickIndex)};`,
    '',
  ].join('\n')

  // ---- Search quick index: quiz ------------------------------------------
  const quizModule = load<{ quizQuestions: RawQuizQuestion[] }>('src/data/quiz.ts')
  const quizQuestions = Array.isArray(quizModule.quizQuestions) ? quizModule.quizQuestions : []
  const quizQuickIndex = quizQuestions.map((question) => ({
    id: question.id,
    word: question.word,
    correctAnswer: question.correctAnswer,
    phonetic: question.phonetic ?? '',
  }))

  const quizFile = [
    '// AUTO-GENERATED by src/plugins/lightweightIndexesPlugin.ts. Do not edit by hand.',
    "import type { QuizQuickEntry } from '../../services/search/quickIndex';",
    '',
    `export const quizQuickIndex: QuizQuickEntry[] = ${safeJson(quizQuickIndex)};`,
    '',
  ].join('\n')

  // ---- Home digest --------------------------------------------------------
  const dailyQuotesModule = load<{ dailyQuotes: RawQuote[] }>('src/data/dailyQuotes.ts')
  const idiomsModule = load<{ idioms: RawIdiom[] }>('src/data/idioms.ts')
  const dailyQuotes = Array.isArray(dailyQuotesModule.dailyQuotes) ? dailyQuotesModule.dailyQuotes : []
  const idioms = Array.isArray(idiomsModule.idioms) ? idiomsModule.idioms : []

  const articleCountByLevel: Record<string, number> = {}
  for (const article of articles) {
    const level = article.level || 'all'
    articleCountByLevel[level] = (articleCountByLevel[level] || 0) + 1
  }
  const levels = typeof examsModule.getExamLevels === 'function' ? examsModule.getExamLevels() : []
  const examLevels = levels.map((level) => ({
    id: level.id,
    name: level.name,
    color: level.color,
    count: exams.filter((exam) => exam.level === level.id).length,
  }))

  const homeDigestData = {
    articleCount: articles.length,
    articleCountByLevel,
    courseCount: courses.length,
    coursePreview: courses.slice(0, 4).map((course) => ({
      id: course.id,
      titleZh: course.titleZh,
      level: course.level,
      unitCount: Array.isArray(course.units) ? course.units.length : 0,
    })),
    examLevels,
    quotes: dailyQuotes.map((quote) => ({ text: quote.text, author: quote.author })),
    idioms: idioms.map((idiom) => ({ phrase: idiom.phrase, meaning: idiom.meaning })),
  }

  const homeDigestFile = [
    '// AUTO-GENERATED by src/plugins/lightweightIndexesPlugin.ts. Do not edit by hand.',
    '',
    'export interface HomeDigestData {',
    '  articleCount: number;',
    '  articleCountByLevel: Record<string, number>;',
    '  courseCount: number;',
    '  coursePreview: Array<{ id: string; titleZh: string; level: string; unitCount: number }>;',
    '  examLevels: Array<{ id: string; name: string; color: string; count: number }>;',
    '  quotes: Array<{ text: string; author: string }>;',
    '  idioms: Array<{ phrase: string; meaning: string }>;',
    '}',
    '',
    `export const homeDigestData: HomeDigestData = ${safeJson(homeDigestData)};`,
    '',
  ].join('\n')

  return {
    'articlesIndex.ts': articlesFile,
    'listeningIndex.ts': listeningFile,
    'searchGrammarIndex.ts': grammarFile,
    'searchCoursesIndex.ts': coursesFile,
    'searchExamsIndex.ts': examsFile,
    'searchQuizIndex.ts': quizFile,
    'homeDigest.ts': homeDigestFile,
  }
}

function collectFiles(dir: string, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      collectFiles(full, out)
    } else if (entry.isFile()) {
      out.push(full)
    }
  }
  return out
}

function computeSignature(): string {
  const dataDir = path.join(process.cwd(), 'src/data')
  const generatedDir = GENERATED_DIR
  const files = collectFiles(dataDir)
    .filter((file) => !file.startsWith(generatedDir + path.sep))
    .sort()
  const hash = crypto.createHash('sha1')
  hash.update(`v${GENERATOR_VERSION}`)
  for (const file of files) {
    const stat = fs.statSync(file)
    hash.update(path.relative(dataDir, file).replace(/\\/g, '/'))
    hash.update(':')
    hash.update(`${stat.size}:${stat.mtimeMs}`)
    hash.update('|')
  }
  return hash.digest('hex')
}

function readManifestSignature(): string | null {
  try {
    const raw = fs.readFileSync(MANIFEST_FILE, 'utf8')
    const parsed = JSON.parse(raw) as { signature?: unknown }
    return typeof parsed.signature === 'string' ? parsed.signature : null
  } catch {
    return null
  }
}

function allFilesExist(): boolean {
  return EXPECTED_FILES.every((name) => fs.existsSync(path.join(GENERATED_DIR, name)))
}

export interface GenerateIndexesOptions {
  force?: boolean
  log?: boolean
}

export interface GenerateIndexesResult {
  skipped: boolean
  files: string[]
}

/** Refresh the derived index modules (skipped when data banks are unchanged). */
export function generateLightweightIndexes(options: GenerateIndexesOptions = {}): GenerateIndexesResult {
  const signature = computeSignature()
  if (!options.force && signatureLoaded && lastSignature === signature && allFilesExist()) {
    return { skipped: true, files: [] }
  }
  if (!options.force && allFilesExist() && readManifestSignature() === signature) {
    signatureLoaded = true
    lastSignature = signature
    if (options.log) console.log('[lightweight-indexes] indexes are up to date')
    return { skipped: true, files: [] }
  }

  const started = Date.now()
  const modules = generateModules()
  fs.mkdirSync(GENERATED_DIR, { recursive: true })
  for (const [name, code] of Object.entries(modules)) {
    const target = path.join(GENERATED_DIR, name)
    const existing = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : null
    if (existing !== code) fs.writeFileSync(target, code, 'utf8')
  }
  fs.mkdirSync(path.dirname(MANIFEST_FILE), { recursive: true })
  fs.writeFileSync(MANIFEST_FILE, `${JSON.stringify({ version: GENERATOR_VERSION, signature }, null, 2)}\n`, 'utf8')
  signatureLoaded = true
  lastSignature = signature
  if (options.log !== false) {
    console.log(`[lightweight-indexes] generated ${Object.keys(modules).length} index modules in ${Date.now() - started}ms`)
  }
  return { skipped: false, files: Object.keys(modules) }
}

interface CorpusSnapshotMeta {
  version?: number
  signature?: string
  entries?: number
  bytes?: number
  generatedAt?: string
}

function generateCorpusSnapshot(signature: string, log = true): string {
  const started = Date.now()
  const corpusModule = evaluateDataModule<{
    buildCorpus?: (options?: { persist?: boolean }) => Array<Record<string, unknown>>
  }>('src/services/search/corpus.ts')
  if (typeof corpusModule.buildCorpus !== 'function') {
    throw new Error('corpus.ts did not export buildCorpus()')
  }
  // `metadata` duplicates content (options/examples) already present in the
  // searchable fields and is never read on the worker path; strip it to keep
  // the snapshot payload smaller.
  const entries = corpusModule.buildCorpus({ persist: false }).map((entry) => ({
    ...entry,
    metadata: {},
  }))
  const json = JSON.stringify(entries)
  fs.mkdirSync(path.dirname(CORPUS_SNAPSHOT_FILE), { recursive: true })
  fs.writeFileSync(CORPUS_SNAPSHOT_FILE, json, 'utf8')
  const meta: CorpusSnapshotMeta = {
    version: CORPUS_GENERATOR_VERSION,
    signature,
    entries: entries.length,
    bytes: Buffer.byteLength(json),
    generatedAt: new Date().toISOString(),
  }
  fs.writeFileSync(CORPUS_SNAPSHOT_META_FILE, `${JSON.stringify(meta, null, 2)}\n`, 'utf8')
  if (log) {
    console.log(
      `[lightweight-indexes] generated full-text corpus snapshot (${entries.length} entries, ` +
        `${(Buffer.byteLength(json) / 1024 / 1024).toFixed(1)} MB) in ${Date.now() - started}ms`,
    )
  }
  return CORPUS_SNAPSHOT_FILE
}

/**
 * Ensure the production full-text corpus snapshot exists and matches the
 * current data banks. Cached under node_modules/.cache so repeat builds only
 * pay the file copy cost.
 */
export function ensureCorpusSnapshot(options: { log?: boolean } = {}): string {
  const signature = `${computeSignature()}:corpus-v${CORPUS_GENERATOR_VERSION}`
  try {
    const meta = JSON.parse(fs.readFileSync(CORPUS_SNAPSHOT_META_FILE, 'utf8')) as CorpusSnapshotMeta
    if (
      meta.version === CORPUS_GENERATOR_VERSION &&
      meta.signature === signature &&
      fs.existsSync(CORPUS_SNAPSHOT_FILE)
    ) {
      return CORPUS_SNAPSHOT_FILE
    }
  } catch {
    // Missing or unreadable cache: regenerate below.
  }
  return generateCorpusSnapshot(signature, options.log !== false)
}

/** Vite plugin: keeps `src/data/generated/*` fresh before the build graph loads. */
function lightweightIndexesPlugin(): Plugin {
  let isBuild = false
  let outDir = path.resolve(process.cwd(), 'dist')
  let corpusSnapshotPath: string | null = null

  return {
    name: 'linguaread-lightweight-indexes',
    config() {
      return {
        build: {
          // Vite's gzip-size report re-gzips every multi-MB data chunk after
          // minification, duplicating the precompression plugin's work and
          // spiking memory during production builds. Precompression still
          // prints the real gzip/brotli totals in closeBundle.
          reportCompressedSize: false,
        },
      }
    },
    configResolved(config) {
      // Nested worker builds reuse the main config; keep main-build state only.
      if (config.isWorker) return
      isBuild = config.command === 'build'
      outDir = path.resolve(config.root, config.build.outDir)
    },
    buildStart() {
      if (this.environment?.config?.isWorker) return
      try {
        generateLightweightIndexes({ log: true })
      } catch (error) {
        console.warn('[lightweight-indexes] could not refresh index modules:', error)
      }
      if (isBuild) {
        try {
          corpusSnapshotPath = ensureCorpusSnapshot({ log: true })
        } catch (error) {
          console.warn('[lightweight-indexes] could not build full-text corpus snapshot:', error)
        }
      }
    },
    closeBundle() {
      if (process.env.SKIP_CORPUS_SNAPSHOT === '1') return
      if (!isBuild || this.environment?.config?.isWorker || !corpusSnapshotPath) return
      try {
        if (!fs.existsSync(corpusSnapshotPath)) return
        // Copy after Rollup has written the bundle instead of emitting a
        // 60+ MB asset through the bundle: keeps the snapshot out of Rollup's
        // memory during chunk rendering/minification.
        const target = path.resolve(outDir, CORPUS_ASSET_FILE)
        fs.mkdirSync(path.dirname(target), { recursive: true })
        const source = fs.readFileSync(corpusSnapshotPath)
        fs.writeFileSync(target, source)
        if (process.env.SKIP_PRECOMPRESS !== '1') {
          // Write .gz/.br sidecars (served by the preview middleware and most
          // static hosts) so the worker downloads ~7 MB instead of ~69 MB.
          // Done here rather than in compressionPlugin because its compressible
          // extension list is limited to js/css.
          const gz = zlib.gzipSync(source, { level: 6 })
          const br = zlib.brotliCompressSync(source, {
            params: {
              [zlib.constants.BROTLI_PARAM_QUALITY]: 5,
              [zlib.constants.BROTLI_PARAM_SIZE_HINT]: source.length,
            },
          })
          fs.writeFileSync(`${target}.gz`, gz)
          fs.writeFileSync(`${target}.br`, br)
          console.log(
            `[lightweight-indexes] emitted ${CORPUS_ASSET_FILE} ` +
              `(${(source.length / 1024 / 1024).toFixed(1)} MB raw, ` +
              `${(gz.length / 1024 / 1024).toFixed(1)} MB gzip, ` +
              `${(br.length / 1024 / 1024).toFixed(1)} MB br)`,
          )
        }
      } catch (error) {
        console.warn('[lightweight-indexes] could not emit full-text corpus snapshot:', error)
      }
    },
  }
}

export default lightweightIndexesPlugin
