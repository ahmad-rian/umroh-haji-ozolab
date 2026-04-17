<?php

namespace Database\Seeders;

use App\Models\Keberangkatan;
use App\Models\Manasik;
use App\Models\ManasikAbsensi;
use App\Models\Pembimbing;
use App\Models\Pendaftaran;
use Illuminate\Database\Seeder;

class ManasikSeeder extends Seeder
{
    public function run(): void
    {
        $keberangkatanList = Keberangkatan::take(3)->get();
        $pembimbing = Pembimbing::where('tipe', 'pembimbing')->first()
            ?? Pembimbing::first();

        if ($keberangkatanList->isEmpty()) {
            return;
        }

        foreach ($keberangkatanList as $keberangkatan) {
            $jamaahIds = Pendaftaran::where('keberangkatan_id', $keberangkatan->id)
                ->pluck('jamaah_id');

            $manasikList = Manasik::factory()
                ->count(3)
                ->for($keberangkatan)
                ->state(fn () => ['pembimbing_id' => $pembimbing?->id])
                ->create();

            foreach ($manasikList as $manasik) {
                foreach ($jamaahIds as $jamaahId) {
                    ManasikAbsensi::factory()
                        ->for($manasik)
                        ->create(['jamaah_id' => $jamaahId]);
                }
            }
        }
    }
}
