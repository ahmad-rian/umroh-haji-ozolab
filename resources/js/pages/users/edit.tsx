import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UserForm } from '@/pages/users/form';

type UserRow = {
    id: string;
    slug: string;
    name: string;
    email: string;
    role: string;
    is_active: boolean;
};

type Props = { user: UserRow; roles: string[] };

export default function UsersEdit({ user, roles }: Props) {
    return (
        <>
            <Head title={`Edit ${user.name}`} />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href="/admin/users">
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Edit {user.name}
                    </h1>
                </div>
                <UserForm user={user} roles={roles} />
            </div>
        </>
    );
}

UsersEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pengguna', href: '/admin/users' },
        { title: 'Edit', href: '#' },
    ],
};
