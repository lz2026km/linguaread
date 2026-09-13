import { useEffect, useRef, RefObject } from 'react';

interface UseClickOutsideOptions {
  handler: (event: MouseEvent | TouchEvent) => void;
  enabled?: boolean;
  ignore?: RefObject<HTMLElement>[];
}

export function useClickOutside<T extends HTMLElement = HTMLDivElement>(
  options: UseClickOutsideOptions | ((event: MouseEvent | TouchEvent) => void)
): RefObject<T | null> {
  const handler = typeof options === 'function' ? options : options.handler;
  const enabled = typeof options === 'function' ? true : (options.enabled ?? true);
  const ignore = typeof options === 'function' ? [] : (options.ignore ?? []);

  const ref = useRef<T | null>(null);
  const ignoreRef = useRef(ignore);
  ignoreRef.current = ignore;

  useEffect(() => {
    if (!enabled) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (!ref.current) return;

      for (const ignoreItem of ignoreRef.current) {
        if (ignoreItem.current?.contains(event.target as Node)) return;
      }

      if (!ref.current.contains(event.target as Node)) {
        handler(event);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [handler, enabled]);

  return ref;
}

export default useClickOutside;
