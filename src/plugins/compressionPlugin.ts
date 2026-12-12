import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import type { Plugin, ResolvedConfig } from 'vite'

/**
 * Build-time precompression + preview-server serving of `*.gz` / `*.br`
 * sidecars. No runtime dependency and no change to the emitted JS/CSS: real
 * static hosts can serve the sidecars with `Content-Encoding`, and `vite
 * preview` does the same locally so measurements reflect production.
 */

/** Only worth compressing payloads above this size (bytes). */
export const MIN_SIDECAR_BYTES = 10 * 1024

/** File extensions we precompress. Source maps are intentionally excluded. */
const COMPRESSIBLE = /\.(?:js|mjs|cjs|css)$/i

const GZIP_LEVEL = 6
const BROTLI_QUALITY = 5

export function shouldWriteSidecar(fileName: string, size: number): boolean {
  return size > MIN_SIDECAR_BYTES && COMPRESSIBLE.test(fileName)
}

/**
 * Parse an `Accept-Encoding` value into a quality score per token.
 * A missing `q` parameter means `q=1`; `q=0` means "not acceptable".
 * Scores are clamped to [0, 1] and malformed values are ignored.
 */
function parseAcceptEncoding(acceptEncoding: string): Map<string, number> {
  const result = new Map<string, number>()
  for (const entry of acceptEncoding.split(',')) {
    const parts = entry.split(';').map((part) => part.trim())
    const token = (parts[0] || '').toLowerCase()
    if (!token) continue

    let quality = 1
    for (const param of parts.slice(1)) {
      const match = /^q\s*=\s*(\d*(?:\.\d+)?)$/i.exec(param)
      if (!match) continue
      const raw = match[1] || ''
      quality = raw === '' || raw === '.' ? 1 : Number.parseFloat(raw)
      if (!Number.isFinite(quality)) quality = 0
      quality = Math.min(1, Math.max(0, quality))
    }
    // A repeated token uses its best advertised quality.
    result.set(token, Math.max(result.get(token) ?? 0, quality))
  }
  return result
}

/**
 * Pick the best encoding we can serve, or `null` to let Vite serve the raw file.
 * Server preference is br > gzip > identity: as long as the client advertises
 * an encoding with a non-zero q-value, we choose it in that order.
 */
export function preferredEncoding(acceptEncoding: string | undefined | null): 'br' | 'gzip' | null {
  if (!acceptEncoding) return null
  const qualities = parseAcceptEncoding(acceptEncoding)
  const wildcard = qualities.get('*') ?? 0
  const acceptable = (token: string) => (qualities.get(token) ?? wildcard) > 0

  if (acceptable('br')) return 'br'
  if (acceptable('gzip')) return 'gzip'
  return null
}

/** Best-effort Content-Type so `vite preview` serves sidecars correctly. */
export function contentTypeFor(fileName: string): string {
  const ext = path.extname(fileName).toLowerCase()
  switch (ext) {
    case '.js':
    case '.mjs':
    case '.cjs':
      return 'text/javascript; charset=utf-8'
    case '.css':
      return 'text/css; charset=utf-8'
    case '.json':
      return 'application/json; charset=utf-8'
    case '.svg':
      return 'image/svg+xml'
    case '.html':
      return 'text/html; charset=utf-8'
    default:
      return 'application/octet-stream'
  }
}

export interface SidecarResult {
  gzBytes: number
  brBytes: number
}

/** Compress one buffer and write the two sidecars next to `fileName`. */
export function writeSidecars(
  outDir: string,
  fileName: string,
  source: Buffer | Uint8Array,
): SidecarResult | null {
  const buffer = Buffer.isBuffer(source) ? source : Buffer.from(source)
  if (!shouldWriteSidecar(fileName, buffer.length)) return null

  const gz = zlib.gzipSync(buffer, { level: GZIP_LEVEL })
  const br = zlib.brotliCompressSync(buffer, {
    params: {
      [zlib.constants.BROTLI_PARAM_QUALITY]: BROTLI_QUALITY,
      [zlib.constants.BROTLI_PARAM_SIZE_HINT]: buffer.length,
    },
  })

  const target = path.join(outDir, fileName)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(`${target}.gz`, gz)
  fs.writeFileSync(`${target}.br`, br)
  return { gzBytes: gz.length, brBytes: br.length }
}

function compressionPlugin(): Plugin {
  let outDir = path.resolve(process.cwd(), 'dist')
  let base = '/'
  const candidates: string[] = []

  return {
    name: 'linguaread-precompress',
    // No `apply` filter: the bundle-writing hooks only run on `build`, while
    // the preview middleware must also be registered during `vite preview`.
    configResolved(config: ResolvedConfig) {
      outDir = path.resolve(config.root, config.build.outDir)
      base = config.base || '/'
    },
    generateBundle(_options, bundle) {
      // Collect candidates here, but DO NOT compress yet: Vite prepends the
      // `__vite__mapDeps` / preload helper to chunks after this hook, so the
      // final bytes on disk differ from `bundle[...].code`.
      for (const fileName of Object.keys(bundle)) {
        const item = bundle[fileName]
        if (!item) continue
        const source = item.type === 'chunk' ? item.code : item.source
        const size = typeof source === 'string'
          ? Buffer.byteLength(source)
          : source instanceof Uint8Array ? source.length : 0
        if (shouldWriteSidecar(fileName, size)) candidates.push(fileName)
      }
    },
    closeBundle() {
      // Escape hatch for constrained CI environments that cannot afford the
      // extra gzip/brotli pass. Production builds keep the default behaviour.
      if (process.env.SKIP_PRECOMPRESS === '1') {
        candidates.length = 0
        return
      }
      let count = 0
      let rawBytes = 0
      let gzBytes = 0
      let brBytes = 0
      for (const fileName of candidates) {
        let source: Buffer
        try {
          source = fs.readFileSync(path.join(outDir, fileName))
        } catch {
          continue
        }
        const result = writeSidecars(outDir, fileName, source)
        if (result) {
          count += 1
          rawBytes += source.length
          gzBytes += result.gzBytes
          brBytes += result.brBytes
        }
      }
      if (count > 0) {
        const pct = (n: number) => `${((n / rawBytes) * 100).toFixed(1)}%`
        console.log(
          `[precompress] ${count} assets: ${(rawBytes / 1024 / 1024).toFixed(1)} MB raw` +
          ` -> ${(gzBytes / 1024 / 1024).toFixed(1)} MB gzip (${pct(gzBytes)}),` +
          ` ${(brBytes / 1024 / 1024).toFixed(1)} MB br (${pct(brBytes)})`,
        )
      }
    },
    configurePreviewServer(server) {
      const normalizedBase = base === '/' ? '' : base.replace(/\/$/, '')
      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return next()

        const acceptEncoding = req.headers['accept-encoding']
        const encoding = preferredEncoding(Array.isArray(acceptEncoding) ? acceptEncoding.join(', ') : acceptEncoding)
        if (!encoding) return next()

        let pathname: string
        try {
          pathname = decodeURIComponent((req.url || '/').split('?')[0] || '/')
        } catch {
          return next()
        }
        if (normalizedBase && pathname.startsWith(normalizedBase)) {
          pathname = pathname.slice(normalizedBase.length) || '/'
        }

        const resolved = path.resolve(outDir, `.${pathname}`)
        // Never let a crafted URL escape the output directory.
        if (resolved !== outDir && !resolved.startsWith(outDir + path.sep)) return next()

        // Prefer br, fall back to gzip when only one sidecar was produced.
        const extensions = encoding === 'br' ? ['.br', '.gz'] : ['.gz']
        for (const ext of extensions) {
          const sidecar = resolved + ext
          let stat: fs.Stats
          try {
            stat = fs.statSync(sidecar)
          } catch {
            continue
          }
          if (!stat.isFile()) continue

          res.setHeader('Content-Encoding', ext === '.br' ? 'br' : 'gzip')
          res.setHeader('Vary', 'Accept-Encoding')
          res.setHeader('Content-Type', contentTypeFor(pathname))
          res.setHeader('Content-Length', String(stat.size))
          if (req.method === 'HEAD') {
            res.end()
            return
          }
          fs.createReadStream(sidecar).pipe(res)
          return
        }
        next()
      })
    },
  }
}

export default compressionPlugin
