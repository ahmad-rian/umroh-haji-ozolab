<?php

namespace Database\Factories;

use App\Models\Layanan;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Layanan>
 */
class LayananFactory extends Factory
{
    protected $model = Layanan::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $kategori = fake()->randomElement([
            'transportasi', 'makan', 'ziarah', 'kesehatan',
            'komunikasi', 'foto_video', 'laundry', 'handling',
            'upgrade', 'lainnya',
        ]);

        return [
            'nama' => ucfirst($kategori).' '.fake()->word(),
            'deskripsi' => fake()->sentence(),
            'ikon' => fake()->randomElement([
                'bus', 'utensils', 'map', 'heart-pulse',
                'wifi', 'camera', 'shirt', 'package',
                'arrow-up-circle', 'sparkles',
            ]),
            'kategori' => $kategori,
            'harga_default' => fake()->randomElement([
                500_000, 750_000, 1_000_000, 1_500_000, 2_000_000,
            ]),
            'satuan' => fake()->randomElement([
                'per orang', 'per grup', 'per hari',
            ]),
            'is_active' => true,
        ];
    }
}
