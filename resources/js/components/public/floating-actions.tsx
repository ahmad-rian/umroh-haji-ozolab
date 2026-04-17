import { cn } from '@/lib/utils';
import type { SharedData } from '@/types/auth';
import { usePage } from '@inertiajs/react';
import { ArrowUp, X } from 'lucide-react';
import { useEffect, useState } from 'react';

function WhatsAppIcon({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className={className}
        >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );
}

export default function FloatingActions() {
    const { siteSettings } = usePage<SharedData>().props;
    const wa = siteSettings?.wa_admin_number?.replace(/\D/g, '') ?? '';
    const companyName =
        siteSettings?.company_name?.trim() || 'Haramain Travel';

    const [showTop, setShowTop] = useState(false);
    const [waOpen, setWaOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setShowTop(window.scrollY > 400);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollTop = () =>
        window.scrollTo({ top: 0, behavior: 'smooth' });

    const waMsg = encodeURIComponent(
        'Assalamualaikum, saya ingin bertanya tentang paket umroh / haji',
    );

    return (
        <>
            {/* Scroll-to-top */}
            <button
                type="button"
                onClick={scrollTop}
                aria-label="Kembali ke atas"
                className={cn(
                    'fixed right-5 bottom-24 z-40 inline-flex size-11 items-center justify-center rounded-full border border-zinc-200 bg-white/95 text-zinc-700 shadow-lg backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-300 hover:text-primary-700 sm:right-8 sm:size-12 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-300 dark:hover:border-primary-700 dark:hover:text-primary-300',
                    showTop
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-4 opacity-0',
                )}
            >
                <ArrowUp className="size-4 sm:size-5" />
            </button>

            {/* WhatsApp chat bubble */}
            {wa && (
                <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3 sm:right-8 sm:bottom-8">
                    {/* Expanded card */}
                    {waOpen && (
                        <div className="animate-in fade-in slide-in-from-bottom-2 w-72 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl duration-200 dark:border-zinc-700 dark:bg-zinc-900">
                            <div className="flex items-center gap-3 bg-gradient-to-br from-emerald-600 to-emerald-700 px-4 py-3.5 text-white">
                                <div className="relative">
                                    <span className="flex size-10 items-center justify-center rounded-full bg-white/15 ring-2 ring-white/30 backdrop-blur">
                                        <WhatsAppIcon className="size-5" />
                                    </span>
                                    <span className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-emerald-600 bg-emerald-400" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-semibold leading-tight">
                                        Admin {companyName}
                                    </p>
                                    <p className="flex items-center gap-1 text-[11px] text-emerald-100">
                                        <span className="size-1.5 rounded-full bg-emerald-300" />
                                        Online — siap menjawab
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setWaOpen(false)}
                                    aria-label="Tutup"
                                    className="inline-flex size-7 items-center justify-center rounded-full text-emerald-100 transition hover:bg-white/10 hover:text-white"
                                >
                                    <X className="size-4" />
                                </button>
                            </div>
                            <div className="p-4">
                                <div className="rounded-xl bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                                    <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                                        Assalamualaikum 👋
                                    </p>
                                    <p className="mt-0.5">
                                        Ada yang bisa kami bantu seputar paket
                                        umroh atau haji?
                                    </p>
                                </div>
                                <a
                                    href={`https://wa.me/${wa}?text=${waMsg}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:from-emerald-500 hover:to-emerald-400"
                                >
                                    <WhatsAppIcon className="size-4" />
                                    Mulai Chat
                                </a>
                                <p className="mt-2 text-center text-[10px] text-zinc-400">
                                    Respon cepat pada jam kerja.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Bubble trigger */}
                    <button
                        type="button"
                        onClick={() => setWaOpen((v) => !v)}
                        aria-label={waOpen ? 'Tutup chat' : 'Buka chat WhatsApp'}
                        className="group relative inline-flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-xl shadow-emerald-500/30 transition hover:scale-105 hover:from-emerald-400 hover:to-emerald-500 sm:size-16"
                    >
                        {/* Pulse ring */}
                        {!waOpen && (
                            <>
                                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-30" />
                                <span className="absolute inset-0 animate-pulse rounded-full bg-emerald-400/20" />
                            </>
                        )}
                        {waOpen ? (
                            <X className="relative size-6 sm:size-7" />
                        ) : (
                            <WhatsAppIcon className="relative size-6 sm:size-7" />
                        )}

                        {/* Notification badge */}
                        {!waOpen && (
                            <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-white dark:ring-zinc-950">
                                1
                            </span>
                        )}
                    </button>
                </div>
            )}
        </>
    );
}
