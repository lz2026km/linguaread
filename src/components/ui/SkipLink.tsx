export interface SkipLinkProps {
  href?: string;
  label?: string;
  className?: string;
}

export default function SkipLink({
  href = '#main-content',
  label = '跳转到主要内容',
  className = '',
}: SkipLinkProps) {
  return (
    <a
      href={href}
      className={`sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-tooltip focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 ${className}`}
    >
      {label}
    </a>
  );
}
