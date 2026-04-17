<?php

namespace Database\Factories;

use App\Models\Jamaah;
use App\Models\Keberangkatan;
use App\Models\Paket;
use App\Models\Pendaftaran;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Pendaftaran>
 */
class PendaftaranFactory extends Factory
{
    protected $model = Pendaftaran::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $tipeKamar = fake()->randomElement(['quad', 'triple', 'double', 'single']);
        $hargaPaket = fake()->numberBetween(25_000_000, 45_000_000);
        $hargaLayanan = fake()->numberBetween(0, 5_000_000);
        $diskon = fake()->randomElement([0, 500_000, 1_000_000, 2_000_000]);
        $totalHarga = $hargaPaket + $hargaLayanan - $diskon;
        $terbayar = fake()->numberBetween(5_000_000, $totalHarga);

        return [
            'jamaah_id' => Jamaah::factory(),
            'paket_id' => Paket::factory(),
            'keberangkatan_id' => Keberangkatan::factory(),
            'tipe_kamar' => $tipeKamar,
            'harga_paket' => $hargaPaket,
            'harga_layanan' => $hargaLayanan,
            'diskon' => $diskon,
            'total_harga' => $totalHarga,
            'total_terbayar' => $terbayar,
            'sisa_tagihan' => $totalHarga - $terbayar,
            'status' => fake()->randomElement(['pending', 'confirmed', 'lunas']),
            'catatan' => fake()->optional()->sentence(),
        ];
    }

    public function pending(): static
    {
        return $this->state(fn () => ['status' => 'pending', 'total_terbayar' => 0]);
    }

    public function lunas(): static
    {
        return $this->state(fn (array $attrs) => [
            'status' => 'lunas',
            'total_terbayar' => $attrs['total_harga'] ?? 30_000_000,
            'sisa_tagihan' => 0,
        ]);
    }
}
