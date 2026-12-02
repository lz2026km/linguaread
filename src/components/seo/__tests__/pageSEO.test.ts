import { defaultMeta, pageSEO } from '../pageSEO';

describe('SEO metadata', () => {
  it('provides sensible defaults', () => {
    expect(defaultMeta.title).toBeTruthy();
    expect(defaultMeta.description).toBeTruthy();
  });

  it('defines metadata for the main routes', () => {
    expect(pageSEO['/']).toBeDefined();
    expect(pageSEO['/articles']).toBeDefined();
  });
});
