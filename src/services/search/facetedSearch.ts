import type { CorpusEntry } from './corpus';

export interface Facet {
  field: string;
  label: string;
  labelZh: string;
  values: FacetValue[];
}

export interface FacetValue {
  value: string;
  label: string;
  labelZh: string;
  count: number;
  selected: boolean;
}

export interface FacetFilter {
  field: string;
  values: string[];
}

export interface FacetConfig {
  field: string;
  label: string;
  labelZh: string;
  getValue: (entry: CorpusEntry) => string;
  options?: Record<string, { label: string; labelZh: string }>;
}

const FACET_CONFIGS: FacetConfig[] = [
  {
    field: 'type',
    label: 'Content Type',
    labelZh: '内容类型',
    getValue: (e) => e.type,
    options: {
      article: { label: 'Articles', labelZh: '文章' },
      grammar: { label: 'Grammar', labelZh: '语法' },
      quiz: { label: 'Quiz', labelZh: '测试' },
      exam: { label: 'Exams', labelZh: '考试' },
      vocabulary: { label: 'Vocabulary', labelZh: '词汇' },
      idiom: { label: 'Idioms', labelZh: '习语' },
      quote: { label: 'Quotes', labelZh: '名言' },
      course: { label: 'Courses', labelZh: '课程' },
      listening: { label: 'Listening', labelZh: '听力' },
      reading: { label: 'Reading', labelZh: '阅读' },
      blog: { label: 'Blog', labelZh: '博客' },
      tutor: { label: 'Tutors', labelZh: '导师' },
    },
  },
  {
    field: 'level',
    label: 'Level',
    labelZh: '难度等级',
    getValue: (e) => e.level,
    options: {
      elementary: { label: 'Elementary', labelZh: '小学' },
      junior: { label: 'Junior High', labelZh: '初中' },
      senior: { label: 'Senior High', labelZh: '高中' },
      university: { label: 'University', labelZh: '大学' },
      all: { label: 'All Levels', labelZh: '所有等级' },
    },
  },
  {
    field: 'category',
    label: 'Category',
    labelZh: '分类',
    getValue: (e) => e.category,
    options: {
      literature: { label: 'Literature', labelZh: '文学' },
      news: { label: 'News', labelZh: '新闻' },
      science: { label: 'Science', labelZh: '科普' },
      essay: { label: 'Essay', labelZh: '散文' },
      technology: { label: 'Technology', labelZh: '科技' },
      environment: { label: 'Environment', labelZh: '环境' },
      culture: { label: 'Culture', labelZh: '文化' },
      education: { label: 'Education', labelZh: '教育' },
      economy: { label: 'Economy', labelZh: '经济' },
      society: { label: 'Society', labelZh: '社会' },
      history: { label: 'History', labelZh: '历史' },
      health: { label: 'Health', labelZh: '健康' },
      vocabulary: { label: 'Vocabulary', labelZh: '词汇' },
      idioms: { label: 'Idioms', labelZh: '习语' },
      tutors: { label: 'Tutors', labelZh: '导师' },
    },
  },
  {
    field: 'difficulty',
    label: 'Difficulty',
    labelZh: '难度',
    getValue: (e) => {
      const d = (e.metadata as Record<string, unknown>).difficulty;
      if (typeof d === 'number') {
        if (d <= 3) return 'easy';
        if (d <= 6) return 'medium';
        return 'hard';
      }
      return 'unknown';
    },
    options: {
      easy: { label: 'Easy', labelZh: '简单' },
      medium: { label: 'Medium', labelZh: '中等' },
      hard: { label: 'Hard', labelZh: '困难' },
      unknown: { label: 'Unknown', labelZh: '未知' },
    },
  },
];

function getFacetConfig(field: string): FacetConfig | undefined {
  return FACET_CONFIGS.find(c => c.field === field);
}

function getEntryFieldValue(entry: CorpusEntry, field: string): string {
  const config = getFacetConfig(field);
  if (config) return config.getValue(entry);
  return '';
}

function getOptionLabels(field: string, value: string): { label: string; labelZh: string } {
  const config = getFacetConfig(field);
  if (config?.options?.[value]) return config.options[value];
  return { label: value, labelZh: value };
}

export function computeFacets(
  results: CorpusEntry[],
  facetFields: string[] = ['type', 'level', 'category', 'difficulty']
): Facet[] {
  const facets: Facet[] = [];

  for (const field of facetFields) {
    const config = getFacetConfig(field);
    if (!config) continue;

    const counts = new Map<string, number>();
    for (const entry of results) {
      const value = getEntryFieldValue(entry, field);
      if (value) {
        counts.set(value, (counts.get(value) || 0) + 1);
      }
    }

    const values: FacetValue[] = Array.from(counts.entries())
      .map(([value, count]) => {
        const labels = getOptionLabels(field, value);
        return {
          value,
          label: labels.label,
          labelZh: labels.labelZh,
          count,
          selected: false,
        };
      })
      .sort((a, b) => b.count - a.count);

    facets.push({
      field,
      label: config.label,
      labelZh: config.labelZh,
      values,
    });
  }

  return facets;
}

export function applyFacets(
  results: CorpusEntry[],
  selectedFacets: FacetFilter[]
): CorpusEntry[] {
  if (selectedFacets.length === 0) return results;

  return results.filter(entry => {
    for (const filter of selectedFacets) {
      if (filter.values.length === 0) continue;
      const entryValue = getEntryFieldValue(entry, filter.field);
      if (!filter.values.includes(entryValue)) return false;
    }
    return true;
  });
}

export function getAvailableFacets(corpus: CorpusEntry[]): Facet[] {
  return computeFacets(corpus);
}

export function toggleFacetValue(
  facets: Facet[],
  field: string,
  value: string
): Facet[] {
  return facets.map(facet => {
    if (facet.field !== field) return facet;
    return {
      ...facet,
      values: facet.values.map(v =>
        v.value === value ? { ...v, selected: !v.selected } : v
      ),
    };
  });
}

export function getSelectedFilters(facets: Facet[]): FacetFilter[] {
  const filters: FacetFilter[] = [];
  for (const facet of facets) {
    const selected = facet.values.filter(v => v.selected).map(v => v.value);
    if (selected.length > 0) {
      filters.push({ field: facet.field, values: selected });
    }
  }
  return filters;
}

export function clearFacetSelection(facets: Facet[]): Facet[] {
  return facets.map(facet => ({
    ...facet,
    values: facet.values.map(v => ({ ...v, selected: false })),
  }));
}

export function clearFacetField(facets: Facet[], field: string): Facet[] {
  return facets.map(facet => {
    if (facet.field !== field) return facet;
    return {
      ...facet,
      values: facet.values.map(v => ({ ...v, selected: false })),
    };
  });
}

export function getActiveFilterCount(facets: Facet[]): number {
  let count = 0;
  for (const facet of facets) {
    for (const value of facet.values) {
      if (value.selected) count++;
    }
  }
  return count;
}

export function buildFacetSummary(
  facets: Facet[],
  isZh: boolean
): string[] {
  const parts: string[] = [];
  for (const facet of facets) {
    const selected = facet.values.filter(v => v.selected);
    if (selected.length > 0) {
      const labels = selected.map(v => isZh ? v.labelZh : v.label);
      parts.push(`${isZh ? facet.labelZh : facet.label}: ${labels.join(', ')}`);
    }
  }
  return parts;
}
