<?php

namespace Database\Factories;

use App\Models\Pembimbing;
use App\Support\SeederImage;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Pembimbing>
 */
class PembimbingFactory extends Factory
{
    protected $model = Pembimbing::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $nama = fake()->name();

        return [
            'nama' => $nama,
            'tipe' => fake()->randomElement(['pembimbing', 'muthawwif', 'handling']),
            'telepon' => fake()->phoneNumber(),
            'whatsapp' => '628'.fake()->numerify('##########'),
            'email' => fake()->unique()->safeEmail(),
            'bio' => fake()->paragraph(),
            'sertifikasi' => fake()->randomElement([
                'Sertifikasi Pembimbing Umroh Kemenag',
                'Sertifikasi Muthawwif Saudi Arabia',
                'Sertifikasi Tour Leader ASITA',
                null,
            ]),
            'foto' => SeederImage::unsplash('pembimbing', 'man', $nama, 400, 400),
            'is_active' => true,
        ];
    }

    public function pembimbing(): static
    {
        return $this->state(fn () => ['tipe' => 'pembimbing']);
    }

    public function muthawwif(): static
    {
        return $this->state(fn () => ['tipe' => 'muthawwif']);
    }

    public function handling(): static
    {
        return $this->state(fn () => ['tipe' => 'handling']);
    }
}
