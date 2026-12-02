import React from 'react';

interface ProseProps {
  children: React.ReactNode;
  className?: string;
}

const Prose: React.FC<ProseProps> = ({ children, className = '' }) => {
  return (
    <div className={`prose prose-gray dark:prose-invert max-w-none ${className}`}>
      {children}
    </div>
  );
};

export const ArticleProse: React.FC<ProseProps> = ({ children, className = '' }) => {
  return (
    <div className={`prose prose-gray dark:prose-invert max-w-none
      prose-headings:scroll-mt-20
      prose-p:text-base prose-p:leading-relaxed prose-p:text-gray-700 dark:prose-p:text-text-muted
      prose-h1:text-3xl prose-h1:font-bold prose-h1:mb-6
      prose-h2:text-2xl prose-h2:font-semibold prose-h2:mt-8 prose-h2:mb-4
      prose-h3:text-xl prose-h3:font-medium prose-h3:mt-6 prose-h3:mb-3
      prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-a:no-underline hover:prose-a:underline
      prose-strong:text-gray-900 dark:prose-strong:text-gray-100
      prose-code:text-pink-600 dark:prose-code:text-pink-400 prose-code:font-mono prose-code:text-sm
      prose-pre:bg-gray-100 dark:prose-pre:bg-gray-800 prose-pre:rounded-lg
      prose-blockquote:border-indigo-500 prose-blockquote:italic
      prose-img:rounded-lg prose-img:shadow-md
      ${className}`}
    >
      {children}
    </div>
  );
};

export const LessonProse: React.FC<ProseProps> = ({ children, className = '' }) => {
  return (
    <div className={`prose prose-gray dark:prose-invert max-w-none
      prose-p:text-base prose-p:leading-relaxed
      prose-h2:text-xl prose-h2:font-semibold prose-h2:mt-6 prose-h2:mb-3
      prose-ul:list-disc prose-ul:pl-6
      prose-ol:list-decimal prose-ol:pl-6
      prose-li:my-1
      ${className}`}
    >
      {children}
    </div>
  );
};

export default Prose;
