import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

type StarRatingProps = {
    value: number;
    max?: number;
    size?: 'sm' | 'md';
    className?: string;
};

export function StarRating({
    value,
    max = 5,
    size = 'md',
    className,
}: StarRatingProps) {
    const sz = size === 'sm' ? 'size-3.5' : 'size-4';

    return (
        <div
            className={cn('inline-flex items-center gap-0.5', className)}
            aria-label={`${value} dari ${max} bintang`}
        >
            {Array.from({ length: max }).map((_, i) => (
                <Star
                    key={i}
                    className={cn(
                        sz,
                        i < value
                            ? 'fill-marble-500 text-marble-500'
                            : 'text-sandstone-300 dark:text-sandstone-700',
                    )}
                />
            ))}
        </div>
    );
}
