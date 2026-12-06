import React, { useState } from 'react';
import { Star } from 'lucide-react';
import Button from './Button';

interface RatingProps {
  maxStars?: number;
  initialRating?: number;
  value?: number;
  size?: 'sm' | 'md' | 'lg';
  readonly?: boolean;
  onChange?: (rating: number) => void;
  className?: string;
}

const Rating: React.FC<RatingProps> = ({
  maxStars = 5,
  initialRating = 0,
  value,
  size = 'md',
  readonly = false,
  onChange,
  className = '',
}) => {
  const [hover, setHover] = useState(0);
  const currentRating = value !== undefined ? value : initialRating;
  const displayRating = hover || currentRating;
  const sizeMap = { sm: 'w-4 h-4', md: 'w-5 h-5', lg: 'w-7 h-7' };

  return (
    <div
      className={`flex items-center gap-0.5 ${className}`}
      role="group"
      aria-label={readonly ? `评分 ${currentRating} / ${maxStars}` : '评分'}
      onMouseLeave={() => !readonly && setHover(0)}
    >
      {Array.from({ length: maxStars }, (_, i) => i + 1).map((star) => (
        <Button
          variant="ghost"
          key={star}
          type="button"
          disabled={readonly}
          aria-label={`${star} 星`}
          aria-pressed={!readonly ? star === currentRating : undefined}
          onClick={() => !readonly && onChange?.(star)}
          onMouseEnter={() => !readonly && setHover(star)}
          onFocus={() => !readonly && setHover(star)}
          onBlur={() => !readonly && setHover(0)}
          className={`${readonly ? 'cursor-default' : 'cursor-pointer'} h-11 w-11 p-0 transition-colors disabled:opacity-100`}
        >
          <Star
            aria-hidden="true"
            className={`${sizeMap[size]} ${
              star <= displayRating ? 'fill-yellow-400 text-yellow-400' : 'text-text-muted dark:text-gray-600'
            }`}
          />
        </Button>
      ))}
      {currentRating > 0 && (
        <span className="ml-2 text-sm text-text-muted" aria-live="polite">
          {currentRating}/{maxStars}
        </span>
      )}
    </div>
  );
};

export default Rating;
