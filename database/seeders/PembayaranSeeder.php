<?php

namespace Database\Seeders;

use App\Models\Pembayaran;
use App\Models\Pendaftaran;
use Illuminate\Database\Seeder;

class PembayaranSeeder extends Seeder
{
    public function run(): void
    {
        $pendaftaran = Pendaftaran::whereNotIn('status', ['cancelled'])->get();

        if ($pendaftaran->isEmpty()) {
            return;
        }

        foreach ($pendaftaran as $p) {
            $maxMonths = 11;
            $numPayments = random_int(2, 6);

            for ($i = 0; $i < $numPayments; $i++) {
                $monthsAgo = random_int(0, $maxMonths);
                $amount = random_int(2_000_000, 8_000_000);

                Pembayaran::factory()
                    ->verified()
                    ->create([
                        'pendaftaran_id' => $p->id,
                        'jumlah' => $amount,
                        'tanggal_bayar' => now()->copy()->subMonths($monthsAgo)->subDays(random_int(0, 27)),
                        'tipe' => $i === 0 ? 'dp' : 'cicilan',
                    ]);
            }
        }

        // Sprinkle a few pending payments to fill the dashboard list
        foreach ($pendaftaran->random(min(3, $pendaftaran->count())) as $p) {
            Pembayaran::factory()->create([
                'pendaftaran_id' => $p->id,
                'status' => 'pending',
                'jumlah' => random_int(1_000_000, 5_000_000),
                'tanggal_bayar' => now()->subDays(random_int(0, 10)),
            ]);
        }
    }
}
