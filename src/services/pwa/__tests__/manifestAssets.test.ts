import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const root = process.cwd();
const read = (relative: string): string => fs.readFileSync(path.join(root, relative), 'utf8');
const exists = (relative: string): boolean => fs.existsSync(path.join(root, relative));

interface ManifestIcon {
  src: string;
  sizes: string;
  type: string;
  purpose?: string;
}

interface Manifest {
  name: string;
  short_name: string;
  description: string;
  lang: string;
  start_url: string;
  display: string;
  background_color: string;
  theme_color: string;
  orientation?: string;
  shortcuts?: Array<{ name: string; url: string; icons?: ManifestIcon[] }>;
  icons: ManifestIcon[];
}

function pngSize(file: string): { width: number; height: number } {
  const buffer = fs.readFileSync(path.join(root, file));
  expect(buffer.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

describe('PWA manifest and local icon assets', () => {
  const manifest: Manifest = JSON.parse(read('public/manifest.webmanifest'));

  it('parses as JSON with Chinese-first install metadata', () => {
    expect(manifest.name).toMatch(/[\u4e00-\u9fff]/);
    expect(manifest.short_name).toMatch(/[\u4e00-\u9fff]/);
    expect(manifest.description).toMatch(/[\u4e00-\u9fff]/);
    expect(manifest.lang).toBe('zh-CN');
    expect(manifest.start_url).toBe('/');
    expect(manifest.display).toBe('standalone');
    expect(manifest.theme_color).toBe('#4f46e5');
    expect(manifest.background_color).toBeTruthy();
    expect(manifest.orientation).toBe('portrait-primary');
  });

  it('exposes 阅读 / 词汇 / 测验 shortcuts to real routes', () => {
    expect(manifest.shortcuts?.map((shortcut) => shortcut.name)).toEqual(['阅读', '词汇', '测验']);
    expect(manifest.shortcuts?.map((shortcut) => shortcut.url)).toEqual(['/articles', '/vocabulary', '/quiz']);
    for (const shortcut of manifest.shortcuts || []) {
      for (const icon of shortcut.icons || []) {
        expect(exists(`public${icon.src}`)).toBe(true);
      }
    }
  });

  it('references only locally generated icons with matching PNG dimensions', () => {
    expect(manifest.icons.length).toBeGreaterThanOrEqual(4);
    expect(manifest.icons.some((icon) => icon.sizes === '192x192' && icon.purpose === 'any')).toBe(true);
    expect(manifest.icons.some((icon) => icon.sizes === '512x512' && icon.purpose === 'any')).toBe(true);
    expect(manifest.icons.some((icon) => icon.purpose === 'maskable')).toBe(true);

    for (const icon of manifest.icons) {
      const file = `public${icon.src}`;
      expect(exists(file)).toBe(true);
      if (icon.type === 'image/png') {
        const size = pngSize(file);
        expect(`${size.width}x${size.height}`).toBe(icon.sizes);
      } else {
        expect(read(file)).toContain('<svg');
      }
    }
  });

  it('is linked from index.html along with theme and touch icons', () => {
    const html = read('index.html');
    expect(html).toContain('href="/manifest.webmanifest"');
    expect(html).toContain('application/manifest+json');
    expect(html).toContain('rel="apple-touch-icon"');
    expect(html).toContain('name="theme-color" content="#4f46e5"');
  });

  it('is precached by the service worker for offline standalone launches', () => {
    const sw = read('public/sw.js');
    expect(sw).toContain("'/manifest.webmanifest'");
    expect(sw).toContain("'/icons/icon-192.png'");
    expect(sw).toContain("'/icons/icon-512.png'");
    // The cache version is bumped by the release workstream, so assert the
    // versioned-cache convention rather than one hardcoded release number.
    expect(sw).toMatch(/const CACHE_VERSION = 'v\d+'/);
    expect(sw).toContain('const STATIC_CACHE = `lingua-static-${CACHE_VERSION}`;');
  });
});
