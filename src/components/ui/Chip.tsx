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
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
        active
          ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted'
      } ${onClick ? 'cursor-pointer hover:bg-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:hover:bg-indigo-800/30' : ''}`}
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
