<?php

namespace Database\Seeders;

use App\Models\Hotel;
use App\Models\Layanan;
use App\Models\Paket;
use Illuminate\Database\Seeder;

class PaketSeeder extends Seeder
{
    public function run(): void
    {
        $hotelMekkah = Hotel::query()->where('kota', 'mekkah')->inRandomOrder()->first();
        $hotelMadinah = Hotel::query()->where('kota', 'madinah')->inRandomOrder()->first();

        $layanan = Layanan::query()->inRandomOrder()->limit(5)->get();

        Paket::factory()
            ->count(8)
            ->state([
                'hotel_mekkah_id' => $hotelMekkah?->id,
                'hotel_madinah_id' => $hotelMadinah?->id,
            ])
            ->create()
            ->each(function (Paket $p) use ($layanan): void {
                $attach = [];
                foreach ($layanan->random(min(3, $layanan->count())) as $l) {
                    $attach[$l->id] = [
                        'included' => fake()->boolean(70),
                        'harga_tambahan' => fake()->boolean(30) ? $l->harga_default : 0,
                    ];
                }
                $p->layanan()->sync($attach);
            });
    }
}
