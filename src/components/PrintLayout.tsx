import { Printer } from 'lucide-react';
import Button from './ui/Button';
import { useTranslation } from 'react-i18next';


interface PrintLayoutProps {
  children: React.ReactNode;
  title?: string;
  author?: string;
}

export default function PrintLayout({ children, title, author }: PrintLayoutProps) {
  const { t } = useTranslation();
  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-area, .print-area * {
            visibility: visible;
          }
          .print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          .no-print {
            display: none !important;
          }
          @page {
            margin: 2.5cm;
            size: A4;
          }
          .print-area {
            font-family: Georgia, 'Times New Roman', serif;
            font-size: 12pt;
            line-height: 1.8;
            color: #000;
          }
          .print-area h1 {
            font-size: 24pt;
            margin-bottom: 0.5em;
            border-bottom: 2px solid #000;
            padding-bottom: 0.3em;
          }
          .print-area h2 {
            font-size: 18pt;
            margin-top: 1.5em;
            margin-bottom: 0.5em;
          }
          .print-area h3 {
            font-size: 14pt;
            margin-top: 1.2em;
            margin-bottom: 0.4em;
          }
          .print-area p {
            margin-bottom: 0.8em;
            text-align: justify;
          }
          .print-area img {
            max-width: 100%;
            page-break-inside: avoid;
          }
          .print-area blockquote {
            border-left: 3px solid #666;
            padding-left: 1em;
            margin-left: 0;
            color: #333;
            font-style: italic;
          }
          .print-area pre {
            background: var(--print-surface);
            border: 1px solid #ddd;
            padding: 1em;
            overflow-x: auto;
            font-size: 10pt;
            page-break-inside: avoid;
          }
          .print-area table {
            border-collapse: collapse;
            width: 100%;
            page-break-inside: avoid;
          }
          .print-area th, .print-area td {
            border: 1px solid #000;
            padding: 0.4em 0.8em;
            text-align: left;
          }
          .print-area th {
            background: #eee;
            font-weight: bold;
          }
          .page-break {
            page-break-before: always;
          }
        }
      `}</style>

      <div className="no-print mb-4 flex items-center justify-between rounded-control border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 print:hidden">
        <div className="flex items-center gap-3">
          <Printer className="w-5 h-5 text-text-muted" />
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{t('miscUi.printArticle', 'Print Article')}</p>
            <p className="text-xs text-text-muted">
              {title && <span>{title}</span>}
              {title && author && <span>{t('miscUi.by', ' by ')}</span>}
              {author && <span>{author}</span>}
            </p>
          </div>
        </div>
        <Button variant="outline"
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
        >
          <Printer className="w-4 h-4" />
          Print
        </Button>
      </div>

      <div className="print-area">
        {children}
      </div>
    </>
  );
}
