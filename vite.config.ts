import fs from 'node:fs'
import path from 'path'
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"
import sourceIdentifierPlugin from 'vite-plugin-source-identifier'
import compressionPlugin from './src/plugins/compressionPlugin'
import lightweightIndexesPlugin from './src/plugins/lightweightIndexesPlugin'
import readingCorpusPlugin from './src/plugins/readingCorpusPlugin'
import shardedCorpusPlugin from './src/plugins/shardedCorpusPlugin'

const packageJson = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, 'package.json'), 'utf8')
) as { version?: string }
const appVersion = packageJson.version || '0.0.0'

/**
 * Keep every build artifact that carries the version in sync:
 * - `public/version.json` (also read at runtime for remote update checks)
 * - the service worker cache name (`v<digits>`) and precache manifest
 *
 * The service worker in `public/` contains injectable placeholders so dev and
 * preview builds stay valid even when this plugin does not run.
 */
function versionArtifactsPlugin(version: string): Plugin {
  let outDir = path.resolve(__dirname, 'dist')
  let base = '/'

  const collectEntryAssets = (): string[] => {
    const indexHtml = path.join(outDir, 'index.html')
    if (!fs.existsSync(indexHtml)) return []

    const html = fs.readFileSync(indexHtml, 'utf8')
    const assets = new Set<string>()
    const normalizedBase = base.endsWith('/') ? base : `${base}/`
    const assetPattern = /(?:src|href)="([^"]+)"/g
    let match: RegExpExecArray | null
    while ((match = assetPattern.exec(html)) !== null) {
      const raw = match[1]
      if (!raw || /^(?:https?:)?\/\//.test(raw) || raw.startsWith('data:')) continue

      let pathname: string
      try {
        pathname = new URL(raw, `https://local.invalid${normalizedBase}`).pathname
      } catch {
        continue
      }
      if (pathname.includes('/assets/')) assets.add(pathname)
    }
    return [...assets]
  }

  return {
    name: 'linguaread-version-artifacts',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
      base = config.base || '/'
    },
    buildStart() {
      try {
        const versionFile = path.resolve(__dirname, 'public/version.json')
        fs.mkdirSync(path.dirname(versionFile), { recursive: true })
        fs.writeFileSync(versionFile, `${JSON.stringify({ version }, null, 2)}\n`, 'utf8')
      } catch (error) {
        console.warn('[version-artifacts] Could not write public/version.json:', error)
      }
    },
    closeBundle() {
      // Escape hatch for constrained CI environments; production builds keep
      // the version and precache injection by default.
      if (process.env.SKIP_VERSION_INJECTION === '1') return
      try {
        const swPath = path.join(outDir, 'sw.js')
        if (!fs.existsSync(swPath)) {
          console.warn('[version-artifacts] dist/sw.js not found; skipping SW injection')
          return
        }

        const assets = collectEntryAssets()
        const swVersion = `v${version.replace(/\D/g, '')}`
        const source = fs.readFileSync(swPath, 'utf8')
        const next = source
          .replace(
            /const CACHE_VERSION = 'v\d+'; \/\/ injected at build: __SW_VERSION__/,
            `const CACHE_VERSION = ${JSON.stringify(swVersion)};`
          )
          .replace(
            'const PRECACHE_MANIFEST = []; // injected at build: __PRECACHE_MANIFEST__',
            `const PRECACHE_MANIFEST = ${JSON.stringify(assets)};`
          )

        fs.writeFileSync(swPath, next, 'utf8')
      } catch (error) {
        console.warn('[version-artifacts] Could not inject SW build artifacts:', error)
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const isProd = mode === 'production' || process.env.BUILD_MODE === 'prod'
  return {
    base: process.env.VITE_BASE || '/',
    define: {
      __APP_VERSION__: JSON.stringify(appVersion),
      'import.meta.env.VITE_APP_VERSION': JSON.stringify(appVersion),
    },
    server: { host: '0.0.0.0', port: 5169 },
    plugins: [
      react(),
      sourceIdentifierPlugin({ enabled: !isProd, attributePrefix: 'data-matrix', includeProps: true }),
      versionArtifactsPlugin(appVersion),
      // Emit *.gz / *.br sidecars for every sizeable JS/CSS asset at build time
      // and serve them (with correct Content-Encoding) from `vite preview`.
      compressionPlugin(),
      // Bake the already-transformed reading corpus into a virtual module so
      // the cold /reading-comp route skips ~2.4s of runtime data passes.
      readingCorpusPlugin(),
      // Split the article/course corpora into per-item shards so opening one
      // article or course parses a few hundred KB instead of ~17 MB.
      shardedCorpusPlugin(),
      // Refresh the compact metadata/search indexes derived from the heavy
      // content banks (articles/listening/search domains/home digest) so list
      // pages and /search never parse tens of MB before first paint.
      lightweightIndexesPlugin(),
    ],
    resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
    preview: {
      host: '0.0.0.0',
      port: 5169,
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    },
    build: {
      rollupOptions: {
        output: {
          inlineDynamicImports: process.env.SINGLE_CHUNK === '1' ? true : undefined,
          // Split the generated data corpus and search engine so the initial
          // shell does not have to parse all content in one chunk.
          manualChunks(id) {
            const file = id.replace(/\\/g, '/');
            // NOTE: do not split node_modules here — doing so creates a cyclic
            // chunk order that leaves React undefined at module evaluation time.
            // Vite's default vendor splitting is used instead.
            //
            // Do not hand `src/services/search` to a manual chunk either:
            // `search/snippet.ts` imports React and `search/index.ts` imports
            // shared app modules, so Rollup hoists those shared modules *into*
            // the search chunk. The entry then imports it and transitively
            // preloads the whole corpus. Letting Rollup place the search code
            // in the lazy page chunks keeps it out of the initial graph.

            // IMPORTANT: do not hand content data to manual chunks either.
            // `src/data/exams.ts` and `src/data/exams/*` (and the mega-* banks)
            // form runtime-cyclic imports; splitting them across manual chunks
            // causes "Cannot access X before initialization" (TDZ) at startup.
            // Rollup already code-splits lazy routes, so the initial graph stays
            // small while shared data is hoisted into the lazy page chunks.
            //
            // The search engine likewise keeps its natural lazy placement.
            void file;
            return undefined;
          },
        },
      },
    },
  }
})
