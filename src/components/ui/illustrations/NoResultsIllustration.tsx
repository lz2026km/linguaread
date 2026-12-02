import React from 'react';

interface NoResultsIllustrationProps {
  className?: string;
  size?: number;
}

const NoResultsIllustration: React.FC<NoResultsIllustrationProps> = ({
  className = '',
  size = 120,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="52" cy="52" r="28" stroke="var(--border-default)" strokeWidth="4" className="fill-gray-100" />
    <line x1="72" y1="72" x2="95" y2="95" stroke="var(--border-default)" strokeWidth="4" strokeLinecap="round" />
    <text x="52" y="58" textAnchor="middle" className="fill-amber-400 text-2xl font-bold">?</text>
  </svg>
);

export default NoResultsIllustration;
