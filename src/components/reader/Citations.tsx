import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import Button from '../ui/Button';


interface Article {
  title: string;
  author: string;
  date?: string;
  url?: string;
}

interface CitationsProps {
  article: Article;
}

type CitationFormat = 'apa' | 'mla' | 'bibtex';

export const Citations: React.FC<CitationsProps> = ({ article }) => {
  const { t } = useTranslation();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedFormat, setSelectedFormat] = useState<CitationFormat>('apa');
  const [copied, setCopied] = useState(false);
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);

  const formatDate = (dateString?: string): string => {
    if (!dateString) return 'n.d.';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch {
      return dateString;
    }
  };

  const formatDateShort = (dateString?: string): string => {
    if (!dateString) return 'n.d.';
    try {
      const date = new Date(dateString);
      return `${date.getFullYear()}`;
    } catch {
      return dateString;
    }
  };

  const generateAPACitation = (): string => {
    const date = formatDateShort(article.date);
    const author = article.author || 'Unknown Author';
    const title = article.title || 'Untitled';
    const url = article.url ? ` Retrieved from ${article.url}` : '';
    return `${author} (${date}). ${title}.${url}`;
  };

  const generateMLACitation = (): string => {
    const author = article.author || 'Unknown Author';
    const title = article.title || 'Untitled';
    const date = article.date ? `, ${formatDate(article.date)}` : '';
    const url = article.url ? `. ${article.url}` : '';
    return `${author}. "${title}"${date}${url}.`;
  };

  const generateBibTeX = (): string => {
    const key = article.author
      ? article.author.split(' ').pop()?.toLowerCase() || 'unknown'
      : 'unknown';
    const year = article.date ? new Date(article.date).getFullYear() : 'n.d.';
    const author = article.author || 'Unknown Author';
    const title = article.title || 'Untitled';
    const url = article.url || '';

    return `@article{${key}${year},
  author = {${author}},
  title = {${title}},
  year = {${year}},
  url = {${url}}
}`;
  };

  const getCitation = (): string => {
    switch (selectedFormat) {
      case 'apa':
        return generateAPACitation();
      case 'mla':
        return generateMLACitation();
      case 'bibtex':
        return generateBibTeX();
      default:
        return '';
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getCitation());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error('Failed to copy');
    }
  };

  const handleDownload = (format: 'txt' | 'bib') => {
    const citation = getCitation();
    const filename = format === 'bib'
      ? `${article.title?.replace(/\s+/g, '_').toLowerCase() || 'citation'}.bib`
      : `${article.title?.replace(/\s+/g, '_').toLowerCase() || 'citation'}.txt`;
    
    const blob = new Blob([citation], { type: format === 'bib' ? 'application/x-bibtex' : 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = window.document.createElement('a');
    a.href = url;
    a.download = filename;
    window.document.body.appendChild(a);
    a.click();
    window.document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setShowDownloadMenu(false);
  };

  const formats: { value: CitationFormat; label: string; description: string }[] = [
    { value: 'apa', label: 'APA', description: 'American Psychological Association' },
    { value: 'mla', label: 'MLA', description: 'Modern Language Association' },
    { value: 'bibtex', label: 'BibTeX', description: 'LaTeX bibliography format' },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
        {t('reader.citation')}
      </h3>

      {/* Format Selector */}
      <div className="flex gap-2">
        {formats.map((format) => (
          <Button variant="ghost"
            key={format.value}
            onClick={() => setSelectedFormat(format.value)}
            className={`px-3 py-1.5 text-sm rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-95 ${
              selectedFormat === format.value
                ? 'bg-indigo-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {format.label}
          </Button>
        ))}
      </div>

      {/* Citation Preview */}
      <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <p className={`text-sm leading-relaxed ${selectedFormat === 'bibtex' ? 'font-mono' : ''}`}>
          {getCitation()}
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Button variant="success"
          onClick={handleCopy}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-95 ${
            copied
              ? 'bg-green-500 text-white'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-text-muted hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          {copied ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {t('reader.copied')}
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              {t('reader.copyCitation')}
            </>
          )}
        </Button>

        <div className="relative">
          <Button variant="ghost"
            onClick={() => setShowDownloadMenu(!showDownloadMenu)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-text-muted rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            {t('reader.download')}
          </Button>

          <AnimatePresence>
            {showDownloadMenu && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
                className="absolute top-full left-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-10"
              >
                <Button variant="ghost"
                  onClick={() => handleDownload('txt')}
                  className="block w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 rounded-t-lg transition-colors"
                >
                  {t('reader.downloadTxt')}
                </Button>
                <Button variant="ghost"
                  onClick={() => handleDownload('bib')}
                  className="block w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 rounded-b-lg transition-colors"
                >
                  {t('reader.downloadBib')}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Citations;