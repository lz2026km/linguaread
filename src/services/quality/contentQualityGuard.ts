import { exams, ExamPaper, ExamQuestion } from '../../data/exams';

interface ValidationResult {
  valid: boolean;
  errors: string[];
}

interface EncodingCheckResult {
  hasIssues: boolean;
  problematicChars: number;
}

interface DataFilesResult {
  passed: number;
  failed: number;
  errors: string[];
}

function validateArticle(article: { id: string; title: string; contentEn: string; contentZh: string }): ValidationResult {
  const errors: string[] = [];
  if (!article.id || typeof article.id !== 'string') errors.push('Article id is missing or not a string');
  if (!article.title || article.title.trim().length === 0) errors.push('Article title is empty');
  if (!article.contentEn || article.contentEn.trim().length === 0) errors.push('Article English content is empty');
  if (!article.contentZh || article.contentZh.trim().length === 0) errors.push('Article Chinese content is empty');
  if (article.contentEn && article.contentEn.length < 10) errors.push('Article English content is too short (< 10 chars)');
  const enc = checkForEncodingIssues(article.contentEn + article.contentZh);
  if (enc.hasIssues) errors.push(`Article contains ${enc.problematicChars} problematic encoding characters`);
  return { valid: errors.length === 0, errors };
}

function validateCourseUnit(unit: { id: string; title: string; content?: string }): ValidationResult {
  const errors: string[] = [];
  if (!unit.id || typeof unit.id !== 'string') errors.push('Unit id is missing or not a string');
  if (!unit.title || unit.title.trim().length === 0) errors.push('Unit title is empty');
  if (unit.content !== undefined && unit.content.trim().length === 0) errors.push('Unit content is empty');
  return { valid: errors.length === 0, errors };
}

function validateExamPaper(paper: ExamPaper): ValidationResult {
  const errors: string[] = [];
  if (!paper.id || typeof paper.id !== 'string') errors.push('Exam paper id is missing');
  if (!paper.title || paper.title.trim().length === 0) errors.push('Exam paper title is empty');
  if (!paper.titleZh || paper.titleZh.trim().length === 0) errors.push('Exam paper Chinese title is empty');
  if (!paper.level) errors.push('Exam paper level is missing');
  if (!Array.isArray(paper.questions) || paper.questions.length === 0) {
    errors.push('Exam paper has no questions');
  } else {
    const ids = new Set<string>();
    paper.questions.forEach((q: ExamQuestion, i: number) => {
      if (!q.id) errors.push(`Question ${i + 1} is missing id`);
      else if (ids.has(q.id)) errors.push(`Duplicate question id: ${q.id}`);
      else ids.add(q.id);
      if (!q.question || q.question.trim().length === 0) errors.push(`Question ${i + 1} has empty question text`);
      if (!q.questionZh || q.questionZh.trim().length === 0) errors.push(`Question ${i + 1} has empty Chinese question`);
      if (q.options && q.options.length > 0) {
        if (q.correctAnswer < 0 || q.correctAnswer >= q.options.length) {
          errors.push(`Question ${i + 1} has invalid correctAnswer index`);
        }
      }
    });
  }
  return { valid: errors.length === 0, errors };
}

function validateVocabulary(entry: { word: string; meaning: string; phonetic?: string }): ValidationResult {
  const errors: string[] = [];
  if (!entry.word || entry.word.trim().length === 0) errors.push('Vocabulary word is empty');
  if (!entry.meaning || entry.meaning.trim().length === 0) errors.push('Vocabulary meaning is empty');
  if (entry.word && entry.word.length > 100) errors.push('Vocabulary word is too long (> 100 chars)');
  if (entry.meaning && entry.meaning.length > 500) errors.push('Vocabulary meaning is too long (> 500 chars)');
  return { valid: errors.length === 0, errors };
}

function checkForEncodingIssues(text: string): EncodingCheckResult {
  let problematicChars = 0;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code === 0xFFFD || code === 0xFFFE || code === 0xFFFF) {
      problematicChars++;
    }
    if (code >= 0xD800 && code <= 0xDFFF) {
      problematicChars++;
    }
  }
  return { hasIssues: problematicChars > 0, problematicChars };
}

function isValidUTF8(bytes: Uint8Array): boolean {
  let i = 0;
  while (i < bytes.length) {
    const byte = bytes[i];
    let expectedBytes = 0;
    if ((byte & 0x80) === 0) {
      expectedBytes = 0;
    } else if ((byte & 0xE0) === 0xC0) {
      expectedBytes = 1;
    } else if ((byte & 0xF0) === 0xE0) {
      expectedBytes = 2;
    } else if ((byte & 0xF8) === 0xF0) {
      expectedBytes = 3;
    } else {
      return false;
    }
    i++;
    for (let j = 0; j < expectedBytes; j++) {
      if (i >= bytes.length || (bytes[i] & 0xC0) !== 0x80) {
        return false;
      }
      i++;
    }
  }
  return true;
}

function validateAllDataFiles(): DataFilesResult {
  const errors: string[] = [];
  let passed = 0;
  let failed = 0;

  try {
    exams.forEach((paper) => {
      const result = validateExamPaper(paper);
      if (result.valid) {
        passed++;
      } else {
        failed++;
        errors.push(`Exam "${paper.title}" (${paper.id}): ${result.errors.join('; ')}`);
      }
    });
  } catch (e) {
    failed++;
    errors.push(`Failed to load exam data: ${e instanceof Error ? e.message : String(e)}`);
  }

  return { passed, failed, errors };
}

export {
  validateArticle,
  validateCourseUnit,
  validateExamPaper,
  validateVocabulary,
  checkForEncodingIssues,
  validateAllDataFiles,
  isValidUTF8,
};
