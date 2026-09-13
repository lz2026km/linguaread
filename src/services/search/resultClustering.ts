import type { CorpusEntry } from './corpus';

export interface ClusterResult {
  category: string;
  label: string;
  labelZh: string;
  count: number;
  items: ClusteredItem[];
  score: number;
}

export interface ClusteredItem {
  entry: CorpusEntry;
  score: number;
}

export interface ClusteringConfig {
  maxClusters: number;
  minClusterSize: number;
  similarityThreshold: number;
}

const DEFAULT_CONFIG: ClusteringConfig = {
  maxClusters: 10,
  minClusterSize: 1,
  similarityThreshold: 0.1,
};

const CATEGORY_LABELS: Record<string, { label: string; labelZh: string }> = {
  article: { label: 'Articles', labelZh: '文章' },
  grammar: { label: 'Grammar', labelZh: '语法' },
  quiz: { label: 'Quizzes', labelZh: '测试' },
  exam: { label: 'Exams', labelZh: '试卷' },
  vocabulary: { label: 'Vocabulary', labelZh: '词汇' },
  idiom: { label: 'Idioms', labelZh: '习语' },
  quote: { label: 'Quotes', labelZh: '名言' },
  course: { label: 'Courses', labelZh: '课程' },
  listening: { label: 'Listening', labelZh: '听力' },
  reading: { label: 'Reading', labelZh: '阅读' },
  blog: { label: 'Blog', labelZh: '博客' },
  tutor: { label: 'Tutors', labelZh: '导师' },
};

function tokenize(text: string): string[] {
  return text.toLowerCase().split(/\s+/).filter(t => t.length > 1);
}

function computeOverlap(tokens1: string[], tokens2: string[]): number {
  const set2 = new Set(tokens2);
  const intersection = tokens1.filter(t => set2.has(t));
  const union = new Set([...tokens1, ...tokens2]);
  return union.size > 0 ? intersection.length / union.size : 0;
}

function extractLevelGroup(level: string): string {
  const lower = level.toLowerCase();
  if (lower.includes('beginner') || lower.includes('elementary') || lower.includes('初级')) return 'beginner';
  if (lower.includes('intermediate') || lower.includes('中级')) return 'intermediate';
  if (lower.includes('advanced') || lower.includes('高级')) return 'advanced';
  return 'all';
}

export function clusterByCategory(
  results: Array<{ entry: CorpusEntry; score: number }>,
  config: Partial<ClusteringConfig> = {}
): ClusterResult[] {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  const categoryMap = new Map<string, ClusteredItem[]>();

  for (const result of results) {
    const category = result.entry.type;
    if (!categoryMap.has(category)) {
      categoryMap.set(category, []);
    }
    categoryMap.get(category)!.push({ entry: result.entry, score: result.score });
  }

  const clusters: ClusterResult[] = [];
  for (const [category, items] of categoryMap) {
    const labelInfo = CATEGORY_LABELS[category] || { label: category, labelZh: category };
    clusters.push({
      category,
      label: labelInfo.label,
      labelZh: labelInfo.labelZh,
      count: items.length,
      items: items.sort((a, b) => b.score - a.score),
      score: items.reduce((sum, item) => sum + item.score, 0) / items.length,
    });
  }

  clusters.sort((a, b) => b.score - a.score);
  return clusters.slice(0, fullConfig.maxClusters);
}

export function clusterByLevel(
  results: Array<{ entry: CorpusEntry; score: number }>
): ClusterResult[] {
  const levelMap = new Map<string, ClusteredItem[]>();

  for (const result of results) {
    const levelGroup = extractLevelGroup(result.entry.level);
    if (!levelMap.has(levelGroup)) {
      levelMap.set(levelGroup, []);
    }
    levelMap.get(levelGroup)!.push({ entry: result.entry, score: result.score });
  }

  const clusters: ClusterResult[] = [];
  const levelOrder = ['beginner', 'intermediate', 'advanced', 'all'];

  for (const level of levelOrder) {
    const items = levelMap.get(level);
    if (!items || items.length === 0) continue;

    const labelMap: Record<string, { label: string; labelZh: string }> = {
      beginner: { label: 'Beginner', labelZh: '初级' },
      intermediate: { label: 'Intermediate', labelZh: '中级' },
      advanced: { label: 'Advanced', labelZh: '高级' },
      all: { label: 'All Levels', labelZh: '所有级别' },
    };

    const labelInfo = labelMap[level];
    clusters.push({
      category: level,
      label: labelInfo.label,
      labelZh: labelInfo.labelZh,
      count: items.length,
      items: items.sort((a, b) => b.score - a.score),
      score: items.reduce((sum, item) => sum + item.score, 0) / items.length,
    });
  }

  return clusters;
}

export function clusterByTopic(
  results: Array<{ entry: CorpusEntry; score: number }>,
  config: Partial<ClusteringConfig> = {}
): ClusterResult[] {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  const tagClusters = new Map<string, ClusteredItem[]>();

  for (const result of results) {
    const tags = result.entry.tags || [];
    for (const tag of tags) {
      const normalizedTag = tag.toLowerCase();
      if (!tagClusters.has(normalizedTag)) {
        tagClusters.set(normalizedTag, []);
      }
      tagClusters.get(normalizedTag)!.push({ entry: result.entry, score: result.score });
    }
  }

  const clusters: ClusterResult[] = [];
  for (const [tag, items] of tagClusters) {
    if (items.length < fullConfig.minClusterSize) continue;
    const uniqueItems = deduplicateItems(items);
    clusters.push({
      category: tag,
      label: tag.charAt(0).toUpperCase() + tag.slice(1),
      labelZh: tag,
      count: uniqueItems.length,
      items: uniqueItems.sort((a, b) => b.score - a.score),
      score: uniqueItems.reduce((sum, item) => sum + item.score, 0) / uniqueItems.length,
    });
  }

  clusters.sort((a, b) => b.count - a.count);
  return clusters.slice(0, fullConfig.maxClusters);
}

function deduplicateItems(items: ClusteredItem[]): ClusteredItem[] {
  const seen = new Set<string>();
  return items.filter(item => {
    if (seen.has(item.entry.id)) return false;
    seen.add(item.entry.id);
    return true;
  });
}

export function smartCluster(
  results: Array<{ entry: CorpusEntry; score: number }>,
  config: Partial<ClusteringConfig> = {}
): ClusterResult[] {
  if (results.length <= 3) {
    return [{
      category: 'all',
      label: 'All Results',
      labelZh: '所有结果',
      count: results.length,
      items: results.map(r => ({ entry: r.entry, score: r.score })),
      score: results.reduce((sum, r) => sum + r.score, 0) / Math.max(results.length, 1),
    }];
  }

  const categoryClusters = clusterByCategory(results, config);

  if (categoryClusters.length >= 2 && categoryClusters.every(c => c.count >= 2)) {
    return categoryClusters;
  }

  return clusterByLevel(results);
}
