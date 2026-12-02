import React from 'react';
import { serializeJsonForScript } from '../../services/security/sanitize';

interface ArticleSchema {
  headline: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  publisher?: string;
  url: string;
}

interface CourseSchema {
  name: string;
  description: string;
  provider?: string;
  level?: string;
  url: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface BreadcrumbItem {
  name: string;
  url: string;
}

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonForScript(data) }}
    />
  );
}

export function ArticleJsonLd({
  headline,
  description,
  image,
  datePublished,
  dateModified,
  author,
  publisher = 'LinguaRead',
  url,
}: ArticleSchema) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    image: image || '/icon-512.png',
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      '@type': 'Person',
      name: author,
    },
    publisher: {
      '@type': 'Organization',
      name: publisher,
      logo: {
        '@type': 'ImageObject',
        url: '/icon-192.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };

  return <JsonLdScript data={data} />;
}

export function CourseJsonLd({
  name,
  description,
  provider = 'LinguaRead',
  level,
  url,
}: CourseSchema) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name,
    description,
    provider: {
      '@type': 'Organization',
      name: provider,
    },
    educationalLevel: level || 'Beginner to Advanced',
    url,
    inLanguage: ['en', 'zh'],
    isAccessibleForFree: true,
    coursePrerequisites: level === 'elementary' ? 'None' : 'Basic English knowledge',
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: 'PT2H per week',
    },
  };

  return <JsonLdScript data={data} />;
}

export function FAQJsonLd({ items }: { items: FAQItem[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return <JsonLdScript data={data} />;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return <JsonLdScript data={data} />;
}

export function WebSiteJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'LinguaRead',
    url: 'https://linguaread.app',
    description: 'AI-Powered English Learning Platform',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://linguaread.app/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
    inLanguage: ['en', 'zh'],
  };

  return <JsonLdScript data={data} />;
}

export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'LinguaRead',
    url: 'https://linguaread.app',
    logo: 'https://linguaread.app/icon-512.png',
    description: 'AI-Powered English Learning Platform',
    sameAs: [
      'https://twitter.com/linguaread',
      'https://facebook.com/linguaread',
      'https://instagram.com/linguaread',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'support@linguaread.app',
    },
  };

  return <JsonLdScript data={data} />;
}

export default JsonLdScript;
