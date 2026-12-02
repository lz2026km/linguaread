import React from 'react';
import type { HighlightColor } from '../../utils/storage';

interface ColorOption {
  color: HighlightColor;
  name: string;
  style: React.CSSProperties;
}

const HIGHLIGHT_COLOR_OPTIONS: ColorOption[] = [
  { color: 'yellow', name: '黄色', style: { backgroundColor: '#fef08a' } },
  { color: 'green', name: '绿色', style: { backgroundColor: '#bbf7d0' } },
  { color: 'blue', name: '蓝色', style: { backgroundColor: '#bfdbfe' } },
  { color: 'pink', name: '粉色', style: { backgroundColor: '#fbcfe8' } },
  { color: 'orange', name: '橙色', style: { backgroundColor: '#fed7aa' } },
];

interface HighlightColorPickerProps {
  value: HighlightColor;
  onChange: (color: HighlightColor) => void;
  size?: 'sm' | 'md';
}

/** Single color picker shared by the selection menu and the note editor. */
const HighlightColorPicker: React.FC<HighlightColorPickerProps> = ({
  value,
  onChange,
  size = 'md',
}) => {
  const dimension = size === 'sm' ? 'h-5 w-5' : 'h-6 w-6';
  return (
    <div className="flex flex-wrap gap-1" role="radiogroup" aria-label="高亮颜色">
      {HIGHLIGHT_COLOR_OPTIONS.map((option) => (
        <button
          key={option.color}
          type="button"
          onClick={() => onChange(option.color)}
          className={`${dimension} rounded border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
            value === option.color ? 'scale-110 border-indigo-600' : 'border-gray-300'
          }`}
          style={option.style}
          title={option.name}
          aria-label={`高亮颜色：${option.name}`}
          role="radio"
          aria-checked={value === option.color}
        />
      ))}
    </div>
  );
};

export default HighlightColorPicker;
