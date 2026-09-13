import React, { useEffect, useCallback, ReactNode } from 'react';
import { SEOContext, defaultSEO, type SEOData } from './SEOContextObject';

function setMetaTag(name: string, content: string, property?: boolean) {
  const key = property ? 'property' : 'name';
  let el = document.querySelector(`meta[${key}="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(key, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLinkTag(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SEOProvider({ children }: { children: ReactNode }) {
  const setSEO = useCallback((data: SEOData) => {
    const merged = { ...defaultSEO, ...data };

    document.title = merged.title;

    setMetaTag('description', merged.description);
    setMetaTag('keywords', merged.keywords || '');

    setMetaTag('og:title', merged.title, true);
    setMetaTag('og:description', merged.description, true);
    setMetaTag('og:type', merged.ogType || 'website', true);
    setMetaTag('og:image', merged.ogImage || '', true);
    setMetaTag('og:site_name', 'LinguaRead', true);

    setMetaTag('twitter:card', merged.twitterCard || 'summary_large_image');
    setMetaTag('twitter:title', merged.title);
    setMetaTag('twitter:description', merged.description);
    setMetaTag('twitter:image', merged.ogImage || '');

    if (merged.themeColor) {
      setMetaTag('theme-color', merged.themeColor);
    }

    if (merged.canonical) {
      setLinkTag('canonical', merged.canonical);
    }

    if (merged.noindex) {
      setMetaTag('robots', 'noindex, nofollow');
    } else {
      setMetaTag('robots', 'index, follow');
    }
  }, []);

  const resetSEO = useCallback(() => {
    setSEO(defaultSEO);
  }, [setSEO]);

  useEffect(() => {
    return () => {
      document.title = defaultSEO.title;
    };
  }, []);

  return (
    <SEOContext.Provider value={{ setSEO, resetSEO }}>
      {children}
    </SEOContext.Provider>
  );
}

export default SEOProvider;
