import { useEffect, useRef } from 'react';

export function useUpdateEffect(
  effect: React.EffectCallback,
  deps: React.DependencyList
): void {
  const isMountedRef = useRef(false);

  useEffect(() => {
    if (!isMountedRef.current) {
      isMountedRef.current = true;
      return;
    }

    return effect();
    // The dependency list is intentionally forwarded from the caller as a
    // variable; ESLint cannot statically inspect it, so this suppression is
    // required (and `effect` must not be added — doing so would re-run on
    // every render and defeat "update-only" semantics).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function useUpdateLayoutEffect(
  effect: React.EffectCallback,
  deps: React.DependencyList
): void {
  const isMountedRef = useRef(false);

  useEffect(() => {
    if (!isMountedRef.current) {
      isMountedRef.current = true;
      return;
    }

    return effect();
    // The dependency list is intentionally forwarded from the caller as a
    // variable; ESLint cannot statically inspect it, so this suppression is
    // required (and `effect` must not be added — doing so would re-run on
    // every render and defeat "update-only" semantics).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export default useUpdateEffect;
