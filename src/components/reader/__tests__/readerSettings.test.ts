import { beforeEach, describe, expect, it } from 'vitest';
import { DEFAULT_TYPOGRAPHY, loadTranslationFontSize, loadTypography, saveTranslationFontSize, saveTypography } from '../readerSettings';
import { READER_DEFAULTS } from '../../../constants/defaults';

const KEYS = {
  fontSize: 'linguaread_reader_font_size',
  fontFamily: 'linguaread_reader_font_family',
  lineHeight: 'linguaread_reader_line_height',
  letterSpacing: 'linguaread_reader_letter_spacing',
  contentWidth: 'linguaread_reader_content_width',
  theme: 'linguaread_reader_background_theme',
  translationFont: 'linguaread_reader_translation_font_size',
  legacyBlob: 'linguaread_reader_typography',
};

describe('readerSettings 默认值与兼容性', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('缺键时回退到调优后的新默认值', () => {
    expect(loadTypography()).toEqual({
      fontSize: 18,
      fontFamily: 'serif',
      lineHeight: 1.8,
      letterSpacing: 0,
      contentWidth: 760,
      theme: 'default',
    });
    expect(loadTranslationFontSize()).toBe(16);
  });

  it('用户已保存的合法值优先于新默认值', () => {
    localStorage.setItem(KEYS.fontSize, '22');
    localStorage.setItem(KEYS.lineHeight, '1.65');
    localStorage.setItem(KEYS.contentWidth, '700');
    localStorage.setItem(KEYS.theme, 'sepia');
    localStorage.setItem(KEYS.translationFont, '19');

    const typography = loadTypography();
    expect(typography.fontSize).toBe(22);
    expect(typography.lineHeight).toBe(1.65);
    expect(typography.contentWidth).toBe(700);
    expect(typography.theme).toBe('sepia');
    expect(loadTranslationFontSize()).toBe(19);
  });

  it('损坏或越界的值回退/裁剪，不影响其他字段', () => {
    localStorage.setItem(KEYS.fontSize, 'not-a-number');
    localStorage.setItem(KEYS.lineHeight, 'NaN');
    localStorage.setItem(KEYS.letterSpacing, '99');
    localStorage.setItem(KEYS.contentWidth, '10');
    localStorage.setItem(KEYS.fontFamily, '');

    const typography = loadTypography();
    expect(typography.fontSize).toBe(READER_DEFAULTS.fontSize);
    expect(typography.lineHeight).toBe(READER_DEFAULTS.lineHeight);
    expect(typography.letterSpacing).toBe(0.08);
    expect(typography.contentWidth).toBe(640);
    expect(typography.fontFamily).toBe('serif');
  });

  it('损坏的旧版 JSON blob 被清理，不会污染新默认值', () => {
    localStorage.setItem(KEYS.legacyBlob, '{broken');
    expect(loadTypography().contentWidth).toBe(READER_DEFAULTS.contentWidth);
    expect(localStorage.getItem(KEYS.legacyBlob)).toBeNull();
  });

  it('恢复默认值会覆盖用户值并写入新的默认配置', () => {
    saveTypography({
      fontSize: 30,
      fontFamily: 'mono',
      lineHeight: 2.1,
      letterSpacing: 0.05,
      contentWidth: 880,
      theme: 'dark',
    });
    saveTranslationFontSize(24);

    saveTypography(DEFAULT_TYPOGRAPHY);
    saveTranslationFontSize(READER_DEFAULTS.translationFontSize);

    expect(loadTypography()).toEqual(DEFAULT_TYPOGRAPHY);
    expect(loadTranslationFontSize()).toBe(READER_DEFAULTS.translationFontSize);
  });
});
