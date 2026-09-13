const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '/': '&#x2F;',
  '`': '&#x60;',
};

const ENTITY_REGEX = /[&<>"'`/]/g;

const ALLOWED_TAGS = new Set([
  'a', 'b', 'em', 'i', 'strong', 'p', 'br', 'ul', 'ol', 'li',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'code', 'pre',
  'span', 'div', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
  'img', 'audio', 'video', 'source', 'mark', 'sub', 'sup', 'del',
]);

const ALLOWED_ATTRS: Record<string, Set<string>> = {
  a: new Set(['href', 'title', 'target', 'rel']),
  img: new Set(['src', 'alt', 'width', 'height', 'loading']),
  audio: new Set(['src', 'controls', 'autoplay', 'loop']),
  video: new Set(['src', 'controls', 'width', 'height']),
  source: new Set(['src', 'type']),
  span: new Set(['class']),
  div: new Set(['class']),
  mark: new Set(['class']),
};

const PROTOCOLS = ['http:', 'https:', 'mailto:', 'tel:'];

export function escapeHtml(str: string): string {
  return str.replace(ENTITY_REGEX, (char) => HTML_ENTITIES[char] || char);
}

export function unescapeHtml(str: string): string {
  const el = typeof document !== 'undefined'
    ? document.createElement('div')
    : null;
  if (!el) return str;

  el.innerHTML = str;
  return el.textContent || '';
}

export function sanitize(input: string): string {
  if (typeof input !== 'string') return '';

  let result = '';
  let inTag = false;
  let inAttr = false;
  let currentTag = '';

  for (let i = 0; i < input.length; i++) {
    const char = input[i];

    if (char === '<') {
      const tagMatch = input.slice(i).match(/^<\/?([a-zA-Z][a-zA-Z0-9]*)\b/);
      if (tagMatch) {
        const tagName = tagMatch[1].toLowerCase();
        if (ALLOWED_TAGS.has(tagName)) {
          inTag = true;
          currentTag = tagName;
          result += char;
          continue;
        }
      }
      result += '&lt;';
      continue;
    }

    if (char === '>' && inTag) {
      inTag = false;
      inAttr = false;
      currentTag = '';
      result += char;
      continue;
    }

    if (inTag) {
      if (char === '=' || char === '"' || char === "'") {
        inAttr = !inAttr;
        result += char;
        continue;
      }

      if (inAttr) {
        result += char;
        continue;
      }

      const rest = input.slice(i);
      const attrMatch = rest.match(/^([a-zA-Z-]+)=/);
      if (attrMatch) {
        const attrName = attrMatch[1].toLowerCase();
        const allowed = ALLOWED_ATTRS[currentTag];

        if (allowed?.has(attrName)) {
          i += attrMatch[0].length - 1;
          const valueStart = input[i + 1];
          const valueEnd = valueStart;
          let j = i + 2;
          while (j < input.length && input[j] !== valueEnd) j++;
          const value = input.slice(i + 2, j);
          i = j;

          if (attrName === 'href' || attrName === 'src') {
            const protocol = value.match(/^([a-z]+):/)?.[1];
            if (protocol && !PROTOCOLS.includes(`${protocol}:`)) {
              continue;
            }
          }

          result += ` ${attrName}="${escapeHtml(value)}"`;
          continue;
        }
      }

      result += char;
      continue;
    }

    result += char;
  }

  return result;
}

export function sanitizeText(text: string): string {
  return escapeHtml(text);
}

export function sanitizeUrl(url: string): string {
  if (!url) return '';
  const trimmed = url.trim().toLowerCase();

  if (trimmed.startsWith('javascript:') || trimmed.startsWith('data:')) {
    return '';
  }

  try {
    const parsed = new URL(url);
    if (!PROTOCOLS.includes(parsed.protocol)) {
      return '';
    }
    return url;
  } catch {
    return url.startsWith('/') || url.startsWith('#') ? url : '';
  }
}

export function sanitizeContent(content: string): string {
  let result = sanitize(content);

  result = result.replace(
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    ''
  );

  result = result.replace(/on\w+="[^"]*"/gi, '');
  result = result.replace(/on\w+='[^']*'/gi, '');

  return result;
}

export default {
  escapeHtml,
  unescapeHtml,
  sanitize,
  sanitizeText,
  sanitizeUrl,
  sanitizeContent,
};
