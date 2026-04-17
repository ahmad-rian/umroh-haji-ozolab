<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class RolePermissionSeeder extends Seeder
{
    /**
     * Resource modules dalam aplikasi. Setiap modul akan diberi 5 permission:
     * view, create, update, delete, manage (full kontrol khusus).
     */
    protected array $modules = [
        'dashboard',
        'jamaah',
        'paket',
        'hotel',
        'layanan',
        'pembimbing',
        'keberangkatan',
        'pendaftaran',
        'pembayaran',
        'dokumen',
        'penerbangan',
        'manasik',
        'perlengkapan',
        'agen',
        'laporan',
        'users',
        'roles',
        'pengaturan',
    ];

    protected array $actions = ['view', 'create', 'update', 'delete', 'manage'];

    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        foreach ($this->modules as $module) {
            foreach ($this->actions as $action) {
                Permission::firstOrCreate([
                    'name' => "{$module}.{$action}",
                    'guard_name' => 'web',
                ]);
            }
        }

        $extras = [
            'pembayaran.verify',
            'dokumen.verify',
            'pendaftaran.cancel',
            'users.toggle-active',
        ];

        foreach ($extras as $name) {
            Permission::firstOrCreate(['name' => $name, 'guard_name' => 'web']);
        }

        $superadmin = Role::firstOrCreate(['name' => 'superadmin', 'guard_name' => 'web']);
        $admin = Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
        $operator = Role::firstOrCreate(['name' => 'operator', 'guard_name' => 'web']);
        $finance = Role::firstOrCreate(['name' => 'finance', 'guard_name' => 'web']);

        $superadmin->syncPermissions(Permission::all());

        $admin->syncPermissions(
            Permission::whereNotIn('name', [
                'pengaturan.manage',
                'users.delete',
            ])->get()
        );

        $operatorModules = [
            'dashboard', 'jamaah', 'paket', 'hotel', 'layanan', 'pembimbing',
            'keberangkatan', 'pendaftaran', 'dokumen', 'penerbangan',
            'manasik', 'perlengkapan', 'agen',
        ];

        $operatorPerms = ['dokumen.verify'];

        foreach ($operatorModules as $module) {
            foreach (['view', 'create', 'update'] as $action) {
                $operatorPerms[] = "{$module}.{$action}";
            }
        }

        $operator->syncPermissions(Permission::whereIn('name', $operatorPerms)->get());

        $financePerms = [
            'dashboard.view',
            'jamaah.view',
            'paket.view',
            'pendaftaran.view', 'pendaftaran.update',
            'pembayaran.view', 'pembayaran.create', 'pembayaran.update', 'pembayaran.verify',
            'laporan.view',
            'agen.view',
        ];

        $finance->syncPermissions(Permission::whereIn('name', $financePerms)->get());

        $this->command?->info('Role & Permission berhasil di-seed:');
        $this->command?->info('- Roles    : '.Role::count());
        $this->command?->info('- Permissions: '.Permission::count());
    }
}
