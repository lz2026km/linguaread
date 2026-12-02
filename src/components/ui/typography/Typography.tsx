import React from 'react';

interface TypographyProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

const h1Styles = 'text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-gray-50';
const h2Styles = 'text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50';
const h3Styles = 'text-2xl md:text-3xl font-semibold tracking-tight text-gray-900 dark:text-gray-50';
const h4Styles = 'text-xl md:text-2xl font-semibold text-gray-900 dark:text-gray-50';
const h5Styles = 'text-lg md:text-xl font-medium text-gray-900 dark:text-gray-50';
const h6Styles = 'text-base md:text-lg font-medium text-gray-900 dark:text-gray-50';
const bodyStyles = 'text-base text-gray-700 dark:text-gray-300 leading-relaxed';
const captionStyles = 'text-sm text-gray-500 dark:text-gray-400';
const leadStyles = 'text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed';
const quoteStyles = 'text-lg italic text-gray-600 dark:text-gray-300 border-l-4 border-indigo-500 pl-4';
const codeStyles = 'font-mono text-sm bg-gray-100 dark:bg-gray-800 text-pink-600 dark:text-pink-400 px-1.5 py-0.5 rounded';

export const H1: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'h1' }) => (
  <Component className={`${h1Styles} ${className}`}>{children}</Component>
);

export const H2: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'h2' }) => (
  <Component className={`${h2Styles} ${className}`}>{children}</Component>
);

export const H3: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'h3' }) => (
  <Component className={`${h3Styles} ${className}`}>{children}</Component>
);

export const H4: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'h4' }) => (
  <Component className={`${h4Styles} ${className}`}>{children}</Component>
);

export const H5: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'h5' }) => (
  <Component className={`${h5Styles} ${className}`}>{children}</Component>
);

export const H6: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'h6' }) => (
  <Component className={`${h6Styles} ${className}`}>{children}</Component>
);

export const Body: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'p' }) => (
  <Component className={`${bodyStyles} ${className}`}>{children}</Component>
);

export const Caption: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'span' }) => (
  <Component className={`${captionStyles} ${className}`}>{children}</Component>
);

export const Lead: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'p' }) => (
  <Component className={`${leadStyles} ${className}`}>{children}</Component>
);

export const Quote: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'blockquote' }) => (
  <Component className={`${quoteStyles} ${className}`}>{children}</Component>
);

export const Code: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'code' }) => (
  <Component className={`${codeStyles} ${className}`}>{children}</Component>
);

export const Strong: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'strong' }) => (
  <Component className={`font-semibold text-gray-900 dark:text-gray-100 ${className}`}>{children}</Component>
);

export const Em: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'em' }) => (
  <Component className={`italic ${className}`}>{children}</Component>
);

export const Link: React.FC<TypographyProps & { href?: string }> = ({ children, className = '', as: Component = 'a', ...props }) => (
  <Component className={`text-indigo-600 dark:text-indigo-400 hover:underline ${className}`} {...props}>{children}</Component>
);

const Typography = {
  H1, H2, H3, H4, H5, H6,
  Body, Caption, Lead, Quote, Code,
  Strong, Em, Link,
};

export default Typography;
