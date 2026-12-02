export { default as SearchModal } from './SearchModal';
export { default as SearchResultsPage } from './SearchResultsPage';
export { default as SearchFilters } from './SearchFilters';
export { default as SearchFiltersV2 } from './SearchFiltersV2';
export { default as SearchHistory } from './SearchHistory';
export { default as SearchHistoryViz } from './SearchHistoryViz';
export { default as VoiceSearch } from './VoiceSearch';
export { default as SearchVoiceButton } from './SearchVoiceButton';
export { default as SearchSuggestions } from './SearchSuggestions';
export { default as SearchAnalyticsDashboard } from './SearchAnalyticsDashboard';
export { default as SavedSearchesPanel } from './SavedSearchesPanel';
export { default as SearchFacetsPanel } from './SearchFacetsPanel';
export { default as TrendingSearchesWidget } from './TrendingSearchesWidget';
export { default as ZeroResultsRecovery } from './ZeroResultsRecovery';
export { default as SearchComparisonView } from './SearchComparisonView';
export { default as SearchDidYouMean } from './SearchDidYouMean';
export { default as SearchClusters } from './SearchClusters';
export { default as SearchInfiniteScroll } from './SearchInfiniteScroll';
export { default as SearchImageGrid } from './SearchImageGrid';
export { default as SearchAIBanner } from './SearchAIBanner';
export { default as SearchInsightsPage } from './SearchInsightsPage';

// advanced 组件（命名导出）
export { SearchResultCard } from './advanced/SearchResultCard';
export { SearchInsightsDashboard } from './advanced/SearchInsightsDashboard';
export { SearchHistoryPanel } from './advanced/SearchHistoryPanel';
export { SearchCategoryBrowser } from './advanced/SearchCategoryBrowser';
export { MultilingualSearch } from './advanced/MultilingualSearch';

// 工作区（整合整个搜索组件套件）
export { default as SearchKitWorkspace } from './SearchKitWorkspace';

export { saveSearch, getSavedSearchCount, loadSavedSearches, saveSavedSearches, MAX_SAVED } from './savedSearchStorage';
export type { SavedSearch } from './savedSearchStorage';
