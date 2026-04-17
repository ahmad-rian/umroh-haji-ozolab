import { formatRupiah, formatRupiahCompact } from '@/lib/currency';
import { cn } from '@/lib/utils';

type CurrencyDisplayProps = {
    amount: number | null | undefined;
    compact?: boolean;
    className?: string;
    muted?: boolean;
};

export function CurrencyDisplay({
    amount,
    compact = false,
    className,
    muted = false,
}: CurrencyDisplayProps) {
    if (amount == null) {
        return (
            <span className={cn('text-muted-foreground', className)}>-</span>
        );
    }

    return (
        <span
            className={cn(
                'tabular-nums',
                muted && 'text-muted-foreground',
                className,
            )}
        >
            {compact ? formatRupiahCompact(amount) : formatRupiah(amount)}
        </span>
    );
}
