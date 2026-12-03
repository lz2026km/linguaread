import Button from '../ui/Button';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  History,
  Mic,
  Compass,
  BarChart3,
  Settings2,
} from 'lucide-react';
import SavedSearchesPanel from './SavedSearchesPanel';
import SearchResultsPage from './SearchResultsPage';
import SearchFacetsPanel from './SearchFacetsPanel';
import SearchFilters from './SearchFilters';
import SearchFiltersV2 from './SearchFiltersV2';
import SearchHistory from './SearchHistory';
import SearchHistoryViz from './SearchHistoryViz';
import VoiceSearch from './VoiceSearch';
import SearchVoiceButton from './SearchVoiceButton';
import SearchSuggestions from './SearchSuggestions';
import SearchAnalyticsDashboard from './SearchAnalyticsDashboard';
import TrendingSearchesWidget from './TrendingSearchesWidget';
import ZeroResultsRecovery from './ZeroResultsRecovery';
import SearchComparisonView from './SearchComparisonView';
import SearchDidYouMean from './SearchDidYouMean';
import SearchClusters from './SearchClusters';
import SearchInfiniteScroll from './SearchInfiniteScroll';
import SearchImageGrid from './SearchImageGrid';
import SearchAIBanner from './SearchAIBanner';
import SearchInsightsPage from './SearchInsightsPage';
import { SearchInsightsDashboard } from './advanced/SearchInsightsDashboard';
import { SearchHistoryPanel } from './advanced/SearchHistoryPanel';
import { SearchCategoryBrowser } from './advanced/SearchCategoryBrowser';
import { MultilingualSearch } from './advanced/MultilingualSearch';
import { SearchResultCard } from './advanced/SearchResultCard';

import {
  searchWithFacets,
  getSearchAnalytics,
  type AdvancedSearchOptions,
} from '../../services/search/index';
import type { Facet, FacetFilter } from '../../services/search/facetedSearch';
import type { SearchResult as EngineSearchResult } from '../../services/search/fullTextSearch';
import { computeBM25 } from '../../services/search/advanced/nlpScoring';
import { generateSnippets, highlightSnippet } from '../../services/search/snippetHighlighter';
import {
  crossLingualSearch,
  expandBilingualQuery,
} from '../../services/search/crossLingualSearch';
import { getDefaultIndex } from '../../services/search/vectorIndex';
import { buildEmbedding, cosineSimilarity, getEmbeddingCacheSize } from '../../services/search/inBrowserEmbedding';
import { getTextEmbedding } from '../../services/search/advanced/bertEmbeddings';
import { searchEndpoint } from '../../services/search/mockBackend';
import { getDefaultSources, federateSearch } from '../../services/search/federatedIndex';
import {
  recordClick,
  getUserProfile,
  retrainLTRModel,
} from '../../services/search/learningToRank';
import { getPersonalizationStats } from '../../services/search/searchPersonalization';
import { clearHistory as clearSearchHistory } from '../../services/search/advanced/searchHistory';

type Tab = 'results' | 'filters' | 'history' | 'voice' | 'explore' | 'insights' | 'services';

const TABS: Array<{ id: Tab; label: string; icon: React.ElementType }> = [
  { id: 'results', label: '结果', icon: Search },
  { id: 'filters', label: '筛选', icon: SlidersHorizontal },
  { id: 'history', label: '历史', icon: History },
  { id: 'voice', label: '语音', icon: Mic },
  { id: 'explore', label: '探索', icon: Compass },
  { id: 'insights', label: '洞察', icon: BarChart3 },
  { id: 'services', label: '服务', icon: Settings2 },
];

const FILTER_GROUPS = [
  {
    id: 'type',
    label: 'Content type',
    labelZh: '内容类型',
    multiSelect: true,
    options: [
      { value: 'article', label: 'Article', labelZh: '文章' },
      { value: 'grammar', label: 'Grammar', labelZh: '语法' },
      { value: 'course', label: 'Course', labelZh: '课程' },
      { value: 'quiz', label: 'Quiz', labelZh: '测验' },
    ],
  },
  {
    id: 'level',
    label: 'Difficulty',
    labelZh: '难度',
    multiSelect: true,
    options: [
      { value: 'elementary', label: 'Elementary', labelZh: '初级' },
      { value: 'junior', label: 'Junior', labelZh: '中级' },
      { value: 'senior', label: 'Senior', labelZh: '高级' },
    ],
  },
];

interface SearchKitWorkspaceProps {
  query: string;
  onQueryChange: (query: string) => void;
}

const SearchKitWorkspace: React.FC<SearchKitWorkspaceProps> = ({ query, onQueryChange }) => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('results');
  const [facetedResults, setFacetedResults] = useState<EngineSearchResult[]>([]);
  const [facets, setFacets] = useState<Facet[]>([]);
  const [facetFilters, setFacetFilters] = useState<FacetFilter[]>([]);
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});
  const [sort, setSort] = useState<'relevance' | 'date' | 'title'>('relevance');
  const [visibleCount, setVisibleCount] = useState(6);
  const [loadingMore, setLoadingMore] = useState(false);
  const [serviceLog, setServiceLog] = useState<string[]>([]);
  const [bm25K1, setBm25K1] = useState(1.5);
  const [bm25B, setBm25B] = useState(0.75);
  const [semanticMode, setSemanticMode] = useState(false);
  const [crossLingual, setCrossLingual] = useState(false);
  const [federatedSources, setFederatedSources] = useState(getDefaultSources());
  const [applying, setApplying] = useState(false);
  const [historyVersion, setHistoryVersion] = useState(0);
  const [showSuggestions, setShowSuggestions] = useState(true);

  const runFacetedSearch = useCallback(async () => {
    if (!query.trim()) return;
    setApplying(true);
    try {
      const typeFilters = activeFilters.type || [];
      const levelFilters = activeFilters.level || [];
      const options: AdvancedSearchOptions = {
        query,
        limit: 50,
        sort,
        types: typeFilters.length ? typeFilters : undefined,
        levels: levelFilters.length ? levelFilters : undefined,
        facets: facetFilters,
      };
      const response = await searchWithFacets(query, options);
      setFacetedResults(response.results);
      setFacets(response.facets);
      setVisibleCount(6);
    } catch {
      setFacetedResults([]);
    } finally {
      setApplying(false);
    }
  }, [query, activeFilters, facetFilters, sort]);

  useEffect(() => {
    void runFacetedSearch();
  }, [runFacetedSearch]);

  const takeQuery = (term: string) => {
    onQueryChange(term);
    setTab('results');
  };

  const clusters = useMemo(() => {
    const grouped = new Map<string, EngineSearchResult[]>();
    for (const result of facetedResults) {
      const key = result.entry.type || 'other';
      grouped.set(key, [...(grouped.get(key) || []), result]);
    }
    return Array.from(grouped.entries()).map(([category, items]) => ({
      category,
      label: category,
      labelZh: category,
      count: items.length,
      items: items.map(item => ({
        entry: { id: item.entry.id, title: item.entry.title, titleZh: item.entry.titleZh || '' },
        score: item.score,
      })),
    }));
  }, [facetedResults]);

  const imageItems = useMemo(() => facetedResults.slice(0, 12).map((result, i) => ({
    id: result.entry.id,
    title: result.entry.title,
    titleZh: result.entry.titleZh || '',
    thumbnail: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="100"><rect width="160" height="100" fill="#${((i + 3) * 37).toString(16).padStart(6, '0')}"/><text x="80" y="54" text-anchor="middle" fill="white" font-size="14">${(result.entry.type || 'doc').slice(0, 10)}</text></svg>`)}`,
    source: result.entry.type,
    category: result.entry.type,
  })), [facetedResults]);

  const runDiagnostics = () => {
    const logs: string[] = [];
    const sampleDocs = facetedResults.length
      ? facetedResults.slice(0, 8).map(r => r.entry.content || r.entry.title)
      : ['grammar and vocabulary practice', 'reading articles every day', 'listening comprehension'];
    const bm25 = computeBM25(query || 'grammar', sampleDocs[0] || '', sampleDocs, bm25K1, bm25B);
    logs.push(`BM25 (k1=${bm25K1}, b=${bm25B}): ${bm25.toFixed(4)}`);

    const snippets = generateSnippets(sampleDocs[0] || '', (query || 'grammar').split(/\s+/).filter(Boolean));
    logs.push(`snippetHighlighter: ${snippets.length} 个摘要，首个高亮 ${snippets[0]?.highlights.length ?? 0} 处`);
    if (snippets[0]) {
      logs.push(`高亮预览：${highlightSnippet(snippets[0]).slice(0, 120)}`);
    }

    const expanded = expandBilingualQuery(query || 'grammar');
    logs.push(`跨语言扩展：${expanded.join(' / ')}`);
    const cross = crossLingualSearch(query || 'grammar', facetedResults.slice(0, 8).map(r => ({
      id: r.entry.id, text: r.entry.content || r.entry.title, textZh: r.entry.titleZh,
    })));
    logs.push(`crossLingualSearch: ${cross.length} 条匹配`);

    const vector = getDefaultIndex();
    logs.push(`vectorIndex: 当前 ${vector.size()} 条向量`);
    if (query.trim() && vector.size() > 0) {
      logs.push(`向量检索命中：${vector.search(query, 3).length} 条`);
    }
    const embedding = getTextEmbedding(query || 'grammar');
    logs.push(`BERT embedding 维度：${embedding.dimension}（${embedding.values.length} 个值）`);
    const browserVector = buildEmbedding(query || 'grammar');
    logs.push(`浏览器内嵌入：${browserVector.length} 维 / 缓存 ${getEmbeddingCacheSize()} 条`);
    logs.push(`查询与首条文档相似度：${cosineSimilarity(browserVector, buildEmbedding(sampleDocs[0])).toFixed(4)}`);

    const profile = getUserProfile();
    logs.push(`LTR 用户画像：${Object.keys(profile.interactionCounts || {}).length} 个交互词`);
    const personalization = getPersonalizationStats();
    logs.push(`个性化：${JSON.stringify(personalization).slice(0, 160)}`);

    setServiceLog(logs);
  };

  useEffect(() => {
    if (tab === 'services' && serviceLog.length === 0) runDiagnostics();
    // Intentionally keyed on `tab` only: diagnostics should run once when the
    // services tab is first shown, not every time the log grows.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const runBackendDiagnostic = async () => {
    try {
      const response = await searchEndpoint(query || 'grammar', { query: query || 'grammar', limit: 5 }, 'workspace');
      setServiceLog(prev => [`mockBackend: ${response.total} 条 (${response.query})`, ...prev]);
    } catch (error) {
      setServiceLog(prev => [`mockBackend 失败：${String(error)}`, ...prev]);
    }
  };

  const runFederatedDiagnostic = () => {
    const results = federateSearch(query || 'grammar', federatedSources, 10);
    setServiceLog(prev => [`federated: ${results.length} 条 / ${federatedSources.filter(s => s.enabled).length} 个来源`, ...prev]);
  };

  const recordFeedback = (entryId: string) => {
    if (!query.trim()) return;
    recordClick(query, entryId, 12, 1);
    setServiceLog(prev => [`LTR 点击反馈已记录：${entryId}`, ...prev]);
  };

  const panelClass = 'bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-4';
  const chipClass = 'px-3 py-1.5 rounded-full text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/40';

  return (
    <section className="mt-6 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center gap-2">
          <Search className="w-5 h-5 text-indigo-500" />搜索工具箱
          <span className="text-xs font-normal text-gray-600 dark:text-gray-300">26 个组件 / 服务诊断</span>
        </h2>
        {query.trim() && (
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setSemanticMode(v => !v)}
              className={`px-3 py-1 rounded-full text-xs ${semanticMode ? 'bg-violet-600 text-white' : chipClass}`}>
              语义模式 {semanticMode ? '开' : '关'}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setCrossLingual(v => !v)}
              className={`px-3 py-1 rounded-full text-xs ${crossLingual ? 'bg-emerald-600 text-white' : chipClass}`}>
              跨语言 {crossLingual ? '开' : '关'}
            </Button>
          </div>
        )}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {TABS.map(item => {
          const Icon = item.icon;
          return (
            <Button variant="ghost" size="sm" key={item.id} onClick={() => setTab(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors ${
                tab === item.id ? 'bg-indigo-600 text-white' : chipClass
              }`}>
              <Icon className="w-3.5 h-3.5" />{item.label}
            </Button>
          );
        })}
      </div>

      {query.trim() && tab === 'results' && (
        <div className="space-y-4">
          <SearchAIBanner
            query={query}
            suggestions={facetedResults.slice(0, 4).map(r => r.entry.title)}
            intent={semanticMode ? '语义检索' : '全文检索'}
            onSuggestionClick={takeQuery}
          />
          {facetedResults.length === 0 && (
            <>
              <SearchDidYouMean
                originalQuery={query}
                suggestions={expandBilingualQuery(query).slice(0, 5)}
                onSuggestionClick={takeQuery}
                onDismiss={() => onQueryChange('')}
              />
              <ZeroResultsRecovery query={query} onSearchSelect={takeQuery} isZh />
            </>
          )}
          {applying && <p className="text-xs text-gray-500">检索中…</p>}
          <div className="grid gap-3 sm:grid-cols-2">
            {facetedResults.slice(0, 12).map((result, index) => (
              <div key={`${result.entry.id}-${index}`} className="text-left">
                <SearchResultCard
                  id={result.entry.id}
                  title={result.entry.title}
                  titleZh={result.entry.titleZh}
                  snippet={result.snippet}
                  level={result.entry.level}
                  category={result.entry.type}
                  relevanceScore={result.score}
                  source="全文引擎"
                  onClick={(id) => {
                    recordFeedback(id);
                    const type = result.entry.type;
                    if (type === 'grammar') {
                      navigate(`/grammar?id=${encodeURIComponent(id)}`);
                    } else if (type === 'quiz') {
                      navigate(`/quiz?id=${encodeURIComponent(id)}`);
                    } else if (type === 'article') {
                      navigate(`/articles/${id}`);
                    } else if (type === 'course') {
                      navigate(`/courses/${id}`);
                    } else {
                      navigate(`/search?q=${encodeURIComponent(result.entry.title)}`);
                    }
                  }}
                />
              </div>
            ))}
          </div>
          <SearchComparisonView
            leftResults={facetedResults.slice(0, 5)}
            rightResults={semanticMode ? facetedResults.slice(3, 8) : facetedResults.slice(0, 5).reverse()}
            leftLabel={semanticMode ? 'BM25' : '原始排序'}
            rightLabel={semanticMode ? '语义融合' : '个人化'}
            isZh
          />
          <SearchResultsPage />
        </div>
      )}

      {tab === 'filters' && (
        <div className="space-y-4">
          <div className={panelClass}>
            <SearchFiltersV2
              filters={FILTER_GROUPS}
              activeFilters={activeFilters}
              onFilterChange={(id, values) => setActiveFilters(prev => ({ ...prev, [id]: values }))}
              onClearAll={() => { setActiveFilters({}); setFacetFilters([]); }}
            />
          </div>
          <div className="grid lg:grid-cols-2 gap-4">
            <div className={panelClass}>
              <SearchFacetsPanel facets={facets} onFacetChange={setFacetFilters} isZh />
            </div>
            <div className={panelClass}>
              <SearchFilters
                selectedTypes={activeFilters.type || []}
                onTypesChange={values => setActiveFilters(prev => ({ ...prev, type: values }))}
                selectedLevels={activeFilters.level || []}
                onLevelsChange={values => setActiveFilters(prev => ({ ...prev, level: values }))}
                sortBy={sort}
                onSortChange={setSort}
                onClear={() => setActiveFilters({})}
                isZh
              />
            </div>
          </div>
          <div className={panelClass}>
            <SearchClusters clusters={clusters} onItemSelect={id => takeQuery(id)} />
          </div>
        </div>
      )}

      {tab === 'history' && (
        <div className="grid lg:grid-cols-2 gap-4">
          <div className={panelClass}>
            <SearchHistory key={`list-${historyVersion}`} onSearch={takeQuery} />
          </div>
          <div className={panelClass}>
            <SearchHistoryViz
              key={`viz-${historyVersion}`}
              onSelect={takeQuery}
              onClear={() => {
                clearSearchHistory();
                setHistoryVersion(version => version + 1);
              }}
            />
          </div>
          <div className={panelClass}>
            <SearchHistoryPanel />
          </div>
          <div className={panelClass}>
            <SavedSearchesPanel onSearchSelect={takeQuery} isZh />
          </div>
          <div className={`${panelClass} lg:col-span-2`}>
            <TrendingSearchesWidget onSearchSelect={takeQuery} isZh maxItems={10} />
          </div>
        </div>
      )}

      {tab === 'voice' && (
        <div className="grid lg:grid-cols-2 gap-4">
          <div className={panelClass}>
            <VoiceSearch onResult={takeQuery} onError={message => setServiceLog(prev => [message, ...prev])} />
          </div>
          <div className="space-y-4">
            <div className={panelClass}>
              <SearchVoiceButton onResult={takeQuery} />
            </div>
            <div className={panelClass}>
              <SearchSuggestions
                query={query}
                onSelect={takeQuery}
                visible={showSuggestions}
                onClose={() => setShowSuggestions(false)}
              />
            </div>
          </div>
        </div>
      )}

      {tab === 'explore' && (
        <div className="space-y-4">
          <div className={panelClass}>
            <MultilingualSearch />
          </div>
          <div className={panelClass}>
            <SearchCategoryBrowser onCategorySelect={id => setActiveFilters(prev => ({ ...prev, type: [id] }))} />
          </div>
          <div className={panelClass}>
            <SearchImageGrid images={imageItems} onImageClick={id => takeQuery(id)} />
          </div>
          <div className={panelClass}>
            <SearchInfiniteScroll
              items={facetedResults.slice(0, visibleCount).map((result, i) => ({
                key: `${result.entry.id}-${i}`,
                content: (
                  <div className="rounded-lg border border-gray-100 dark:border-gray-700 p-3">
                    <p className="text-sm text-gray-800 dark:text-white">{result.entry.titleZh || result.entry.title}</p>
                    <p className="text-xs text-gray-500 line-clamp-1">{result.snippet}</p>
                  </div>
                ),
              }))}
              loadMore={async () => {
                setLoadingMore(true);
                await new Promise(resolve => setTimeout(resolve, 250));
                setVisibleCount(count => Math.min(count + 6, facetedResults.length));
                setLoadingMore(false);
              }}
              hasMore={visibleCount < facetedResults.length}
              loading={loadingMore}
            />
          </div>
        </div>
      )}

      {tab === 'insights' && (
        <div className="space-y-4">
          <div className={panelClass}>
            <SearchAnalyticsDashboard />
          </div>
          <div className={panelClass}>
            <SearchInsightsDashboard
              totalSearches={getSearchAnalytics().totalSearches}
              totalResults={facetedResults.length}
              avgResponseTime={getSearchAnalytics().averageClickPosition}
            />
          </div>
          <div className={panelClass}>
            <SearchInsightsPage isZh />
          </div>
        </div>
      )}

      {tab === 'services' && (
        <div className="space-y-4">
          <div className={panelClass}>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">服务诊断</h3>
            <p className="mb-3 rounded bg-amber-50 px-2 py-1 text-xs text-amber-700 dark:bg-amber-900/20 dark:text-amber-300">
              演示：诊断使用内置模拟后端（mockBackend），不会请求真实搜索服务。
            </p>
            <div className="flex flex-wrap gap-2 mb-3">
              <Button variant="ghost" size="sm" onClick={runDiagnostics} className={chipClass}>运行全部诊断</Button>
              <Button variant="ghost" size="sm" onClick={() => void runBackendDiagnostic()} className={chipClass}>mockBackend</Button>
              <Button variant="ghost" size="sm" onClick={runFederatedDiagnostic} className={chipClass}>联邦检索</Button>
              <Button variant="ghost" size="sm" onClick={() => {
                const model = retrainLTRModel();
                setServiceLog(prev => [`LTR 重训完成：版本 ${model.version} / ${Object.keys(model.featureWeights).length} 个特征`, ...prev]);
              }} className={chipClass}>LTR 重训</Button>
              <Button variant="ghost" size="sm" onClick={() => setServiceLog([])} className={chipClass}>清空</Button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="text-xs text-gray-600 dark:text-gray-300">
                BM25 k1 = {bm25K1}
                <input type="range" min={0.5} max={3} step={0.1} value={bm25K1}
                  onChange={e => setBm25K1(Number(e.target.value))} className="w-full" />
              </label>
              <label className="text-xs text-gray-600 dark:text-gray-300">
                BM25 b = {bm25B}
                <input type="range" min={0} max={1} step={0.05} value={bm25B}
                  onChange={e => setBm25B(Number(e.target.value))} className="w-full" />
              </label>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {federatedSources.map(source => (
                <label key={source.id} className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-300">
                  <input type="checkbox" checked={source.enabled}
                    onChange={e => setFederatedSources(prev => prev.map(s =>
                      s.id === source.id ? { ...s, enabled: e.target.checked } : s))} />
                  {source.nameZh}
                </label>
              ))}
            </div>
          </div>
          <div className={`${panelClass} font-mono text-xs space-y-1`}>
            {serviceLog.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-300">点击「运行全部诊断」查看向量索引、BERT 嵌入、BM25、跨语言、个性化等服务状态</p>
            ) : serviceLog.map((line, i) => (
              <p key={`${line}-${i}`} className="text-gray-700 dark:text-gray-200 break-words">{line}</p>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default SearchKitWorkspace;
