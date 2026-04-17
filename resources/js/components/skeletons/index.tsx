import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

export function TableSkeleton({
    rows = 8,
    cols = 5,
    className,
}: {
    rows?: number;
    cols?: number;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'overflow-hidden rounded-xl border border-sandstone-200 dark:border-sandstone-800',
                className,
            )}
        >
            {/* Header */}
            <div className="flex gap-4 border-b border-sandstone-200 bg-sandstone-50/50 px-4 py-3 dark:border-sandstone-800 dark:bg-sandstone-900/30">
                {Array.from({ length: cols }).map((_, i) => (
                    <Skeleton
                        key={i}
                        className={cn(
                            'h-4',
                            i === 0 ? 'w-32' : i === cols - 1 ? 'w-16' : 'w-24',
                        )}
                    />
                ))}
            </div>
            {/* Rows */}
            <div className="divide-y divide-sandstone-100 dark:divide-sandstone-800">
                {Array.from({ length: rows }).map((_, r) => (
                    <div key={r} className="flex items-center gap-4 px-4 py-3.5">
                        {Array.from({ length: cols }).map((_, c) => (
                            <Skeleton
                                key={c}
                                className={cn(
                                    'h-4',
                                    c === 0
                                        ? 'w-32'
                                        : c === cols - 1
                                          ? 'w-16'
                                          : 'w-24',
                                    c === 0 && 'h-9 w-9 rounded-full',
                                )}
                            />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

export function CardGridSkeleton({
    count = 6,
    aspect = 'video',
    className,
}: {
    count?: number;
    aspect?: 'video' | 'square' | 'photo';
    className?: string;
}) {
    const aspectCls =
        aspect === 'square'
            ? 'aspect-square'
            : aspect === 'photo'
              ? 'aspect-[4/3]'
              : 'aspect-video';

    return (
        <div
            className={cn(
                'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3',
                className,
            )}
        >
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    className="overflow-hidden rounded-2xl border border-sandstone-200 bg-white dark:border-sandstone-800 dark:bg-sandstone-900"
                >
                    <Skeleton className={cn('w-full rounded-none', aspectCls)} />
                    <div className="space-y-3 p-5">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-3 w-full" />
                        <Skeleton className="h-3 w-5/6" />
                        <div className="flex items-end justify-between border-t border-sandstone-100 pt-3 dark:border-sandstone-800">
                            <div className="space-y-1">
                                <Skeleton className="h-2.5 w-12" />
                                <Skeleton className="h-5 w-24" />
                            </div>
                            <Skeleton className="h-8 w-16 rounded-lg" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export function FormSkeleton({
    fields = 6,
    className,
}: {
    fields?: number;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'rounded-2xl border border-sandstone-200 bg-white p-6 shadow-sm dark:border-sandstone-800 dark:bg-sandstone-900',
                className,
            )}
        >
            <div className="grid gap-5 sm:grid-cols-2">
                {Array.from({ length: fields }).map((_, i) => (
                    <div key={i} className="space-y-2">
                        <Skeleton className="h-3 w-24" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                ))}
            </div>
            <div className="mt-6 flex justify-end gap-2">
                <Skeleton className="h-9 w-20 rounded-lg" />
                <Skeleton className="h-9 w-28 rounded-lg" />
            </div>
        </div>
    );
}

export function StatsRowSkeleton({
    count = 4,
    className,
}: {
    count?: number;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'grid grid-cols-2 gap-4 lg:grid-cols-4',
                className,
            )}
        >
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    className="rounded-2xl border border-sandstone-200 bg-white p-5 dark:border-sandstone-800 dark:bg-sandstone-900"
                >
                    <Skeleton className="size-10 rounded-xl" />
                    <Skeleton className="mt-4 h-7 w-20" />
                    <Skeleton className="mt-2 h-3 w-28" />
                </div>
            ))}
        </div>
    );
}

export function ListSkeleton({
    count = 5,
    className,
}: {
    count?: number;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'divide-y divide-sandstone-100 rounded-xl border border-sandstone-200 dark:divide-sandstone-800 dark:border-sandstone-800',
                className,
            )}
        >
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3.5">
                    <Skeleton className="size-10 rounded-full" />
                    <div className="flex-1 space-y-1.5">
                        <Skeleton className="h-3.5 w-2/5" />
                        <Skeleton className="h-3 w-1/3" />
                    </div>
                    <Skeleton className="h-7 w-16 rounded-md" />
                </div>
            ))}
        </div>
    );
}
