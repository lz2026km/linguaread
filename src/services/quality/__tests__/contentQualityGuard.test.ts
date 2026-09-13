import { describe, it, expect } from 'vitest';
import {
  validateArticle,
  validateCourseUnit,
  validateExamPaper,
  validateVocabulary,
  checkForEncodingIssues,
  isValidUTF8,
} from '../contentQualityGuard';

describe('contentQualityGuard', () => {
  describe('validateArticle', () => {
    it('passes valid article', () => {
      const result = validateArticle({
        id: 'test-1',
        title: 'Test Article',
        contentEn: 'This is a test article with enough content.',
        contentZh: '这是一篇测试文章，内容足够。',
      });
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('fails on missing id', () => {
      const result = validateArticle({
        id: '',
        title: 'Test',
        contentEn: 'Content here for testing purposes.',
        contentZh: '测试内容在这里。',
      });
      expect(result.valid).toBe(false);
      expect(result.errors).toContainEqual('Article id is missing or not a string');
    });

    it('fails on empty title', () => {
      const result = validateArticle({
        id: 'test-2',
        title: '',
        contentEn: 'Content here for testing purposes.',
        contentZh: '测试内容在这里。',
      });
      expect(result.valid).toBe(false);
      expect(result.errors).toContainEqual('Article title is empty');
    });

    it('fails on empty English content', () => {
      const result = validateArticle({
        id: 'test-3',
        title: 'Test',
        contentEn: '',
        contentZh: '测试内容',
      });
      expect(result.valid).toBe(false);
      expect(result.errors).toContainEqual('Article English content is empty');
    });

    it('fails on empty Chinese content', () => {
      const result = validateArticle({
        id: 'test-4',
        title: 'Test',
        contentEn: 'Content here for testing purposes.',
        contentZh: '',
      });
      expect(result.valid).toBe(false);
      expect(result.errors).toContainEqual('Article Chinese content is empty');
    });

    it('fails on short English content', () => {
      const result = validateArticle({
        id: 'test-5',
        title: 'Test',
        contentEn: 'Short',
        contentZh: '内容',
      });
      expect(result.valid).toBe(false);
      expect(result.errors.some(e => e.includes('too short'))).toBe(true);
    });
  });

  describe('validateCourseUnit', () => {
    it('passes valid course unit', () => {
      const result = validateCourseUnit({
        id: 'unit-1',
        title: 'Unit One',
        content: 'Unit content here.',
      });
      expect(result.valid).toBe(true);
    });

    it('fails on missing id', () => {
      const result = validateCourseUnit({ id: '', title: 'Unit' });
      expect(result.valid).toBe(false);
    });

    it('passes unit with undefined content', () => {
      const result = validateCourseUnit({ id: 'u1', title: 'Unit' });
      expect(result.valid).toBe(true);
    });
  });

  describe('validateExamPaper', () => {
    it('passes valid exam paper', () => {
      const result = validateExamPaper({
        id: 'exam-1',
        title: 'Test Exam',
        titleZh: '测试考试',
        level: 'A1',
        questions: [
          {
            id: 'q1',
            question: 'What is your name?',
            questionZh: '你叫什么名字？',
            options: ['Alice', 'Bob', 'Charlie'],
            correctAnswer: 0,
          },
        ],
      });
      expect(result.valid).toBe(true);
    });

    it('fails on empty questions', () => {
      const result = validateExamPaper({
        id: 'exam-2',
        title: 'Empty Exam',
        titleZh: '空考试',
        level: 'A1',
        questions: [],
      });
      expect(result.valid).toBe(false);
      expect(result.errors).toContainEqual('Exam paper has no questions');
    });
  });

  describe('validateVocabulary', () => {
    it('passes valid vocabulary', () => {
      const result = validateVocabulary({
        word: 'hello',
        meaning: 'a greeting',
      });
      expect(result.valid).toBe(true);
    });

    it('fails on empty word', () => {
      const result = validateVocabulary({ word: '', meaning: 'greeting' });
      expect(result.valid).toBe(false);
    });

    it('fails on empty meaning', () => {
      const result = validateVocabulary({ word: 'hello', meaning: '' });
      expect(result.valid).toBe(false);
    });
  });

  describe('checkForEncodingIssues', () => {
    it('returns no issues for clean text', () => {
      const result = checkForEncodingIssues('Hello world');
      expect(result.hasIssues).toBe(false);
      expect(result.problematicChars).toBe(0);
    });

    it('detects replacement character', () => {
      const text = 'Hello \uFFFD world';
      const result = checkForEncodingIssues(text);
      expect(result.hasIssues).toBe(true);
    });
  });

  describe('isValidUTF8', () => {
    it('validates ASCII bytes', () => {
      const bytes = new Uint8Array([0x48, 0x65, 0x6C, 0x6C, 0x6F]);
      expect(isValidUTF8(bytes)).toBe(true);
    });

    it('validates 2-byte UTF-8', () => {
      const bytes = new Uint8Array([0xC3, 0xA9]); // é
      expect(isValidUTF8(bytes)).toBe(true);
    });

    it('rejects invalid continuation byte', () => {
      const bytes = new Uint8Array([0xC3, 0x00]); // invalid
      expect(isValidUTF8(bytes)).toBe(false);
    });

    it('validates 3-byte UTF-8 (Chinese)', () => {
      const bytes = new Uint8Array([0xE4, 0xBD, 0xA0]); // 你
      expect(isValidUTF8(bytes)).toBe(true);
    });
  });
});
