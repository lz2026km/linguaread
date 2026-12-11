import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import zlib from 'node:zlib'
import { describe, expect, it } from 'vitest'
import {
  contentTypeFor,
  preferredEncoding,
  shouldWriteSidecar,
  writeSidecars,
} from '../compressionPlugin'

describe('compressionPlugin helpers', () => {
  it('prefers br over gzip over identity, defaulting missing q to 1', () => {
    // Both advertised without q-values -> br wins (the reported regression).
    expect(preferredEncoding('br, gzip')).toBe('br')
    expect(preferredEncoding('gzip, deflate, br')).toBe('br')
    // A non-zero q still accepts br even when gzip has a higher/default q.
    expect(preferredEncoding('gzip, br;q=0.5')).toBe('br')
    expect(preferredEncoding('gzip;q=1.0, br;q=0.9')).toBe('br')
    // q=0 rejects; case and whitespace are tolerated.
    expect(preferredEncoding('BR, GZIP;q=1.0')).toBe('br')
    expect(preferredEncoding('br ; q=0.0, gzip')).toBe('gzip')
    expect(preferredEncoding('br;q=0, gzip')).toBe('gzip')
    // Only gzip advertised -> gzip; wildcard accepts the best we have.
    expect(preferredEncoding('gzip')).toBe('gzip')
    expect(preferredEncoding('*')).toBe('br')
    // No acceptable compression -> raw.
    expect(preferredEncoding('identity')).toBeNull()
    expect(preferredEncoding('br;q=0, gzip;q=0')).toBeNull()
    expect(preferredEncoding('')).toBeNull()
    expect(preferredEncoding(undefined)).toBeNull()
    expect(preferredEncoding(null)).toBeNull()
  })

  it('only compresses sizeable JS/CSS assets (never source maps)', () => {
    expect(shouldWriteSidecar('assets/app.js', 20_000)).toBe(true)
    expect(shouldWriteSidecar('assets/app.css', 20_000)).toBe(true)
    expect(shouldWriteSidecar('assets/app.js', 5_000)).toBe(false)
    expect(shouldWriteSidecar('assets/app.js.map', 2_000_000)).toBe(false)
    expect(shouldWriteSidecar('assets/data.json', 2_000_000)).toBe(false)
  })

  it('maps sidecars to a usable Content-Type', () => {
    expect(contentTypeFor('/assets/app.js')).toContain('text/javascript')
    expect(contentTypeFor('/assets/app.css')).toContain('text/css')
    expect(contentTypeFor('/assets/unknown.bin')).toContain('application/octet-stream')
  })

  it('writes valid gzip and brotli sidecars that round-trip', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'precompress-'))
    try {
      const payload = 'x'.repeat(64 * 1024)
      const result = writeSidecars(dir, 'assets/app.js', Buffer.from(payload))
      expect(result).not.toBeNull()
      expect(result!.gzBytes).toBeLessThan(payload.length)
      expect(result!.brBytes).toBeLessThan(payload.length)

      const gz = fs.readFileSync(path.join(dir, 'assets/app.js.gz'))
      const br = fs.readFileSync(path.join(dir, 'assets/app.js.br'))
      expect(zlib.gunzipSync(gz).toString()).toBe(payload)
      expect(zlib.brotliDecompressSync(br).toString()).toBe(payload)
    } finally {
      fs.rmSync(dir, { recursive: true, force: true })
    }
  })
})
