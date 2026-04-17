import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Pencil } from 'lucide-react';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

type UserRow = {
    id: string;
    slug: string;
    name: string;
    email: string;
    role: string;
    is_active: boolean;
    created_at: string;
    email_verified_at: string | null;
};

type Props = { user: UserRow };

const ROLE_LABELS: Record<string, string> = {
    superadmin: 'Super Admin',
    admin: 'Admin',
    operator: 'Operator',
    finance: 'Finance',
};

export default function UsersShow({ user }: Props) {
    return (
        <>
            <Head title={user.name} />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href="/admin/users">
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <h1 className="mt-2 text-xl font-semibold sm:text-2xl">
                            {user.name}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {user.email}
                        </p>
                    </div>
                    <Button asChild variant="outline">
                        <Link href={`/admin/users/${user.slug}/edit`}>
                            <Pencil className="size-4" />
                            Edit
                        </Link>
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Detail Pengguna</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        <Row label="Role" value={ROLE_LABELS[user.role] ?? user.role} />
                        <Row
                            label="Status"
                            value={
                                <StatusBadge tone={user.is_active ? 'success' : 'neutral'}>
                                    {user.is_active ? 'Aktif' : 'Nonaktif'}
                                </StatusBadge>
                            }
                        />
                        <Row label="Email Verified" value={user.email_verified_at ?? '-'} />
                        <Row label="Dibuat" value={user.created_at} />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
    return (
        <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">{label}</span>
            <span className="font-medium">{value}</span>
        </div>
    );
}

UsersShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pengguna', href: '/admin/users' },
        { title: 'Detail', href: '#' },
    ],
};
