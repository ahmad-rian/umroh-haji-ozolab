<?php

namespace Database\Factories;

use App\Models\Hotel;
use App\Support\SeederImage;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Hotel>
 */
class HotelFactory extends Factory
{
    protected $model = Hotel::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $kota = fake()->randomElement(['mekkah', 'madinah']);
        $nama = fake()->randomElement([
            'Hilton', 'Movenpick', 'Pullman', 'Swissotel', 'Conrad',
            'Anjum', 'Marriott', 'Le Meridien', 'Grand', 'Royal',
        ]).' '.ucfirst($kota).' '.fake()->randomNumber(3);

        return [
            'nama_hotel' => $nama,
            'kota' => $kota,
            'bintang' => fake()->numberBetween(3, 5),
            'alamat' => fake()->streetAddress(),
            'jarak_ke_masjid' => fake()->randomElement(['200m', '500m', '700m', '1km']),
            'jarak_meter' => fake()->numberBetween(100, 1500),
            'telepon' => fake()->numerify('+966 ## ### ####'),
            'fasilitas' => [
                ['icon' => 'wifi', 'label' => 'WiFi Gratis'],
                ['icon' => 'utensils', 'label' => 'Restoran Indonesia'],
                ['icon' => 'wind', 'label' => 'AC'],
                ['icon' => 'concierge-bell', 'label' => 'Resepsionis 24 Jam'],
            ],
            'tipe_kamar_tersedia' => [
                ['tipe' => 'double', 'kapasitas' => 2, 'luas_m2' => 25],
                ['tipe' => 'triple', 'kapasitas' => 3, 'luas_m2' => 30],
                ['tipe' => 'quad', 'kapasitas' => 4, 'luas_m2' => 35],
            ],
            'harga_per_malam_double' => fake()->numberBetween(800_000, 2_500_000),
            'harga_per_malam_triple' => fake()->numberBetween(700_000, 2_000_000),
            'harga_per_malam_quad' => fake()->numberBetween(600_000, 1_700_000),
            'rating' => fake()->randomFloat(1, 3.5, 5.0),
            'jumlah_review' => fake()->numberBetween(20, 500),
            'deskripsi' => fake()->paragraph(),
            'thumbnail' => SeederImage::unsplash('hotel', $kota === 'mekkah' ? 'hotel_mekkah' : 'hotel_madinah', $nama, 1200, 750),
            'galeri' => [
                SeederImage::unsplash('hotel/galeri', 'hotel', "{$nama}-lobby", 1200, 750),
                SeederImage::unsplash('hotel/galeri', 'hotel', "{$nama}-kamar", 1200, 750),
                SeederImage::unsplash('hotel/galeri', 'hotel', "{$nama}-restoran", 1200, 750),
            ],
            'is_active' => true,
        ];
    }

    public function mekkah(): static
    {
        return $this->state(fn () => ['kota' => 'mekkah']);
    }

    public function madinah(): static
    {
        return $this->state(fn () => ['kota' => 'madinah']);
    }
}
