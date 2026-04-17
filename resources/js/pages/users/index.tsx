import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Power, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Paginated } from '@/types';

type UserRow = {
    id: string;
    slug: string;
    name: string;
    email: string;
    role: string;
    is_active: boolean;
    created_at: string;
};

type Props = {
    users: Paginated<UserRow>;
    filters: { q: string; role: string; is_active: string };
    roles: string[];
};

const ROLE_LABELS: Record<string, string> = {
    superadmin: 'Super Admin',
    admin: 'Admin',
    operator: 'Operator',
    finance: 'Finance',
};

export default function UsersIndex({ users, filters, roles }: Props) {
    const [q, setQ] = useState(filters.q ?? '');
    const [role, setRole] = useState(filters.role ?? '');
    const [isActive, setIsActive] = useState(filters.is_active ?? '');

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        router.get(
            '/admin/users',
            {
                q: q || undefined,
                role: role || undefined,
                is_active: isActive || undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    const handleDelete = (u: UserRow) => {
        if (!confirm(`Hapus pengguna "${u.name}"?`)) {
            return;
        }
        router.delete(`/admin/users/${u.slug}`);
    };

    const toggleActive = (u: UserRow) => {
        router.post(`/admin/users/${u.slug}/toggle-active`);
    };

    return (
        <>
            <Head title="Manajemen Pengguna" />

            <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Manajemen Pengguna
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Total {users.total} pengguna
                        </p>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                        <Link href="/admin/users/create">
                            <Plus className="size-4" />
                            Tambah Pengguna
                        </Link>
                    </Button>
                </div>

                <form
                    onSubmit={submit}
                    className="flex flex-col gap-2 sm:flex-row"
                >
                    <div className="relative flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Cari nama atau email..."
                            className="pl-9"
                        />
                    </div>
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                    >
                        <option value="">Semua Role</option>
                        {roles.map((r) => (
                            <option key={r} value={r}>
                                {ROLE_LABELS[r] ?? r}
                            </option>
                        ))}
                    </select>
                    <select
                        value={isActive}
                        onChange={(e) => setIsActive(e.target.value)}
                        className="rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                    >
                        <option value="">Semua</option>
                        <option value="1">Aktif</option>
                        <option value="0">Nonaktif</option>
                    </select>
                    <Button type="submit" variant="outline">
                        Filter
                    </Button>
                </form>

                {users.data.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
                        Belum ada pengguna.
                    </div>
                ) : (
                    <div className="overflow-x-auto rounded-lg border border-border">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-border bg-muted/50">
                                    <th className="px-4 py-3 text-left font-medium">Nama</th>
                                    <th className="px-4 py-3 text-left font-medium">Email</th>
                                    <th className="px-4 py-3 text-left font-medium">Role</th>
                                    <th className="px-4 py-3 text-center font-medium">Status</th>
                                    <th className="px-4 py-3 text-right font-medium">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.data.map((u) => (
                                    <tr
                                        key={u.id}
                                        className="border-b border-border/60 transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-4 py-3 font-medium">
                                            {u.name}
                                        </td>
                                        <td className="px-4 py-3">{u.email}</td>
                                        <td className="px-4 py-3">
                                            {ROLE_LABELS[u.role] ?? u.role}
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <StatusBadge tone={u.is_active ? 'success' : 'neutral'}>
                                                {u.is_active ? 'Aktif' : 'Nonaktif'}
                                            </StatusBadge>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-end gap-1">
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() => toggleActive(u)}
                                                    aria-label="Toggle aktif"
                                                >
                                                    <Power className="size-4" />
                                                </Button>
                                                <Button size="icon" variant="ghost" asChild>
                                                    <Link
                                                        href={`/admin/users/${u.slug}/edit`}
                                                        aria-label="Edit"
                                                    >
                                                        <Pencil className="size-4" />
                                                    </Link>
                                                </Button>
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() => handleDelete(u)}
                                                    aria-label="Hapus"
                                                    className="text-destructive hover:text-destructive"
                                                >
                                                    <Trash2 className="size-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    );
}

UsersIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pengguna', href: '/admin/users' },
    ],
};
