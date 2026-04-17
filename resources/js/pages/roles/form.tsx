import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Info, Save, ShieldCheck } from 'lucide-react';
import { useMemo } from 'react';

type Permission = {
    name: string;
    action: string;
    label: string;
};

type ModuleGroup = {
    module: string;
    module_label: string;
    permissions: Permission[];
};

type Props = {
    mode: 'create' | 'edit';
    role: {
        id: number | null;
        name: string;
        permissions: string[];
        is_protected: boolean;
    };
    grouped: ModuleGroup[];
};

type FormData = {
    name: string;
    permissions: string[];
    _method?: 'put';
};

export default function RoleForm({ mode, role, grouped }: Props) {
    const isEdit = mode === 'edit';
    const isSuperadmin = role.name === 'superadmin';

    const initial: FormData = {
        name: role.name,
        permissions: role.permissions,
    };

    if (isEdit) {
        initial._method = 'put';
    }

    const { data, setData, post, processing, errors } = useForm<FormData>(initial);

    const allPermissionNames = useMemo(
        () => grouped.flatMap((g) => g.permissions.map((p) => p.name)),
        [grouped],
    );

    const selectedCount = data.permissions.length;
    const totalCount = allPermissionNames.length;

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEdit) {
            post(`/admin/roles/${role.id}`);
        } else {
            post('/admin/roles');
        }
    };

    const toggleOne = (name: string, checked: boolean) => {
        if (isSuperadmin) return;
        if (checked) {
            setData('permissions', [...data.permissions, name]);
        } else {
            setData(
                'permissions',
                data.permissions.filter((p) => p !== name),
            );
        }
    };

    const toggleModule = (group: ModuleGroup, checked: boolean) => {
        if (isSuperadmin) return;
        const modulePerms = group.permissions.map((p) => p.name);
        const others = data.permissions.filter((p) => !modulePerms.includes(p));
        setData('permissions', checked ? [...others, ...modulePerms] : others);
    };

    const toggleAll = (checked: boolean) => {
        if (isSuperadmin) return;
        setData('permissions', checked ? allPermissionNames : []);
    };

    const moduleSelectedCount = (group: ModuleGroup) =>
        group.permissions.filter((p) => data.permissions.includes(p.name)).length;

    return (
        <>
            <Head
                title={isEdit ? `Atur Permission: ${role.name}` : 'Tambah Role'}
            />

            <form
                onSubmit={submit}
                className="flex flex-1 flex-col gap-5 p-4 sm:p-6"
            >
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <Link
                            href="/admin/roles"
                            className="mb-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
                        >
                            <ArrowLeft className="size-3.5" />
                            Kembali
                        </Link>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            {isEdit
                                ? `Atur Permission: ${role.name}`
                                : 'Tambah Role Baru'}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {isSuperadmin
                                ? 'Super Admin otomatis memiliki seluruh permission sistem.'
                                : `${selectedCount} dari ${totalCount} permission dipilih.`}
                        </p>
                    </div>
                    <Button type="submit" disabled={processing}>
                        {processing ? <Spinner /> : <Save className="size-4" />}
                        Simpan
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <ShieldCheck className="size-4 text-primary-500" />
                            Detail Role
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-1.5">
                            <Label>
                                Nama Role
                                <span className="ml-1 text-rose-500">*</span>
                            </Label>
                            <Input
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                disabled={role.is_protected}
                                placeholder="contoh: supervisor, marketing"
                            />
                            <InputError message={errors.name} />
                            {role.is_protected && (
                                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Info className="size-3" />
                                    Nama role bawaan tidak dapat diubah.
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                            <CardTitle className="text-base">
                                Daftar Permission
                            </CardTitle>
                            {!isSuperadmin && (
                                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-muted-foreground">
                                    <Checkbox
                                        checked={
                                            selectedCount === totalCount &&
                                            totalCount > 0
                                        }
                                        onCheckedChange={(v) =>
                                            toggleAll(Boolean(v))
                                        }
                                    />
                                    Pilih semua ({totalCount})
                                </label>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {grouped.map((group) => {
                            const count = moduleSelectedCount(group);
                            const all =
                                count === group.permissions.length &&
                                group.permissions.length > 0;

                            return (
                                <div
                                    key={group.module}
                                    className="rounded-xl border border-sandstone-200 bg-marble-50/50 p-4 dark:border-sandstone-800 dark:bg-sandstone-900/30"
                                >
                                    <div className="mb-3 flex items-center justify-between gap-2">
                                        <label className="flex cursor-pointer items-center gap-2">
                                            <Checkbox
                                                checked={all}
                                                onCheckedChange={(v) =>
                                                    toggleModule(
                                                        group,
                                                        Boolean(v),
                                                    )
                                                }
                                                disabled={isSuperadmin}
                                            />
                                            <span className="text-sm font-semibold">
                                                {group.module_label}
                                            </span>
                                        </label>
                                        <span className="text-[11px] font-medium text-muted-foreground">
                                            {count}/{group.permissions.length}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-1.5">
                                        {group.permissions.map((p) => {
                                            const checked = data.permissions.includes(
                                                p.name,
                                            );

                                            return (
                                                <label
                                                    key={p.name}
                                                    className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-xs hover:bg-white dark:hover:bg-sandstone-800/50"
                                                >
                                                    <Checkbox
                                                        checked={checked}
                                                        onCheckedChange={(v) =>
                                                            toggleOne(
                                                                p.name,
                                                                Boolean(v),
                                                            )
                                                        }
                                                        disabled={isSuperadmin}
                                                    />
                                                    <span className="flex-1">
                                                        {p.label}
                                                    </span>
                                                </label>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })}
                    </CardContent>
                </Card>
            </form>
        </>
    );
}

RoleForm.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Role & Permission', href: '/admin/roles' },
    ],
};
