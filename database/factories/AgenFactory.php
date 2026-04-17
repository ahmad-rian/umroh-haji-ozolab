<?php

namespace Database\Factories;

use App\Models\Agen;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Agen>
 */
class AgenFactory extends Factory
{
    protected $model = Agen::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'nama' => fake()->company(),
            'kontak' => fake()->name(),
            'whatsapp' => '628'.fake()->numerify('##########'),
            'email' => fake()->unique()->safeEmail(),
            'alamat' => fake()->address(),
            'komisi_persen' => fake()->randomElement([1.00, 2.00, 2.50, 3.00, 5.00]),
            'is_active' => true,
            'catatan' => fake()->optional()->sentence(),
        ];
    }

    public function inactive(): static
    {
        return $this->state(fn () => ['is_active' => false]);
    }
}
