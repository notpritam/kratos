import React from 'react';
import { Star } from 'lucide-react';

interface ReviewStarsProps {
  rating: number;
  numReviews?: number;
  size?: number;
  showCount?: boolean;
}

const ReviewStars: React.FC<ReviewStarsProps> = ({ rating, numReviews, size = 16, showCount = true }) => {
  return (
    <div className="stars" style={{ alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={star <= Math.round(rating) ? 'star' : 'star-empty'}
          fill={star <= Math.round(rating) ? 'var(--color-accent)' : 'none'}
          strokeWidth={1.5}
        />
      ))}
      {showCount && numReviews !== undefined && (
        <span
          style={{
            marginLeft: 8,
            fontSize: '0.8rem',
            color: 'var(--color-text-light)',
            fontWeight: 400,
          }}
        >
          ({numReviews})
        </span>
      )}
    </div>
  );
};

export default ReviewStars;
