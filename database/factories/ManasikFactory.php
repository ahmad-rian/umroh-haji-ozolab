<?php

namespace Database\Factories;

use App\Models\Keberangkatan;
use App\Models\Manasik;
use App\Models\Pembimbing;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Manasik>
 */
class ManasikFactory extends Factory
{
    protected $model = Manasik::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'keberangkatan_id' => Keberangkatan::factory(),
            'judul' => fake()->randomElement([
                'Manasik Haji Pertemuan 1',
                'Manasik Umroh Persiapan',
                'Tata Cara Ihram',
                'Praktik Tawaf & Sai',
                'Doa dan Dzikir Haji',
                'Simulasi Wukuf Arafah',
                'Manasik Lengkap',
                'Persiapan Keberangkatan',
            ]),
            'tanggal' => fake()->dateTimeBetween('+1 week', '+3 months')->format('Y-m-d'),
            'waktu_mulai' => fake()->randomElement(['08:00', '09:00', '13:00', '14:00']),
            'waktu_selesai' => fake()->randomElement(['11:00', '12:00', '16:00', '17:00']),
            'lokasi' => fake()->randomElement([
                'Masjid Al-Ikhlas',
                'Aula Kantor Pusat',
                'Gedung Serbaguna',
                'Masjid Raya',
                null,
            ]),
            'pembimbing_id' => Pembimbing::factory()->pembimbing(),
            'materi' => fake()->optional()->paragraph(),
            'catatan' => fake()->optional()->sentence(),
        ];
    }
}
