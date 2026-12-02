import React from 'react';
import { LayoutGrid, List, AlignJustify } from 'lucide-react';
import Button from '../ui/Button';


interface ViewModeToggleProps {
  mode: 'grid' | 'list' | 'compact';
  onChange: (mode: 'grid' | 'list' | 'compact') => void;
}

const modes = [
  { value: 'grid' as const, icon: LayoutGrid, label: 'Grid' },
  { value: 'list' as const, icon: List, label: 'List' },
  { value: 'compact' as const, icon: AlignJustify, label: 'Compact' },
];

export default function ViewModeToggle({ mode, onChange }: ViewModeToggleProps) {
  return (
    <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-control p-1">
      {modes.map((m) => (
        <Button variant="ghost"
          key={m.value}
          onClick={() => onChange(m.value)}
          className={`p-2 rounded-lg transition-all ${
            mode === m.value
              ? 'bg-white dark:bg-gray-600 text-indigo-600 dark:text-indigo-400 shadow-e1'
              : 'text-text-muted hover:text-gray-700 dark:hover:text-gray-200'
          }`}
          title={m.label}
        >
          <m.icon className="w-4 h-4" />
        </Button>
      ))}
    </div>
  );
}
