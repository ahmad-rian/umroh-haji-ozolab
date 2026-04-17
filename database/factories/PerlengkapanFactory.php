<?php

namespace Database\Factories;

use App\Models\Perlengkapan;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Perlengkapan>
 */
class PerlengkapanFactory extends Factory
{
    protected $model = Perlengkapan::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'nama_item' => fake()->randomElement([
                'Koper Umroh',
                'Ihram Pria',
                'Mukena Wanita',
                'Sajadah Travel',
                'Buku Doa & Manasik',
                'Tas Sandal',
                'ID Card Jamaah',
                'Kain Batik',
                'Botol Zamzam',
                'Syal / Sorban',
            ]).'-'.fake()->unique()->numerify('###'),
            'harga' => fake()->randomElement([50_000, 100_000, 150_000, 250_000, 500_000]),
            'stok' => fake()->numberBetween(10, 200),
            'deskripsi' => fake()->optional()->sentence(),
            'is_active' => true,
        ];
    }

    public function inactive(): static
    {
        return $this->state(fn () => ['is_active' => false]);
    }
}
