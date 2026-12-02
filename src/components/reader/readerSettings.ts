/**
 * Reader typography presets and per-article overrides.
 * All settings live in localStorage so they can be shared by the reader body,
 * the bilingual view and the translation panel.
 */

export type ReaderPreset = 'study' | 'skimming' | 'immersion' | 'custom';

export interface ReaderTypography {
  fontSize: number;
  fontFamily: string;
  lineHeight: number;
  letterSpacing: number;
  contentWidth: number;
  theme: string;
}

export interface FontOption {
  id: string;
  name: string;
  /** Tailwind class applied to the body text. */
  className: string;
  /** Inline font-family stack (used for webfont / dyslexia options). */
  stack?: string;
}

export const DEFAULT_TYPOGRAPHY: ReaderTypography = {
  fontSize: 18,
  fontFamily: 'serif',
  lineHeight: 1.8,
  letterSpacing: 0,
  contentWidth: 720,
  theme: 'default',
};

export const FONT_OPTIONS: FontOption[] = [
  { id: 'serif', name: '衬线体', className: 'font-serif' },
  { id: 'sans', name: '无衬线', className: 'font-sans' },
  { id: 'mono', name: '等宽体', className: 'font-mono' },
  {
    id: 'dyslexic',
    name: '易读体',
    className: '',
    stack: '"OpenDyslexic", "Comic Sans MS", "Trebuchet MS", sans-serif',
  },
];

export const PRESETS: Record<Exclude<ReaderPreset, 'custom'>, ReaderTypography> = {
  study: {
    fontSize: 19,
    fontFamily: 'serif',
    lineHeight: 2,
    letterSpacing: 0.02,
    contentWidth: 720,
    theme: 'sepia',
  },
  skimming: {
    fontSize: 16,
    fontFamily: 'sans',
    lineHeight: 1.55,
    letterSpacing: 0,
    contentWidth: 860,
    theme: 'default',
  },
  immersion: {
    fontSize: 20,
    fontFamily: 'serif',
    lineHeight: 1.9,
    letterSpacing: 0.01,
    contentWidth: 760,
    theme: 'warm',
  },
};

export const PRESET_LABELS: Record<ReaderPreset, string> = {
  study: '精读',
  skimming: '速读',
  immersion: '沉浸',
  custom: '自定义',
};

const TYPOGRAPHY_KEY = 'linguaread_reader_typography';
const PRESET_KEY = 'linguaread_reader_preset';
const WEBFONT_KEY = 'linguaread_reader_webfont_url';
const FINISHED_KEY = 'linguaread_finished_articles';
const FAVORITE_TOOLS_KEY = 'linguaread_reader_pinned_tools';

function clamp(value: number, min: number, max: number, fallback: number): number {
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
}

function sanitize(value: Partial<ReaderTypography> | null | undefined): ReaderTypography {
  const source = value ?? {};
  return {
    fontSize: clamp(source.fontSize ?? DEFAULT_TYPOGRAPHY.fontSize, 14, 32, DEFAULT_TYPOGRAPHY.fontSize),
    fontFamily: source.fontFamily || DEFAULT_TYPOGRAPHY.fontFamily,
    lineHeight: clamp(source.lineHeight ?? DEFAULT_TYPOGRAPHY.lineHeight, 1.4, 2.2, DEFAULT_TYPOGRAPHY.lineHeight),
    letterSpacing: clamp(source.letterSpacing ?? DEFAULT_TYPOGRAPHY.letterSpacing, 0, 0.08, 0),
    contentWidth: clamp(source.contentWidth ?? DEFAULT_TYPOGRAPHY.contentWidth, 640, 900, 720),
    theme: source.theme || DEFAULT_TYPOGRAPHY.theme,
  };
}

export function loadTypography(): ReaderTypography {
  try {
    const raw = localStorage.getItem(TYPOGRAPHY_KEY);
    return sanitize(raw ? (JSON.parse(raw) as Partial<ReaderTypography>) : null);
  } catch {
    return { ...DEFAULT_TYPOGRAPHY };
  }
}

export function saveTypography(value: ReaderTypography): void {
  try {
    localStorage.setItem(TYPOGRAPHY_KEY, JSON.stringify(sanitize(value)));
  } catch {
    // storage unavailable
  }
}

export function loadPreset(): ReaderPreset {
  try {
    const raw = localStorage.getItem(PRESET_KEY);
    return raw === 'study' || raw === 'skimming' || raw === 'immersion' || raw === 'custom'
      ? raw
      : 'custom';
  } catch {
    return 'custom';
  }
}

export function savePreset(preset: ReaderPreset): void {
  try {
    localStorage.setItem(PRESET_KEY, preset);
  } catch {
    // storage unavailable
  }
}

/** Per-article overrides are layered on top of the global typography. */
export function loadArticleTypography(articleId: string): Partial<ReaderTypography> | null {
  try {
    const raw = localStorage.getItem(`${TYPOGRAPHY_KEY}_${articleId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ReaderTypography>;
    const result: Partial<ReaderTypography> = {};
    if (parsed.fontSize !== undefined) result.fontSize = clamp(parsed.fontSize, 14, 32, 18);
    if (parsed.fontFamily) result.fontFamily = parsed.fontFamily;
    if (parsed.lineHeight !== undefined) result.lineHeight = clamp(parsed.lineHeight, 1.4, 2.2, 1.8);
    if (parsed.letterSpacing !== undefined) result.letterSpacing = clamp(parsed.letterSpacing, 0, 0.08, 0);
    if (parsed.contentWidth !== undefined) result.contentWidth = clamp(parsed.contentWidth, 640, 900, 720);
    if (parsed.theme) result.theme = parsed.theme;
    return result;
  } catch {
    return null;
  }
}

export function saveArticleTypography(articleId: string, value: Partial<ReaderTypography>): void {
  try {
    localStorage.setItem(`${TYPOGRAPHY_KEY}_${articleId}`, JSON.stringify(value));
  } catch {
    // storage unavailable
  }
}

export function clearArticleTypography(articleId: string): void {
  try {
    localStorage.removeItem(`${TYPOGRAPHY_KEY}_${articleId}`);
  } catch {
    // storage unavailable
  }
}

export function loadWebfontUrl(): string {
  try {
    return localStorage.getItem(WEBFONT_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveWebfontUrl(url: string): void {
  try {
    localStorage.setItem(WEBFONT_KEY, url);
  } catch {
    // storage unavailable
  }
}

export function isArticleFinished(articleId: string): boolean {
  try {
    const raw = localStorage.getItem(FINISHED_KEY);
    const ids = raw ? (JSON.parse(raw) as string[]) : [];
    return ids.includes(articleId);
  } catch {
    return false;
  }
}

export function setArticleFinished(articleId: string): string[] {
  try {
    const raw = localStorage.getItem(FINISHED_KEY);
    const ids = raw ? (JSON.parse(raw) as string[]) : [];
    const next = ids.includes(articleId) ? ids : [articleId, ...ids];
    localStorage.setItem(FINISHED_KEY, JSON.stringify(next));
    return next;
  } catch {
    return [];
  }
}

export function loadPinnedTools(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITE_TOOLS_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function savePinnedTools(ids: string[]): void {
  try {
    localStorage.setItem(FAVORITE_TOOLS_KEY, JSON.stringify(ids));
  } catch {
    // storage unavailable
  }
}

/** Resolve the inline font stack for a font option, including a user webfont. */
export function resolveFontStack(fontFamily: string, webfontUrl: string): string | undefined {
  if (fontFamily === 'custom' && webfontUrl) {
    return `"LinguaReadCustom", ${DEFAULT_TYPOGRAPHY.fontFamily === 'serif' ? 'Georgia, serif' : 'sans-serif'}`;
  }
  return FONT_OPTIONS.find((option) => option.id === fontFamily)?.stack;
}

/** Ensure a user-provided webfont @font-face is injected once into the document. */
export function ensureWebfont(url: string): void {
  if (!url || typeof document === 'undefined') return;
  try {
    const styleId = 'linguaread-user-webfont';
    if (document.getElementById(styleId)) return;
    const style = document.createElement('style');
    style.id = styleId;
    // Only accept http(s) / data font URLs; the value is embedded verbatim in CSS.
    if (!/^(https?:\/\/|data:font\/)/i.test(url)) return;
    style.textContent = `@font-face { font-family: "LinguaReadCustom"; src: url("${url}"); font-display: swap; }`;
    document.head.appendChild(style);
  } catch {
    // no-op
  }
}
