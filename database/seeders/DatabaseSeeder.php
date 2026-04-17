<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Default admin credentials (for local dev only).
     * Email    : admin@test.com
     * Password : admin123
     */
    public const ADMIN_EMAIL = 'admin@test.com';

    public const ADMIN_PASSWORD = 'admin123';

    
    public const OPERATOR_EMAIL = 'operator@test.com';

    public const OPERATOR_PASSWORD = 'operator123';

    public const FINANCE_EMAIL = 'finance@test.com';

    public const FINANCE_PASSWORD = 'finance123';

    public function run(): void
    {
        $this->call(RolePermissionSeeder::class);

        $admin = User::updateOrCreate(
            ['email' => self::ADMIN_EMAIL],
            [
                'name' => 'Admin',
                'password' => Hash::make(self::ADMIN_PASSWORD),
                'role' => 'superadmin',
                'is_active' => true,
                'email_verified_at' => now(),
            ],
        );
        $admin->syncRoles('superadmin');

        $operator = User::updateOrCreate(
            ['email' => self::OPERATOR_EMAIL],
            [
                'name' => 'Operator',
                'password' => Hash::make(self::OPERATOR_PASSWORD),
                'role' => 'operator',
                'is_active' => true,
                'email_verified_at' => now(),
            ],
        );
        $operator->syncRoles('operator');

        $finance = User::updateOrCreate(
            ['email' => self::FINANCE_EMAIL],
            [
                'name' => 'Finance',
                'password' => Hash::make(self::FINANCE_PASSWORD),
                'role' => 'finance',
                'is_active' => true,
                'email_verified_at' => now(),
            ],
        );
        $finance->syncRoles('finance');

        $this->command?->info('');
        $this->command?->info('=== Akun Login (development) ===');
        $this->command?->info('Admin    : '.self::ADMIN_EMAIL.'  /  '.self::ADMIN_PASSWORD);
        $this->command?->info('Operator : '.self::OPERATOR_EMAIL.'  /  '.self::OPERATOR_PASSWORD);
        $this->command?->info('Finance  : '.self::FINANCE_EMAIL.'  /  '.self::FINANCE_PASSWORD);
        $this->command?->info('================================');
        $this->command?->info('');

        $this->call([
            JamaahSeeder::class,
            HotelSeeder::class,
            LayananSeeder::class,
            PaketSeeder::class,
            PembimbingSeeder::class,
            KeberangkatanSeeder::class,
            PendaftaranSeeder::class,
            PembayaranSeeder::class,
            DokumenJamaahSeeder::class,
            PenerbanganSeeder::class,
            AgenSeeder::class,
            ManasikSeeder::class,
            PerlengkapanSeeder::class,
        ]);
    }
}
