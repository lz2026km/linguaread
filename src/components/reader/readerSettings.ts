/**
 * Reader typography presets and per-article overrides.
 * All settings live in localStorage so they can be shared by the reader body,
 * the bilingual view and the translation panel.
 */

import { getStoredArray, safeJsonParse } from '../../utils/storageGuard';
import { READER_DEFAULTS, READER_LIMITS } from '../../constants/defaults';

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
  fontSize: READER_DEFAULTS.fontSize,
  fontFamily: READER_DEFAULTS.fontFamily,
  lineHeight: READER_DEFAULTS.lineHeight,
  letterSpacing: READER_DEFAULTS.letterSpacing,
  contentWidth: READER_DEFAULTS.contentWidth,
  theme: READER_DEFAULTS.theme,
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

const TYPOGRAPHY_KEY = 'linguaread_reader_typography'; // legacy JSON blob
const PRESET_KEY = 'linguaread_reader_preset';
const WEBFONT_KEY = 'linguaread_reader_webfont_url';
const FINISHED_KEY = 'linguaread_finished_articles';
const FAVORITE_TOOLS_KEY = 'linguaread_reader_pinned_tools';

// Granular keys are the single source of truth shared with the reader page
// toolbar. The legacy JSON blob and old `linguaread_*` keys are migrated on
// first read.
const FONT_SIZE_KEY = 'linguaread_reader_font_size';
const FONT_FAMILY_KEY = 'linguaread_reader_font_family';
const LINE_HEIGHT_KEY = 'linguaread_reader_line_height';
const LETTER_SPACING_KEY = 'linguaread_reader_letter_spacing';
const CONTENT_WIDTH_KEY = 'linguaread_reader_content_width';
const THEME_KEY = 'linguaread_reader_background_theme';
const LEGACY_KEYS: Record<string, string> = {
  [FONT_SIZE_KEY]: 'linguaread_font_size',
  [FONT_FAMILY_KEY]: 'linguaread_font_family',
  [THEME_KEY]: 'linguaread_background_theme',
};

function clamp(value: number, min: number, max: number, fallback: number): number {
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
}

function sanitize(value: Partial<ReaderTypography> | null | undefined): ReaderTypography {
  const source = value ?? {};
  return {
    fontSize: clamp(
      source.fontSize ?? DEFAULT_TYPOGRAPHY.fontSize,
      READER_LIMITS.minFontSize,
      READER_LIMITS.maxFontSize,
      DEFAULT_TYPOGRAPHY.fontSize
    ),
    fontFamily: source.fontFamily || DEFAULT_TYPOGRAPHY.fontFamily,
    lineHeight: clamp(
      source.lineHeight ?? DEFAULT_TYPOGRAPHY.lineHeight,
      READER_LIMITS.minLineHeight,
      READER_LIMITS.maxLineHeight,
      DEFAULT_TYPOGRAPHY.lineHeight
    ),
    letterSpacing: clamp(
      source.letterSpacing ?? DEFAULT_TYPOGRAPHY.letterSpacing,
      0,
      READER_LIMITS.maxLetterSpacing,
      DEFAULT_TYPOGRAPHY.letterSpacing
    ),
    contentWidth: clamp(
      source.contentWidth ?? DEFAULT_TYPOGRAPHY.contentWidth,
      READER_LIMITS.minContentWidth,
      READER_LIMITS.maxContentWidth,
      DEFAULT_TYPOGRAPHY.contentWidth
    ),
    theme: source.theme || DEFAULT_TYPOGRAPHY.theme,
  };
}

function readNumber(key: string, legacyKey?: string): number | undefined {
  try {
    const raw = localStorage.getItem(key) ?? (legacyKey ? localStorage.getItem(legacyKey) : null);
    if (raw === null || raw === '') return undefined;
    const value = Number(raw);
    return Number.isFinite(value) ? value : undefined;
  } catch {
    return undefined;
  }
}

function readString(key: string, legacyKey?: string): string | undefined {
  try {
    const raw = localStorage.getItem(key) ?? (legacyKey ? localStorage.getItem(legacyKey) : null);
    return raw === null || raw === '' ? undefined : raw;
  } catch {
    return undefined;
  }
}

export function loadTypography(): ReaderTypography {
  // Migrate the legacy JSON blob exactly once.
  try {
    const legacyBlob = localStorage.getItem(TYPOGRAPHY_KEY);
    if (legacyBlob) {
      const parsed = safeJsonParse<Partial<ReaderTypography> | null>(legacyBlob, null);
      if (parsed && typeof parsed === 'object') {
        const migrated = sanitize(parsed);
        saveTypography(migrated);
        localStorage.removeItem(TYPOGRAPHY_KEY);
        return migrated;
      }
      localStorage.removeItem(TYPOGRAPHY_KEY);
    }
  } catch {
    // fall through to granular keys
  }

  const granular: Partial<ReaderTypography> = {
    fontSize: readNumber(FONT_SIZE_KEY, LEGACY_KEYS[FONT_SIZE_KEY]),
    fontFamily: readString(FONT_FAMILY_KEY, LEGACY_KEYS[FONT_FAMILY_KEY]),
    lineHeight: readNumber(LINE_HEIGHT_KEY),
    letterSpacing: readNumber(LETTER_SPACING_KEY),
    contentWidth: readNumber(CONTENT_WIDTH_KEY),
    theme: readString(THEME_KEY, LEGACY_KEYS[THEME_KEY]),
  };
  return sanitize(granular);
}

export function saveTypography(value: ReaderTypography): void {
  const clean = sanitize(value);
  try {
    localStorage.setItem(FONT_SIZE_KEY, String(clean.fontSize));
    localStorage.setItem(FONT_FAMILY_KEY, clean.fontFamily);
    localStorage.setItem(LINE_HEIGHT_KEY, String(clean.lineHeight));
    localStorage.setItem(LETTER_SPACING_KEY, String(clean.letterSpacing));
    localStorage.setItem(CONTENT_WIDTH_KEY, String(clean.contentWidth));
    localStorage.setItem(THEME_KEY, clean.theme);
    // Remove the legacy JSON blob so the two schemes cannot diverge.
    localStorage.removeItem(TYPOGRAPHY_KEY);
  } catch {
    // storage unavailable
  }
}

/** Merge a partial typography patch, persist it and return the merged value. */
export function updateTypography(value: Partial<ReaderTypography>): ReaderTypography {
  const next = { ...loadTypography(), ...value };
  saveTypography(next);
  return next;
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
    const parsed = safeJsonParse<Partial<ReaderTypography> | null>(raw, null);
    if (!parsed || typeof parsed !== 'object') return null;
    const result: Partial<ReaderTypography> = {};
    if (parsed.fontSize !== undefined)
      result.fontSize = clamp(parsed.fontSize, READER_LIMITS.minFontSize, READER_LIMITS.maxFontSize, DEFAULT_TYPOGRAPHY.fontSize);
    if (parsed.fontFamily) result.fontFamily = parsed.fontFamily;
    if (parsed.lineHeight !== undefined)
      result.lineHeight = clamp(parsed.lineHeight, READER_LIMITS.minLineHeight, READER_LIMITS.maxLineHeight, DEFAULT_TYPOGRAPHY.lineHeight);
    if (parsed.letterSpacing !== undefined)
      result.letterSpacing = clamp(parsed.letterSpacing, 0, READER_LIMITS.maxLetterSpacing, DEFAULT_TYPOGRAPHY.letterSpacing);
    if (parsed.contentWidth !== undefined)
      result.contentWidth = clamp(parsed.contentWidth, READER_LIMITS.minContentWidth, READER_LIMITS.maxContentWidth, DEFAULT_TYPOGRAPHY.contentWidth);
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

const TRANSLATION_FONT_KEY = 'linguaread_reader_translation_font_size';
const TRANSLATION_LAYOUT_KEY = 'linguaread_reader_translation_layout';

/** Persisted font size for the full-text translation panel. */
export function loadTranslationFontSize(): number {
  return clamp(
    readNumber(TRANSLATION_FONT_KEY) ?? READER_DEFAULTS.translationFontSize,
    READER_LIMITS.minTranslationFontSize,
    READER_LIMITS.maxTranslationFontSize,
    READER_DEFAULTS.translationFontSize
  );
}

export function saveTranslationFontSize(size: number): void {
  try {
    localStorage.setItem(
      TRANSLATION_FONT_KEY,
      String(clamp(size, READER_LIMITS.minTranslationFontSize, READER_LIMITS.maxTranslationFontSize, READER_DEFAULTS.translationFontSize))
    );
  } catch {
    // storage unavailable
  }
}

export function loadTranslationLayout(): 'side-by-side' | 'stacked' {
  const value = readString(TRANSLATION_LAYOUT_KEY);
  return value === 'side-by-side' || value === 'stacked' ? value : 'stacked';
}

export function saveTranslationLayout(layout: 'side-by-side' | 'stacked'): void {
  try {
    localStorage.setItem(TRANSLATION_LAYOUT_KEY, layout);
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
  return getStoredArray<string>(FINISHED_KEY, []).includes(articleId);
}

export function setArticleFinished(articleId: string): string[] {
  try {
    const ids = getStoredArray<string>(FINISHED_KEY, []);
    const next = ids.includes(articleId) ? ids : [articleId, ...ids];
    localStorage.setItem(FINISHED_KEY, JSON.stringify(next));
    return next;
  } catch {
    return [];
  }
}

export function loadPinnedTools(): string[] {
  return getStoredArray<string>(FAVORITE_TOOLS_KEY, []);
}

export function savePinnedTools(ids: string[]): void {
  try {
    localStorage.setItem(FAVORITE_TOOLS_KEY, JSON.stringify(Array.isArray(ids) ? ids : []));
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
