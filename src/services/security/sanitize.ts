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

const UNESCAPE_ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&#x2F;': '/',
  '&#x60;': '`',
};

/**
 * Decode the small, well-known set of entities produced by `escapeHtml`.
 *
 * This deliberately avoids `innerHTML`: assigning untrusted markup to a DOM
 * node (even a detached one) is an XSS sink and can execute event handlers or
 * `<img onerror>` payloads. A pure string replacement cannot execute anything.
 */
export function unescapeHtml(str: string): string {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&(?:amp|lt|gt|quot|#39|#x2F|#x60);/g, (entity) => UNESCAPE_ENTITIES[entity] ?? entity)
    // Numeric entities (decimal and hex), excluding surrogates / invalid code points.
    .replace(/&#(x?)([0-9a-fA-F]+);/g, (_match, hex: string, digits: string) => {
      const code = Number.parseInt(digits, hex ? 16 : 10);
      if (!Number.isFinite(code) || code <= 0 || code > 0x10ffff) return _match;
      if (code >= 0xd800 && code <= 0xdfff) return _match;
      try {
        return String.fromCodePoint(code);
      } catch {
        return _match;
      }
    });
}

// A tag plus its attributes, with quoted values kept intact.  Unquoted
// attribute values (including event handlers such as `onclick=alert(1)`) are
// matched too, so they cannot slip past the sanitizer.
const TAG_REGEX = /<\/?([a-zA-Z][a-zA-Z0-9]*)\b((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
const ATTR_REGEX = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

const ATTR_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeAttribute(value: string): string {
  // Do not escape '/': URLs must remain readable in href/src.
  return value.replace(/[&<>"']/g, (char) => ATTR_ENTITIES[char]);
}

function sanitizeAttributes(tag: string, rawAttributes: string): string {
  const allowed = ALLOWED_ATTRS[tag];
  if (!allowed) return '';

  let output = '';
  let opensInNewTab = false;
  let relValue = '';
  for (const match of rawAttributes.matchAll(ATTR_REGEX)) {
    const name = match[1].toLowerCase();
    // Reject event-handler attributes regardless of quoting style.
    if (/^on[a-z]+$/.test(name) || !allowed.has(name)) continue;

    const value = match[2] ?? match[3] ?? match[4] ?? '';
    const hasValue = match[2] !== undefined || match[3] !== undefined || match[4] !== undefined;
    if (!hasValue) {
      output += ` ${name}`;
      continue;
    }

    if ((name === 'href' || name === 'src') && !sanitizeUrl(value)) continue;
    if (name === 'target' && value.trim().toLowerCase() === '_blank') opensInNewTab = true;
    // Defer `rel` so we can force safe tokens for target="_blank".
    if (name === 'rel') {
      relValue = value;
      continue;
    }
    output += ` ${name}="${escapeAttribute(value)}"`;
  }

  if (opensInNewTab) {
    const tokens = new Set(relValue.split(/\s+/).filter(Boolean));
    tokens.add('noopener');
    tokens.add('noreferrer');
    output += ` rel="${escapeAttribute(Array.from(tokens).join(' '))}"`;
  } else if (relValue) {
    output += ` rel="${escapeAttribute(relValue)}"`;
  }
  return output;
}

export function sanitize(input: string): string {
  if (typeof input !== 'string') return '';

  let result = '';
  let lastIndex = 0;

  for (const match of input.matchAll(TAG_REGEX)) {
    const index = match.index ?? 0;
    result += escapeHtml(input.slice(lastIndex, index));

    const rawTag = match[0];
    const tagName = match[1].toLowerCase();
    if (!ALLOWED_TAGS.has(tagName)) {
      result += escapeHtml(rawTag);
    } else if (rawTag.startsWith('</')) {
      result += `</${tagName}>`;
    } else {
      result += `<${tagName}${sanitizeAttributes(tagName, match[2])}>`;
    }
    lastIndex = index + rawTag.length;
  }

  result += escapeHtml(input.slice(lastIndex));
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

  // `//evil.com` and its backslash variants are protocol-relative: the
  // browser resolves them against the current scheme (and would exfiltrate
  // data to an external host). Reject them before the relative-URL fallback.
  if (trimmed.startsWith('//') || trimmed.startsWith('\\')) {
    return '';
  }

  try {
    const parsed = new URL(url);
    if (!PROTOCOLS.includes(parsed.protocol)) {
      return '';
    }
    return url;
  } catch {
    // Only same-origin absolute paths and fragments are safe as relative URLs.
    return (url.startsWith('/') && !url.startsWith('//')) || url.startsWith('#') ? url : '';
  }
}

export function sanitizeContent(content: string): string {
  let result = sanitize(content);

  result = result.replace(
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    ''
  );

  // Strip event handlers with quoted, unquoted or whitespace-padded values.
  result = result.replace(
    /\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,
    ''
  );

  return result;
}

/**
 * Serialise JSON for a `<script type="application/ld+json">` sink.
 * Escaping `<` prevents a crafted value from closing the script element.
 * Consumers (e.g. JsonLd) should use this instead of plain JSON.stringify.
 */
export function serializeJsonForScript(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export default {
  escapeHtml,
  unescapeHtml,
  sanitize,
  sanitizeText,
  sanitizeUrl,
  sanitizeContent,
  serializeJsonForScript,
};
