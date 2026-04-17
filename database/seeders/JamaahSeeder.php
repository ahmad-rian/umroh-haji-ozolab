<?php

namespace Database\Seeders;

use App\Models\Jamaah;
use Illuminate\Database\Seeder;

class JamaahSeeder extends Seeder
{
    public function run(): void
    {
        Jamaah::factory()->count(15)->create();
        Jamaah::factory()->count(5)->withPaspor()->create();
    }
}
