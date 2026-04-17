<?php

namespace Database\Seeders;

use App\Models\Jamaah;
use App\Models\Keberangkatan;
use App\Models\Paket;
use App\Models\Pendaftaran;
use Illuminate\Database\Seeder;

class PendaftaranSeeder extends Seeder
{
    public function run(): void
    {
        $jamaahIds = Jamaah::pluck('id');
        $paketIds = Paket::pluck('id');
        $keberangkatanIds = Keberangkatan::pluck('id');

        if ($jamaahIds->isEmpty() || $paketIds->isEmpty()) {
            return;
        }

        Pendaftaran::factory()
            ->count(10)
            ->sequence(fn ($seq) => [
                'jamaah_id' => $jamaahIds->random(),
                'paket_id' => $paketIds->random(),
                'keberangkatan_id' => $keberangkatanIds->isNotEmpty() ? $keberangkatanIds->random() : null,
            ])
            ->create();
    }
}
