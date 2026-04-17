<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    /**
     * Role bawaan yang tidak boleh dihapus/ubah nama.
     */
    protected const PROTECTED_ROLES = ['superadmin', 'admin', 'operator', 'finance'];

    public function index(): Response
    {
        $roles = Role::query()
            ->withCount(['permissions', 'users'])
            ->orderBy('name')
            ->get()
            ->map(fn (Role $r) => [
                'id' => $r->id,
                'name' => $r->name,
                'guard_name' => $r->guard_name,
                'permissions_count' => (int) $r->permissions_count,
                'users_count' => (int) $r->users_count,
                'is_protected' => in_array($r->name, self::PROTECTED_ROLES, true),
                'created_at' => $r->created_at?->toDateTimeString(),
            ]);

        return Inertia::render('roles/index', [
            'roles' => $roles,
            'stats' => [
                'total_roles' => Role::count(),
                'total_permissions' => Permission::count(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('roles/form', [
            'mode' => 'create',
            'role' => [
                'id' => null,
                'name' => '',
                'permissions' => [],
                'is_protected' => false,
            ],
            'grouped' => $this->groupedPermissions(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:125', 'unique:roles,name'],
            'permissions' => ['array'],
            'permissions.*' => ['string', 'exists:permissions,name'],
        ]);

        $role = Role::create([
            'name' => Str::slug($validated['name'], '_'),
            'guard_name' => 'web',
        ]);

        $role->syncPermissions($validated['permissions'] ?? []);

        return redirect()
            ->route('roles.index')
            ->with('success', "Role {$role->name} berhasil dibuat.");
    }

    public function edit(Role $role): Response
    {
        $role->load('permissions');

        return Inertia::render('roles/form', [
            'mode' => 'edit',
            'role' => [
                'id' => $role->id,
                'name' => $role->name,
                'permissions' => $role->permissions->pluck('name')->all(),
                'is_protected' => in_array($role->name, self::PROTECTED_ROLES, true),
            ],
            'grouped' => $this->groupedPermissions(),
        ]);
    }

    public function update(Request $request, Role $role): RedirectResponse
    {
        $isProtected = in_array($role->name, self::PROTECTED_ROLES, true);

        $rules = [
            'permissions' => ['array'],
            'permissions.*' => ['string', 'exists:permissions,name'],
        ];

        if (! $isProtected) {
            $rules['name'] = ['required', 'string', 'max:125', 'unique:roles,name,'.$role->id];
        }

        $validated = $request->validate($rules);

        if (! $isProtected && isset($validated['name'])) {
            $role->update(['name' => Str::slug($validated['name'], '_')]);
        }

        if ($role->name === 'superadmin') {
            $role->syncPermissions(Permission::all());
        } else {
            $role->syncPermissions($validated['permissions'] ?? []);
        }

        return redirect()
            ->route('roles.index')
            ->with('success', "Role {$role->name} berhasil diperbarui.");
    }

    public function destroy(Role $role): RedirectResponse
    {
        if (in_array($role->name, self::PROTECTED_ROLES, true)) {
            return back()->with('error', 'Role bawaan tidak dapat dihapus.');
        }

        if ($role->users()->exists()) {
            return back()->with('error', 'Role tidak dapat dihapus: masih dipakai oleh pengguna.');
        }

        $role->delete();

        return redirect()
            ->route('roles.index')
            ->with('success', 'Role berhasil dihapus.');
    }

    /**
     * @return array<string, list<array{name: string, label: string}>>
     */
    protected function groupedPermissions(): array
    {
        $labels = [
            'view' => 'Lihat',
            'create' => 'Buat',
            'update' => 'Ubah',
            'delete' => 'Hapus',
            'manage' => 'Kelola Penuh',
            'verify' => 'Verifikasi',
            'cancel' => 'Batalkan',
            'toggle-active' => 'Aktif/Non-aktif',
        ];

        $moduleLabels = [
            'dashboard' => 'Dashboard',
            'jamaah' => 'Jamaah',
            'paket' => 'Paket',
            'hotel' => 'Hotel',
            'layanan' => 'Layanan',
            'pembimbing' => 'Pembimbing',
            'keberangkatan' => 'Keberangkatan',
            'pendaftaran' => 'Pendaftaran',
            'pembayaran' => 'Pembayaran',
            'dokumen' => 'Dokumen',
            'penerbangan' => 'Penerbangan',
            'manasik' => 'Manasik',
            'perlengkapan' => 'Perlengkapan',
            'agen' => 'Agen / Referral',
            'laporan' => 'Laporan',
            'users' => 'Pengguna',
            'roles' => 'Role & Permission',
            'pengaturan' => 'Pengaturan Situs',
        ];

        return Permission::query()
            ->orderBy('name')
            ->get()
            ->groupBy(function (Permission $p): string {
                return Str::before($p->name, '.');
            })
            ->map(function ($perms, string $module) use ($labels, $moduleLabels) {
                return [
                    'module' => $module,
                    'module_label' => $moduleLabels[$module] ?? Str::headline($module),
                    'permissions' => $perms->map(fn (Permission $p) => [
                        'name' => $p->name,
                        'action' => Str::after($p->name, '.'),
                        'label' => $labels[Str::after($p->name, '.')] ?? Str::headline(Str::after($p->name, '.')),
                    ])->values()->all(),
                ];
            })
            ->values()
            ->all();
    }
}
