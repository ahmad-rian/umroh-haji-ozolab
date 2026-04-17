<?php

namespace Database\Factories;

use App\Models\Keberangkatan;
use App\Models\Penerbangan;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Penerbangan>
 */
class PenerbanganFactory extends Factory
{
    protected $model = Penerbangan::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $berangkat = fake()->dateTimeBetween('+1 month', '+6 months');
        $tiba = (clone $berangkat)->modify('+'.fake()->numberBetween(2, 14).' hours');

        $routes = ['CGK-JED', 'CGK-MED', 'JED-CGK', 'MED-CGK', 'JED-MED', 'MED-JED'];
        $airlines = ['Garuda Indonesia', 'Saudi Airlines', 'Lion Air', 'Batik Air', 'Emirates', 'Qatar Airways'];

        return [
            'keberangkatan_id' => Keberangkatan::factory(),
            'tipe' => fake()->randomElement(['berangkat', 'pulang', 'transit']),
            'maskapai' => fake()->randomElement($airlines),
            'nomor_penerbangan' => strtoupper(fake()->bothify('??-###')),
            'rute' => fake()->randomElement($routes),
            'terminal' => fake()->optional(0.7)->randomElement(['1A', '2D', '3', 'Terminal Haji']),
            'jadwal_berangkat' => $berangkat,
            'jadwal_tiba' => $tiba,
            'pnr' => fake()->optional(0.5)->bothify('??????'),
            'catatan' => fake()->optional(0.3)->sentence(),
        ];
    }

    public function berangkat(): static
    {
        return $this->state(fn () => ['tipe' => 'berangkat']);
    }

    public function pulang(): static
    {
        return $this->state(fn () => ['tipe' => 'pulang']);
    }

    public function transit(): static
    {
        return $this->state(fn () => ['tipe' => 'transit']);
    }
}
