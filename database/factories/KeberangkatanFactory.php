<?php

namespace Database\Factories;

use App\Models\Keberangkatan;
use App\Models\Paket;
use App\Models\Pembimbing;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Keberangkatan>
 */
class KeberangkatanFactory extends Factory
{
    protected $model = Keberangkatan::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $berangkat = fake()->dateTimeBetween('+1 month', '+6 months');
        $durasi = fake()->randomElement([9, 12, 15]);

        return [
            'paket_id' => Paket::factory(),
            'nama_grup' => 'Grup '.fake()->randomElement([
                'Al-Aqsa', 'Madinah', 'Makkah', 'Zamzam', 'Safa', 'Marwa',
                'Arafah', 'Mina', 'Muzdalifah', 'Thaif',
            ]).' '.fake()->randomNumber(3),
            'tanggal_berangkat' => $berangkat,
            'tanggal_pulang' => (clone $berangkat)->modify("+{$durasi} days"),
            'kuota' => fake()->randomElement([30, 45, 60]),
            'terisi' => fake()->numberBetween(0, 30),
            'status' => fake()->randomElement(['draft', 'open', 'closed']),
            'pembimbing_id' => Pembimbing::factory()->pembimbing(),
            'muthawwif_id' => Pembimbing::factory()->muthawwif(),
            'handling_id' => Pembimbing::factory()->handling(),
        ];
    }

    public function open(): static
    {
        return $this->state(fn () => ['status' => 'open']);
    }

    public function draft(): static
    {
        return $this->state(fn () => ['status' => 'draft']);
    }
}
