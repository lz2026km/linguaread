import React, { useCallback, useRef } from 'react';
import { Link, LinkProps, useNavigate } from 'react-router-dom';
import { prefetchRoute } from './prefetchRoute';

interface PrefetchLinkProps extends Omit<LinkProps, 'to'> {
  to: string;
  prefetchOn?: 'hover' | 'visible' | 'hover-and-visible';
  children: React.ReactNode;
  className?: string;
}

export default function PrefetchLink({
  to,
  prefetchOn = 'hover',
  children,
  className = '',
  ...props
}: PrefetchLinkProps) {
  const navigate = useNavigate();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = useCallback(() => {
    if (prefetchOn === 'hover' || prefetchOn === 'hover-and-visible') {
      timerRef.current = setTimeout(() => {
        prefetchRoute(to).catch(() => {});
      }, 150);
    }
  }, [to, prefetchOn]);

  const handleMouseLeave = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const handleFocus = useCallback(() => {
    prefetchRoute(to).catch(() => {});
  }, [to]);

  return (
    <Link
      to={to}
      className={className}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      {...props}
    >
      {children}
    </Link>
  );
}
