import { exportToMarkdown, importFromJSON, getMimeType } from '../annotations';

describe('Reader annotation services', () => {
  it('exports an empty annotation set', () => {
    expect(exportToMarkdown([])).toContain('No annotations found');
  });

  it('imports an empty JSON array', () => {
    expect(importFromJSON('[]')).toEqual([]);
  });

  it('returns a mime type for export formats', () => {
    expect(getMimeType('json')).toContain('json');
  });
});
