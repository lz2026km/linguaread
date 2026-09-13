import { useState, useEffect, useRef, useCallback, RefObject, RefCallback } from 'react';

interface UseIntersectionObserverOptions extends IntersectionObserverInit {
  freezeOnceVisible?: boolean;
  triggerOnce?: boolean;
  initialInView?: boolean;
}

interface UseIntersectionObserverResult {
  ref: RefCallback<Element | null>;
  isIntersecting: boolean;
  entry: IntersectionObserverEntry | null;
}

export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
): UseIntersectionObserverResult {
  const {
    threshold = 0,
    root = null,
    rootMargin = '0%',
    freezeOnceVisible = false,
    triggerOnce = false,
    initialInView = false,
  } = options;

  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  const [isIntersecting, setIsIntersecting] = useState<boolean>(initialInView);
  const frozenRef = useRef(false);
  const elementRef = useRef<Element | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const ref = useCallback((node: Element | null) => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    elementRef.current = node;

    if (!node) {
      setEntry(null);
      return;
    }

    if (frozenRef.current && freezeOnceVisible) return;

    observerRef.current = new IntersectionObserver(
      ([observerEntry]) => {
        setEntry(observerEntry);
        const isVisible = observerEntry.isIntersecting;
        setIsIntersecting(isVisible);

        if (isVisible && triggerOnce) {
          frozenRef.current = true;
          observerRef.current?.disconnect();
        }

        if (isVisible && freezeOnceVisible) {
          frozenRef.current = true;
          observerRef.current?.disconnect();
        }
      },
      { threshold, root, rootMargin }
    );

    observerRef.current.observe(node);
  }, [threshold, root, rootMargin, freezeOnceVisible, triggerOnce]);

  useEffect(() => {
    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  return { ref, isIntersecting, entry };
}

export function useInView(
  options: UseIntersectionObserverOptions = {}
): [RefCallback<Element | null>, boolean] {
  const { ref, isIntersecting } = useIntersectionObserver({
    triggerOnce: true,
    ...options,
  });
  return [ref, isIntersecting];
}

export default useIntersectionObserver;
