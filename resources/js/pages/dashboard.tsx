import { Head } from '@inertiajs/react';
import {
    CalendarClock,
    FileText,
    HandCoins,
    Handshake,
    Package,
    Plane,
    TrendingUp,
    Users,
} from 'lucide-react';
import { useMemo } from 'react';
import type { ComponentType } from 'react';
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Legend,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import { CurrencyDisplay } from '@/components/currency-display';
import { StatusBadge } from '@/components/status-badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { formatRupiah, formatRupiahCompact } from '@/lib/currency';
import { formatDateShort } from '@/lib/timezone';
import { cn } from '@/lib/utils';
import { dashboard } from '@/routes';

type StatItem = {
    label: string;
    value: number;
    format: 'number' | 'currency';
};

type RevenuePoint = { month: string; total: number };
type TrendPoint = { month: string; pendaftaran: number; pembayaran: number };
type StatusSlice = { label: string; value: number };
type PaketRow = { nama: string; jumlah: number };
type AgenRow = { nama: string; jumlah_pendaftaran: number; total_komisi: number };
type PendingPayment = {
    nama: string;
    paket: string;
    jumlah: number;
    tanggal: string;
};
type Departure = { nama: string; tanggal: string; jamaah: number };

type Props = {
    stats: Record<string, StatItem>;
    revenueChart: RevenuePoint[];
    pendaftaranTrend: TrendPoint[];
    jamaahStatus: StatusSlice[];
    pembayaranStatus: StatusSlice[];
    paketPopular: PaketRow[];
    pembayaranPending: PendingPayment[];
    keberangkatanTerdekat: Departure[];
    topAgen: AgenRow[];
    dokumenStatus: StatusSlice[];
};

const CHART_PALETTE = [
    '#22a366', // primary green
    '#2ab3ae', // teal
    '#14b89c', // sea green
    '#d4a46a', // gold
    '#7c7972', // marble
];

const PAY_STATUS_COLORS: Record<string, string> = {
    Pending: '#f59e0b',
    Verified: '#22a366',
    Rejected: '#ef4444',
};

const DOC_STATUS_COLORS: Record<string, string> = {
    'Belum Upload': '#94a3b8',
    Diupload: '#3b82f6',
    Diverifikasi: '#22a366',
    Ditolak: '#ef4444',
};

export default function Dashboard({
    stats,
    revenueChart,
    pendaftaranTrend,
    jamaahStatus,
    pembayaranStatus,
    paketPopular,
    pembayaranPending,
    keberangkatanTerdekat,
    topAgen,
    dokumenStatus,
}: Props) {
    const statCards = [
        { key: 'total_jamaah', icon: Users, tone: 'primary' as const },
        { key: 'pendaftaran_aktif', icon: TrendingUp, tone: 'secondary' as const },
        { key: 'pendapatan_tahun_ini', icon: HandCoins, tone: 'accent' as const },
        { key: 'keberangkatan_terdekat', icon: Plane, tone: 'marble' as const },
    ];

    const totalJamaahStatus = useMemo(
        () => jamaahStatus.reduce((sum, s) => sum + s.value, 0),
        [jamaahStatus],
    );

    const totalDokumen = useMemo(
        () => dokumenStatus.reduce((sum, s) => sum + s.value, 0),
        [dokumenStatus],
    );

    return (
        <>
            <Head title="Dashboard" />

            <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
                {/* Stat Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((card) => {
                        const stat = stats[card.key];
                        if (!stat) return null;
                        return (
                            <StatCard
                                key={card.key}
                                label={stat.label}
                                value={stat.value}
                                format={stat.format}
                                icon={card.icon}
                                tone={card.tone}
                            />
                        );
                    })}
                </div>

                {/* Revenue + Status Jamaah */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Pendapatan 12 Bulan Terakhir</CardTitle>
                            <CardDescription>
                                Total pemasukan terverifikasi per bulan
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="w-full">
                                <ResponsiveContainer width="100%" height={280} debounce={50}>
                                    <AreaChart data={revenueChart} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                                        <defs>
                                            <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#22a366" stopOpacity={0.6} />
                                                <stop offset="95%" stopColor="#22a366" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e0" vertical={false} />
                                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#7c7972' }} tickLine={false} axisLine={false} />
                                        <YAxis tickFormatter={(v: number) => formatRupiahCompact(v)} tick={{ fontSize: 11, fill: '#7c7972' }} tickLine={false} axisLine={false} />
                                        <Tooltip
                                            formatter={(value) => [formatRupiah(Number(value)), 'Pendapatan']}
                                            contentStyle={{
                                                background: 'var(--card)',
                                                border: '1px solid var(--border)',
                                                borderRadius: '0.5rem',
                                                fontSize: '12px',
                                            }}
                                        />
                                        <Area type="monotone" dataKey="total" stroke="#22a366" strokeWidth={2} fill="url(#rev)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Status Jamaah</CardTitle>
                            <CardDescription>
                                Distribusi {totalJamaahStatus} jamaah
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="w-full">
                                <ResponsiveContainer width="100%" height={280} debounce={50}>
                                    <PieChart>
                                        <Pie
                                            data={jamaahStatus}
                                            dataKey="value"
                                            nameKey="label"
                                            innerRadius={50}
                                            outerRadius={85}
                                            paddingAngle={2}
                                        >
                                            {jamaahStatus.map((_, i) => (
                                                <Cell key={i} fill={CHART_PALETTE[i % CHART_PALETTE.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend
                                            verticalAlign="bottom"
                                            iconType="circle"
                                            wrapperStyle={{ fontSize: '12px' }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Trend + Pembayaran Status + Dokumen Status */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>Tren Aktivitas 6 Bulan</CardTitle>
                            <CardDescription>
                                Pendaftaran baru vs pembayaran terverifikasi
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="w-full">
                                <ResponsiveContainer width="100%" height={240} debounce={50}>
                                    <BarChart data={pendaftaranTrend}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e0" vertical={false} />
                                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#7c7972' }} tickLine={false} axisLine={false} />
                                        <YAxis tick={{ fontSize: 11, fill: '#7c7972' }} tickLine={false} axisLine={false} allowDecimals={false} />
                                        <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '0.5rem', fontSize: '12px' }} />
                                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                                        <Bar dataKey="pendaftaran" name="Pendaftaran" fill="#22a366" radius={[4, 4, 0, 0]} maxBarSize={20} />
                                        <Bar dataKey="pembayaran" name="Pembayaran" fill="#2ab3ae" radius={[4, 4, 0, 0]} maxBarSize={20} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Status Pembayaran</CardTitle>
                            <CardDescription>Distribusi pembayaran</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="w-full">
                                <ResponsiveContainer width="100%" height={240} debounce={50}>
                                    <PieChart>
                                        <Pie
                                            data={pembayaranStatus}
                                            dataKey="value"
                                            nameKey="label"
                                            innerRadius={45}
                                            outerRadius={75}
                                            paddingAngle={2}
                                            label={({ value }) => value}
                                        >
                                            {pembayaranStatus.map((s, i) => (
                                                <Cell key={i} fill={PAY_STATUS_COLORS[s.label] ?? CHART_PALETTE[i]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Status Dokumen</CardTitle>
                            <CardDescription>
                                {totalDokumen} dokumen jamaah
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="w-full">
                                <ResponsiveContainer width="100%" height={240} debounce={50}>
                                    <PieChart>
                                        <Pie
                                            data={dokumenStatus}
                                            dataKey="value"
                                            nameKey="label"
                                            innerRadius={45}
                                            outerRadius={75}
                                            paddingAngle={2}
                                            label={({ value }) => value}
                                        >
                                            {dokumenStatus.map((s, i) => (
                                                <Cell key={i} fill={DOC_STATUS_COLORS[s.label] ?? CHART_PALETTE[i]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend wrapperStyle={{ fontSize: '11px' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Paket Popular + Top Agen */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader className="flex flex-row items-center gap-2 space-y-0">
                            <Package className="size-5 text-primary-500" />
                            <div>
                                <CardTitle>Paket Terpopuler</CardTitle>
                                <CardDescription>
                                    Top 5 paket dengan pendaftaran terbanyak
                                </CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {paketPopular.length === 0 ? (
                                <EmptyState icon={Package} text="Belum ada data paket." />
                            ) : (
                                <div className="w-full">
                                    <ResponsiveContainer width="100%" height={240} debounce={50}>
                                        <BarChart
                                            data={paketPopular}
                                            layout="vertical"
                                            margin={{ top: 5, right: 30, bottom: 5, left: 20 }}
                                        >
                                            <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e0" horizontal={false} />
                                            <XAxis type="number" tick={{ fontSize: 11, fill: '#7c7972' }} tickLine={false} axisLine={false} allowDecimals={false} />
                                            <YAxis
                                                type="category"
                                                dataKey="nama"
                                                tick={{ fontSize: 11, fill: '#7c7972' }}
                                                tickLine={false}
                                                axisLine={false}
                                                width={140}
                                            />
                                            <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '0.5rem', fontSize: '12px' }} />
                                            <Bar dataKey="jumlah" fill="#d4a46a" radius={[0, 6, 6, 0]} maxBarSize={20} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center gap-2 space-y-0">
                            <Handshake className="size-5 text-primary-500" />
                            <div>
                                <CardTitle>Top Agen / Referral</CardTitle>
                                <CardDescription>
                                    Agen dengan pendaftaran terbanyak
                                </CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {topAgen.length === 0 ? (
                                <EmptyState icon={Handshake} text="Belum ada agen." />
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead className="border-b border-border text-xs text-muted-foreground">
                                            <tr>
                                                <th className="py-2 text-left">Nama</th>
                                                <th className="py-2 text-right">Pendaftaran</th>
                                                <th className="py-2 text-right">Komisi</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {topAgen.map((a, i) => (
                                                <tr key={i} className="border-b border-border/50 last:border-0">
                                                    <td className="py-3 font-medium">{a.nama}</td>
                                                    <td className="py-3 text-right tabular-nums">
                                                        {a.jumlah_pendaftaran}
                                                    </td>
                                                    <td className="py-3 text-right font-medium tabular-nums">
                                                        <CurrencyDisplay amount={a.total_komisi} compact />
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Pembayaran Pending + Keberangkatan */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Pembayaran Menunggu Verifikasi</CardTitle>
                            <CardDescription>
                                Daftar pembayaran yang belum diverifikasi admin
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {pembayaranPending.length === 0 ? (
                                <EmptyState icon={HandCoins} text="Tidak ada pembayaran pending." />
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead className="border-b border-border text-xs text-muted-foreground">
                                            <tr>
                                                <th className="py-2 text-left">Jamaah</th>
                                                <th className="py-2 text-left">Paket</th>
                                                <th className="py-2 text-right">Jumlah</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {pembayaranPending.map((item, i) => (
                                                <tr key={i} className="border-b border-border/50 last:border-0">
                                                    <td className="py-3">{item.nama}</td>
                                                    <td className="py-3 text-muted-foreground">{item.paket}</td>
                                                    <td className="py-3 text-right font-medium">
                                                        <CurrencyDisplay amount={item.jumlah} />
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Keberangkatan Terdekat</CardTitle>
                            <CardDescription>
                                Jadwal pemberangkatan mendatang
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {keberangkatanTerdekat.length === 0 ? (
                                <EmptyState icon={CalendarClock} text="Belum ada jadwal keberangkatan." />
                            ) : (
                                <ul className="space-y-3">
                                    {keberangkatanTerdekat.map((d, i) => (
                                        <li
                                            key={i}
                                            className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-3"
                                        >
                                            <div>
                                                <p className="text-sm font-medium">{d.nama}</p>
                                                <p className="text-xs text-muted-foreground">
                                                    {formatDateShort(d.tanggal)}
                                                </p>
                                            </div>
                                            <StatusBadge tone="primary">
                                                {d.jamaah} jamaah
                                            </StatusBadge>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

type Tone = 'primary' | 'secondary' | 'accent' | 'marble';

const toneStyles: Record<Tone, string> = {
    primary: 'bg-primary-500/10 text-primary-700 dark:text-primary-300',
    secondary: 'bg-secondary-500/10 text-secondary-700 dark:text-secondary-300',
    accent: 'bg-accent-500/10 text-accent-700 dark:text-accent-300',
    marble: 'bg-marble-200 text-marble-800 dark:bg-marble-900/40 dark:text-marble-300',
};

function StatCard({
    label,
    value,
    format,
    icon: Icon,
    tone,
}: {
    label: string;
    value: number;
    format: 'number' | 'currency';
    icon: ComponentType<{ className?: string }>;
    tone: Tone;
}) {
    return (
        <Card>
            <CardContent className="flex items-center justify-between gap-4 p-5">
                <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-muted-foreground">
                        {label}
                    </p>
                    <p className="mt-1.5 truncate text-2xl font-semibold tabular-nums">
                        {format === 'currency' ? formatRupiah(value) : value.toLocaleString('id-ID')}
                    </p>
                </div>
                <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-xl', toneStyles[tone])}>
                    <Icon className="size-5" />
                </span>
            </CardContent>
        </Card>
    );
}

function EmptyState({
    icon: Icon,
    text,
}: {
    icon: ComponentType<{ className?: string }>;
    text: string;
}) {
    return (
        <div className="flex flex-col items-center justify-center gap-2 py-10 text-center text-sm text-muted-foreground">
            <Icon className="size-8 opacity-40" />
            <p>{text}</p>
        </div>
    );
}

Dashboard.layout = {
    breadcrumbs: [{ title: 'Dashboard', href: dashboard().url }],
};
