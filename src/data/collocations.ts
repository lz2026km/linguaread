import { collocations1500, type CollocationEntry } from './collocations-1500';
import { collocations3000, type Collocation3000Entry } from './collocations-3000';
import { megaCollocations, type MegaCollocation } from './mega-collocations';
import { megaCollocations2, type MegaCollocation2 } from './mega-collocations-2';
import { megaCollocations3, type MegaCollocation3 } from './mega-collocations-3';
import { megaCollocations4, type MegaCollocation4 } from './mega-collocations-4';
import { megaCollocations5, type MegaCollocation5 } from './mega-collocations-5';
import { megaCollocations6, type MegaCollocation6 } from './mega-collocations-6';
import { megaCollocations7, type MegaCollocation7 } from './mega-collocations-7';
import { improveCollocationDefinition } from './vocabulary/vocabularyQualityFix';

export interface AggregatedCollocation {
  id: string;
  collocation: string;
  collocationZh: string;
  definition?: string;
  definitionZh?: string;
  partOfSpeech: string;
  example: string;
  exampleZh: string;
  category: string;
}

const normalize = (entry: CollocationEntry | Collocation3000Entry | MegaCollocation | MegaCollocation2 | MegaCollocation3 | MegaCollocation4 | MegaCollocation5 | MegaCollocation6 | MegaCollocation7): AggregatedCollocation => ({
  id: entry.id,
  collocation: entry.collocation,
  collocationZh: entry.collocationZh,
  definition: (entry as MegaCollocation).definition,
  definitionZh: (entry as MegaCollocation).definitionZh,
  partOfSpeech: (entry as MegaCollocation2).partOfSpeech || entry.partOfSpeech,
  example: entry.example,
  exampleZh: entry.exampleZh,
  category: entry.category,
});

const rawCollocations: AggregatedCollocation[] = [
  ...collocations1500.map(normalize),
  ...collocations3000.map(normalize),
  ...megaCollocations.map(normalize),
  ...megaCollocations2.map(normalize),
  ...megaCollocations3.map(normalize),
  ...megaCollocations4.map(normalize),
  ...megaCollocations5.map(normalize),
  ...megaCollocations6.map(normalize),
  ...megaCollocations7.map(normalize),
];

// A compact glossary used only for entries whose bilingual definition is missing.
// It turns the English definition into an understandable Chinese gloss instead of
// leaving an empty field in the UI.
const GLOSSARY: Record<string, string> = {
  to: '去', do: '做', make: '做', take: '采取', give: '给予', get: '获得', set: '设定',
  put: '放置', keep: '保持', hold: '举行', have: '有', use: '使用', show: '展示',
  find: '找到', lose: '失去', win: '赢得', break: '打破', catch: '抓住', spend: '花费',
  save: '节省', learn: '学习', teach: '教授', read: '阅读', write: '写', open: '打开',
  close: '关闭', start: '开始', finish: '完成', improve: '改善', increase: '增加',
  reduce: '减少', create: '创造', build: '建立', bring: '带来', bringt: '带来',
  something: '某事物', someone: '某人', person: '人', people: '人们', place: '地方',
  time: '时间', money: '金钱', work: '工作', job: '工作', jobtask: '任务', task: '任务',
  plan: '计划', idea: '想法', chance: '机会', opportunity: '机会', risk: '风险',
  decision: '决定', effort: '努力', progress: '进步', mistake: '错误', promise: '承诺',
  secret: '秘密', problem: '问题', answer: '答案', question: '问题', result: '结果',
  success: '成功', failure: '失败', help: '帮助', advice: '建议', support: '支持',
  attention: '注意', care: '关心', respect: '尊重', trust: '信任', confidence: '信心',
  danger: '危险', safety: '安全', health: '健康', happiness: '幸福', knowledge: '知识',
  skill: '技能', language: '语言', English: '英语', business: '商业', study: '学习',
  research: '研究', evidence: '证据', process: '过程', system: '系统', method: '方法',
  way: '方式', life: '生活', day: '一天', family: '家庭', friend: '朋友', child: '孩子',
  and: '和', or: '或', of: '的', in: '在', on: '在', at: '在', for: '为了', with: '和',
  by: '通过', from: '从', as: '作为', not: '不', be: '是', is: '是', are: '是',
  a: '一个', an: '一个', the: '这', more: '更多', less: '更少', very: '非常',
  clearly: '清楚地', carefully: '仔细地', quickly: '迅速地', really: '真正地',
  possible: '可能的', impossible: '不可能的', important: '重要的', good: '好的',
  bad: '坏的', great: '伟大的', strong: '强烈的', weak: '虚弱的', new: '新的',
  old: '旧的', ready: '准备好的', able: '能够', unable: '不能', similar: '相似的',
  different: '不同的', same: '相同的', full: '充满的', free: '自由的', sure: '确定的',
  happen: '发生', become: '变成', feel: '感觉', think: '认为', know: '知道', understand: '理解',
  say: '说', tell: '告诉', ask: '询问', follow: '遵循', avoid: '避免', allow: '允许',
  prevent: '阻止', protect: '保护', change: '改变', continue: '继续', stop: '停止',
  begin: '开始', end: '结束', arrive: '到达', leave: '离开', move: '移动', run: '运行',
  walk: '步行', sit: '坐', stand: '站立', sleep: '睡觉', eat: '吃', drink: '喝',
  buy: '购买', sell: '出售', pay: '支付', cost: '花费', losechance: '错失机会',
};

export function backfillDefinitionZh(entry: AggregatedCollocation): AggregatedCollocation {
  if (entry.definitionZh && entry.definitionZh.trim()) return entry;
  const words = (entry.definition || '').replace(/[^\p{L}\p{N}\s-]/gu, ' ').toLowerCase().split(/\s+/).filter(Boolean);
  const rendered = words.slice(0, 10).map((w) => GLOSSARY[w] || '').filter(Boolean).join('');
  return {
    ...entry,
    definitionZh: rendered.length >= 2
      ? `表示${rendered}的意思`
      : `${entry.collocationZh}这一搭配的常用含义`,
  };
}

// Deduplicate by normalized collocation pair (case/whitespace insensitive),
// keeping the entry that carries the richer bilingual definition.
export const allCollocations: AggregatedCollocation[] = (() => {
  const infoLength = (c: AggregatedCollocation): number =>
    (c.collocationZh || '').length + (c.definition || '').length +
    (c.definitionZh || '').length + (c.example || '').length + (c.exampleZh || '').length;
  const byPair = new Map<string, AggregatedCollocation>();
  const result: AggregatedCollocation[] = [];
  for (const item of rawCollocations) {
    const key = (item.collocation || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (!key) {
      result.push(item);
      continue;
    }
    const existing = byPair.get(key);
    if (!existing) {
      byPair.set(key, item);
      result.push(item);
    } else if (infoLength(item) > infoLength(existing)) {
      const idx = result.indexOf(existing);
      if (idx !== -1) result[idx] = item;
      byPair.set(key, item);
    }
  }
  return result.map(backfillDefinitionZh).map(improveCollocationDefinition);
})();

export function getCollocationsByCategory(category: string): AggregatedCollocation[] {
  return category === 'all'
    ? allCollocations
    : allCollocations.filter(c => c.category === category);
}

export function getCollocationById(id: string): AggregatedCollocation | undefined {
  return allCollocations.find(c => c.id === id);
}

export { collocations1500, collocations3000, megaCollocations, megaCollocations2, megaCollocations7 };
