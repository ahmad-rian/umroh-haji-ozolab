import PageHero from '@/components/public/page-hero';
import SeoHead from '@/components/seo-head';
import { Button } from '@/components/ui/button';
import PublicLayout from '@/layouts/public-layout';
import type { SharedData } from '@/types/auth';
import { usePage } from '@inertiajs/react';
import {
    Banknote,
    Building2,
    Clock,
    Copy,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
} from 'lucide-react';
import { toast } from 'sonner';
import type { ComponentType, SVGProps } from 'react';

export default function Kontak() {
    const { siteSettings } = usePage<SharedData>().props;

    const companyName =
        siteSettings?.company_name?.trim() || 'Haramain Travel';
    const address = siteSettings?.company_address?.trim();
    const phone = siteSettings?.company_phone?.trim();
    const email = siteSettings?.company_email?.trim();
    const wa = siteSettings?.wa_admin_number?.replace(/\D/g, '') ?? '';
    const bankName = siteSettings?.bank_name?.trim();
    const bankNumber = siteSettings?.bank_account_number?.trim();
    const bankHolder = siteSettings?.bank_account_name?.trim();

    const copy = (text: string, label: string) => {
        navigator.clipboard.writeText(text).then(
            () => toast.success(`${label} disalin ke clipboard`),
            () => toast.error('Gagal menyalin'),
        );
    };

    const contactJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'TravelAgency',
        name: companyName,
        url: window.location.origin,
        ...(address && {
            address: {
                '@type': 'PostalAddress',
                streetAddress: address,
                addressCountry: 'ID',
            },
        }),
        ...(phone && { telephone: phone }),
        ...(email && { email }),
    };

    return (
        <>
            <SeoHead
                title={`Kontak — ${companyName}`}
                description={`Hubungi ${companyName} untuk konsultasi paket umroh dan haji. ${phone ? `Telepon: ${phone}. ` : ''}${email ? `Email: ${email}. ` : ''}${address ? `Alamat: ${address}.` : ''}`}
                url={`${window.location.origin}/kontak`}
                jsonLd={contactJsonLd}
            />

            <PageHero
                eyebrow="Hubungi Kami"
                title="Kami Siap Membantu"
                subtitle="Konsultasi paket, pertanyaan, atau kerja sama? Silakan hubungi admin kami."
            />

            <section className="py-12 sm:py-16">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-6 lg:grid-cols-3">
                        {wa && (
                            <ContactCard
                                icon={MessageCircle}
                                label="WhatsApp"
                                value={`+${wa}`}
                                action={{
                                    href: `https://wa.me/${wa}`,
                                    label: 'Chat Sekarang',
                                    external: true,
                                }}
                                accent="from-emerald-500 to-emerald-600"
                            />
                        )}
                        {phone && (
                            <ContactCard
                                icon={Phone}
                                label="Telepon"
                                value={phone}
                                action={{
                                    href: `tel:${phone.replace(/\s/g, '')}`,
                                    label: 'Telepon',
                                }}
                                accent="from-primary-500 to-primary-600"
                            />
                        )}
                        {email && (
                            <ContactCard
                                icon={Mail}
                                label="Email"
                                value={email}
                                action={{
                                    href: `mailto:${email}`,
                                    label: 'Kirim Email',
                                }}
                                accent="from-secondary-500 to-secondary-600"
                            />
                        )}
                    </div>

                    <div className="mt-6 grid gap-6 lg:grid-cols-5">
                        {address && (
                            <div className="rounded-2xl border border-sandstone-200 bg-white p-6 shadow-sm lg:col-span-3 dark:border-sandstone-800 dark:bg-sandstone-900">
                                <div className="flex items-start gap-4">
                                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 text-white shadow-sm">
                                        <Building2 className="size-6" />
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="text-lg font-semibold">
                                            Kantor Kami
                                        </h2>
                                        <p className="mt-2 flex items-start gap-2 text-sm text-sandstone-700 dark:text-sandstone-300">
                                            <MapPin className="mt-0.5 size-4 shrink-0 text-primary-500" />
                                            {address}
                                        </p>
                                        <p className="mt-3 flex items-center gap-2 text-xs text-sandstone-500 dark:text-sandstone-400">
                                            <Clock className="size-4" />
                                            Senin – Sabtu · 09.00 – 17.00 WIB
                                        </p>
                                        <Button
                                            asChild
                                            variant="outline"
                                            size="sm"
                                            className="mt-4"
                                        >
                                            <a
                                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                                    address,
                                                )}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <MapPin className="size-4" />
                                                Lihat di Peta
                                            </a>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {bankName && bankNumber && (
                            <div className="rounded-2xl border border-sandstone-200 bg-white p-6 shadow-sm lg:col-span-2 dark:border-sandstone-800 dark:bg-sandstone-900">
                                <div className="flex items-start gap-4">
                                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500 to-primary-500 text-white shadow-sm">
                                        <Banknote className="size-6" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h2 className="text-lg font-semibold">
                                            Rekening Pembayaran
                                        </h2>
                                        <p className="mt-1 text-sm font-semibold text-primary-700 dark:text-primary-300">
                                            {bankName}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                copy(
                                                    bankNumber,
                                                    'Nomor rekening',
                                                )
                                            }
                                            className="mt-2 flex w-full items-center justify-between gap-2 rounded-lg border border-sandstone-200 bg-marble-50/60 px-3 py-2 text-left font-mono text-sm tracking-wider hover:bg-marble-100 dark:border-sandstone-700 dark:bg-sandstone-800/40 dark:hover:bg-sandstone-700/40"
                                        >
                                            <span className="truncate">
                                                {bankNumber}
                                            </span>
                                            <Copy className="size-3.5 shrink-0 text-sandstone-500" />
                                        </button>
                                        {bankHolder && (
                                            <p className="mt-2 text-xs text-sandstone-500 dark:text-sandstone-400">
                                                a.n. {bankHolder}
                                            </p>
                                        )}
                                        <p className="mt-3 rounded-md bg-amber-50 p-2 text-[11px] text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
                                            Konfirmasikan setiap pembayaran ke
                                            admin WhatsApp untuk verifikasi.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {wa && (
                        <div className="mt-10 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center text-white shadow-lg">
                            <MessageCircle className="mx-auto size-12 opacity-80" />
                            <h2 className="mt-4 text-2xl font-semibold">
                                Konsultasi Langsung via WhatsApp
                            </h2>
                            <p className="mx-auto mt-2 max-w-xl text-sm text-emerald-100">
                                Tim admin siap menjawab pertanyaan Anda seputar
                                paket, jadwal, harga, dan prosedur booking.
                                Respons cepat jam kerja.
                            </p>
                            <a
                                href={`https://wa.me/${wa}?text=${encodeURIComponent(
                                    'Assalamualaikum, saya ingin konsultasi paket umroh / haji',
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-emerald-700 shadow-xl transition hover:bg-marble-100"
                            >
                                <MessageCircle className="size-4" />
                                Mulai Chat
                            </a>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}

Kontak.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

function ContactCard({
    icon: Icon,
    label,
    value,
    action,
    accent,
}: {
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    label: string;
    value: string;
    action: { href: string; label: string; external?: boolean };
    accent: string;
}) {
    return (
        <div className="rounded-2xl border border-sandstone-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-sandstone-800 dark:bg-sandstone-900">
            <div
                className={`inline-flex size-12 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-sm`}
            >
                <Icon className="size-6" />
            </div>
            <p className="mt-4 text-xs font-semibold tracking-widest text-sandstone-500 uppercase dark:text-sandstone-400">
                {label}
            </p>
            <p className="mt-1 break-all text-base font-semibold">{value}</p>
            <a
                href={action.href}
                target={action.external ? '_blank' : undefined}
                rel={action.external ? 'noopener noreferrer' : undefined}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 transition hover:text-primary-900 dark:text-primary-300"
            >
                {action.label} →
            </a>
        </div>
    );
}
