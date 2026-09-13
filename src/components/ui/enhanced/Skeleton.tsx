import { motion } from "framer-motion";
import { ReactNode, useEffect, useState } from "react";

interface SkeletonProps {
  variant?: "text" | "circle" | "rect" | "rounded";
  width?: string | number;
  height?: string | number;
  lines?: number;
  className?: string;
  animated?: boolean;
}

const shimmerAnimation = {
  initial: { backgroundPosition: "-1000px 0" },
  animate: { backgroundPosition: "1000px 0" },
};

export function Skeleton({
  variant = "text",
  width,
  height,
  lines = 1,
  className = "",
  animated = true,
}: SkeletonProps) {
  const baseClasses = "bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-gray-700 dark:via-gray-800 dark:to-gray-700";
  const animationClasses = animated
    ? "animate-[shimmer_1.8s_ease-in-out_infinite] bg-[length:1000px_100%]"
    : "";

  if (variant === "text") {
    return (
      <div className={className}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={`${baseClasses} ${animationClasses} h-3 rounded mb-2`}
            style={{
              width: i === lines - 1 && lines > 1 ? "60%" : width || "100%",
              height: height || undefined,
            }}
          />
        ))}
      </div>
    );
  }

  const variantClass = {
    circle: "rounded-full",
    rect: "rounded-none",
    rounded: "rounded-lg",
  }[variant];

  const sizeStyle: React.CSSProperties = {};
  if (width !== undefined) sizeStyle.width = typeof width === "number" ? `${width}px` : width;
  if (height !== undefined) sizeStyle.height = typeof height === "number" ? `${height}px` : height;
  if (!height) {
    if (variant === "circle") sizeStyle.height = sizeStyle.width || "48px";
  }

  return (
    <div
      className={`${baseClasses} ${animationClasses} ${variantClass} ${className}`}
      style={sizeStyle}
    />
  );
}

interface SkeletonTextProps {
  lines?: number;
  className?: string;
  lastLineWidth?: string;
}

export function SkeletonText({
  lines = 3,
  className = "",
  lastLineWidth = "60%",
}: SkeletonTextProps) {
  return (
    <div className={className}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          variant="text"
          height={12}
          width={i === lines - 1 ? lastLineWidth : "100%"}
          className="mb-2"
        />
      ))}
    </div>
  );
}

interface SkeletonCardProps {
  showAvatar?: boolean;
  lines?: number;
  className?: string;
}

export function SkeletonCard({
  showAvatar = true,
  lines = 3,
  className = "",
}: SkeletonCardProps) {
  return (
    <div className={`p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md ${className}`}>
      <div className="flex items-start gap-4 mb-4">
        {showAvatar && <Skeleton variant="circle" width={48} height={48} />}
        <div className="flex-1">
          <Skeleton variant="text" width="40%" height={16} className="mb-2" />
          <Skeleton variant="text" width="20%" height={12} />
        </div>
      </div>
      <SkeletonText lines={lines} />
    </div>
  );
}

interface SkeletonListProps {
  count?: number;
  className?: string;
}

export function SkeletonList({ count = 3, className = "" }: SkeletonListProps) {
  return (
    <div className={`space-y-4 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl"
        >
          <Skeleton variant="circle" width={40} height={40} />
          <div className="flex-1">
            <Skeleton variant="text" width="60%" height={14} className="mb-2" />
            <Skeleton variant="text" width="30%" height={10} />
          </div>
          <Skeleton variant="rounded" width={60} height={24} />
        </div>
      ))}
    </div>
  );
}

interface SkeletonTableProps {
  rows?: number;
  columns?: number;
  className?: string;
}

export function SkeletonTable({
  rows = 5,
  columns = 4,
  className = "",
}: SkeletonTableProps) {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl overflow-hidden ${className}`}>
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} variant="text" width="70%" height={12} />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, r) => (
        <div
          key={r}
          className="p-4 border-b border-gray-100 dark:border-gray-700 grid gap-4"
          style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
        >
          {Array.from({ length: columns }).map((_, c) => (
            <Skeleton key={c} variant="text" width={c === 0 ? "80%" : "60%"} height={12} />
          ))}
        </div>
      ))}
    </div>
  );
}

interface SkeletonProfileProps {
  className?: string;
}

export function SkeletonProfile({ className = "" }: SkeletonProfileProps) {
  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <Skeleton variant="circle" width={96} height={96} />
      <div className="w-full max-w-xs">
        <Skeleton variant="text" width="60%" height={20} className="mx-auto mb-2" />
        <Skeleton variant="text" width="40%" height={12} className="mx-auto" />
      </div>
    </div>
  );
}

interface DelayedMountProps {
  delay?: number;
  fallback?: ReactNode;
  children: ReactNode;
}

export function DelayedMount({ delay = 300, fallback, children }: DelayedMountProps) {
  const [show, setShow] = useState(delay === 0);
  useEffect(() => {
    if (delay === 0) return;
    const t = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: 0.3 }}
    >
      {show ? children : fallback || <Skeleton variant="text" lines={3} />}
    </motion.div>
  );
}

export default Skeleton;
