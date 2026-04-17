import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Head, Link, router } from '@inertiajs/react';
import { KeyRound, Lock, Pencil, Plus, ShieldCheck, Trash2, Users as UsersIcon } from 'lucide-react';

type RoleRow = {
    id: number;
    name: string;
    guard_name: string;
    permissions_count: number;
    users_count: number;
    is_protected: boolean;
    created_at: string | null;
};

type Props = {
    roles: RoleRow[];
    stats: {
        total_roles: number;
        total_permissions: number;
    };
};

const ROLE_LABELS: Record<string, string> = {
    superadmin: 'Super Admin',
    admin: 'Admin',
    operator: 'Operator',
    finance: 'Finance',
};

const ROLE_DESCRIPTIONS: Record<string, string> = {
    superadmin: 'Akses penuh ke seluruh fitur sistem tanpa batas.',
    admin: 'Mengelola operasional & data master, kecuali hapus pengguna & pengaturan situs.',
    operator: 'Mengelola data jamaah, paket, dan operasional harian.',
    finance: 'Fokus pada verifikasi pembayaran, laporan keuangan, dan pendaftaran.',
};

export default function RolesIndex({ roles, stats }: Props) {
    const handleDelete = (r: RoleRow) => {
        if (!confirm(`Hapus role "${r.name}"?`)) return;
        router.delete(`/admin/roles/${r.id}`);
    };

    return (
        <>
            <Head title="Role & Permission" />

            <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Role &amp; Permission
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {stats.total_roles} role · {stats.total_permissions} permission
                        </p>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                        <Link href="/admin/roles/create">
                            <Plus className="size-4" />
                            Tambah Role
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {roles.map((r) => (
                        <Card key={r.id} className="relative overflow-hidden">
                            <div className="absolute right-0 top-0 h-20 w-20 translate-x-6 -translate-y-6 rounded-full bg-gradient-to-br from-primary-100 to-secondary-100 opacity-60 dark:from-primary-900/30 dark:to-secondary-900/30" />
                            <CardHeader className="relative">
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <div className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 text-white">
                                                <ShieldCheck className="size-4" />
                                            </div>
                                            <CardTitle className="text-base">
                                                {ROLE_LABELS[r.name] ?? r.name}
                                            </CardTitle>
                                        </div>
                                        <p className="mt-2 text-xs text-muted-foreground line-clamp-2">
                                            {ROLE_DESCRIPTIONS[r.name] ??
                                                `Role kustom dengan ${r.permissions_count} permission.`}
                                        </p>
                                    </div>
                                    {r.is_protected && (
                                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                                            <Lock className="size-3" />
                                            Bawaan
                                        </span>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent className="relative space-y-3">
                                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                    <span className="inline-flex items-center gap-1">
                                        <KeyRound className="size-3.5" />
                                        {r.permissions_count} permission
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                        <UsersIcon className="size-3.5" />
                                        {r.users_count} pengguna
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button asChild variant="outline" size="sm" className="flex-1">
                                        <Link href={`/admin/roles/${r.id}/edit`}>
                                            <Pencil className="size-3.5" />
                                            Atur Permission
                                        </Link>
                                    </Button>
                                    {!r.is_protected && r.users_count === 0 && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleDelete(r)}
                                            className="text-rose-600 hover:text-rose-700 dark:text-rose-400"
                                        >
                                            <Trash2 className="size-3.5" />
                                        </Button>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    );
}

RolesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Role & Permission', href: '/admin/roles' },
    ],
};
