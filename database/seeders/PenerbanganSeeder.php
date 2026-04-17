<?php

namespace Database\Seeders;

use App\Models\Keberangkatan;
use App\Models\Penerbangan;
use Illuminate\Database\Seeder;

class PenerbanganSeeder extends Seeder
{
    public function run(): void
    {
        $keberangkatan = Keberangkatan::query()->limit(3)->get();

        if ($keberangkatan->isEmpty()) {
            $keberangkatan = Keberangkatan::factory()->count(3)->create();
        }

        $keberangkatan->each(function (Keberangkatan $k): void {
            Penerbangan::factory()->berangkat()->create(['keberangkatan_id' => $k->id]);
            Penerbangan::factory()->pulang()->create(['keberangkatan_id' => $k->id]);
            Penerbangan::factory()->transit()->create(['keberangkatan_id' => $k->id]);
        });
    }
}
