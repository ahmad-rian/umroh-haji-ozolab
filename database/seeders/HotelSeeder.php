<?php

namespace Database\Seeders;

use App\Models\Hotel;
use Illuminate\Database\Seeder;

class HotelSeeder extends Seeder
{
    public function run(): void
    {
        Hotel::factory()->mekkah()->count(5)->create();
        Hotel::factory()->madinah()->count(5)->create();
    }
}
