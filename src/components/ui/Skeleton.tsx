interface SkeletonProps {
  className?: string;
  count?: number;
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded' | 'avatar' | 'heading';
  shimmer?: boolean;
  gap?: string;
}

const variantClasses: Record<string, string> = {
  text: 'h-4 w-full rounded',
  circular: 'h-10 w-10 rounded-full',
  rectangular: 'h-24 w-full rounded-md',
  rounded: 'h-16 w-full rounded-xl',
  avatar: 'h-12 w-12 rounded-full',
  heading: 'h-7 w-48 rounded',
};

function SkeletonItem({
  variant = 'text',
  shimmer = true,
  className = '',
}: Omit<SkeletonProps, 'count' | 'gap'>) {
  const base = shimmer
    ? 'relative overflow-hidden bg-gray-200 dark:bg-gray-700'
    : 'bg-gray-200 dark:bg-gray-700 animate-pulse';

  return (
    <div className={`${base} ${variantClasses[variant]} ${className}`}>
      {shimmer && (
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 dark:via-white/5 to-transparent" />
      )}
    </div>
  );
}

export default function Skeleton({
  count = 1,
  gap = 'space-y-3',
  ...props
}: SkeletonProps) {
  if (count === 1) return <SkeletonItem {...props} />;

  return (
    <div className={gap}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonItem key={i} {...props} />
      ))}
    </div>
  );
}

export function SkeletonCard({ className = '' }: { className?: string }) {
  return (
    <div className={`rounded-xl border border-gray-200 dark:border-gray-700 p-4 space-y-3 ${className}`}>
      <Skeleton variant="heading" shimmer />
      <Skeleton variant="text" shimmer />
      <Skeleton variant="text" shimmer className="w-3/4" />
    </div>
  );
}

export function SkeletonTable({ rows = 5, className = '' }: { rows?: number; className?: string }) {
  return (
    <div className={`space-y-3 ${className}`}>
      <Skeleton variant="text" shimmer className="h-10" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton variant="avatar" shimmer />
          <Skeleton variant="text" shimmer className="flex-1" />
          <Skeleton variant="text" shimmer className="w-20" />
        </div>
      ))}
    </div>
  );
}
