/**
 * Intersection-based lazy mount component.
 * Only renders children when the element enters the viewport.
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';

interface LazyMountProps {
  children: React.ReactNode;
  placeholder?: React.ReactNode;
  rootMargin?: string;
  threshold?: number;
  disabled?: boolean;
}

const LazyMount: React.FC<LazyMountProps> = ({
  children,
  placeholder = null,
  rootMargin = '200px',
  threshold = 0,
  disabled = false,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasMounted = useRef(false);

  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (entry.isIntersecting && !hasMounted.current) {
        setIsVisible(true);
        hasMounted.current = true;
      }
    },
    []
  );

  useEffect(() => {
    if (disabled) {
      setIsVisible(true);
      hasMounted.current = true;
      return;
    }

    const element = containerRef.current;
    if (!element) return;

    // Check for IntersectionObserver support
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      hasMounted.current = true;
      return;
    }

    const observer = new IntersectionObserver(handleIntersection, {
      rootMargin,
      threshold,
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [handleIntersection, rootMargin, threshold, disabled]);

  if (disabled || isVisible) {
    return <>{children}</>;
  }

  return <div ref={containerRef}>{placeholder}</div>;
};

export default LazyMount;
