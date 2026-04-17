<?php

namespace Database\Factories;

use App\Models\Pembayaran;
use App\Models\Pendaftaran;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Pembayaran>
 */
class PembayaranFactory extends Factory
{
    protected $model = Pembayaran::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'pendaftaran_id' => Pendaftaran::factory(),
            'jumlah' => fake()->numberBetween(1_000_000, 10_000_000),
            'tipe' => fake()->randomElement(['dp', 'cicilan', 'pelunasan']),
            'metode' => fake()->randomElement(['transfer_bank', 'cash', 'qris']),
            'tanggal_bayar' => fake()->dateTimeBetween('-1 month', 'now'),
            'rekening_pengirim' => fake()->optional()->bankAccountNumber(),
            'keterangan' => fake()->optional()->sentence(),
            'status' => 'pending',
        ];
    }

    public function verified(): static
    {
        return $this->state(fn () => [
            'status' => 'verified',
            'verified_at' => now(),
        ]);
    }
}
