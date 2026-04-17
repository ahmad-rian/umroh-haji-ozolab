import {
    Banknote,
    BookOpen,
    Building2,
    Bus,
    ClipboardList,
    FileText,
    GraduationCap,
    Handshake,
    LayoutGrid,
    Package,
    Plane,
    Settings,
    ShieldCheck,
    ShoppingBag,
    Sparkles,
    UserCheck,
    UserCog,
    Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type MenuItem = {
    label: string;
    href?: string;
    icon?: LucideIcon;
    children?: MenuItem[];
};

export type MenuGroup = {
    label: string;
    items: MenuItem[];
};

export const menuGroups: MenuGroup[] = [
    {
        label: 'Utama',
        items: [{ label: 'Dashboard', href: '/admin/dashboard', icon: LayoutGrid }],
    },
    {
        label: 'Master Data',
        items: [
            { label: 'Jamaah', href: '/admin/jamaah', icon: Users },
            { label: 'Paket Umroh & Haji', href: '/admin/paket', icon: Package },
            { label: 'Hotel & Akomodasi', href: '/admin/hotel', icon: Building2 },
            { label: 'Layanan Tambahan', href: '/admin/layanan', icon: Sparkles },
            { label: 'Pembimbing', href: '/admin/pembimbing', icon: UserCheck },
        ],
    },
    {
        label: 'Operasional',
        items: [
            {
                label: 'Keberangkatan',
                href: '/admin/keberangkatan',
                icon: Bus,
            },
            {
                label: 'Pendaftaran',
                href: '/admin/pendaftaran',
                icon: ClipboardList,
            },
            { label: 'Pembayaran', href: '/admin/pembayaran', icon: Banknote },
            { label: 'Dokumen & Visa', href: '/admin/dokumen', icon: FileText },
            { label: 'Penerbangan', href: '/admin/penerbangan', icon: Plane },
            { label: 'Manasik', href: '/admin/manasik', icon: GraduationCap },
            { label: 'Perlengkapan', href: '/admin/perlengkapan', icon: ShoppingBag },
            { label: 'Agen / Referral', href: '/admin/agen', icon: Handshake },
        ],
    },
    {
        label: 'Lain-lain',
        items: [
            { label: 'Laporan', href: '/admin/laporan', icon: BookOpen },
            { label: 'Pengguna', href: '/admin/users', icon: UserCog },
            { label: 'Role & Permission', href: '/admin/roles', icon: ShieldCheck },
            { label: 'Pengaturan Situs', href: '/admin/pengaturan', icon: Settings },
        ],
    },
];
