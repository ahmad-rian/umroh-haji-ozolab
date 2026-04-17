<?php

namespace Database\Seeders;

use App\Models\Jamaah;
use App\Models\Keberangkatan;
use App\Models\Perlengkapan;
use App\Models\PerlengkapanJamaah;
use Illuminate\Database\Seeder;

class PerlengkapanSeeder extends Seeder
{
    public function run(): void
    {
        Perlengkapan::factory()->count(8)->create();
        Perlengkapan::factory()->count(2)->inactive()->create();

        $perlengkapan = Perlengkapan::where('is_active', true)->get();
        $jamaah = Jamaah::take(15)->get();
        $keberangkatan = Keberangkatan::first();

        if ($perlengkapan->isEmpty() || $jamaah->isEmpty()) {
            return;
        }

        foreach ($jamaah as $j) {
            foreach ($perlengkapan->random(min(3, $perlengkapan->count())) as $p) {
                PerlengkapanJamaah::firstOrCreate(
                    [
                        'perlengkapan_id' => $p->id,
                        'jamaah_id' => $j->id,
                        'keberangkatan_id' => $keberangkatan?->id,
                    ],
                    [
                        'qty' => 1,
                        'status' => fake()->randomElement(['belum_diterima', 'diterima', 'diterima', 'diterima']),
                        'tanggal_distribusi' => fake()->dateTimeBetween('-3 months', 'now')->format('Y-m-d'),
                    ],
                );
            }
        }
    }
}
