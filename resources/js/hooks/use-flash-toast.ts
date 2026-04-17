import { router } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';

type FlashShape = {
    success?: string | null;
    error?: string | null;
    info?: string | null;
    warning?: string | null;
};

type ToastType = 'success' | 'error' | 'info' | 'warning';

export function useFlashToast(): void {
    const lastFiredRef = useRef<string>('');

    useEffect(() => {
        const order: ToastType[] = ['success', 'error', 'warning', 'info'];

        const show = (flash: FlashShape | undefined | null): void => {
            if (!flash) {
                return;
            }

            for (const type of order) {
                const message = flash[type];
                if (!message) {
                    continue;
                }

                const fingerprint = `${type}:${message}`;
                if (lastFiredRef.current === fingerprint) {
                    continue;
                }

                lastFiredRef.current = fingerprint;
                toast[type](message);
                break;
            }
        };

        // Handle initial page flash (server-rendered first load)
        try {
            const el = document.getElementById('app');
            const raw = el?.dataset?.page;
            if (raw) {
                const parsed = JSON.parse(raw);
                show(parsed?.props?.flash as FlashShape | undefined);
            }
        } catch {
            // Ignore malformed initial page data
        }

        // Subsequent successful navigations
        return router.on('success', (event) => {
            const page = (event as CustomEvent).detail?.page as
                | { props?: { flash?: FlashShape } }
                | undefined;

            show(page?.props?.flash);
        });
    }, []);
}
