import { Head, Link } from '@inertiajs/react';
import {
    BookOpen,
    Building2,
    ClipboardList,
    FileText,
    Plane,
    ShoppingBag,
    Wallet,
} from 'lucide-react';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

const reports = [
    {
        href: '/admin/laporan/jamaah',
        label: 'Laporan Jamaah',
        description: 'Data jamaah terdaftar dan riwayat keberangkatan.',
        icon: ClipboardList,
    },
    {
        href: '/admin/laporan/keuangan',
        label: 'Laporan Keuangan',
        description: 'Pemasukan per periode + total sisa piutang.',
        icon: Wallet,
    },
    {
        href: '/admin/laporan/keberangkatan',
        label: 'Laporan Keberangkatan',
        description: 'Progress kuota dan status per grup keberangkatan.',
        icon: Building2,
    },
    {
        href: '/admin/laporan/dokumen',
        label: 'Laporan Dokumen',
        description: 'Status kelengkapan dokumen jamaah.',
        icon: FileText,
    },
    {
        href: '/admin/laporan/perlengkapan',
        label: 'Laporan Perlengkapan',
        description: 'Distribusi perlengkapan per jamaah.',
        icon: ShoppingBag,
    },
    {
        href: '/admin/keberangkatan',
        label: 'Manifest Keberangkatan',
        description: 'Cetak manifest — pilih keberangkatan, lalu klik "Manifest".',
        icon: Plane,
    },
];

export default function LaporanIndex() {
    return (
        <>
            <Head title="Laporan" />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex items-center gap-3">
                    <BookOpen className="size-6" />
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Pusat Laporan
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Unduh data CSV atau cetak langsung ke PDF (gunakan
                            fitur Print browser).
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {reports.map((r) => (
                        <Link key={r.href} href={r.href}>
                            <Card className="h-full transition-shadow hover:shadow-md">
                                <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                                    <r.icon className="size-6 text-primary-500" />
                                    <CardTitle>{r.label}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">
                                        {r.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}

LaporanIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Laporan', href: '/admin/laporan' },
    ],
};
