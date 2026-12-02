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
      } ${onClick ? 'cursor-pointer hover:bg-indigo-200 dark:hover:bg-indigo-800/30' : ''}`}
      onClick={onClick}
    >
      <span className="truncate max-w-[120px]">{label}</span>
      {onRemove && (
        <Button variant="ghost"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-0.5 -mr-1 p-0.5 rounded-full hover:bg-indigo-200 dark:hover:bg-indigo-800/50 transition-colors"
        >
          <X className="w-3 h-3" />
        </Button>
      )}
    </span>
  );
};

export default Chip;
