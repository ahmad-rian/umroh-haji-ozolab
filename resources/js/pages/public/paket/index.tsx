import PageHero from '@/components/public/page-hero';
import PublicPaketCard, {
    type PublicPaketCardProps,
} from '@/components/public/public-paket-card';
import SeoHead from '@/components/seo-head';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import PublicLayout from '@/layouts/public-layout';
import { cn } from '@/lib/utils';
import { Link, router } from '@inertiajs/react';
import { Filter, Package as PackageIcon, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';

type Option = { value: string; label: string };

type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: Array<{ url: string | null; label: string; active: boolean }>;
};

type Props = {
    pakets: Paginated<PublicPaketCardProps>;
    filters: {
        q: string;
        jenis: string;
        kategori: string;
        sort: string;
    };
    options: {
        jenis: Option[];
        kategori: Option[];
        sort: Option[];
    };
};

export default function PaketIndex({ pakets, filters, options }: Props) {
    const [q, setQ] = useState(filters.q);
    const [jenis, setJenis] = useState(filters.jenis);
    const [kategori, setKategori] = useState(filters.kategori);
    const [sort, setSort] = useState(filters.sort);

    const apply = (overrides: Partial<Props['filters']> = {}) => {
        router.get(
            '/paket',
            {
                q: (overrides.q ?? q) || undefined,
                jenis: (overrides.jenis ?? jenis) || undefined,
                kategori: (overrides.kategori ?? kategori) || undefined,
                sort: overrides.sort ?? sort,
            },
            { preserveState: true, preserveScroll: false, replace: true },
        );
    };

    useEffect(() => {
        setQ(filters.q);
        setJenis(filters.jenis);
        setKategori(filters.kategori);
        setSort(filters.sort);
    }, [filters.q, filters.jenis, filters.kategori, filters.sort]);

    const hasFilter =
        filters.q !== '' ||
        filters.jenis !== '' ||
        filters.kategori !== '' ||
        filters.sort !== 'harga_asc';

    const resetFilters = () => {
        setQ('');
        setJenis('');
        setKategori('');
        setSort('harga_asc');
        router.get('/paket', {}, { preserveState: false });
    };

    return (
        <>
            <SeoHead
                title="Paket Umroh & Haji"
                description={`Pilih dari ${pakets.total} paket umroh dan haji terpercaya. Tersedia paket ekonomi hingga VIP dengan hotel dekat Masjidil Haram, pembimbing bersertifikat, dan harga transparan.`}
                url={`${window.location.origin}/paket`}
                type="website"
                jsonLd={{
                    '@context': 'https://schema.org',
                    '@type': 'CollectionPage',
                    name: 'Paket Umroh & Haji',
                    description: 'Katalog lengkap paket umroh dan haji dengan berbagai pilihan kategori dan harga.',
                    url: `${window.location.origin}/paket`,
                }}
            />

            <PageHero
                eyebrow="Katalog Lengkap"
                title="Paket Umroh & Haji"
                subtitle="Pilih paket yang paling sesuai dengan kebutuhan, jadwal, dan anggaran keluarga Anda."
            />

            <section className="py-10 sm:py-14">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            apply();
                        }}
                        className="mb-6 rounded-2xl border border-sandstone-200 bg-white p-4 shadow-sm dark:border-sandstone-800 dark:bg-sandstone-900"
                    >
                        <div className="flex flex-col gap-3 md:flex-row md:items-end">
                            <div className="flex-1">
                                <label className="mb-1.5 block text-xs font-medium text-sandstone-600 dark:text-sandstone-400">
                                    Cari Paket
                                </label>
                                <div className="relative">
                                    <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-sandstone-400" />
                                    <Input
                                        value={q}
                                        onChange={(e) => setQ(e.target.value)}
                                        placeholder="Nama paket, maskapai..."
                                        className="pl-9"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 sm:flex sm:gap-2 md:grid-cols-none">
                                <FilterPills
                                    value={jenis}
                                    options={options.jenis}
                                    onChange={(v) => {
                                        setJenis(v);
                                        apply({ jenis: v });
                                    }}
                                    label="Jenis"
                                />
                                <SelectField
                                    value={kategori}
                                    onChange={(v) => {
                                        setKategori(v);
                                        apply({ kategori: v });
                                    }}
                                    options={options.kategori}
                                    label="Kategori"
                                />
                                <SelectField
                                    value={sort}
                                    onChange={(v) => {
                                        setSort(v);
                                        apply({ sort: v });
                                    }}
                                    options={options.sort}
                                    label="Urutkan"
                                />
                            </div>

                            <div className="flex gap-2">
                                <Button type="submit">
                                    <Filter className="size-4" />
                                    Terapkan
                                </Button>
                                {hasFilter && (
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        onClick={resetFilters}
                                    >
                                        <X className="size-4" />
                                        Reset
                                    </Button>
                                )}
                            </div>
                        </div>
                    </form>

                    <div className="mb-4 flex items-center justify-between text-sm text-sandstone-600 dark:text-sandstone-400">
                        <span>
                            Menampilkan <strong>{pakets.data.length}</strong>{' '}
                            dari <strong>{pakets.total}</strong> paket
                        </span>
                        <span className="text-xs">
                            Halaman {pakets.current_page} / {pakets.last_page}
                        </span>
                    </div>

                    {pakets.data.length === 0 ? (
                        <EmptyState onReset={resetFilters} />
                    ) : (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {pakets.data.map((p) => (
                                <PublicPaketCard key={p.id} paket={p} />
                            ))}
                        </div>
                    )}

                    {pakets.last_page > 1 && (
                        <Pagination paginator={pakets} />
                    )}
                </div>
            </section>
        </>
    );
}

PaketIndex.layout = (page: React.ReactNode) => (
    <PublicLayout>{page}</PublicLayout>
);

function FilterPills({
    value,
    options,
    onChange,
    label,
}: {
    value: string;
    options: Option[];
    onChange: (v: string) => void;
    label: string;
}) {
    return (
        <div className="hidden sm:block">
            <label className="mb-1.5 block text-xs font-medium text-sandstone-600 dark:text-sandstone-400">
                {label}
            </label>
            <div className="flex flex-wrap gap-1">
                {options.map((opt) => (
                    <button
                        key={opt.value || 'all'}
                        type="button"
                        onClick={() => onChange(opt.value)}
                        className={cn(
                            'rounded-full border px-3 py-1.5 text-xs font-medium transition',
                            value === opt.value
                                ? 'border-primary-600 bg-primary-600 text-white'
                                : 'border-sandstone-200 bg-white text-sandstone-700 hover:bg-sandstone-50 dark:border-sandstone-700 dark:bg-sandstone-800 dark:text-sandstone-200',
                        )}
                    >
                        {opt.label}
                    </button>
                ))}
            </div>
        </div>
    );
}

function SelectField({
    value,
    onChange,
    options,
    label,
}: {
    value: string;
    onChange: (v: string) => void;
    options: Option[];
    label: string;
}) {
    return (
        <div>
            <label className="mb-1.5 block text-xs font-medium text-sandstone-600 dark:text-sandstone-400">
                {label}
            </label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs focus:ring-1 focus:ring-ring focus:outline-none"
            >
                {options.map((opt) => (
                    <option key={opt.value || 'default'} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
}

function EmptyState({ onReset }: { onReset: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-sandstone-200 bg-white py-16 text-center dark:border-sandstone-800 dark:bg-sandstone-900">
            <div className="flex size-16 items-center justify-center rounded-full bg-sandstone-100 dark:bg-sandstone-800">
                <PackageIcon className="size-7 text-sandstone-400" />
            </div>
            <h3 className="mt-4 text-base font-semibold">
                Tidak ada paket yang cocok
            </h3>
            <p className="mt-1 max-w-sm text-sm text-sandstone-500 dark:text-sandstone-400">
                Coba ubah filter atau kata kunci pencarian untuk menemukan
                paket yang sesuai.
            </p>
            <Button className="mt-5" variant="outline" onClick={onReset}>
                <X className="size-4" />
                Reset Filter
            </Button>
        </div>
    );
}

function Pagination({
    paginator,
}: {
    paginator: Paginated<PublicPaketCardProps>;
}) {
    return (
        <div className="mt-10 flex flex-wrap justify-center gap-1">
            {paginator.links.map((link, i) => {
                const label = link.label
                    .replace('&laquo;', '‹')
                    .replace('&raquo;', '›')
                    .replace('Previous', '‹')
                    .replace('Next', '›');

                if (!link.url) {
                    return (
                        <span
                            key={i}
                            className="inline-flex h-9 min-w-9 cursor-not-allowed items-center justify-center rounded-md px-3 text-sm text-sandstone-300 dark:text-sandstone-600"
                            dangerouslySetInnerHTML={{ __html: label }}
                        />
                    );
                }

                return (
                    <Link
                        key={i}
                        href={link.url}
                        preserveScroll={false}
                        className={cn(
                            'inline-flex h-9 min-w-9 items-center justify-center rounded-md px-3 text-sm font-medium transition',
                            link.active
                                ? 'bg-primary-600 text-white shadow-sm'
                                : 'text-sandstone-700 hover:bg-sandstone-100 dark:text-sandstone-200 dark:hover:bg-sandstone-800',
                        )}
                        dangerouslySetInnerHTML={{ __html: label }}
                    />
                );
            })}
        </div>
    );
}
