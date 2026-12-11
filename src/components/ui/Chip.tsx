import React from 'react';
import { X } from 'lucide-react';
import Button from './Button';


interface ChipProps {
  label: string;
  active?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
}

const Chip: React.FC<ChipProps> = ({ label, active = false, onRemove, onClick }) => {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-chip px-2.5 py-1 text-xs font-medium ring-1 ring-inset transition-all duration-fast ${
        active
          ? 'bg-indigo-100 text-indigo-700 ring-indigo-200 shadow-e1 dark:bg-indigo-900/40 dark:text-indigo-200 dark:ring-indigo-700/50'
          : 'bg-surface-raised text-text-secondary ring-border-default hover:ring-violet-300 dark:hover:ring-violet-800'
      } ${onClick ? 'cursor-pointer hover:-translate-y-px hover:shadow-e1 focus-glow' : ''}`}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <span className="max-w-[120px] truncate">{label}</span>
      {onRemove && (
        <Button variant="ghost"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          aria-label={`移除 ${label}`}
          className="ml-0.5 -mr-1 h-6 w-6 rounded-full p-0 hover:bg-indigo-200 dark:hover:bg-indigo-800/50 transition-colors"
        >
          <X className="h-3 w-3" aria-hidden="true" />
        </Button>
      )}
    </span>
  );
};

export default Chip;
