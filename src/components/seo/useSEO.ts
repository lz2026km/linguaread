import { useContext } from 'react';
import { SEOContext, type SEOContextValue } from './SEOContextObject';

export function useSEO(): SEOContextValue {
  return useContext(SEOContext);
}

export default useSEO;
