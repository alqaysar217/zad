import { Star, StarHalf } from 'lucide-react';
import { cn } from '@/lib/utils';

type RatingProps = {
  rating: number;
  totalStars?: number;
  size?: number;
  className?: string;
  iconClassName?: string;
  showCount?: boolean;
  reviewCount?: number;
};

export function Rating({
  rating,
  totalStars = 5,
  size = 16,
  className,
  iconClassName,
  showCount = false,
  reviewCount = 0
}: RatingProps) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = totalStars - fullStars - (halfStar ? 1 : 0);

  return (
    <div className={cn('flex items-center gap-1 text-accent', className)}>
      {[...Array(fullStars)].map((_, i) => (
        <Star
          key={`full-${i}`}
          size={size}
          className={cn('fill-current', iconClassName)}
        />
      ))}
      {halfStar && <StarHalf size={size} className={cn('fill-current', iconClassName)} />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star
          key={`empty-${i}`}
          size={size}
          className={cn('fill-muted', iconClassName)}
        />
      ))}
      {showCount && reviewCount > 0 && (
         <span className="text-xs text-muted-foreground ml-1">({reviewCount})</span>
      )}
    </div>
  );
}
