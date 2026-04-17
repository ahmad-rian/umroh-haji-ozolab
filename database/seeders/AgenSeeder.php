<?php

namespace Database\Seeders;

use App\Models\Agen;
use App\Models\Pendaftaran;
use Illuminate\Database\Seeder;

class AgenSeeder extends Seeder
{
    public function run(): void
    {
        $agen = Agen::factory()->count(5)->create();
        Agen::factory()->count(2)->inactive()->create();

        // Attach random agen to a portion of existing pendaftaran for komisi reports.
        $pendaftaran = Pendaftaran::whereNull('agen_id')->take(10)->get();
        foreach ($pendaftaran as $p) {
            if (random_int(1, 100) <= 60) {
                $p->update(['agen_id' => $agen->random()->id]);
            }
        }
    }
}
