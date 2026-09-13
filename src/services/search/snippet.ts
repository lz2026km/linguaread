import * as React from 'react';

function tokenize(text: string): string[] {
  return text.toLowerCase().split(/\s+/).filter(t => t.length > 0);
}

export function generateSnippet(content: string, query: string, maxLength = 200): string {
  const terms = tokenize(query);
  if (!terms.length || !content) return content.slice(0, maxLength);

  const lower = content.toLowerCase();
  let bestPos = 0;
  let bestScore = 0;
  const windowSize = Math.min(maxLength, content.length);

  for (let i = 0; i <= content.length - windowSize; i += 20) {
    const window = lower.substring(i, i + windowSize);
    let score = 0;
    for (const term of terms) {
      const idx = window.indexOf(term);
      if (idx >= 0) {
        score += 1;
        if (idx < windowSize / 3) score += 0.5;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestPos = i;
    }
  }

  const start = Math.max(0, bestPos);
  const end = Math.min(content.length, start + maxLength);
  let snippet = content.slice(start, end);

  if (start > 0) snippet = '...' + snippet;
  if (end < content.length) snippet += '...';

  return snippet;
}

export function highlightMatches(
  text: string,
  matches: string[]
): React.ReactNode {
  if (!matches.length || !text) return text;

  const escaped = matches.map(m => m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);

  return React.createElement(
    React.Fragment,
    null,
    ...parts.map((part, i) => {
      if (matches.some(m => m.toLowerCase() === part.toLowerCase())) {
        return React.createElement(
          'mark',
          { key: i, className: 'bg-yellow-200 dark:bg-yellow-800 rounded px-0.5' },
          part
        );
      }
      return part;
    })
  );
}

export function extractContext(text: string, match: string, windowSize = 50): string {
  const lower = text.toLowerCase();
  const matchLower = match.toLowerCase();
  const idx = lower.indexOf(matchLower);
  if (idx === -1) return text.slice(0, windowSize * 2);

  const start = Math.max(0, idx - windowSize);
  const end = Math.min(text.length, idx + match.length + windowSize);
  let context = text.slice(start, end);

  if (start > 0) context = '...' + context;
  if (end < text.length) context += '...';

  return context;
}

export function countOccurrences(text: string, query: string): number {
  const lower = text.toLowerCase();
  const search = query.toLowerCase();
  let count = 0;
  let pos = 0;
  while ((pos = lower.indexOf(search, pos)) !== -1) {
    count++;
    pos += search.length;
  }
  return count;
}
