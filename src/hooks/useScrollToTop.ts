import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useScrollToTop(scrollBehavior: ScrollBehavior = 'smooth') {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: scrollBehavior });
  }, [pathname, scrollBehavior]);
}

export default useScrollToTop;
