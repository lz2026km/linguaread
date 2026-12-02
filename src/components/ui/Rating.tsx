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
}

const Rating: React.FC<RatingProps> = ({ maxStars = 5, initialRating = 0, value, size = 'md', readonly = false, onChange }) => {
  const [hover, setHover] = useState(0);
  const currentRating = value !== undefined ? value : initialRating;
  const sizeMap = { sm: 'w-4 h-4', md: 'w-5 h-5', lg: 'w-7 h-7' };

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: maxStars }, (_, i) => i + 1).map((star) => (
        <Button variant="ghost" key={star} type="button" disabled={readonly} onClick={() => !readonly && onChange?.(star)} onMouseEnter={() => !readonly && setHover(star)} onMouseLeave={() => !readonly && setHover(0)} className={`${readonly ? 'cursor-default' : 'cursor-pointer'} transition-colors`}>
          <Star className={`${sizeMap[size]} ${star <= (hover || currentRating) ? 'fill-yellow-400 text-yellow-400' : 'text-text-muted dark:text-gray-600'}`} />
        </Button>
      ))}
      {currentRating > 0 && <span className="ml-2 text-sm text-text-muted">{currentRating}/{maxStars}</span>}
    </div>
  );
};

export default Rating;