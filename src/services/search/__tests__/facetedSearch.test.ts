import {
  getAvailableFacets,
  toggleFacetValue,
  getSelectedFilters,
  clearFacetSelection,
} from '../facetedSearch';

const corpus = [
  {
    id: '1', type: 'article', title: 'One', titleZh: '一', content: 'Hello', level: 'junior',
    category: 'news', tags: ['test'], metadata: { difficulty: 2, readingTime: 3 },
  },
  {
    id: '2', type: 'article', title: 'Two', titleZh: '二', content: 'World', level: 'senior',
    category: 'science', tags: ['test'], metadata: { difficulty: 8, readingTime: 9 },
  },
] as never;

describe('Faceted search', () => {
  it('builds facets from a corpus', () => {
    const facets = getAvailableFacets(corpus);
    expect(facets.length).toBeGreaterThan(0);
  });

  it('toggles and clears facet selections', () => {
    const facets = getAvailableFacets(corpus);
    const field = facets[0]?.field;
    if (!field) return;
    const selected = toggleFacetValue(facets, field, facets[0].values[0].value);
    expect(getSelectedFilters(selected).length).toBeGreaterThan(0);
    expect(getSelectedFilters(clearFacetSelection(selected)).length).toBe(0);
  });
});
