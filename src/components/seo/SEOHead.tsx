import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSEO } from './useSEO';
import { pageSEO, defaultMeta } from './pageSEO';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  canonical?: string;
  noindex?: boolean;
}

export default function SEOHead({
  title,
  description,
  keywords,
  ogImage,
  ogType = 'website',
  twitterCard = 'summary_large_image',
  canonical,
  noindex,
}: SEOHeadProps) {
  const location = useLocation();
  const { setSEO } = useSEO();

  useEffect(() => {
    const pathKey = Object.keys(pageSEO).find(
      (key) => location.pathname === key || location.pathname.startsWith(key + '/')
    );
    const pageDefaults = pathKey ? pageSEO[pathKey] : {};

    setSEO({
      title: title || pageDefaults.title || defaultMeta.title,
      description: description || pageDefaults.description || defaultMeta.description,
      keywords: keywords || pageDefaults.keywords || defaultMeta.keywords,
      ogImage: ogImage || defaultMeta.ogImage,
      ogType,
      twitterCard,
      canonical: canonical || (typeof window !== 'undefined' ? window.location.href : ''),
      noindex: noindex || (pageDefaults.noindex ?? false),
    });
  }, [location.pathname, title, description, keywords, ogImage, ogType, twitterCard, canonical, noindex, setSEO]);

  return null;
}
