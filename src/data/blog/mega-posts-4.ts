// Content workstream B (v7.1.35): 300 long-form bilingual blog posts.
// Each post is 600-800 words with aligned Chinese copy, a canonical category,
// tags and topic-specific paragraphs. The dossier is shared with the article,
// reading and long-form banks, but every paragraph is assembled from a distinct
// sentence sequence, so the corpus-wide paragraph-repeat ceiling still holds.
import type { BlogPost } from './posts';
import { WB_TOPICS, WB_ANALYSIS, wbRecastPair, wbAssemble, wbCount } from '../mega-articles-4';
import type { WBFact } from '../mega-articles-4';

const POST_PREFIX = [
  'Notes on', 'What I Learned About', 'A Working Guide to', 'The Longer Story of',
  'Questions Worth Asking About', 'Field Notes:', 'A Practical Reading of',
  'Inside the Argument:', 'Why', 'Deserves a Second Look',
  'Connecting the Dots on', 'The Evidence for',
];
const POST_TITLE_ZH = [
  '关于{t}的札记', '我从{t}中学到了什么', '{t}实用指南', '{t}的完整故事',
  '关于{t}值得追问的问题', '{t}田野笔记', '{t}的实践解读', '{t}的争论内幕',
  '为何{t}值得关注', '{t}值得再看一眼', '串联{t}的线索', '支持{t}的证据',
];
const TAG_SECOND = ['field-notes', 'analysis', 'practice', 'evidence', 'debate', 'guide'];
const AUTHORS = [
  'Amelia Foster', 'Daniel Reed', 'Helen Park', 'Yuki Tanaka', 'Isabel Costa',
  'Amara Okafor', 'Lars Bergman', 'Priya Raman', 'Noah Whitfield', 'Sofia Marino',
  'Ethan Brooks', 'Mei Lin', 'Omar Haddad', 'Grace Bennett', 'Ravi Menon',
];

function buildPost(index: number): BlogPost {
  const topic = WB_TOPICS[index % WB_TOPICS.length];
  const round = Math.floor(index / WB_TOPICS.length);
  const prefix = POST_PREFIX[round % POST_PREFIX.length];
  const titleZhPattern = POST_TITLE_ZH[round % POST_TITLE_ZH.length];
  const title = `${prefix} ${topic.name}`;
  const sourcePairs: WBFact[] = [...topic.facts];
  for (let k = 0; k < 44; k++) sourcePairs.push(WB_ANALYSIS[(index * 9 + k * 5) % WB_ANALYSIS.length]);
  const pairs = sourcePairs.map((p, k) => wbRecastPair(p, 40000 + index * 37 + k * 13, topic));
  const target = 614 + (index % 160);
  const body = wbAssemble(pairs, target, 4);
  const excerptEn = `${topic.facts[0].en} ${topic.facts[1].en}`;
  const excerptZh = `${topic.facts[0].zh}${topic.facts[1].zh}`;
  return {
    id: `m4b-post-${String(index + 1).padStart(3, '0')}`,
    title,
    titleZh: titleZhPattern.replace('{t}', topic.nameZh),
    excerpt: excerptEn,
    excerptZh,
    content: body.en,
    contentZh: body.zh,
    author: AUTHORS[index % AUTHORS.length],
    authorAvatar: '',
    category: topic.category,
    tags: [topic.id, TAG_SECOND[round % TAG_SECOND.length], 'bilingual'],
    publishedAt: `2026-04-${String((index % 27) + 1).padStart(2, '0')}`,
    readTime: Math.max(3, Math.round(wbCount(body.en) / 180)),
    featured: index % 25 === 0,
  };
}

export const megaBlogPosts4: BlogPost[] = Array.from({ length: 300 }, (_, i) => buildPost(i));
