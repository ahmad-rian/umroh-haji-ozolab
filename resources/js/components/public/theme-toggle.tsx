import { useAppearance } from '@/hooks/use-appearance';
import { cn } from '@/lib/utils';
import { Monitor, Moon, Sun } from 'lucide-react';

type Option = {
    value: 'light' | 'dark' | 'system';
    icon: typeof Sun;
    label: string;
};

const options: Option[] = [
    { value: 'light', icon: Sun, label: 'Terang' },
    { value: 'dark', icon: Moon, label: 'Gelap' },
    { value: 'system', icon: Monitor, label: 'Sistem' },
];

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
    const { appearance, updateAppearance } = useAppearance();

    if (compact) {
        const next = appearance === 'dark' ? 'light' : 'dark';
        const Icon = appearance === 'dark' ? Sun : Moon;

        return (
            <button
                type="button"
                onClick={() => updateAppearance(next)}
                aria-label={`Ganti tema ke ${next === 'dark' ? 'gelap' : 'terang'}`}
                className="group inline-flex size-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:border-primary-300 hover:text-primary-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-primary-700 dark:hover:text-primary-300"
            >
                <Icon className="size-4 transition-transform group-hover:scale-110" />
            </button>
        );
    }

    return (
        <div className="inline-flex items-center gap-0.5 rounded-full border border-zinc-200 bg-white p-0.5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
            {options.map((opt) => {
                const active = appearance === opt.value;

                return (
                    <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateAppearance(opt.value)}
                        aria-label={opt.label}
                        title={opt.label}
                        className={cn(
                            'inline-flex size-8 items-center justify-center rounded-full transition',
                            active
                                ? 'bg-gradient-to-br from-primary-500 to-secondary-500 text-white shadow-sm'
                                : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200',
                        )}
                    >
                        <opt.icon className="size-3.5" />
                    </button>
                );
            })}
        </div>
    );
}
