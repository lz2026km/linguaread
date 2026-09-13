interface GrammarIssue {
  type: 'spelling' | 'grammar' | 'punctuation' | 'style';
  message: string;
  messageZh: string;
  start: number;
  end: number;
  suggestion: string;
  severity: 'error' | 'warning' | 'info';
}

interface GrammarCheckResult {
  issues: GrammarIssue[];
  score: number;
  summary: string;
  summaryZh: string;
}

const commonErrors: Array<{ pattern: RegExp; type: GrammarIssue['type']; message: string; messageZh: string; suggestion: string; severity: GrammarIssue['severity'] }> = [
  { pattern: /\bi\b/g, type: 'grammar', message: 'Use capital "I"', messageZh: '使用大写"I"', suggestion: 'I', severity: 'error' },
  { pattern: /\b(he|she|it|they|we|you)\s+(is|are|was|were)\s+go\b/gi, type: 'grammar', message: 'Subject-verb agreement error', messageZh: '主谓一致错误', suggestion: '', severity: 'error' },
  { pattern: /\b(he|she|it)\s+(have|has)\s+(a|an)\s+going\b/gi, type: 'grammar', message: 'Incorrect verb form', messageZh: '动词形式错误', suggestion: '', severity: 'error' },
  { pattern: /\bteh\b/gi, type: 'spelling', message: 'Possible misspelling of "the"', messageZh: '"the"可能拼写错误', suggestion: 'the', severity: 'error' },
  { pattern: /\brecieve\b/gi, type: 'spelling', message: 'Spelling should be "receive"', messageZh: '拼写应为"receive"', suggestion: 'receive', severity: 'error' },
  { pattern: /\boccured\b/gi, type: 'spelling', message: 'Spelling should be "occurred"', messageZh: '拼写应为"occurred"', suggestion: 'occurred', severity: 'error' },
  { pattern: /\bwierd\b/gi, type: 'spelling', message: 'Spelling should be "weird"', messageZh: '拼写应为"weird"', suggestion: 'weird', severity: 'error' },
  { pattern: /\bdefinately\b/gi, type: 'spelling', message: 'Spelling should be "definitely"', messageZh: '拼写应为"definitely"', suggestion: 'definitely', severity: 'error' },
  { pattern: /\bseperate\b/gi, type: 'spelling', message: 'Spelling should be "separate"', messageZh: '拼写应为"separate"', suggestion: 'separate', severity: 'error' },
  { pattern: /\buntill\b/gi, type: 'spelling', message: 'Spelling should be "until"', messageZh: '拼写应为"until"', suggestion: 'until', severity: 'error' },
  { pattern: /\balot\b/gi, type: 'spelling', message: 'Should be "a lot" (two words)', messageZh: '应为"a lot"（两个词）', suggestion: 'a lot', severity: 'warning' },
  { pattern: /\btheir\s+is\b/gi, type: 'grammar', message: 'Use "there is" not "their is"', messageZh: '使用"there is"而不是"their is"', suggestion: 'there is', severity: 'error' },
  { pattern: /\byour\s+(welcome|going|right|wrong)\b/gi, type: 'grammar', message: 'Use "you\'re" (you are)', messageZh: '使用"you\'re"（你是）', suggestion: '', severity: 'error' },
  { pattern: /\bits\s+(a|an|the|my|your|his|her|our|their)\b/gi, type: 'grammar', message: 'Use "it\'s" (it is)', messageZh: '使用"it\'s"（它是）', suggestion: '', severity: 'warning' },
  { pattern: /\bmore\s+better\b/gi, type: 'grammar', message: 'Use "better" (not "more better")', messageZh: '使用"better"（而不是"more better"）', suggestion: 'better', severity: 'warning' },
  { pattern: /\bvery\s+unique\b/gi, type: 'style', message: '"Unique" is already absolute', messageZh: '"unique"已经是绝对词', suggestion: 'unique', severity: 'info' },
  { pattern: /\.\.\./g, type: 'punctuation', message: 'Use ellipsis (...) properly', messageZh: '正确使用省略号(...)', suggestion: '…', severity: 'info' },
  { pattern: /,\s*,/g, type: 'punctuation', message: 'Double comma detected', messageZh: '检测到双逗号', suggestion: ',', severity: 'error' },
  { pattern: /\b(big|good|nice|bad)\b/gi, type: 'style', message: 'Consider using a more specific word', messageZh: '考虑使用更具体的词', suggestion: '', severity: 'info' },
];

export const checkGrammar = (text: string): GrammarCheckResult => {
  const issues: GrammarIssue[] = [];
  const processedText = text;

  for (const error of commonErrors) {
    const matches = processedText.matchAll(new RegExp(error.pattern.source, error.pattern.flags));
    for (const match of matches) {
      if (match.index !== undefined) {
        const suggestion = error.suggestion || processedText.substring(match.index, match.index + match[0].length);
        issues.push({
          type: error.type,
          message: error.message,
          messageZh: error.messageZh,
          start: match.index,
          end: match.index + match[0].length,
          suggestion,
          severity: error.severity,
        });
      }
    }
  }

  issues.sort((a, b) => a.start - b.start);

  const errors = issues.filter(i => i.severity === 'error').length;
  const warnings = issues.filter(i => i.severity === 'warning').length;
  const infos = issues.filter(i => i.severity === 'info').length;

  let score = 100;
  score -= errors * 10;
  score -= warnings * 3;
  score -= infos * 1;
  score = Math.max(0, Math.min(100, score));

  let summary: string;
  let summaryZh: string;
  if (score >= 90) {
    summary = 'Excellent writing! Very few issues found.';
    summaryZh = '写得很好！几乎没有问题。';
  } else if (score >= 70) {
    summary = 'Good writing with some minor issues.';
    summaryZh = '写得不错，有一些小问题。';
  } else if (score >= 50) {
    summary = 'Writing needs improvement. Several issues found.';
    summaryZh = '需要改进。发现了几个问题。';
  } else {
    summary = 'Significant issues found. Please review carefully.';
    summaryZh = '发现了重大问题。请仔细检查。';
  }

  return { issues, score, summary, summaryZh };
};

export const getSuggestions = (text: string): string[] => {
  const suggestions: string[] = [];
  const words = text.split(/\s+/);

  const wordCount = words.length;
  if (wordCount < 20) {
    suggestions.push('Consider adding more details to your writing.');
  }

  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  if (sentences.length > 0) {
    const avgLength = words.length / sentences.length;
    if (avgLength < 8) {
      suggestions.push('Try combining short sentences for better flow.');
    }
    if (avgLength > 30) {
      suggestions.push('Consider breaking long sentences into shorter ones.');
    }
  }

  if (!/[A-Z]/.test(text.charAt(0))) {
    suggestions.push('Start your sentence with a capital letter.');
  }

  if (!/[.!?]\s*$/.test(text.trim())) {
    suggestions.push('End your sentence with proper punctuation.');
  }

  return suggestions;
};

const getSuggestionsZh = (_suggestions: string[]): string[] => {
  return _suggestions.map(s => {
    if (s.includes('more details')) return '考虑添加更多细节。';
    if (s.includes('combining short')) return '尝试合并短句。';
    if (s.includes('breaking long')) return '考虑将长句拆分。';
    if (s.includes('capital letter')) return '用大写字母开始句子。';
    if (s.includes('proper punctuation')) return '用正确的标点结束句子。';
    return s;
  });
};

export const getVocabularyScore = (text: string): number => {
  const advancedWords = ['furthermore', 'moreover', 'consequently', 'nevertheless', 'particularly', 'significantly', 'fundamental', 'contemporary', 'remarkable', 'sophisticated'];
  const words = text.toLowerCase().split(/\s+/);
  const advancedCount = words.filter(w => advancedWords.includes(w)).length;
  const baseScore = Math.min(40, advancedCount * 8);
  return 60 + baseScore;
};

export const getCoherenceScore = (text: string): number => {
  const connectors = ['however', 'therefore', 'moreover', 'furthermore', 'consequently', 'nevertheless', 'additionally', 'meanwhile', 'similarly', 'in contrast'];
  const words = text.toLowerCase().split(/\s+/);
  const connectorCount = words.filter(w => connectors.includes(w)).length;
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const ratio = sentences.length > 0 ? connectorCount / sentences.length : 0;
  const score = Math.min(40, ratio * 60);
  return 60 + score;
};
