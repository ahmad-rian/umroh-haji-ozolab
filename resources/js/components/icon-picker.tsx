import * as Lucide from 'lucide-react';
import { createElement } from 'react';
import { LAYANAN_ICON_OPTIONS } from '@/types';

const toPascal = (s: string) =>
    s
        .split('-')
        .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
        .join('');

type LucideIconProps = {
    name?: string | null;
    className?: string;
    fallback?: React.ReactNode;
};

export function LucideIcon({
    name,
    className,
    fallback = null,
}: LucideIconProps) {
    if (!name) {
        return <>{fallback}</>;
    }

    const component = (Lucide as unknown as Record<string, Lucide.LucideIcon>)[
        toPascal(name)
    ];

    if (!component) {
        return <>{fallback}</>;
    }

    return createElement(component, { className });
}

type IconPickerProps = {
    value?: string | null;
    onChange: (icon: string) => void;
};

export function IconPicker({ value, onChange }: IconPickerProps) {
    return (
        <div className="grid grid-cols-6 gap-2 sm:grid-cols-10">
            {LAYANAN_ICON_OPTIONS.map((name) => {
                const active = value === name;

                return (
                    <button
                        key={name}
                        type="button"
                        onClick={() => onChange(name)}
                        title={name}
                        className={`flex aspect-square items-center justify-center rounded-md border transition ${
                            active
                                ? 'border-primary-500 bg-primary-500/10 text-primary-700 dark:text-primary-300'
                                : 'border-border bg-card text-muted-foreground hover:border-primary-300 hover:text-foreground'
                        }`}
                    >
                        <LucideIcon name={name} className="size-4" />
                    </button>
                );
            })}
        </div>
    );
}
