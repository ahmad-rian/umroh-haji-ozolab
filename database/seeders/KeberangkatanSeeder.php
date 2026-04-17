<?php

namespace Database\Seeders;

use App\Models\Keberangkatan;
use App\Models\Paket;
use App\Models\Pembimbing;
use Illuminate\Database\Seeder;

class KeberangkatanSeeder extends Seeder
{
    public function run(): void
    {
        $paketIds = Paket::pluck('id');
        $pembimbingIds = Pembimbing::where('tipe', 'pembimbing')->pluck('id');
        $muthawwifIds = Pembimbing::where('tipe', 'muthawwif')->pluck('id');
        $handlingIds = Pembimbing::where('tipe', 'handling')->pluck('id');

        if ($paketIds->isEmpty()) {
            return;
        }

        Keberangkatan::factory()
            ->count(5)
            ->sequence(fn ($seq) => [
                'paket_id' => $paketIds->random(),
                'pembimbing_id' => $pembimbingIds->isNotEmpty() ? $pembimbingIds->random() : null,
                'muthawwif_id' => $muthawwifIds->isNotEmpty() ? $muthawwifIds->random() : null,
                'handling_id' => $handlingIds->isNotEmpty() ? $handlingIds->random() : null,
            ])
            ->create();
    }
}
