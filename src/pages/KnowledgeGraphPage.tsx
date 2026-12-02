import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import { ArticleProse } from '../components/ui/typography/Prose';
import SkillTreePanel from '../components/path/SkillTreePanel';
import React, { useMemo, useState } from 'react';
import { Network, GitBranch, Layers, Route, Search, ChevronRight } from 'lucide-react';
import Header from '../components/Header';
import {
  findShortestPathV2,
  clusterEntitiesV2,
  getLearningSequenceV2,
  getEntityByIdV2,
  getAllEntitiesV2,
  getStatsV2,
  type KGEntity,
} from '../services/search/advanced/knowledgeGraphV2';

const entityName = (id: string): string => getEntityByIdV2(id)?.nameZh || getEntityByIdV2(id)?.name || id;

const KnowledgeGraphPage: React.FC = () => {
  const [keyword, setKeyword] = useState('');
  const [source, setSource] = useState('');
  const [target, setTarget] = useState('');
  const [selected, setSelected] = useState<KGEntity | null>(null);

  const stats = useMemo(() => getStatsV2(), []);
  const entities = useMemo(() => getAllEntitiesV2(), []);
  const clusters = useMemo(() => clusterEntitiesV2(6), []);
  const path = useMemo(
    () => (source && target ? findShortestPathV2(source, target) : null),
    [source, target]
  );
  const sequence = useMemo(
    () => (selected ? getLearningSequenceV2(selected.id) : []),
    [selected]
  );
  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    if (!q) return entities.slice(0, 40);
    return entities.filter(e =>
      e.name.toLowerCase().includes(q) ||
      e.nameZh.includes(keyword.trim()) ||
      e.synonyms.some(s => s.toLowerCase().includes(q))
    ).slice(0, 60);
  }, [entities, keyword]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header showBack title="知识图谱" />
      <PageContainer width="wide" className="space-y-5">
        <PageHeader title="知识图谱" subtitle={`${stats.entityCount} 个节点 · ${stats.relationCount} 条关系 · ${stats.clusters} 个知识簇`} icon={<Network className="w-5 h-5 text-indigo-600" />} />

        <ArticleProse>
          Explore related concepts, find the shortest path between two ideas, and follow a
          recommended learning sequence. The skill tree below mirrors this graph at a glance.
        </ArticleProse>
        <SkillTreePanel />

        {/* 路径查询 */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="flex items-center gap-2 font-semibold text-gray-800 dark:text-white mb-3">
            <Route className="w-4 h-4 text-indigo-500" />概念最短路径
          </h2>
          <div className="flex flex-wrap gap-2">
            <select value={source} onChange={e => setSource(e.target.value)}
              className="flex-1 min-w-[140px] px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm">
              <option value="">起点概念…</option>
              {entities.map(e => <option key={e.id} value={e.id}>{e.nameZh || e.name}</option>)}
            </select>
            <select value={target} onChange={e => setTarget(e.target.value)}
              className="flex-1 min-w-[140px] px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm">
              <option value="">终点概念…</option>
              {entities.map(e => <option key={e.id} value={e.id}>{e.nameZh || e.name}</option>)}
            </select>
          </div>
          {source && target && (
            <div className="mt-3 p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-sm">
              {path ? (
                <>
                  <p className="font-medium text-indigo-700 dark:text-indigo-300">
                    {path.nodes.map(entityName).join(' → ')}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    路径长度 {path.length} · 语义强度 {(path.semanticStrength * 100).toFixed(0)}%
                  </p>
                </>
              ) : (
                <p className="text-gray-500">两个概念之间暂无可到达路径</p>
              )}
            </div>
          )}
        </section>

        {/* 知识簇 */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="flex items-center gap-2 font-semibold text-gray-800 dark:text-white mb-3">
            <Layers className="w-4 h-4 text-violet-500" />知识簇
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {clusters.map(cluster => (
              <div key={cluster.id} className="rounded-xl border border-gray-100 dark:border-gray-700 p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-gray-800 dark:text-white">{cluster.labelZh || cluster.label}</p>
                  <span className="text-xs text-gray-600 dark:text-gray-300">{(cluster.coherence * 100).toFixed(0)}%</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {cluster.entities.slice(0, 6).map(entityName).join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 节点检索与学习序列 */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="flex items-center gap-2 font-semibold text-gray-800 dark:text-white mb-3">
            <GitBranch className="w-4 h-4 text-emerald-500" />概念列表与学习顺序
          </h2>
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 dark:text-gray-300" />
            <input value={keyword} onChange={e => setKeyword(e.target.value)}
              placeholder="搜索概念…"
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm" />
          </div>
          {selected && (
            <div className="mb-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 p-3">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                推荐学习顺序 → {selected.nameZh || selected.name}
              </p>
              <div className="flex flex-wrap items-center gap-1 mt-2 text-xs text-gray-600 dark:text-gray-300">
                {sequence.map((e, i) => (
                  <React.Fragment key={e.id}>
                    {i > 0 && <ChevronRight className="w-3 h-3" />}
                    <Button variant="ghost" size="sm" onClick={() => setSelected(e)} className="hover:underline">{e.nameZh || e.name}</Button>
                  </React.Fragment>
                ))}
                {sequence.length === 0 && <span>暂无前置概念</span>}
              </div>
            </div>
          )}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[420px] overflow-y-auto">
            {filtered.map(entity => (
              <Button variant="outline" size="sm" key={entity.id} onClick={() => setSelected(entity)}
                className={`text-left rounded-xl p-3 border transition-colors ${
                  selected?.id === entity.id
                    ? 'border-indigo-400 bg-indigo-50 dark:bg-indigo-900/20'
                    : 'border-gray-100 dark:border-gray-700 hover:border-indigo-300'
                }`}>
                <p className="text-sm font-medium text-gray-800 dark:text-white">{entity.nameZh || entity.name}</p>
                <p className="text-xs text-gray-500 line-clamp-2">{entity.descriptionZh || entity.description}</p>
                <p className="text-[10px] text-gray-600 dark:text-gray-300 mt-1">{entity.type} · 权重 {entity.weight.toFixed(2)}</p>
              </Button>
            ))}
          </div>
        </section>
      </PageContainer>
    </div>
  );
};

export default KnowledgeGraphPage;
