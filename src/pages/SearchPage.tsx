import Button from '../components/ui/Button';
import React, { useState, useMemo, useRef, useEffect, useCallback, useReducer, Suspense } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  X,
  Target,
  Link2,
  Languages,
  Globe,
  SlidersHorizontal,
  Brain,
  Compass,
  Lightbulb,
  Bot,
  Star,
  Settings,
  Zap,
  Puzzle,
  History,
  FileText,
  BookOpen,
  ClipboardList,
  CheckCircle2,
} from 'lucide-react';
import Header from '../components/Header';
import { useToast } from '../components/ui/useToast';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';
import { useApp } from '../context/useApp';
import {
  getFeaturedQuickResults,
  getQuickSearchStats,
  getQuickSpellCandidates,
  searchQuickIndex,
  type QuickSearchResult,
  type QuickSearchSources,
} from '../services/search/quickIndex';
import { analyzeQuery, type IntentType, type QueryIntent } from '../services/search/queryUnderstanding';
import { getRelatedSearches, recordSearchForRelated, type RelatedSearch } from '../services/search/relatedSearches';
import { extractEntitiesV2, getRelatedConceptsV2 } from '../services/search/advanced/knowledgeGraphV2';
import {
  addToHistory,
  removeFromHistory,
  clearHistory,
  type SearchHistoryEntry,
} from '../services/search/advanced/searchHistory';
import { analyzeSemantics, getIntentLabel, type SemanticResult } from '../services/search/advanced/semanticV2';
import { searchLearningPath, type PathSearchResult } from '../services/search/advanced/learningPathSearch';
import { detectLanguage, getLanguageLabel, getSuggestedLanguages } from '../services/search/advanced/multilingualSearch';
import { trackSearch, getTopInterests } from '../services/search/personalizedRanking';
import { getAutocompleteSuggestions, getTopicClusters } from '../services/search/advanced/aiSuggestions';
import { correctSpelling } from '../services/search/advanced/advancedSpellCorrector';
import { fuzzyMatch } from '../services/search/advanced/fuzzyMatch';
import {
  getSupportedModalities,
  multimodalSearch,
  type ModalityType,
} from '../services/search/advanced/multimodalSearch';
import { getUserContext, suggestFocusAreas, computeContextualRelevance } from '../services/search/advanced/contextualSearch';
import type { SearchAnalyticsSummary, SearchResult as EngineSearchResult } from '../services/search/index';
import { generateSnippet, highlightMatches } from '../services/search/snippet';
import { expandQuery } from '../services/search/synonyms';
import {
  exactPhraseMatch,
  proximitySearch,
  booleanSearch,
  wildcardMatch,
} from '../services/search/phraseSearch';
import { smartCluster, type ClusterResult } from '../services/search/resultClustering';
import { mergeRankLists, normalizeScores } from '../services/search/hybridRanker';
import {
  initializeSearchOrchestrator,
  orchestrateSearch,
  type SearchResponse as OrchestratedSearchResponse,
  type SearchResult as OrchestratedSearchResult,
} from '../services/search/advanced/searchOrchestrator';
import type { CorpusEntry } from '../services/search/corpus';
// PERF: the advanced Search Kit and the modal pull in the full search engine /
// corpus and analytics stack. They are split into their own chunks and only
// fetched when the user actually opens them — the modal must stay unmounted
// until `modalOpen` so its engine corpus is never requested on first paint.
const SearchKitWorkspace = React.lazy(() => import('../components/search/SearchKitWorkspace'));
const SearchModal = React.lazy(() => import('../components/search/SearchModal'));
import SearchVoiceButton from '../components/search/SearchVoiceButton';
import ActiveFilterBar, { type ActiveFilterChip } from '../components/search/ActiveFilterBar';
import SearchEmptyState from '../components/search/SearchEmptyState';
import FullTextEngineStatus from '../components/search/FullTextEngineStatus';
import {
  getSharedFullTextClient,
  isFullTextCancelledError,
  isFullTextWorkerSupported,
  peekSharedFullTextClient,
  type FullTextReadyInfo,
} from '../services/search/fullTextClient';
import type { FullTextWorkerProgress } from '../services/search/searchWorkerProtocol';
import { loadRecentSearches } from '../components/search/recentSearchStorage';
import { getSavedSearchCount } from '../components/search/savedSearchStorage';
import { useDebounce } from '../hooks/useDebounce';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { usePageTitle } from '../hooks/usePageTitle';
import { logger } from '../utils/logger';

type ResultType =
  | 'article'
  | 'grammar'
  | 'course'
  | 'exam'
  | 'quiz'
  | 'vocabulary'
  | 'idiom'
  | 'quote'
  | 'listening'
  | 'reading'
  | 'blog'
  | 'tutor';

interface SearchResult {
  type: ResultType;
  id: string;
  title: string;
  titleZh: string;
  content: string;
  matchField: string;
  snippet?: string;
  score?: number;
  rankScore?: number;
}

type PhraseMode = 'exact' | 'proximity' | 'boolean' | 'wildcard';

interface KnowledgeTopic {
  id: string;
  name: string;
  nameZh: string;
  descriptionZh: string;
}

const TYPE_LABELS: Record<string, string> = {
  article: '📄 文章',
  grammar: '📖 语法',
  course: '📕 课程',
  exam: '📝 试卷',
  quiz: '✅ 测验',
  vocabulary: '📚 词汇',
  idiom: '💬 习语',
  quote: '💡 名言',
  listening: '🎧 听力',
  reading: '📘 阅读',
  blog: '📰 博客',
  tutor: '🧑‍🏫 导师',
};

const INTENT_TYPE_LABELS: Record<IntentType, string> = {
  informational: '信息查询',
  navigational: '导航查找',
  transactional: '操作意图',
  educational: '学习练习',
};

const ENTITY_TYPE_LABELS: Record<string, string> = {
  grammar: '语法',
  vocabulary: '词汇',
  level: '级别',
  category: '类别',
  date: '日期',
  person: '人物',
};

const PATH_TYPE_LABELS: Record<string, string> = {
  lesson: '课程',
  exercise: '练习',
  vocabulary: '词汇',
  grammar: '语法',
  reading: '阅读',
  listening: '听力',
  speaking: '口语',
  writing: '写作',
  review: '复习',
  assessment: '测评',
  milestone: '里程碑',
  practice: '操练',
  challenge: '挑战',
};

const LANGUAGE_LABELS: Record<string, string> = {
  en: '英语',
  zh: '中文',
  mixed: '中英混合',
};

const SKILL_LABELS_ZH: Record<string, string> = {
  reading: '阅读',
  listening: '听力',
  grammar: '语法',
  vocabulary: '词汇',
  writing: '写作',
  speaking: '口语',
};

const MODALITY_LABELS: Record<ModalityType, string> = {
  text: '文本',
  image: '图片',
  audio: '音频',
  video: '视频',
  voice: '语音',
  mixed: '混合',
};

const RESULT_SKILL_MAP: Record<SearchResult['type'], string> = {
  article: 'reading',
  grammar: 'grammar',
  course: 'listening',
  exam: 'writing',
  quiz: 'vocabulary',
  vocabulary: 'vocabulary',
  idiom: 'vocabulary',
  quote: 'reading',
  listening: 'listening',
  reading: 'reading',
  blog: 'reading',
  tutor: 'speaking',
};

const PHRASE_MODE_LABELS: Record<PhraseMode, string> = {
  exact: '精确短语',
  proximity: '邻近',
  boolean: '布尔',
  wildcard: '通配符',
};

const PHRASE_MODE_HINTS: Record<PhraseMode, string> = {
  exact: '整个查询作为一个连续短语参与匹配',
  proximity: '多个关键词需在约 100 字符窗口内共现',
  boolean: '支持 AND / OR / NOT，如 teaching AND NOT grammar',
  wildcard: '* 匹配任意字符，? 匹配单个字符，如 teach*',
};

const RESULT_TYPE_VALUES: ReadonlySet<string> = new Set([
  'article',
  'grammar',
  'course',
  'exam',
  'quiz',
  'vocabulary',
  'idiom',
  'quote',
  'listening',
  'reading',
  'blog',
  'tutor',
]);

function translateContextReason(reason: string): string {
  return reason
    .replace(/matches your level/g, '符合您的水平')
    .replace(/slightly different level/g, '难度略有差异')
    .replace(/needs practice in (\w+)/g, (_match, skill: string) => `需要加强${SKILL_LABELS_ZH[skill] || skill}`)
    .replace(/good difficulty match/g, '难度匹配良好')
    .replace(/matches focus area/g, '属于您的重点领域')
    .replace(/general relevance/g, '综合相关')
    .replace(/;/g, '；');
}

/**
 * Quick search now runs entirely on the compact, build-time generated index
 * (~6 MB of metadata/excerpts instead of 50+ MB of full corpora). The five
 * generated chunks load in parallel after the page chrome has painted.
 */
type SearchCorpus = QuickSearchSources;

const loadSearchCorpus = async (): Promise<SearchCorpus> => {
  const [articlesModule, grammarModule, coursesModule, examsModule, quizModule] = await Promise.all([
    import('../data/generated/articlesIndex'),
    import('../data/generated/searchGrammarIndex'),
    import('../data/generated/searchCoursesIndex'),
    import('../data/generated/searchExamsIndex'),
    import('../data/generated/searchQuizIndex'),
  ]);
  return {
    articles: articlesModule.articlesIndex,
    grammar: grammarModule.grammarQuickIndex,
    courses: coursesModule.coursesQuickIndex,
    exams: {
      papers: examsModule.examPapersQuickIndex,
      questions: examsModule.examQuestionsQuickIndex,
    },
    quiz: quizModule.quizQuickIndex,
  };
};

function getSpellCandidates(corpus: SearchCorpus): string[] {
  return getQuickSpellCandidates(corpus);
}

function difficultyLabel(difficulty: number): string {
  if (difficulty < 0.4) return '初级';
  if (difficulty < 0.65) return '中级';
  return '高级';
}

function buildSearchResults(lowerQuery: string, corpus: SearchCorpus): SearchResult[] {
  return searchQuickIndex(corpus, lowerQuery);
}

function mapEngineResults(results: EngineSearchResult[], query: string): SearchResult[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(term => term.length > 1);

  return results.map(result => {
    const { entry } = result;
    let snippet = result.snippet || '';
    if (!snippet) {
      try {
        snippet = generateSnippet(entry.content, query, 180);
      } catch {
        snippet = entry.content.slice(0, 180);
      }
    }

    const inTitle = terms.some(
      term => entry.title.toLowerCase().includes(term) || entry.titleZh.toLowerCase().includes(term)
    );

    return {
      type: entry.type,
      id: entry.id,
      title: entry.title,
      titleZh: entry.titleZh,
      content: entry.content,
      matchField: inTitle ? 'title' : 'content',
      snippet,
      score: result.score,
    };
  });
}

function buildBaseResultsForPhraseMode(query: string, mode: PhraseMode, corpus: SearchCorpus): SearchResult[] {
  if (mode === 'exact') {
    return buildSearchResults(query.toLowerCase(), corpus);
  }
  const terms = query
    .toLowerCase()
    .replace(/\b(and|or|not)\b/g, ' ')
    .replace(/[*?]/g, ' ')
    .split(/\s+/)
    .filter(term => term.length > 1);
  const seen = new Set<string>();
  const results: SearchResult[] = [];
  for (const term of terms) {
    for (const result of buildSearchResults(term, corpus)) {
      const key = `${result.type}-${result.id}`;
      if (seen.has(key)) continue;
      seen.add(key);
      results.push(result);
      if (results.length >= 40) return results;
    }
  }
  return results;
}

function matchesPhraseMode(result: SearchResult, mode: PhraseMode, query: string): boolean {
  const text = `${result.title} ${result.titleZh} ${result.content} ${result.snippet || ''}`;
  const trimmed = query.trim();
  if (!trimmed) return true;
  try {
    switch (mode) {
      case 'exact':
        return exactPhraseMatch(text, trimmed).length > 0;
      case 'proximity': {
        const terms = trimmed.split(/\s+/).filter(term => term.length > 0);
        if (terms.length < 2) return exactPhraseMatch(text, trimmed).length > 0;
        return proximitySearch(text, terms, 5).length > 0;
      }
      case 'boolean':
        return booleanSearch(text, trimmed);
      case 'wildcard': {
        const pattern = /[*?]/.test(trimmed) ? trimmed : `*${trimmed}*`;
        const words = text.split(/\s+/).filter(Boolean);
        return words.some(word => wildcardMatch(word, pattern)) || wildcardMatch(text, pattern);
      }
      default:
        return true;
    }
  } catch {
    return true;
  }
}

function quickResultScore(result: SearchResult, query: string): number {
  const terms = query.toLowerCase().split(/\s+/).filter(term => term.length > 1);
  const title = `${result.title} ${result.titleZh}`.toLowerCase();
  const content = result.content.toLowerCase();
  let score = result.matchField === 'title' ? 0.3 : 0;
  for (const term of terms) {
    if (title.includes(term)) score += 0.5;
    if (content.includes(term)) score += 0.25;
  }
  return Math.min(1, score);
}

function applyHybridRanking(results: SearchResult[], query: string, corpus: SearchCorpus | null): SearchResult[] {
  if (results.length === 0) return results;
  try {
    const engineList = results.map(result => ({
      id: `${result.type}-${result.id}`,
      score: result.score ?? 0,
    }));
    const quickList = corpus
      ? buildSearchResults(query.toLowerCase(), corpus).map(result => ({
          id: `${result.type}-${result.id}`,
          score: quickResultScore(result, query),
        }))
      : [];
    if (quickList.length === 0) return results;

    const merged = mergeRankLists(engineList, quickList);
    if (merged.length === 0) return results;

    const normalized = normalizeScores(
      merged.map(item => ({
        id: item.id,
        bm25Score: item.score,
        semanticScore: 0,
        ltrScore: 0,
        finalScore: item.score,
        metadata: {},
      }))
    );
    const rankScoreByKey = new Map(normalized.map(item => [item.id, item.bm25Score]));
    const resultByKey = new Map(results.map(result => [`${result.type}-${result.id}`, result]));

    const ordered: SearchResult[] = [];
    for (const item of merged) {
      const result = resultByKey.get(item.id);
      if (!result) continue;
      ordered.push({
        ...result,
        rankScore: rankScoreByKey.get(item.id) ?? 0,
      });
      resultByKey.delete(item.id);
    }
    for (const leftover of resultByKey.values()) ordered.push(leftover);
    return ordered.length > 0 ? ordered : results;
  } catch {
    return results;
  }
}

function toCorpusEntry(result: SearchResult): CorpusEntry {
  return {
    id: result.id,
    type: result.type,
    title: result.title,
    titleZh: result.titleZh,
    content: result.content,
    level: 'all',
    category: result.type,
    tags: [result.type, result.matchField],
    metadata: {},
  };
}

function buildOrchestratorCorpus(corpus: SearchCorpus) {
  const articleItems = corpus.articles
    .filter(article => article.level === 'junior')
    .slice(0, 20)
    .map(article => ({
      id: `article-${article.id}`,
      title: article.title,
      titleZh: article.titleZh,
      content: article.contentEn,
      contentZh: article.contentZh,
      type: 'article',
      level: article.level,
      category: article.category,
    }));
  const grammarItems = corpus.grammar.slice(0, 12).map(item => ({
    id: `grammar-${item.id}`,
    title: item.title,
    titleZh: item.titleZh,
    content: item.content,
    contentZh: item.content,
    type: 'grammar',
    level: item.level,
    category: item.category,
  }));
  return [...articleItems, ...grammarItems];
}

function toSearchResultFromOrchestrated(result: OrchestratedSearchResult): SearchResult {
  const type = (RESULT_TYPE_VALUES.has(result.type) ? result.type : 'article') as ResultType;
  return {
    type,
    id: result.id,
    title: result.title,
    titleZh: result.titleZh,
    content: result.contentZh || result.content,
    matchField: 'content',
    snippet: result.contentZh || result.content,
  };
}

function translateOrchestratorExplanation(explanation: string): string {
  return explanation
    .replace(/strong text match/g, '文本高度匹配')
    .replace(/semantically similar/g, '语义相似')
    .replace(/matches your learning context/g, '符合您的学习上下文')
    .replace(/related knowledge/g, '相关知识关联')
    .replace(/personalized for you/g, '个性化推荐')
    .replace(/general relevance/g, '综合相关')
    .replace(/;/g, '；');
}

interface SearchUiState {
  phraseMode: PhraseMode | null;
  clusterMode: boolean;
  kitOpen: boolean;
  modalOpen: boolean;
}

type SearchUiAction =
  | { type: 'togglePhraseMode'; mode: PhraseMode }
  | { type: 'clearPhraseMode' }
  | { type: 'toggleClusterMode' }
  | { type: 'toggleKit' }
  | { type: 'openModal' }
  | { type: 'closeModal' }
  | { type: 'clearAll' };

const initialSearchUiState: SearchUiState = {
  phraseMode: null,
  clusterMode: false,
  kitOpen: false,
  modalOpen: false,
};

function searchUiReducer(state: SearchUiState, action: SearchUiAction): SearchUiState {
  switch (action.type) {
    case 'togglePhraseMode':
      return { ...state, phraseMode: state.phraseMode === action.mode ? null : action.mode };
    case 'clearPhraseMode':
      return { ...state, phraseMode: null };
    case 'toggleClusterMode':
      return { ...state, clusterMode: !state.clusterMode };
    case 'toggleKit':
      return { ...state, kitOpen: !state.kitOpen };
    case 'openModal':
      return { ...state, modalOpen: true };
    case 'closeModal':
      return { ...state, modalOpen: false };
    case 'clearAll':
      return { ...initialSearchUiState };
    default:
      return state;
  }
}

interface ResultCardProps {
  result: SearchResult;
  darkMode: boolean;
  highlightTerms: string[];
  onSelect: (result: SearchResult) => void;
}

const ResultCard: React.FC<ResultCardProps> = React.memo(({ result, darkMode, highlightTerms, onSelect }) => {
  const bgClass = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100';
  const cardTextClass = darkMode ? 'text-gray-100' : 'text-gray-800';
  const cardSubTextClass = darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500';
  const cardBadgeClass = darkMode ? 'bg-indigo-900 text-indigo-300' : 'bg-indigo-100 text-indigo-700';

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(result)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(result);
        }
      }}
      className={`${bgClass} rounded-xl p-4 border shadow-sm cursor-pointer hover:shadow-md transition-all focus-visible:ring-2 focus-visible:ring-indigo-500 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <span className={`px-2 py-0.5 rounded text-xs font-medium ${cardBadgeClass}`}>
              {TYPE_LABELS[result.type]}
            </span>
            {typeof result.rankScore === 'number' && (
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${darkMode ? 'bg-teal-900 text-teal-300' : 'bg-teal-100 text-teal-700'}`}>
                融合相关度 {(result.rankScore * 100).toFixed(0)}%
              </span>
            )}
          </div>
          <h3 className={`text-base font-semibold ${cardTextClass} truncate`}>{result.titleZh || result.title}</h3>
          <p className={`text-sm ${cardSubTextClass} truncate`}>{result.title}</p>
          {result.snippet && (
            <p className={`mt-2 text-xs leading-relaxed line-clamp-2 ${cardSubTextClass}`}>
              {highlightMatches(result.snippet, highlightTerms)}
            </p>
          )}
        </div>
        <span className={`text-xs px-2 py-1 rounded ${darkMode ? 'bg-gray-700 text-gray-600 dark:text-gray-300' : 'bg-gray-100 text-gray-500'}`}>
          {result.matchField === 'title' ? '标题' : '内容'}
        </span>
      </div>
    </div>
  );
});
ResultCard.displayName = 'ResultCard';

const SearchPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [semanticMode, setSemanticMode] = useState(false);
  const [engineMode, setEngineMode] = useLocalStorage('search_engine_mode', false);
  const [engineResults, setEngineResults] = useState<SearchResult[]>([]);
  // Full-text engine state: corpus/index building runs in a Web Worker, with
  // the legacy main-thread engine kept as a graceful fallback.
  const [engineBackend, setEngineBackend] = useState<'worker' | 'legacy' | null>(null);
  const [engineWorkStatus, setEngineWorkStatus] = useState<'idle' | 'building' | 'searching'>('idle');
  const [engineProgress, setEngineProgress] = useState<FullTextWorkerProgress | null>(null);
  const [engineBuildStartedAt, setEngineBuildStartedAt] = useState<number | null>(null);
  const [engineReadyInfo, setEngineReadyInfo] = useState<FullTextReadyInfo | null>(null);
  const [engineNotice, setEngineNotice] = useState('');
  const [engineSearchMs, setEngineSearchMs] = useState<number | null>(null);
  const engineInitRef = useRef(0);
  const engineSearchSeqRef = useRef(0);
  const engineLoading = engineWorkStatus === 'building' || engineWorkStatus === 'searching';
  const [engineStats, setEngineStats] = useState<SearchAnalyticsSummary | null>(null);
  const [intent, setIntent] = useState<QueryIntent | null>(null);
  const [semantic, setSemantic] = useState<SemanticResult | null>(null);
  const [related, setRelated] = useState<RelatedSearch[]>([]);
  const [history, setHistory] = useState<SearchHistoryEntry[]>(() => loadRecentSearches());
  const [topInterests, setTopInterests] = useState<Array<{ term: string; score: number }>>([]);
  const [knowledgeTopics, setKnowledgeTopics] = useState<KnowledgeTopic[]>([]);
  const [pathResult, setPathResult] = useState<PathSearchResult | null>(null);
  const [ui, dispatchUi] = useReducer(searchUiReducer, initialSearchUiState);
  const { phraseMode, clusterMode, kitOpen, modalOpen } = ui;
  const [orchestrated, setOrchestrated] = useState<OrchestratedSearchResponse | null>(null);
  const [orchestrating, setOrchestrating] = useState(false);
  const [orchestratorError, setOrchestratorError] = useState('');
  const [searchParams] = useSearchParams();
  const [mediaSummary, setMediaSummary] = useState('');
  const orchestratorReadyRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastTrackedRef = useRef('');
  const storageWarnedRef = useRef(false);
  const { darkMode } = useApp();
  const { toast } = useToast();
  // 快速搜索使用构建期生成的紧凑索引（约 6 MB 元数据/摘要），页面外壳先渲染，
  // 不再在首屏解析文章/语法/课程/试卷/测验的 50+ MB 完整语料。
  const { data: corpus, loading: corpusLoading, error: corpusError, retry: retryCorpus } = useLazyCorpus(
    'searchQuickIndex',
    loadSearchCorpus,
  );
  // Debounce the expensive keyword pipelines (spelling, AI chips) so typing a
  // long query does not re-tokenise the corpus on every keystroke.
  const debouncedQuery = useDebounce(query, 250);
  usePageTitle('搜索');

  useEffect(() => {
    inputRef.current?.focus();
    try {
      setHistory(loadRecentSearches());
      setTopInterests(getTopInterests(6));
    } catch {
      setHistory([]);
      setTopInterests([]);
      toast({ description: '搜索历史暂不可用，已使用空历史', variant: 'warning' });
    }
  }, [toast]);

  // 意图识别 + 相关搜索（防抖）
  useEffect(() => {
    if (!query.trim()) {
      setIntent(null);
      setRelated([]);
      return;
    }
    const timer = window.setTimeout(() => {
      try {
        setIntent(analyzeQuery(query));
      } catch {
        setIntent(null);
      }
      try {
        setRelated(getRelatedSearches(query, { maxResults: 6 }));
      } catch {
        setRelated([]);
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  // 语义搜索（异步）
  useEffect(() => {
    if (!semanticMode || !query.trim()) {
      setSemantic(null);
      return;
    }
    let cancelled = false;
    analyzeSemantics(query)
      .then(result => {
        if (!cancelled) setSemantic(result);
      })
      .catch(() => {
        if (!cancelled) {
          setSemantic(null);
          toast({ description: '语义分析服务暂不可用，已降级为基础搜索', variant: 'warning' });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [query, semanticMode, toast]);

  // 全文引擎：语料构建与倒排索引全部在 Web Worker 中完成，主线程只收发消息。
  // 当浏览器不支持 Worker 或后台构建失败时，回退到主线程兼容路径（services/search/index）。
  useEffect(() => {
    const generation = ++engineInitRef.current;
    if (!engineMode) {
      // 关闭全文引擎时终止尚未完成的构建，已就绪的 Worker 保持热态以便再次启用。
      const client = peekSharedFullTextClient();
      if (client && !client.isReady) client.cancel();
      setEngineBackend(null);
      setEngineWorkStatus('idle');
      setEngineProgress(null);
      setEngineBuildStartedAt(null);
      setEngineNotice('');
      return;
    }

    const client = getSharedFullTextClient();
    if (client.isReady && client.info) {
      setEngineBackend('worker');
      setEngineWorkStatus('idle');
      setEngineReadyInfo(client.info);
      setEngineProgress(null);
      setEngineBuildStartedAt(null);
      setEngineNotice('');
      return;
    }

    if (!isFullTextWorkerSupported()) {
      setEngineBackend('legacy');
      setEngineWorkStatus('idle');
      setEngineProgress(null);
      setEngineBuildStartedAt(null);
      setEngineNotice('当前环境不支持后台索引，已回退到主线程全文检索，首次检索可能较慢。');
      return;
    }

    let cancelled = false;
    setEngineBackend(null);
    setEngineWorkStatus('building');
    setEngineProgress({ stage: 'loading', progress: null, message: '正在准备全文语料…' });
    setEngineBuildStartedAt(Date.now());
    setEngineReadyInfo(null);
    setEngineNotice('');
    setEngineSearchMs(null);
    setEngineResults([]);

    client
      .ensureReady((progress) => {
        if (cancelled || engineInitRef.current !== generation) return;
        setEngineProgress(progress);
      })
      .then((info) => {
        if (cancelled || engineInitRef.current !== generation) return;
        setEngineReadyInfo(info);
        setEngineProgress(null);
        setEngineBuildStartedAt(null);
        setEngineBackend('worker');
        setEngineWorkStatus('idle');
      })
      .catch((error: unknown) => {
        if (cancelled || engineInitRef.current !== generation || isFullTextCancelledError(error)) return;
        setEngineProgress(null);
        setEngineBuildStartedAt(null);
        setEngineBackend('legacy');
        setEngineWorkStatus('idle');
        setEngineNotice('后台索引构建失败，已回退到主线程全文检索（兼容模式）。');
        toast({ description: '全文索引后台构建不可用，已回退到兼容模式', variant: 'warning' });
      });

    return () => {
      cancelled = true;
    };
  }, [engineMode, toast]);

  // 取消全文索引构建：终止 Worker、忽略迟到结果并切回快速搜索。
  const cancelEngineBuild = useCallback(() => {
    engineInitRef.current += 1;
    engineSearchSeqRef.current += 1;
    peekSharedFullTextClient()?.cancel();
    setEngineBackend(null);
    setEngineWorkStatus('idle');
    setEngineProgress(null);
    setEngineBuildStartedAt(null);
    setEngineReadyInfo(null);
    setEngineNotice('');
    setEngineResults([]);
    setEngineSearchMs(null);
    setEngineMode(false);
    toast({ description: '已取消构建全文索引，已切回快速搜索', variant: 'info' });
  }, [setEngineMode, toast]);

  // 全文检索（防抖；Worker 未就绪时等待构建完成，无命中时页面回退到快速搜索结果）
  useEffect(() => {
    if (!engineMode) {
      setEngineResults([]);
      setEngineSearchMs(null);
      return;
    }
    if (!query.trim()) {
      setEngineResults([]);
      setEngineSearchMs(null);
      setEngineWorkStatus((prev) => (prev === 'searching' ? 'idle' : prev));
      return;
    }
    if (!engineBackend) {
      // 索引仍在构建（或尚未开始），构建完成会更新 engineBackend 并重新触发本 effect。
      return;
    }

    let cancelled = false;
    const seq = ++engineSearchSeqRef.current;
    setEngineWorkStatus('searching');

    const runLegacySearch = async () => {
      // 兼容路径：仅在 Worker 不可用/失败时按需加载，避免首屏携带完整语料。
      const { search: coreSearch, getSearchAnalytics } = await import('../services/search/index');
      if (cancelled) return;
      const results = await coreSearch(query, { query, limit: 24 });
      if (cancelled) return;
      try {
        setEngineResults(applyHybridRanking(mapEngineResults(results, query), query, corpus));
      } catch {
        setEngineResults([]);
        toast({ description: '结果排序失败，已显示原始结果', variant: 'warning' });
      }
      try {
        setEngineStats(getSearchAnalytics());
      } catch {
        setEngineStats(null);
      }
      setEngineSearchMs(null);
    };

    const timer = window.setTimeout(() => {
      void (async () => {
        try {
          if (engineBackend === 'worker') {
            try {
              const client = getSharedFullTextClient();
              const outcome = await client.search(query, 24);
              if (cancelled || engineSearchSeqRef.current !== seq) return;
              try {
                setEngineResults(applyHybridRanking(mapEngineResults(outcome.results, query), query, corpus));
              } catch {
                setEngineResults([]);
                toast({ description: '结果排序失败，已显示原始结果', variant: 'warning' });
              }
              setEngineStats(outcome.stats);
              setEngineSearchMs(outcome.durationMs);
              return;
            } catch (error) {
              if (cancelled || engineSearchSeqRef.current !== seq || isFullTextCancelledError(error)) return;
              // 后台检索失败：终止 Worker 并切换到兼容模式；engineBackend 变化会重新触发本 effect。
              peekSharedFullTextClient()?.cancel();
              setEngineNotice('后台检索失败，已回退到主线程全文检索（兼容模式）。');
              setEngineBackend('legacy');
              toast({ description: '全文索引后台检索失败，已回退到兼容模式', variant: 'warning' });
              return;
            }
          }
          await runLegacySearch();
        } catch {
          if (!cancelled && engineSearchSeqRef.current === seq) {
            setEngineResults([]);
            toast({ description: '全文检索失败，可切换为基础搜索', variant: 'error' });
          }
        } finally {
          if (!cancelled && engineSearchSeqRef.current === seq) {
            setEngineWorkStatus('idle');
          }
        }
      })();
    }, 350);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [engineMode, query, engineBackend, corpus, toast]);

  // 学习路径推荐（异步，高级面板打开时）
  useEffect(() => {
    if (!showAdvanced || !query.trim()) {
      setPathResult(null);
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(() => {
      searchLearningPath({ text: query, maxResults: 3 })
        .then(result => {
          if (!cancelled) setPathResult(result);
        })
        .catch(() => {
          if (!cancelled) {
            setPathResult(null);
            toast({ description: '学习路径推荐暂不可用', variant: 'warning' });
          }
        });
    }, 400);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query, showAdvanced, toast]);

  // 知识图谱：选中结果时推荐相关知识主题
  useEffect(() => {
    if (!selectedResult) {
      setKnowledgeTopics([]);
      return;
    }
    try {
      const text = `${selectedResult.title} ${selectedResult.titleZh} ${selectedResult.content}`;
      const topics = new Map<string, KnowledgeTopic>();

      const primaryV2 = extractEntitiesV2(text).slice(0, 3);
      for (const entity of primaryV2) {
        for (const relatedEntity of getRelatedConceptsV2(entity.id, 1)) {
          if (!topics.has(relatedEntity.id)) {
            topics.set(relatedEntity.id, {
              id: relatedEntity.id,
              name: relatedEntity.name,
              nameZh: relatedEntity.nameZh,
              descriptionZh: relatedEntity.descriptionZh,
            });
          }
        }
      }

      setKnowledgeTopics(Array.from(topics.values()).slice(0, 8));
    } catch {
      setKnowledgeTopics([]);
    }
  }, [selectedResult]);

  const searchResults = useMemo(() => {
    const effectiveQuery = debouncedQuery;
    if (!corpus || !effectiveQuery.trim()) return { articles: [], grammar: [], courses: [], exams: [], quiz: [] };

    let all = phraseMode
      ? buildBaseResultsForPhraseMode(effectiveQuery, phraseMode, corpus)
      : buildSearchResults(effectiveQuery.toLowerCase(), corpus);
    if (phraseMode) {
      all = all.filter(result => matchesPhraseMode(result, phraseMode, effectiveQuery));
    }

    return {
      articles: all.filter(r => r.type === 'article'),
      grammar: all.filter(r => r.type === 'grammar'),
      courses: all.filter(r => r.type === 'course'),
      exams: all.filter(r => r.type === 'exam'),
      quiz: all.filter(r => r.type === 'quiz'),
    };
  }, [corpus, debouncedQuery, phraseMode]);

  const totalResults =
    searchResults.articles.length +
    searchResults.grammar.length +
    searchResults.courses.length +
    searchResults.exams.length +
    searchResults.quiz.length;

  // 空搜索词时的真实内容速览：直接来自紧凑快速索引，证明索引已就绪。
  const quickStats = useMemo(() => (corpus ? getQuickSearchStats(corpus) : null), [corpus]);
  const featuredResults = useMemo<QuickSearchResult[]>(
    () => (corpus ? getFeaturedQuickResults(corpus) : []),
    [corpus],
  );

  // 语义扩展匹配：使用语义分析产出的扩展词/跨语言词补充结果
  const semanticExtraResults = useMemo(() => {
    if (!corpus || !semanticMode || !semantic) return [] as SearchResult[];
    const terms = [
      ...semantic.expansions.expansions.map(e => e.term),
      ...semantic.crossLingualMatches.map(m => m.text),
    ]
      .map(t => t.trim().toLowerCase())
      .filter(t => t.length > 0);
    if (terms.length === 0) return [] as SearchResult[];

    const seen = new Set<string>();
    const extras: SearchResult[] = [];
    for (const term of terms) {
      for (const result of buildSearchResults(term, corpus)) {
        const key = `${result.type}-${result.id}`;
        if (seen.has(key)) continue;
        seen.add(key);
        extras.push(result);
        if (extras.length >= 6) return extras;
      }
    }
    return extras;
  }, [corpus, semanticMode, semantic]);

  const visibleSemanticExtraResults = useMemo(() => {
    if (!phraseMode) return semanticExtraResults;
    return semanticExtraResults.filter(result => matchesPhraseMode(result, phraseMode, query));
  }, [semanticExtraResults, phraseMode, query]);

  const visibleEngineResults = useMemo(() => {
    if (!phraseMode) return engineResults;
    return engineResults.filter(result => matchesPhraseMode(result, phraseMode, query));
  }, [engineResults, phraseMode, query]);

  const usingEngineResults = engineMode && visibleEngineResults.length > 0;

  const allQuickResults = useMemo(
    () => [
      ...searchResults.articles,
      ...searchResults.grammar,
      ...searchResults.courses,
      ...searchResults.exams,
      ...searchResults.quiz,
      ...(semanticMode ? visibleSemanticExtraResults : []),
    ],
    [searchResults, visibleSemanticExtraResults, semanticMode]
  );

  const effectiveResultCount = usingEngineResults
    ? visibleEngineResults.length
    : allQuickResults.length;

  // 结果聚类（resultClustering.ts），失败时回退平铺列表
  const clusterGroups = useMemo<ClusterResult[] | null>(() => {
    if (!clusterMode || !query.trim()) return null;
    const pool = usingEngineResults ? visibleEngineResults : allQuickResults;
    if (pool.length === 0) return null;
    try {
      const clusters = smartCluster(
        pool.map(result => ({ entry: toCorpusEntry(result), score: 1 })),
        { maxClusters: 8, minClusterSize: 1 }
      );
      return clusters.length > 0 ? clusters : null;
    } catch {
      return null;
    }
  }, [clusterMode, query, usingEngineResults, visibleEngineResults, allQuickResults]);

  // 聚类结果回查原始结果（保留 snippet / 评分）
  const clusterSourceByKey = useMemo(() => {
    const map = new Map<string, SearchResult>();
    const pool = usingEngineResults ? visibleEngineResults : allQuickResults;
    for (const result of pool) {
      map.set(`${result.type}-${result.id}`, result);
    }
    return map;
  }, [usingEngineResults, visibleEngineResults, allQuickResults]);

  // AI 编排结果与当前结果去重
  const currentResultKeys = useMemo(() => {
    const keys = new Set<string>();
    for (const result of visibleEngineResults) {
      keys.add(`${result.type}-${result.id}`);
      keys.add(result.id);
    }
    for (const result of allQuickResults) {
      keys.add(`${result.type}-${result.id}`);
      keys.add(result.id);
    }
    return keys;
  }, [visibleEngineResults, allQuickResults]);

  const orchestratedResults = useMemo(() => {
    if (!orchestrated) {
      return { visible: [] as OrchestratedSearchResult[], hiddenCount: 0 };
    }
    const seen = new Set<string>();
    const visible: OrchestratedSearchResult[] = [];
    let hiddenCount = 0;
    for (const result of orchestrated.results) {
      const key = `${result.type}-${result.id}`;
      if (currentResultKeys.has(result.id) || currentResultKeys.has(key) || seen.has(key)) {
        hiddenCount += 1;
        continue;
      }
      seen.add(key);
      visible.push(result);
      if (visible.length >= 6) break;
    }
    return { visible, hiddenCount };
  }, [orchestrated, currentResultKeys]);

  const handleOrchestrate = async () => {
    const trimmed = query.trim();
    if (!trimmed || orchestrating || !corpus) return;
    setOrchestrating(true);
    setOrchestratorError('');
    try {
      if (!orchestratorReadyRef.current) {
        initializeSearchOrchestrator(buildOrchestratorCorpus(corpus));
        orchestratorReadyRef.current = true;
      }
      const response = await orchestrateSearch({
        text: trimmed,
        options: {
          maxResults: 8,
          includeAI: true,
          includeContext: true,
          includeKnowledgeGraph: true,
          deduplicate: true,
        },
      });
      setOrchestrated(response);
    } catch {
      setOrchestrated(null);
      setOrchestratorError('AI 编排服务暂不可用，请稍后重试');
    } finally {
      setOrchestrating(false);
    }
  };

  // 结果稀少时触发拼写纠正 / 模糊匹配
  const limitedResults = query.trim().length > 0 && allQuickResults.length < 3;

  const spellingSuggestion = useMemo(() => {
    if (!corpus || !limitedResults) return null;
    const text = debouncedQuery.trim();
    if (!text) return null;

    const candidates = getSpellCandidates(corpus);
    const candidateSet = new Set(candidates.map(candidate => candidate.toLowerCase()));

    const words = text.split(/\s+/);
    let changed = false;
    const correctedWords = words.map(word => {
      if (!/[a-zA-Z]/.test(word) || word.length < 3) return word;
      try {
        const result = correctSpelling(word, text);
        if (!result || result.corrected === result.original) return word;
        if (result.score >= 0.95 || candidateSet.has(result.corrected.toLowerCase())) {
          changed = true;
          return result.corrected;
        }
      } catch (error) {
      logger.warn('[SearchPage.tsx] Ignored error:', error);
    }
      return word;
    });

    const alternatives: string[] = [];
    if (changed) {
      const corrected = correctedWords.join(' ');
      try {
        for (const match of fuzzyMatch(corrected, candidates, 2)) {
          if (match.match.toLowerCase() !== corrected.toLowerCase()) alternatives.push(match.match);
          if (alternatives.length >= 3) break;
        }
      } catch (error) {
      logger.warn('[SearchPage.tsx] Ignored error:', error);
    }
      return { corrected, alternatives };
    }

    if (!/[a-zA-Z]/.test(text)) return null;

    try {
      const matches = fuzzyMatch(text, candidates, 2);
      const top = matches.find(match => match.match.toLowerCase() !== text.toLowerCase());
      if (top) {
        return {
          corrected: top.match,
          alternatives: matches
            .filter(match => match.match !== top.match && match.match.toLowerCase() !== text.toLowerCase())
            .slice(0, 3)
            .map(match => match.match),
        };
      }
    } catch (error) {
      logger.warn('[SearchPage.tsx] Ignored error:', error);
    }

    return null;
  }, [corpus, limitedResults, debouncedQuery]);

  // AI 建议：补全 + 相关词 + 主题聚类
  const aiSuggestionChips = useMemo(() => {
    const trimmed = debouncedQuery.trim();
    if (!trimmed) return [] as Array<{ id: string; label: string; value: string }>;
    try {
      const seen = new Set<string>();
      const chips: Array<{ id: string; label: string; value: string }> = [];
      for (const item of getAutocompleteSuggestions(trimmed)) {
        const value = item.text;
        const key = value.toLowerCase();
        if (!value || seen.has(key)) continue;
        seen.add(key);
        chips.push({ id: `ai-${item.id}`, label: item.textZh || item.text, value });
        if (chips.length >= 5) break;
      }
      for (const cluster of getTopicClusters(trimmed)) {
        const value = cluster.nameZh || cluster.name;
        const key = value.toLowerCase();
        if (!value || seen.has(key)) continue;
        seen.add(key);
        chips.push({ id: `ai-cluster-${cluster.id}`, label: value, value });
        if (chips.length >= 6) break;
      }
      return chips;
    } catch {
      return [] as Array<{ id: string; label: string; value: string }>;
    }
  }, [debouncedQuery]);

  // 上下文搜索：无输入 / 其他建议缺失时的学习上下文兜底建议
  const contextFallbackChips = useMemo(() => {
    try {
      const context = getUserContext();
      const candidates = [...suggestFocusAreas(), ...context.focusAreas];
      const seen = new Set<string>();
      const chips: Array<{ id: string; label: string; value: string }> = [];
      for (const term of candidates) {
        if (!term || seen.has(term)) continue;
        seen.add(term);
        chips.push({ id: `ctx-${term}`, label: SKILL_LABELS_ZH[term] || term, value: term });
        if (chips.length >= 6) break;
      }
      return chips;
    } catch {
      return [] as Array<{ id: string; label: string; value: string }>;
    }
  }, []);

  // 同义词扩展（synonyms.ts），仅在高级面板展示
  const synonymChips = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [] as string[];
    try {
      const original = new Set(trimmed.toLowerCase().split(/\s+/).filter(word => word.length > 1));
      const seen = new Set<string>();
      const chips: string[] = [];
      for (const term of expandQuery(trimmed)) {
        const value = term.trim();
        const key = value.toLowerCase();
        if (value.length <= 1 || original.has(key) || seen.has(key)) continue;
        seen.add(key);
        chips.push(value);
        if (chips.length >= 10) break;
      }
      return chips;
    } catch {
      return [] as string[];
    }
  }, [query]);

  // 结果片段高亮词
  const queryHighlightTerms = useMemo(
    () => query.trim().toLowerCase().split(/\s+/).filter(term => term.length > 1),
    [query]
  );

  // 同一查询在渲染中被多处使用的派生数据：只计算一次。
  const suggestedLanguages = useMemo(() => getSuggestedLanguages(query), [query]);
  const supportedModalities = useMemo(() => getSupportedModalities(), []);

  const commitSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    try {
      if (lastTrackedRef.current !== trimmed) {
        addToHistory({ query: trimmed, resultCount: effectiveResultCount });
        trackSearch(trimmed, effectiveResultCount);
        recordSearchForRelated(trimmed);
        lastTrackedRef.current = trimmed;
      }
      setHistory(loadRecentSearches());
      setTopInterests(getTopInterests(6));
    } catch (error) {
      logger.warn('[SearchPage] Could not record search history:', error);
      if (!storageWarnedRef.current) {
        storageWarnedRef.current = true;
        toast({ description: '搜索历史暂不可用，本次搜索仍可正常进行', variant: 'warning' });
      }
    }
  };

  const applyQuery = (term: string) => {
    if (!term.trim()) return;
    setQuery(term);
    setSelectedResult(null);
    commitSearch(term);
    inputRef.current?.focus();
  };

  // 支持 /search?q=xxx 深链（SavedSearchesPage / 外部入口）
  const appliedUrlQueryRef = useRef(false);
  useEffect(() => {
    if (appliedUrlQueryRef.current) return;
    const fromUrl = searchParams.get('q');
    if (fromUrl && fromUrl.trim()) {
      appliedUrlQueryRef.current = true;
      applyQuery(fromUrl);
      dispatchUi({ type: 'toggleKit' });
    }
    // Deep-link is applied once (guarded by appliedUrlQueryRef); applyQuery is
    // intentionally not a dependency or the guard would re-run on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const clearSearch = useCallback(() => {
    setQuery('');
    setSelectedResult(null);
    inputRef.current?.focus();
  }, []);

  /** 一次重置关键词与所有筛选开关，回到干净的搜索起点。 */
  const clearAllFilters = useCallback(() => {
    setQuery('');
    setSelectedResult(null);
    setShowAdvanced(false);
    setSemanticMode(false);
    setEngineMode(false);
    setMediaSummary('');
    setOrchestrated(null);
    setOrchestratorError('');
    dispatchUi({ type: 'clearAll' });
    inputRef.current?.focus();
  }, [setEngineMode]);

  // 统一维护“当前筛选”标签，既用于展示，也用于空状态引导。
  const activeFilters = useMemo<ActiveFilterChip[]>(() => {
    const chips: ActiveFilterChip[] = [];
    if (query.trim()) {
      chips.push({ key: 'query', label: `关键词：${query.trim()}`, onRemove: clearSearch });
    }
    if (phraseMode) {
      chips.push({
        key: 'phrase',
        label: `语法：${PHRASE_MODE_LABELS[phraseMode]}`,
        onRemove: () => dispatchUi({ type: 'clearPhraseMode' }),
      });
    }
    if (clusterMode) {
      chips.push({
        key: 'cluster',
        label: '结果聚类',
        onRemove: () => dispatchUi({ type: 'toggleClusterMode' }),
      });
    }
    if (semanticMode) {
      chips.push({ key: 'semantic', label: '语义搜索', onRemove: () => setSemanticMode(false) });
    }
    if (engineMode) {
      chips.push({ key: 'engine', label: '全文引擎', onRemove: () => setEngineMode(false) });
    }
    if (showAdvanced) {
      chips.push({ key: 'advanced', label: '高级搜索', onRemove: () => setShowAdvanced(false) });
    }
    return chips;
  }, [query, phraseMode, clusterMode, semanticMode, engineMode, showAdvanced, clearSearch, setEngineMode]);

  const noResultSuggestions = useMemo(() => {
    const terms: string[] = [];
    if (spellingSuggestion?.corrected) terms.push(spellingSuggestion.corrected);
    for (const chip of aiSuggestionChips) {
      if (terms.length >= 4) break;
      if (!terms.includes(chip.value)) terms.push(chip.value);
    }
    return terms;
  }, [spellingSuggestion, aiSuggestionChips]);

  // 键盘：输入框自动聚焦；“/” 快速回到搜索框；Esc 清空关键词。
  useEffect(() => {
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, []);

  const handleRemoveHistory = (id: string) => {
    try {
      removeFromHistory(id);
      setHistory(loadRecentSearches());
    } catch (error) {
      logger.warn('[SearchPage] Could not remove history item:', error);
      toast({ description: '删除历史记录失败，请稍后重试', variant: 'warning' });
    }
  };

  const handleClearHistory = () => {
    try {
      clearHistory();
    } finally {
      setHistory([]);
    }
  };

  const panelClass = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100';
  const chipClass = darkMode
    ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
    : 'bg-gray-100 text-gray-700 hover:bg-gray-200';
  const badgeClass = darkMode ? 'bg-indigo-900 text-indigo-300' : 'bg-indigo-100 text-indigo-700';
  const textClass = darkMode ? 'text-gray-100' : 'text-gray-800';
  const subTextClass = darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500';
  const sectionTitleClass = darkMode ? 'text-gray-200' : 'text-gray-700';
  const innerCardClass = darkMode ? 'bg-gray-900' : 'bg-gray-50';

  const selectResult = useCallback((result: SearchResult) => {
    setSelectedResult(result);
    commitSearch(query);
    // commitSearch closes over the same query value; re-created per render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const renderResultCard = (result: SearchResult, _index: number) => (
    <ResultCard
      key={`${result.type}-${result.id}`}
      result={result}
      darkMode={darkMode}
      highlightTerms={queryHighlightTerms}
      onSelect={selectResult}
    />
  );

  const renderSelectedCard = () => {
    if (!selectedResult) return null;

    const bgClass = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100';
    const cardTextClass = darkMode ? 'text-gray-100' : 'text-gray-800';
    const cardSubTextClass = darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500';
    const contentBg = darkMode ? 'bg-gray-900 text-gray-600 dark:text-gray-300' : 'bg-gray-50 text-gray-600';
    const contextMatch = computeContextualRelevance(
      'intermediate',
      RESULT_SKILL_MAP[selectedResult.type] || 'reading',
      0.5
    );

    return (
      <div className={`${bgClass} rounded-xl border shadow-lg overflow-hidden`}>
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className={`px-2 py-1 rounded text-sm font-medium ${darkMode ? 'bg-indigo-900 text-indigo-300' : 'bg-indigo-100 text-indigo-700'}`}>
              {TYPE_LABELS[selectedResult.type]}
            </span>
            <Button variant="ghost" size="sm"
              onClick={() => setSelectedResult(null)}
              className={`p-1.5 rounded-full ${darkMode ? 'hover:bg-gray-700 text-gray-600 dark:text-gray-300' : 'hover:bg-gray-100 text-gray-500'}`}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <h3 className={`text-lg font-bold ${cardTextClass}`}>{selectedResult.titleZh || selectedResult.title}</h3>
          <p className={`text-sm ${cardSubTextClass}`}>{selectedResult.title}</p>
          <p className={`text-xs mt-1 ${cardSubTextClass}`}>
            <Target className="w-3 h-3 inline -mt-0.5 mr-1" />上下文匹配度 {(contextMatch.contextScore * 100).toFixed(0)}% · {translateContextReason(contextMatch.reason)}
          </p>
        </div>
        <div className={`p-4 max-h-64 overflow-y-auto ${contentBg}`}>
          <p className="whitespace-pre-line text-sm leading-relaxed">
            {selectedResult.content.length > 500
              ? selectedResult.content.substring(0, 500) + '...'
              : selectedResult.content}
          </p>
        </div>
        {knowledgeTopics.length > 0 && (
          <div className={`p-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
            <h4 className={`text-xs font-semibold mb-2 ${sectionTitleClass}`}><Link2 className="w-3.5 h-3.5 inline -mt-0.5 mr-1" />相关知识主题</h4>
            <div className="flex flex-wrap gap-2">
              {knowledgeTopics.map(topic => (
                <Button variant="ghost" size="sm"
                  key={topic.id}
                  title={topic.descriptionZh}
                  onClick={() => applyQuery(topic.nameZh || topic.name)}
                  className={`px-2.5 py-1 rounded-full text-xs transition-colors ${chipClass}`}
                >
                  {topic.nameZh || topic.name}
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderAdvancedPanel = () => {
    if (!showAdvanced || !query.trim()) return null;

    return (
      <div className="space-y-4 mb-6">
        {/* 意图识别 */}
        {intent && (
          <div className={`rounded-xl border p-4 ${panelClass}`}>
            <h3 className={`text-sm font-semibold mb-2 flex items-center ${sectionTitleClass}`}><Target className="w-4 h-4 mr-1.5" />意图识别</h3>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${badgeClass}`}>
                {INTENT_TYPE_LABELS[intent.type]}
              </span>
              <span className={`text-xs ${subTextClass}`}>
                置信度 {(intent.confidence * 100).toFixed(0)}%
              </span>
            </div>
            {intent.entities.length > 0 && (
              <div className="mb-2">
                <span className={`text-xs ${subTextClass}`}>识别实体：</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {intent.entities.slice(0, 8).map((entity, index) => (
                    <span
                      key={`${entity.type}-${entity.value}-${index}`}
                      className={`px-2 py-0.5 rounded-full text-xs ${innerCardClass} ${textClass}`}
                    >
                      {ENTITY_TYPE_LABELS[entity.type] || entity.type}：{entity.value}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {intent.expandedTerms.length > 0 && (
              <div className="mb-2">
                <span className={`text-xs ${subTextClass}`}>查询扩展：</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {intent.expandedTerms.map(term => (
                    <Button variant="ghost" size="sm"
                      key={term}
                      onClick={() => applyQuery(term)}
                      className={`px-2 py-0.5 rounded-full text-xs transition-colors ${chipClass}`}
                    >
                      {term}
                    </Button>
                  ))}
                </div>
              </div>
            )}
            {intent.suggestions.length > 0 && (
              <div>
                <span className={`text-xs ${subTextClass}`}>建议检索：</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {intent.suggestions.map(term => (
                    <Button variant="ghost" size="sm"
                      key={term}
                      onClick={() => applyQuery(term)}
                      className={`px-2 py-0.5 rounded-full text-xs transition-colors ${chipClass}`}
                    >
                      {term}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 同义词扩展 */}
        <div className={`rounded-xl border p-4 ${panelClass}`}>
          <h3 className={`text-sm font-semibold mb-2 flex items-center ${sectionTitleClass}`}><Languages className="w-4 h-4 mr-1.5" />同义词扩展</h3>
          {synonymChips.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {synonymChips.map(term => (
                <Button variant="ghost" size="sm"
                  key={term}
                  onClick={() => applyQuery(term)}
                  className={`px-2 py-0.5 rounded-full text-xs transition-colors ${chipClass}`}
                >
                  {term}
                </Button>
              ))}
            </div>
          ) : (
            <p className={`text-xs ${subTextClass}`}>当前查询暂无可扩展的同义词</p>
          )}
        </div>

        {/* 跨语言检索 */}
        <div className={`rounded-xl border p-4 ${panelClass}`}>
          <h3 className={`text-sm font-semibold mb-2 flex items-center ${sectionTitleClass}`}><Globe className="w-4 h-4 mr-1.5" />跨语言检索</h3>
          <p className={`text-xs ${subTextClass}`}>
            当前查询语言：{getLanguageLabel(detectLanguage(query))}
            {suggestedLanguages.length > 0 && (
              <>，可尝试：{suggestedLanguages.map(lang => LANGUAGE_LABELS[lang] || lang).join(' / ')}</>
            )}
          </p>
        </div>

        {/* 多模态搜索 */}
        <div className={`rounded-xl border p-4 ${panelClass}`}>
          <h3 className={`text-sm font-semibold mb-2 flex items-center ${sectionTitleClass}`}><SlidersHorizontal className="w-4 h-4 mr-1.5" />多模态搜索</h3>
          <div className="flex flex-wrap gap-1.5">
            {supportedModalities.map(mode => {
              const active = mode === 'text';
              return (
                <span
                  key={mode}
                  className={`px-2.5 py-1 rounded-full text-xs border ${
                    active
                      ? darkMode
                        ? 'bg-teal-900 border-teal-700 text-teal-300'
                        : 'bg-teal-100 border-teal-200 text-teal-700'
                      : darkMode
                        ? 'border-gray-700 text-gray-500'
                        : 'border-gray-200 text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {MODALITY_LABELS[mode]}
                  {active ? ' · 已启用' : ' · 待接入'}
                </span>
              );
            })}
          </div>
          <div className={`mt-2 flex flex-wrap items-center gap-2 ${subTextClass}`}>
            <label className="cursor-pointer px-2.5 py-1 rounded-full text-xs border border-current/20 hover:border-indigo-400">
              上传图片 / 音频
              <input
                type="file"
                accept="image/*,audio/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const isImage = file.type.startsWith('image/');
                  const dataUrl = await new Promise<string>((resolve) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(String(reader.result || ''));
                    reader.readAsDataURL(file);
                  });
                  try {
                    const result = await multimodalSearch({
                      text: query || file.name,
                      modality: isImage ? 'image' : 'audio',
                      ...(isImage ? { imageData: dataUrl } : { audioData: dataUrl }),
                    });
                    setMediaSummary(
                      `${isImage ? '图片' : '音频'}「${file.name}」分析完成：${result.totalMatches} 个匹配 · 置信度 ${(result.confidence * 100).toFixed(0)}%`
                    );
                  } catch {
                    setMediaSummary(`${file.name} 分析失败，请重试`);
                  }
                }}
              />
            </label>
            {mediaSummary && <span className="text-xs text-indigo-600 dark:text-indigo-300">{mediaSummary}</span>}
          </div>
          <p className={`text-xs mt-2 ${subTextClass}`}>
            文本检索已生效；上传素材后可通过 multimodalSearch 提取视觉 / 音频特征参与检索。
          </p>
        </div>

        {/* 语义分析 */}
        {semanticMode && semantic && (
          <div className={`rounded-xl border p-4 ${panelClass}`}>
            <h3 className={`text-sm font-semibold mb-2 flex items-center ${sectionTitleClass}`}><Brain className="w-4 h-4 mr-1.5" />语义分析</h3>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${badgeClass}`}>
                {getIntentLabel(semantic.frame.intent).zh}
              </span>
              <span className={`text-xs ${subTextClass}`}>
                主题焦点：{semantic.frame.topicalFocus} · 信息需求：{semantic.frame.informationalNeed}
              </span>
            </div>
            {semantic.topics.length > 0 && (
              <div className="mb-2">
                <span className={`text-xs ${subTextClass}`}>语义主题：</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {semantic.topics.map(topic => (
                    <span
                      key={topic.topic}
                      className={`px-2 py-0.5 rounded-full text-xs ${innerCardClass} ${textClass}`}
                    >
                      {topic.topic} {(topic.weight * 100).toFixed(0)}%
                    </span>
                  ))}
                </div>
              </div>
            )}
            {semantic.expansions.expansions.length > 0 && (
              <div className="mb-2">
                <span className={`text-xs ${subTextClass}`}>语义扩展：</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {semantic.expansions.expansions.map(expansion => (
                    <Button variant="ghost" size="sm"
                      key={expansion.term}
                      onClick={() => applyQuery(expansion.term)}
                      className={`px-2 py-0.5 rounded-full text-xs transition-colors ${chipClass}`}
                    >
                      {expansion.term}
                    </Button>
                  ))}
                </div>
              </div>
            )}
            {semantic.similarQueries.length > 0 && (
              <div className="mb-2">
                <span className={`text-xs ${subTextClass}`}>相似查询：</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {semantic.similarQueries.map(similar => (
                    <Button variant="ghost" size="sm"
                      key={similar.query}
                      onClick={() => applyQuery(similar.query)}
                      className={`px-2 py-0.5 rounded-full text-xs transition-colors ${chipClass}`}
                    >
                      {similar.query}
                    </Button>
                  ))}
                </div>
              </div>
            )}
            {semantic.crossLingualMatches.length > 0 && (
              <div>
                <span className={`text-xs ${subTextClass}`}>跨语言匹配：</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {semantic.crossLingualMatches.map(match => (
                    <Button variant="ghost" size="sm"
                      key={`${match.lang}-${match.text}`}
                      onClick={() => applyQuery(match.text)}
                      className={`px-2 py-0.5 rounded-full text-xs transition-colors ${chipClass}`}
                    >
                      {LANGUAGE_LABELS[match.lang] || match.lang}：{match.text}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 学习路径推荐 */}
        {pathResult && pathResult.recommendations.length > 0 && (
          <div className={`rounded-xl border p-4 ${panelClass}`}>
            <h3 className={`text-sm font-semibold mb-1 flex items-center ${sectionTitleClass}`}><Compass className="w-4 h-4 mr-1.5" />学习路径推荐</h3>
            <p className={`text-xs mb-3 ${subTextClass}`}>
              共 {pathResult.recommendations.length} 项 · 预计 {pathResult.estimatedDuration} 分钟
              {pathResult.matchedSkills.length > 0 && <> · 涉及技能：{pathResult.matchedSkills.join('、')}</>}
            </p>
            <div className="space-y-2">
              {pathResult.recommendations.map(node => (
                <div key={node.id} className={`rounded-lg p-3 ${innerCardClass}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-sm font-medium ${textClass}`}>{node.titleZh || node.title}</span>
                    <span className={`shrink-0 px-2 py-0.5 rounded text-xs ${darkMode ? 'bg-gray-700 text-gray-600 dark:text-gray-300' : 'bg-gray-200 text-gray-600'}`}>
                      {PATH_TYPE_LABELS[node.type] || node.type}
                    </span>
                  </div>
                  <p className={`text-xs mt-1 ${subTextClass}`}>
                    难度 {difficultyLabel(node.difficulty)} · {node.duration} 分钟
                  </p>
                  {node.matchReasons.length > 0 && (
                    <p className={`text-xs mt-1 flex items-center ${subTextClass}`}><Lightbulb className="w-3 h-3 mr-1 shrink-0" />{node.matchReasons[0]}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI 编排（searchOrchestrator.ts） */}
        <div className={`rounded-xl border p-4 ${panelClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h3 className={`text-sm font-semibold flex items-center ${sectionTitleClass}`}><Bot className="w-4 h-4 mr-1.5" />AI 编排</h3>
            <Button variant="soft" size="sm"
              onClick={() => {
                void handleOrchestrate();
              }}
              disabled={orchestrating}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                orchestrating
                  ? darkMode
                    ? 'bg-gray-700 text-gray-600 dark:text-gray-300 cursor-wait'
                    : 'bg-gray-200 text-gray-500 cursor-wait'
                  : darkMode
                    ? 'bg-emerald-900 text-emerald-300 hover:bg-emerald-800'
                    : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
              }`}
            >
              {orchestrating ? '编排中…' : '运行 AI 编排'}
            </Button>
          </div>
          <p className={`text-xs ${subTextClass}`}>
            综合文本相关、语义相似、知识图谱与学习上下文，对当前查询进行多路编排排序。
          </p>
          {orchestratorError && (
            <p className={`text-xs mt-2 ${darkMode ? 'text-red-300' : 'text-red-600'}`}>{orchestratorError}</p>
          )}
          {orchestrated && (
            <div className="mt-3 space-y-2">
              <p className={`text-xs ${subTextClass}`}>
                共 {orchestrated.totalResults} 条 · 耗时 {orchestrated.queryTime} ms
                {orchestratedResults.hiddenCount > 0 && (
                  <> · 已过滤 {orchestratedResults.hiddenCount} 条与当前结果重复</>
                )}
              </p>
              {orchestratedResults.visible.length === 0 ? (
                <p className={`text-xs ${subTextClass}`}>编排结果与当前列表重复，无新增推荐。</p>
              ) : (
                orchestratedResults.visible.map(result => (
                  <div key={`orchestrated-${result.id}`} className={`rounded-lg p-3 ${innerCardClass}`}>
                    <div className="flex items-center justify-between gap-2">
                      <Button variant="ghost" size="sm"
                        onClick={() => {
                          setSelectedResult(toSearchResultFromOrchestrated(result));
                          commitSearch(query);
                        }}
                        className={`text-sm font-medium text-left ${textClass}`}
                      >
                        {result.titleZh || result.title}
                      </Button>
                      <span className={`shrink-0 px-2 py-0.5 rounded text-xs ${badgeClass}`}>
                        评分 {(result.score * 100).toFixed(0)}%
                      </span>
                    </div>
                    <p className={`text-xs mt-1 flex items-center ${subTextClass}`}>
                      <Lightbulb className="w-3 h-3 mr-1 shrink-0" />{translateOrchestratorExplanation(result.explanation)}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* 个性化兴趣 */}
        {topInterests.length > 0 && (
          <div className={`rounded-xl border p-4 ${panelClass}`}>
            <h3 className={`text-sm font-semibold mb-2 flex items-center ${sectionTitleClass}`}><Star className="w-4 h-4 mr-1.5" />您的兴趣</h3>
            <div className="flex flex-wrap gap-1.5">
              {topInterests.map(interest => (
                <Button variant="ghost" size="sm"
                  key={interest.term}
                  onClick={() => applyQuery(interest.term)}
                  className={`px-2 py-0.5 rounded-full text-xs transition-colors ${chipClass}`}
                >
                  {interest.term}
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header showBack={false} title="搜索" />

      <div className="pt-20 pb-24 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-4xl xl:max-w-5xl 2xl:max-w-[1600px] mx-auto">
        {/* 搜索输入框*/}
        <div className={`mb-3 flex items-center rounded-xl shadow-sm ${
          darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-200'
        } border`}>
          <Search className={`w-5 h-5 ml-4 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600 dark:text-gray-300'}`} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            aria-label="搜索关键词"
            aria-keyshortcuts="/"
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitSearch(query);
              if (e.key === 'Escape') {
                e.preventDefault();
                clearSearch();
              }
            }}
            placeholder="输入关键词开始搜索.."
            className={`flex-1 px-3 py-3.5 bg-transparent outline-none text-base ${
              darkMode ? 'text-white placeholder-gray-500' : 'text-gray-800 placeholder-gray-400'
            }`}
          />
          {query && (
            <Button variant="ghost" size="sm"
              onClick={clearSearch}
              aria-label="清除搜索"
              className={`p-2 mr-2 rounded-full ${darkMode ? 'hover:bg-gray-700 text-gray-600 dark:text-gray-300' : 'hover:bg-gray-100 text-gray-500'}`}
            >
              <X className="w-5 h-5" />
            </Button>
          )}
        </div>

        {/* 搜索语料加载状态 */}
        {corpusError ? (
          <div className="mb-4">
            <CorpusErrorState error={corpusError} onRetry={retryCorpus} label="搜索索引" />
          </div>
        ) : corpusLoading ? (
          <div className="mb-4">
            <CorpusSkeleton label="搜索索引" rows={3} />
          </div>
        ) : null}

        {/* 高级搜索开关 */}
        <div className="flex flex-wrap items-center gap-2 mb-4 sm:mb-6">
          <Button variant="outline" size="sm"
            onClick={() => setShowAdvanced(v => !v)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              showAdvanced
                ? darkMode
                  ? 'bg-indigo-900 border-indigo-700 text-indigo-300'
                  : 'bg-indigo-100 border-indigo-200 text-indigo-700'
                : darkMode
                  ? 'bg-gray-800 border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-700'
                  : 'bg-surface border-gray-200 text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Settings className="w-3.5 h-3.5 inline -mt-0.5 mr-1" />
            高级搜索
          </Button>
          <Button variant="outline" size="sm"
            onClick={() => setSemanticMode(v => !v)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              semanticMode
                ? darkMode
                  ? 'bg-violet-900 border-violet-700 text-violet-300'
                  : 'bg-violet-100 border-violet-200 text-violet-700'
                : darkMode
                  ? 'bg-gray-800 border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-700'
                  : 'bg-surface border-gray-200 text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Brain className="w-3.5 h-3.5 inline -mt-0.5 mr-1" />
            语义搜索
          </Button>
          <div className="inline-flex items-center gap-2">
            <span className={`text-xs ${subTextClass}`}>搜索引擎</span>
            <div className={`inline-flex items-center rounded-full border overflow-hidden text-xs font-medium ${
              darkMode ? 'border-gray-700' : 'border-gray-200'
            }`}>
              <Button variant="soft" size="sm"
                onClick={() => setEngineMode(false)}
                aria-pressed={!engineMode}
                className={`px-3 py-1.5 transition-colors ${
                  !engineMode
                    ? darkMode
                      ? 'bg-indigo-900 text-indigo-300'
                      : 'bg-indigo-100 text-indigo-700'
                    : darkMode
                      ? 'bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-700'
                      : 'bg-surface text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Zap className="w-3.5 h-3.5 inline -mt-0.5 mr-1" />
                快速搜索
              </Button>
              <Button variant="outline" size="sm"
                onClick={() => setEngineMode(true)}
                aria-pressed={engineMode}
                className={`px-3 py-1.5 transition-colors border-l ${
                  engineMode
                    ? darkMode
                      ? 'bg-teal-900 text-teal-300 border-teal-700'
                      : 'bg-teal-100 text-teal-700 border-teal-200'
                    : darkMode
                      ? 'bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-700 border-gray-700'
                      : 'bg-surface text-gray-600 hover:bg-gray-100 border-gray-200'
                }`}
              >
                <Search className="w-3.5 h-3.5 inline -mt-0.5 mr-1" />
                全文引擎
              </Button>
            </div>
          </div>
          {query.trim() && (
            <span className={`px-2 py-1 rounded-full text-xs ${badgeClass}`}>
              <Globe className="w-3.5 h-3.5 inline -mt-0.5 mr-1" />{getLanguageLabel(detectLanguage(query))}
            </span>
          )}
        </div>

        {/* 筛选反馈：结果数 + 当前筛选标签 + 一键清除 */}
        {query.trim() && (
          <ActiveFilterBar
            filters={activeFilters}
            resultCount={effectiveResultCount}
            onClearAll={clearAllFilters}
            busy={engineLoading || corpusLoading || debouncedQuery !== query.trim()}
          />
        )}

        {/* 搜索组件套件入口 */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <Button variant="outline" size="sm"
            onClick={() => dispatchUi({ type: 'toggleKit' })}
            aria-pressed={kitOpen}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              kitOpen
                ? darkMode
                  ? 'bg-indigo-900 border-indigo-700 text-indigo-300'
                  : 'bg-indigo-100 border-indigo-200 text-indigo-700'
                : darkMode
                  ? 'bg-gray-800 border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-700'
                  : 'bg-surface border-gray-200 text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Zap className="w-3.5 h-3.5 inline -mt-0.5 mr-1" />
            搜索工具箱 {kitOpen ? '· 已展开' : ''}
          </Button>
          <Button variant="outline" size="sm"
            onClick={() => dispatchUi({ type: 'openModal' })}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              darkMode ? 'bg-gray-800 border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-700' : 'bg-surface border-gray-200 text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Search className="w-3.5 h-3.5 inline -mt-0.5 mr-1" />快速搜索弹窗
          </Button>
          <SearchVoiceButton onResult={applyQuery} />
          <Link to="/saved-searches" className={`px-3 py-1.5 rounded-full text-xs ${chipClass}`}>
            已保存搜索 ({getSavedSearchCount()})
          </Link>
        </div>

        {kitOpen && (
          <Suspense fallback={<div className="py-8 text-center text-sm text-gray-500">正在加载高级搜索…</div>}>
            <SearchKitWorkspace query={query} onQueryChange={applyQuery} />
          </Suspense>
        )}

        {/* 全文引擎状态与统计 */}
        {engineMode && (
          <FullTextEngineStatus
            darkMode={darkMode}
            building={engineWorkStatus === 'building'}
            searching={engineWorkStatus === 'searching'}
            backend={engineBackend}
            progress={engineProgress}
            startedAt={engineBuildStartedAt}
            readyInfo={engineReadyInfo}
            notice={engineNotice}
            hasQuery={query.trim().length > 0}
            hitCount={engineResults.length}
            visibleCount={visibleEngineResults.length}
            filteredByPhrase={Boolean(phraseMode) && engineResults.length !== visibleEngineResults.length}
            searchDurationMs={engineSearchMs}
            stats={engineStats}
            onCancel={cancelEngineBuild}
          />
        )}

        {/* 拼写纠正：结果稀少时给出“您是不是要找” */}
        {query.trim() && limitedResults && spellingSuggestion && (
          <div className={`mb-4 rounded-xl border p-3 flex flex-wrap items-center gap-2 ${panelClass}`}>
            <span className={`text-sm ${textClass}`}>您是不是要找：</span>
            <Button variant="ghost" size="sm"
              onClick={() => applyQuery(spellingSuggestion.corrected)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                darkMode ? 'bg-amber-900 text-amber-200 hover:bg-amber-800' : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
              }`}
            >
              {spellingSuggestion.corrected}
            </Button>
            {spellingSuggestion.alternatives.map(alt => (
              <Button variant="ghost" size="sm"
                key={alt}
                onClick={() => applyQuery(alt)}
                className={`px-2.5 py-1 rounded-full text-xs transition-colors ${chipClass}`}
              >
                {alt}
              </Button>
            ))}
          </div>
        )}

        {/* AI 建议：搜索框下方 chips */}
        {aiSuggestionChips.length > 0 && (
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className={`text-xs font-semibold flex items-center ${subTextClass}`}><Bot className="w-3.5 h-3.5 mr-1" />AI 建议</span>
            {aiSuggestionChips.map(chip => (
              <Button variant="ghost" size="sm"
                key={chip.id}
                onClick={() => applyQuery(chip.value)}
                className={`px-2.5 py-1 rounded-full text-xs transition-colors ${chipClass}`}
              >
                {chip.label}
              </Button>
            ))}
          </div>
        )}

        {/* 上下文搜索：无输入或其他建议缺失时的兜底建议 */}
        {contextFallbackChips.length > 0 && (!query.trim() || aiSuggestionChips.length === 0) && (
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className={`text-xs font-semibold flex items-center ${subTextClass}`}><Compass className="w-3.5 h-3.5 mr-1" />学习上下文推荐</span>
            {contextFallbackChips.map(chip => (
              <Button variant="ghost" size="sm"
                key={chip.id}
                onClick={() => applyQuery(chip.value)}
                className={`px-2.5 py-1 rounded-full text-xs transition-colors ${chipClass}`}
              >
                {chip.label}
              </Button>
            ))}
          </div>
        )}

        {renderAdvancedPanel()}

        {/* 高级语法：精确短语 / 邻近 / 布尔 / 通配符 + 结果聚类 */}
        {query.trim() && (
          <div className={`mb-4 rounded-xl border p-3 ${panelClass}`}>
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-xs font-semibold flex items-center ${sectionTitleClass}`}><Puzzle className="w-3.5 h-3.5 mr-1" />高级语法</span>
              {(Object.keys(PHRASE_MODE_LABELS) as PhraseMode[]).map(mode => {
                const active = phraseMode === mode;
                return (
                  <Button variant="outline" size="sm"
                    key={mode}
                    onClick={() => dispatchUi({ type: 'togglePhraseMode', mode })}
                    aria-pressed={active}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                      active
                        ? darkMode
                          ? 'bg-amber-900 border-amber-700 text-amber-300'
                          : 'bg-amber-100 border-amber-200 text-amber-700'
                        : darkMode
                          ? 'bg-gray-800 border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-700'
                          : 'bg-surface border-gray-200 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {PHRASE_MODE_LABELS[mode]}
                  </Button>
                );
              })}
              {phraseMode && (
                <Button variant="ghost" size="sm"
                  onClick={() => dispatchUi({ type: 'clearPhraseMode' })}
                  className={`text-xs underline-offset-2 hover:underline ${subTextClass}`}
                >
                  清除
                </Button>
              )}
              <span className={`w-px h-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
              <Button variant="outline" size="sm"
                onClick={() => dispatchUi({ type: 'toggleClusterMode' })}
                aria-pressed={clusterMode}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                  clusterMode
                    ? darkMode
                      ? 'bg-cyan-900 border-cyan-700 text-cyan-300'
                      : 'bg-cyan-100 border-cyan-200 text-cyan-700'
                    : darkMode
                      ? 'bg-gray-800 border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-700'
                      : 'bg-surface border-gray-200 text-gray-600 hover:bg-gray-100'
                }`}
              >
                结果聚类{clusterMode ? ' · 开' : ''}
              </Button>
            </div>
            <p className={`text-xs mt-2 ${subTextClass}`}>
              {phraseMode
                ? `当前模式：${PHRASE_MODE_LABELS[phraseMode]} · ${PHRASE_MODE_HINTS[phraseMode]}`
                : clusterMode
                  ? '结果聚类已开启：命中结果将按类别或级别分组展示'
                  : '语法提示：布尔 AND/OR/NOT，通配符 *?，点击上方按钮启用对应匹配模式'}
            </p>
            {clusterMode && !clusterGroups && (usingEngineResults ? visibleEngineResults.length : allQuickResults.length) > 0 && (
              <p className={`text-xs mt-1 ${darkMode ? 'text-amber-300' : 'text-amber-600'}`}>
                结果聚类暂不可用，已回退为平铺结果。
              </p>
            )}
          </div>
        )}

        {/* 空状态：给出可直接点击的下一步建议 */}
        {!query.trim() && (
          <SearchEmptyState
            variant="no-query"
            suggestions={contextFallbackChips.slice(0, 4).map((chip) => chip.label)}
            onSuggestion={applyQuery}
          />
        )}

        {/* 空搜索词时的精选内容速览（来自构建期紧凑索引的真实条目） */}
        {!query.trim() && (
          <section className={`rounded-xl border p-4 mb-4 ${panelClass}`} aria-label="精选内容速览">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className={`text-sm font-semibold flex items-center ${sectionTitleClass}`}>
                <Zap className="w-4 h-4 mr-1.5" />精选内容速览
              </h2>
              {quickStats && (
                <span className={`text-xs ${subTextClass}`}>
                  快速索引已就绪 · 文章 {quickStats.articles} · 语法 {quickStats.grammar} · 课程单元 {quickStats.courses} · 试卷 {quickStats.exams} · 测验 {quickStats.quiz}
                </span>
              )}
            </div>
            {featuredResults.length > 0 ? (
              <>
                {selectedResult && <div className="mb-4">{renderSelectedCard()}</div>}
                <div className="grid gap-3 md:grid-cols-2">
                  {featuredResults.map(result => (
                    <button
                      key={`${result.type}-${result.id}`}
                      type="button"
                      onClick={() => setSelectedResult(result)}
                      className={`text-left rounded-lg border p-3 transition-colors ${
                        darkMode
                          ? 'border-gray-700 bg-gray-900 hover:bg-gray-700'
                          : 'border-gray-100 bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <span className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${badgeClass}`}>
                          {TYPE_LABELS[result.type]}
                        </span>
                        <span className={`text-sm font-semibold truncate ${textClass}`}>
                          {result.titleZh || result.title}
                        </span>
                      </span>
                      <span className={`block text-xs truncate ${subTextClass}`}>{result.title}</span>
                      <span className={`mt-1 block text-xs line-clamp-2 ${subTextClass}`}>
                        {result.content.slice(0, 80)}
                      </span>
                    </button>
                  ))}
                </div>
              </>
            ) : corpusLoading ? (
              <p className={`text-xs ${subTextClass}`}>正在准备快速索引…</p>
            ) : (
              <p className={`text-xs ${subTextClass}`}>快速索引暂不可用，可直接输入关键词重试。</p>
            )}
          </section>
        )}

        {/* 搜索历史 */}
        {!query.trim() && history.length > 0 && (
          <section className={`rounded-xl border p-4 mb-4 ${panelClass}`}>
            <div className="flex items-center justify-between mb-3">
              <h2 className={`text-sm font-semibold flex items-center ${sectionTitleClass}`}><History className="w-4 h-4 mr-1.5" />最近搜索</h2>
              <Button variant="ghost" size="sm"
                onClick={handleClearHistory}
                className={`text-xs px-2 py-1 rounded transition-colors ${
                  darkMode ? 'text-gray-600 dark:text-gray-300 hover:bg-gray-700' : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                清除历史
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {history.map(entry => (
                <span
                  key={entry.id}
                  className={`inline-flex items-center rounded-full text-sm ${chipClass}`}
                >
                  <Button variant="ghost" size="sm"
                    onClick={() => applyQuery(entry.query)}
                    className="pl-3 pr-1.5 py-1"
                  >
                    {entry.query}
                  </Button>
                  <Button variant="ghost" size="sm"
                    onClick={() => handleRemoveHistory(entry.id)}
                    aria-label={`删除 ${entry.query}`}
                    className={`pr-2 pl-0.5 py-1 ${darkMode ? 'text-gray-600 dark:text-gray-300 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    ×
                  </Button>
                </span>
              ))}
            </div>
          </section>
        )}

        {/* 有搜索词但无结果：提示改词或清除筛选（索引仍在加载时不提前报空） */}
        {query.trim() && corpus && !corpusLoading && totalResults === 0 && visibleSemanticExtraResults.length === 0 && !usingEngineResults && !engineLoading && (
          <SearchEmptyState
            variant="no-results"
            hasActiveFilters={activeFilters.length > 0}
            onClearFilters={clearAllFilters}
            suggestions={noResultSuggestions}
            onSuggestion={applyQuery}
          />
        )}

        {/* 搜索结果 */}
        {query.trim() && (totalResults > 0 || visibleSemanticExtraResults.length > 0 || usingEngineResults) && (
          <div className="space-y-6">
            {selectedResult && (
              <div className="mb-4">
                {renderSelectedCard()}
              </div>
            )}

            {/* 结果聚类（resultClustering.ts） */}
            {clusterMode && clusterGroups && (
              <section className={`rounded-xl border p-4 ${panelClass}`}>
                <h2 className={`text-sm font-semibold mb-1 flex items-center ${sectionTitleClass}`}>
                  <Puzzle className="w-4 h-4 mr-1.5" />结果聚类
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${darkMode ? 'bg-cyan-900 text-cyan-300' : 'bg-cyan-100 text-cyan-700'}`}>
                    {clusterGroups.reduce((sum, cluster) => sum + cluster.count, 0)}
                  </span>
                </h2>
                <p className={`text-xs mb-3 ${subTextClass}`}>
                  共 {clusterGroups.length} 个聚类 · 按类别或级别聚合展示
                </p>
                <div className="space-y-4">
                  {clusterGroups.map((cluster, clusterIndex) => (
                    <div
                      key={`${cluster.category}-${clusterIndex}`}
                      className={`rounded-lg p-3 ${innerCardClass}`}
                    >
                      <h3 className={`text-xs font-semibold mb-2 flex items-center ${textClass}`}>
                        {cluster.labelZh || cluster.label}
                        <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${darkMode ? 'bg-gray-700 text-gray-600 dark:text-gray-300' : 'bg-gray-200 text-gray-600'}`}>
                          {cluster.count}
                        </span>
                      </h3>
                      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                        {cluster.items.map((item, index) => {
                          const source = clusterSourceByKey.get(`${item.entry.type}-${item.entry.id}`);
                          const result: SearchResult = source ?? {
                            type: item.entry.type,
                            id: item.entry.id,
                            title: item.entry.title,
                            titleZh: item.entry.titleZh,
                            content: item.entry.content,
                            matchField: 'content',
                          };
                          return renderResultCard(result, index);
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(!clusterMode || !clusterGroups) && (
            <>
            {/* 全文引擎结果 */}
            {usingEngineResults && (
              <section>
                <h2 className={`text-sm font-semibold mb-3 flex items-center ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-700'}`}>
                  <Search className="w-4 h-4 mr-1.5" />全文引擎结果
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${darkMode ? 'bg-teal-900 text-teal-300' : 'bg-teal-100 text-teal-700'}`}>
                    {visibleEngineResults.length}
                  </span>
                  <span className={`ml-2 text-xs font-normal ${subTextClass}`}>融合排序</span>
                </h2>
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {visibleEngineResults.map((result, index) => renderResultCard(result, index))}
                </div>
              </section>
            )}

            {/* 文章 */}
            {!usingEngineResults && searchResults.articles.length > 0 && (
              <section>
                <h2 className={`text-sm font-semibold mb-3 flex items-center ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-700'}`}>
                  <FileText className="w-4 h-4 mr-1.5" />文章
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${darkMode ? 'bg-gray-700 text-gray-600 dark:text-gray-300' : 'bg-gray-200 text-gray-600'}`}>
                    {searchResults.articles.length}
                  </span>
                </h2>
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {searchResults.articles.map((result, index) => renderResultCard(result, index))}
                </div>
              </section>
            )}

            {/* 语法 */}
            {!usingEngineResults && searchResults.grammar.length > 0 && (
              <section>
                <h2 className={`text-sm font-semibold mb-3 flex items-center ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-700'}`}>
                  <BookOpen className="w-4 h-4 mr-1.5" />语法
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${darkMode ? 'bg-gray-700 text-gray-600 dark:text-gray-300' : 'bg-gray-200 text-gray-600'}`}>
                    {searchResults.grammar.length}
                  </span>
                </h2>
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {searchResults.grammar.map((result, index) => renderResultCard(result, index))}
                </div>
              </section>
            )}

            {/* 课程 */}
            {!usingEngineResults && searchResults.courses.length > 0 && (
              <section>
                <h2 className={`text-sm font-semibold mb-3 flex items-center ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-700'}`}>
                  <BookOpen className="w-4 h-4 mr-1.5" />课程
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${darkMode ? 'bg-gray-700 text-gray-600 dark:text-gray-300' : 'bg-gray-200 text-gray-600'}`}>
                    {searchResults.courses.length}
                  </span>
                </h2>
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {searchResults.courses.map((result, index) => renderResultCard(result, index))}
                </div>
              </section>
            )}

            {/* 试卷 */}
            {!usingEngineResults && searchResults.exams.length > 0 && (
              <section>
                <h2 className={`text-sm font-semibold mb-3 flex items-center ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-700'}`}>
                  <ClipboardList className="w-4 h-4 mr-1.5" />试卷
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${darkMode ? 'bg-gray-700 text-gray-600 dark:text-gray-300' : 'bg-gray-200 text-gray-600'}`}>
                    {searchResults.exams.length}
                  </span>
                </h2>
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {searchResults.exams.map((result, index) => renderResultCard(result, index))}
                </div>
              </section>
            )}

            {/* 测验 */}
            {!usingEngineResults && searchResults.quiz.length > 0 && (
              <section>
                <h2 className={`text-sm font-semibold mb-3 flex items-center ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-700'}`}>
                  <CheckCircle2 className="w-4 h-4 mr-1.5" />测验
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${darkMode ? 'bg-gray-700 text-gray-600 dark:text-gray-300' : 'bg-gray-200 text-gray-600'}`}>
                    {searchResults.quiz.length}
                  </span>
                </h2>
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {searchResults.quiz.map((result, index) => renderResultCard(result, index))}
                </div>
              </section>
            )}

            {/* 语义扩展匹配 */}
            {semanticMode && visibleSemanticExtraResults.length > 0 && (
              <section>
                <h2 className={`text-sm font-semibold mb-3 flex items-center ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-700'}`}>
                  <Brain className="w-4 h-4 mr-1.5" />语义扩展匹配
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${darkMode ? 'bg-violet-900 text-violet-300' : 'bg-violet-100 text-violet-700'}`}>
                    {visibleSemanticExtraResults.length}
                  </span>
                </h2>
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {visibleSemanticExtraResults.map((result, index) => renderResultCard(result, index))}
                </div>
              </section>
            )}
            </>
            )}

            {/* 相关搜索 */}
            {related.length > 0 && (
              <section className={`rounded-xl border p-4 ${panelClass}`}>
                <h2 className={`text-sm font-semibold mb-3 flex items-center ${sectionTitleClass}`}><Search className="w-4 h-4 mr-1.5" />相关搜索</h2>
                <div className="flex flex-wrap gap-2">
                  {related.map(item => (
                    <Button variant="ghost" size="sm"
                      key={`${item.type}-${item.query}`}
                      onClick={() => applyQuery(item.query)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-colors ${chipClass}`}
                    >
                      {item.query}
                    </Button>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
      {modalOpen && (
        <Suspense fallback={null}>
          <SearchModal open={modalOpen} onClose={() => dispatchUi({ type: 'closeModal' })} />
        </Suspense>
      )}
    </div>
  );
};

export default SearchPage;
