import { useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';

type UserRow = {
    id: string;
    slug: string;
    name: string;
    email: string;
    role: string;
    is_active: boolean;
};

type Props = { user?: UserRow; roles: string[] };

type FormShape = {
    name: string;
    email: string;
    password: string;
    role: string;
    is_active: boolean;
    _method?: string;
};

const ROLE_LABELS: Record<string, string> = {
    superadmin: 'Super Admin',
    admin: 'Admin',
    operator: 'Operator',
    finance: 'Finance',
};

export function UserForm({ user, roles }: Props) {
    const isEdit = !!user;

    const initial: FormShape = {
        name: user?.name ?? '',
        email: user?.email ?? '',
        password: '',
        role: user?.role ?? 'operator',
        is_active: user?.is_active ?? true,
    };

    if (isEdit) {
        initial._method = 'put';
    }

    const { data, setData, post, processing, errors } = useForm(initial);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(isEdit ? `/admin/users/${user!.slug}` : '/admin/users');
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Data Pengguna</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="grid gap-1.5">
                        <Label>
                            Nama <span className="text-destructive">*</span>
                        </Label>
                        <Input
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                        />
                        <InputError message={errors.name} />
                    </div>
                    <div className="grid gap-1.5">
                        <Label>
                            Email <span className="text-destructive">*</span>
                        </Label>
                        <Input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                        />
                        <InputError message={errors.email} />
                    </div>
                    <div className="grid gap-1.5">
                        <Label>
                            Password {isEdit ? '' : <span className="text-destructive">*</span>}
                        </Label>
                        <Input
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder={isEdit ? 'Kosongkan jika tidak ingin mengubah' : undefined}
                        />
                        <InputError message={errors.password} />
                    </div>
                    <div className="grid gap-1.5">
                        <Label>Role</Label>
                        <select
                            value={data.role}
                            onChange={(e) => setData('role', e.target.value)}
                            className="rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                        >
                            {roles.map((r) => (
                                <option key={r} value={r}>
                                    {ROLE_LABELS[r] ?? r}
                                </option>
                            ))}
                        </select>
                        <InputError message={errors.role} />
                    </div>
                    <div className="grid gap-1.5">
                        <Label>Status</Label>
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={data.is_active}
                                onChange={(e) => setData('is_active', e.target.checked)}
                                className="size-4 rounded border-input"
                            />
                            <span className="text-sm">Aktif</span>
                        </label>
                    </div>
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button type="submit" disabled={processing}>
                    {processing && <Spinner />}
                    {isEdit ? 'Simpan Perubahan' : 'Tambah Pengguna'}
                </Button>
            </div>
        </form>
    );
}
