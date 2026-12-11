import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';
import Button from '../components/ui/Button';

interface CorpusSkeletonProps {
  /** Name of the corpus, shown in the Chinese loading hint. */
  label: string;
  dark?: boolean;
  rows?: number;
}

/** Lightweight Chinese loading skeleton used while a corpus chunk downloads. */
export const CorpusSkeleton: React.FC<CorpusSkeletonProps> = ({
  label,
  dark = false,
  rows = 6,
}) => (
  <div
    role="status"
    aria-busy="true"
    aria-label={`正在加载${label}`}
    className={`space-y-3 rounded-card border p-4 ${dark ? 'border-gray-700 bg-gray-800' : 'border-gray-100 bg-white'}`}
  >
    <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
      正在加载{label}…
    </p>
    <div className="flex gap-2" aria-hidden="true">
      <div className={`h-10 flex-1 rounded-xl ${dark ? 'bg-gray-700' : 'bg-gray-100'} animate-pulse`} />
      <div className={`h-10 w-24 rounded-xl ${dark ? 'bg-gray-700' : 'bg-gray-100'} animate-pulse`} />
    </div>
    {Array.from({ length: rows }).map((_, index) => (
      <div
        key={index}
        className={`h-16 rounded-xl ${dark ? 'bg-gray-700/70' : 'bg-gray-100'} animate-pulse`}
        aria-hidden="true"
      />
    ))}
    <span className="sr-only">正在加载{label}，请稍候</span>
  </div>
);

interface CorpusErrorStateProps {
  error: Error | null;
  onRetry: () => void;
  label: string;
  dark?: boolean;
}

/** Honest error state with a working retry button (no teaser copy). */
export const CorpusErrorState: React.FC<CorpusErrorStateProps> = ({
  error,
  onRetry,
  label,
  dark = false,
}) => (
  <div
    role="alert"
    className={`rounded-card border p-6 text-center ${dark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}
  >
    <AlertCircle className={`mx-auto mb-3 h-10 w-10 ${dark ? 'text-amber-400' : 'text-amber-500'}`} aria-hidden="true" />
    <h3 className={`text-base font-semibold ${dark ? 'text-gray-100' : 'text-gray-800'}`}>
      {label}加载失败
    </h3>
    <p className={`mt-1 text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
      {error?.message ? `错误详情：${error.message}` : '本地数据暂时不可用，请重试。'}
    </p>
    <Button
      variant="primary"
      className="mt-4"
      onClick={onRetry}
      icon={<RotateCcw className="h-4 w-4" />}
    >
      重新加载
    </Button>
  </div>
);

export default CorpusSkeleton;
