import {
  sanitize,
  sanitizeContent,
  sanitizeUrl,
  escapeHtml,
  serializeJsonForScript,
} from '../sanitize';

describe('sanitize', () => {
  it('keeps allowed tags and escapes their text', () => {
    expect(sanitize('<p onclick="alert(1)">Hello <b>world</b></p>'))
      .toBe('<p>Hello <b>world</b></p>');
  });

  it('strips unquoted event handler attributes', () => {
    expect(sanitize('<div onclick=alert(1)>x</div>')).toBe('<div>x</div>');
    expect(sanitize('<a href=/safe onmouseover = malicious>x</a>'))
      .toBe('<a href="/safe">x</a>');
  });

  it('strips mixed-case and single-quoted event handlers', () => {
    expect(sanitize(`<span ONLOAD='evil()'>ok</span>`)).toBe('<span>ok</span>');
  });

  it('rejects javascript: and data: URLs on allowed attributes', () => {
    expect(sanitize('<a href="javascript:alert(1)">x</a>')).toBe('<a>x</a>');
    expect(sanitize('<img src="data:text/html;base64,AAA">')).toBe('<img>');
  });

  it('escapes disallowed tags', () => {
    expect(sanitize('<script>alert(1)</script>'))
      .toBe('&lt;script&gt;alert(1)&lt;&#x2F;script&gt;');
  });

  it('sanitizeContent strips scripts and unquoted handlers', () => {
    const cleaned = sanitizeContent('<script>bad()</script><p onfocus=bad()>ok</p>');
    // Script tags are escaped to text; event handlers are stripped entirely.
    expect(cleaned).not.toMatch(/<script|onfocus\s*=/i);
    expect(cleaned).toContain('ok');
  });

  it('sanitizeUrl allows relative and common protocols only', () => {
    expect(sanitizeUrl('javascript:void(0)')).toBe('');
    expect(sanitizeUrl('/articles/1')).toBe('/articles/1');
    expect(sanitizeUrl('https://example.com')).toBe('https://example.com');
  });

  it('escapeHtml escapes all HTML-sensitive characters', () => {
    expect(escapeHtml(`&<>"'\``)).toBe('&amp;&lt;&gt;&quot;&#39;&#x60;');
    expect(escapeHtml('/')).toBe('&#x2F;');
  });
});

describe('serializeJsonForScript', () => {
  it('escapes script-closing sequences', () => {
    const json = serializeJsonForScript({ title: '</script><script>alert(1)</script>' });
    expect(json).not.toContain('</script>');
    expect(JSON.parse(json).title).toBe('</script><script>alert(1)</script>');
  });
});
