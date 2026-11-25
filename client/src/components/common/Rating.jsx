import React from 'react';
import { Star } from 'lucide-react';

export default function Rating({ value = 0, count, showCount = true, size = 'sm' }) {
  const stars = [1, 2, 3, 4, 5];
  const sizeMap = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
  };

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center">
        {stars.map((star) => (
          <Star
            key={star}
            className={`${sizeMap[size]} ${
              star <= Math.round(value)
                ? 'text-amber-400 fill-amber-400'
                : 'text-gray-200'
            }`}
          />
        ))}
      </div>
      <span className="text-xs font-semibold text-gray-700">{value.toFixed(1)}</span>
      {showCount && count !== undefined && (
        <span className="text-xs text-gray-400">({count})</span>
      )}
    </div>
  );
}
