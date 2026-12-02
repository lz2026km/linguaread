import React from 'react';

interface EmptyBookIllustrationProps {
  className?: string;
  size?: number;
}

const EmptyBookIllustration: React.FC<EmptyBookIllustrationProps> = ({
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
    <rect x="30" y="25" width="60" height="70" rx="2" className="fill-gray-200" />
    <path d="M30 25 L60 20 L30 20 Z" className="fill-gray-300" />
    <path d="M90 25 L60 20 L90 20 Z" className="fill-gray-300" />
    <rect x="30" y="25" width="30" height="70" className="fill-gray-100" />
    <rect x="60" y="25" width="30" height="70" className="fill-gray-100" />
    <path
      d="M65 45 Q75 35 85 45"
      stroke="var(--brand-indigo-dark)"
      strokeWidth="2"
      strokeLinecap="round"
      className="fill-none"
    />
    <path
      d="M65 55 Q75 45 85 55"
      stroke="var(--brand-indigo-dark)"
      strokeWidth="2"
      strokeLinecap="round"
      className="fill-none"
    />
    <path d="M55 30 Q58 26 61 30" stroke="var(--brand-indigo-dark)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <path d="M52 34 Q58 28 64 34" stroke="var(--brand-indigo-dark)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <line x1="35" y1="40" x2="55" y2="40" stroke="var(--border-default)" strokeWidth="1.5" />
    <line x1="35" y1="48" x2="50" y2="48" stroke="var(--border-default)" strokeWidth="1.5" />
    <line x1="35" y1="56" x2="53" y2="56" stroke="var(--border-default)" strokeWidth="1.5" />
  </svg>
);

export default EmptyBookIllustration;
