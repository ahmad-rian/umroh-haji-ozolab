<?php

namespace Database\Seeders;

use App\Models\DokumenJamaah;
use App\Models\Jamaah;
use Illuminate\Database\Seeder;

class DokumenJamaahSeeder extends Seeder
{
    public function run(): void
    {
        $jamaahIds = Jamaah::pluck('id');

        foreach ($jamaahIds->take(10) as $jamaahId) {
            DokumenJamaah::factory()
                ->count(fake()->numberBetween(2, 5))
                ->create(['jamaah_id' => $jamaahId]);
        }

        DokumenJamaah::factory()->count(3)->uploaded()->create();
        DokumenJamaah::factory()->count(2)->pasporExpiringSoon()->create();
    }
}
