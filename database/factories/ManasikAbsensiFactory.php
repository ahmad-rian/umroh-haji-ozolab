<?php

namespace Database\Factories;

use App\Models\Jamaah;
use App\Models\Manasik;
use App\Models\ManasikAbsensi;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ManasikAbsensi>
 */
class ManasikAbsensiFactory extends Factory
{
    protected $model = ManasikAbsensi::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'manasik_id' => Manasik::factory(),
            'jamaah_id' => Jamaah::factory(),
            'status' => fake()->randomElement(['hadir', 'tidak_hadir', 'izin']),
            'catatan' => fake()->optional(0.3)->sentence(),
        ];
    }

    public function hadir(): static
    {
        return $this->state(fn () => ['status' => 'hadir']);
    }

    public function tidakHadir(): static
    {
        return $this->state(fn () => ['status' => 'tidak_hadir']);
    }

    public function izin(): static
    {
        return $this->state(fn () => ['status' => 'izin']);
    }
}
