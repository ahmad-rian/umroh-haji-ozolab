import { cn } from '@/lib/utils';

export type StatusTone =
    | 'success'
    | 'warning'
    | 'danger'
    | 'info'
    | 'neutral'
    | 'primary';

type StatusBadgeProps = {
    tone?: StatusTone;
    children: React.ReactNode;
    className?: string;
};

const toneClasses: Record<StatusTone, string> = {
    success:
        'bg-primary-100 text-primary-800 ring-primary-200 dark:bg-primary-900/40 dark:text-primary-200 dark:ring-primary-800',
    warning:
        'bg-marble-200 text-marble-800 ring-marble-300 dark:bg-marble-900/40 dark:text-marble-300 dark:ring-marble-800',
    danger: 'bg-red-100 text-red-800 ring-red-200 dark:bg-red-900/40 dark:text-red-200 dark:ring-red-900',
    info: 'bg-secondary-100 text-secondary-800 ring-secondary-200 dark:bg-secondary-900/40 dark:text-secondary-200 dark:ring-secondary-800',
    neutral:
        'bg-sandstone-100 text-sandstone-700 ring-sandstone-200 dark:bg-sandstone-800 dark:text-sandstone-200 dark:ring-sandstone-700',
    primary:
        'bg-primary-500/10 text-primary-700 ring-primary-500/30 dark:text-primary-300',
};

export function StatusBadge({
    tone = 'neutral',
    children,
    className,
}: StatusBadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
                toneClasses[tone],
                className,
            )}
        >
            {children}
        </span>
    );
}
