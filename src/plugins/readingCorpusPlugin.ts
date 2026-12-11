import { createRequire } from 'node:module'
import path from 'node:path'
import type { Plugin } from 'vite'

/**
 * The reading-comprehension data module does five O(n) transformation passes
 * over 1300 passages at import time (backfills, quality fixes, question
 * filling, diversification and word-count recomputation). That costs ~2.4s of
 * synchronous main-thread work on a cold /reading-comp visit.
 *
 * This plugin runs those passes ONCE at build/serve start and exposes the
 * already-transformed result as a virtual module. The browser then only parses
 * a plain data literal — no transformation work — so the list renders fast.
 * Source data and page behaviour are unchanged.
 */
const VIRTUAL_ID = 'virtual:linguaread-reading-corpus'
const RESOLVED_ID = `\0${VIRTUAL_ID}`

interface GeneratedCorpus {
  code: string
  count: number
}

function generateCorpus(): GeneratedCorpus {
  const projectRequire = createRequire(path.join(process.cwd(), 'vite.config.ts'))
  // Resolve esbuild from Vite's own dependency tree (pnpm-friendly).
  const esbuild = createRequire(projectRequire.resolve('vite'))('esbuild') as {
    buildSync: (opts: Record<string, unknown>) => { outputFiles: Array<{ text: string }> }
  }
  const built = esbuild.buildSync({
    entryPoints: [path.join(process.cwd(), 'src/data/reading/readingComprehensions.ts')],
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
  const passages = moduleShim.exports.readingComprehensions
  const levels = moduleShim.exports.READING_LEVELS
  if (!Array.isArray(passages)) throw new Error('[reading-corpus] readingComprehensions was not an array')

  const code = [
    `export const readingCorpus = ${JSON.stringify(passages)};`,
    `export const READING_LEVELS = ${JSON.stringify(levels)};`,
  ].join('\n')
  return { code, count: passages.length }
}

function readingCorpusPlugin(): Plugin {
  let cached: GeneratedCorpus | null = null
  const get = () => (cached ??= generateCorpus())

  return {
    name: 'linguaread-reading-corpus',
    buildStart() {
      try {
        const { count } = get()
        console.log(`[reading-corpus] precomputed ${count} passages at build time`)
      } catch (error) {
        console.warn('[reading-corpus] could not precompute corpus:', error)
      }
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : null
    },
    load(id) {
      if (id !== RESOLVED_ID) return null
      return get().code
    },
  }
}

export default readingCorpusPlugin
