<?php

namespace Database\Seeders;

use App\Models\Pembimbing;
use Illuminate\Database\Seeder;

class PembimbingSeeder extends Seeder
{
    public function run(): void
    {
        Pembimbing::factory()->count(3)->pembimbing()->create();
        Pembimbing::factory()->count(2)->muthawwif()->create();
        Pembimbing::factory()->count(2)->handling()->create();
    }
}
