import { useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { formatNumber, parseRupiah } from '@/lib/currency';
import { cn } from '@/lib/utils';

type CurrencyInputProps = {
    value: number | null | undefined;
    onChange: (value: number) => void;
    id?: string;
    name?: string;
    placeholder?: string;
    disabled?: boolean;
    className?: string;
    'aria-invalid'?: boolean;
};

export function CurrencyInput({
    value,
    onChange,
    id,
    name,
    placeholder = '0',
    disabled,
    className,
    ...rest
}: CurrencyInputProps) {
    const handleChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const parsed = parseRupiah(e.target.value);
            onChange(parsed);
        },
        [onChange],
    );

    const display = value != null && value !== 0 ? formatNumber(value) : '';

    return (
        <div className={cn('relative', className)}>
            <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground select-none">
                Rp
            </span>
            <Input
                id={id}
                name={name}
                type="text"
                inputMode="numeric"
                value={display}
                onChange={handleChange}
                placeholder={placeholder}
                disabled={disabled}
                className="pl-9"
                {...rest}
            />
        </div>
    );
}
