/**
 * UI primitives barrel. Import from `@/components/ui` instead of deep paths.
 * Every export here is a named export (default exports are re-exported with a name).
 *
 * App-level widgets (InstallPrompt, UpdatePrompt, OnboardingOverlay,
 * StoryModePlayer, ...) intentionally stay out of this barrel; they are not
 * primitives and pull in app context.
 */
export { default as Button } from './Button';
export { default as ToastProvider } from './Toast';
export type { Toast as ToastData, ToastOptions, ToastAction } from './Toast';
export { default as useToast } from './useToast';
export { default as Modal } from './Modal';
export { default as Sheet } from './Sheet';
export { default as ConfirmDialog } from './ConfirmDialog';
export { default as FocusTrap } from './FocusTrap';
export type { FocusTrapProps } from './FocusTrap';
export { default as Tabs } from './Tabs';
export { default as Select } from './Select';
export { default as Switch } from './Switch';
export { default as Checkbox } from './Checkbox';
export { default as RadioGroup, RadioGroupItem } from './RadioGroup';
export { default as Slider } from './Slider';
export { default as DataTable } from './DataTable';
export type { Column, DataTableFilter, DataTableDensity, DataTableProps } from './DataTable';
export { default as Pagination } from './Pagination';
export type { PaginationProps } from './Pagination';
export { default as DatePicker, DateRangePicker } from './DatePicker';
export { default as CalendarGrid } from './CalendarGrid';
export { default as AreaChart } from './AreaChart';
export { default as BarChart } from './BarChart';
export { default as LineChart } from './LineChart';
export { default as PieChart } from './PieChart';
export { default as RadarChart } from './RadarChart';
export { default as ChartCard } from './ChartCard';
export { default as PricingTable } from './PricingTable';
export type { Plan, PricingTableProps, PricingComparisonRow } from './PricingTable';
export { default as AnimatedNumber } from './AnimatedNumber';
export { default as Carousel } from './Carousel';
export { default as Stepper } from './Stepper';
export { default as Wizard } from './Wizard';
export { default as TreeView } from './TreeView';
export { default as InlineEditor } from './InlineEditor';
export { default as EmptyState } from './EmptyState';
export { default as ProgressBar } from './ProgressBar';
export { default as ProgressRing } from './ProgressRing';
export { default as ProgressSteps } from './ProgressSteps';
export { default as Avatar } from './Avatar';
export { default as Tooltip } from './Tooltip';
export { default as Badge } from './Badge';
export { default as Chip } from './Chip';
export { default as Rating } from './Rating';
export { default as PageContainer } from './PageContainer';
export type { ContainerWidth } from './PageContainer';
export { default as PageHeader } from './PageHeader';
export { default as PageTransition } from './PageTransition';
export { default as StickyToolbar } from './StickyToolbar';
export { default as BackButton } from './BackButton';
export { default as SkipLink } from './SkipLink';
export { default as LiveRegion } from './LiveRegion';
export type { LiveRegionProps } from './LiveRegion';
export { default as EmojiIcon } from './EmojiIcon';
export type { EmojiIconProps } from './EmojiIcon';
export { ErrorBoundary } from './ErrorBoundary';
export {
  Skeleton,
  VocabularySkeletonFrame,
  GrammarSkeletonFrame,
  TutorSkeletonFrame,
  TutorProfileSkeletonFrame,
  QuizSkeletonFrame,
  ChartSkeletonFrame,
  SearchSkeletonFrame,
  SettingsSkeletonFrame,
  WordGameSkeletonFrame,
  ExamRunnerSkeletonFrame,
  ArticleReaderSkeletonFrame,
} from './Skeletons';
export type { SkeletonFrameProps } from './Skeletons';
export {
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  Body,
  Caption,
  Lead,
  Quote,
  Code,
  Strong,
  Em,
  Link,
} from './typography/Typography';
export { default as Prose, ArticleProse, LessonProse } from './typography/Prose';
