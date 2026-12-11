import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  exportToCSV,
  exportToAnki,
  exportToJSON,
  exportToTSV,
  getExportFormats,
} from '../../backup/exportFormats';

const mockWords = [
  { word: 'hello', definition: 'a greeting', partOfSpeech: 'noun', example: 'Hello world!' },
  { word: 'world', definition: 'the earth', partOfSpeech: 'noun', example: 'Hello world!' },
];

describe('exportFormats', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Mock DOM methods
    vi.spyOn(document, 'createElement').mockReturnValue({
      href: '',
      download: '',
      click: vi.fn(),
    } as unknown as HTMLAnchorElement);
    vi.spyOn(document.body, 'appendChild').mockImplementation(
      (() => {}) as unknown as typeof document.body.appendChild
    );
    vi.spyOn(document.body, 'removeChild').mockImplementation(
      (() => {}) as unknown as typeof document.body.removeChild
    );
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:test');
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
  });

  describe('getExportFormats', () => {
    it('should return all formats', () => {
      const formats = getExportFormats();
      expect(formats).toHaveLength(5);
    });

    it('should include required fields', () => {
      const formats = getExportFormats();
      for (const format of formats) {
        expect(format).toHaveProperty('id');
        expect(format).toHaveProperty('name');
        expect(format).toHaveProperty('extension');
        expect(format).toHaveProperty('description');
      }
    });

    it('should include CSV format', () => {
      const formats = getExportFormats();
      expect(formats.some(f => f.id === 'csv')).toBe(true);
    });

    it('should include JSON format', () => {
      const formats = getExportFormats();
      expect(formats.some(f => f.id === 'json')).toBe(true);
    });
  });

  describe('exportToCSV', () => {
    it('should not throw', () => {
      expect(() => exportToCSV(mockWords)).not.toThrow();
    });

    it('should accept options', () => {
      expect(() =>
        exportToCSV(mockWords, { includeExamples: false, includeSRS: true })
      ).not.toThrow();
    });
  });

  describe('exportToAnki', () => {
    it('should not throw', () => {
      expect(() => exportToAnki(mockWords)).not.toThrow();
    });

    it('should accept options', () => {
      expect(() => exportToAnki(mockWords, { includeExamples: false })).not.toThrow();
    });
  });

  describe('exportToJSON', () => {
    it('should not throw', () => {
      expect(() => exportToJSON(mockWords)).not.toThrow();
    });

    it('should accept options', () => {
      expect(() => exportToJSON(mockWords, { includeTimestamp: false })).not.toThrow();
    });
  });

  describe('exportToTSV', () => {
    it('should not throw', () => {
      expect(() => exportToTSV(mockWords)).not.toThrow();
    });

    it('should accept options', () => {
      expect(() =>
        exportToTSV(mockWords, { includeExamples: true, includeSRS: false })
      ).not.toThrow();
    });
  });
});
