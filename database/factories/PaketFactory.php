<?php

namespace Database\Factories;

use App\Models\Hotel;
use App\Models\Paket;
use App\Support\SeederImage;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Paket>
 */
class PaketFactory extends Factory
{
    protected $model = Paket::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $jenis = fake()->randomElement([
            'umroh', 'haji_reguler', 'haji_plus', 'haji_furoda',
        ]);

        $hargaQuad = fake()->numberBetween(20_000_000, 35_000_000);
        $hargaTriple = $hargaQuad + fake()->numberBetween(1_500_000, 3_000_000);
        $hargaDouble = $hargaTriple + fake()->numberBetween(1_500_000, 3_000_000);

        $namaPaket = 'Paket '.fake()->randomElement([
            'Reguler', 'Premium', 'Eksekutif', 'Bulan Madu', 'Khusus Lansia',
        ]).' '.fake()->randomNumber(3);

        return [
            'jenis' => $jenis,
            'kategori' => fake()->randomElement([
                'ekonomi', 'standard', 'premium', 'vip', 'vvip',
            ]),
            'nama_paket' => $namaPaket,
            'deskripsi_singkat' => fake()->sentence(),
            'deskripsi' => fake()->paragraph(),
            'durasi_hari' => fake()->randomElement([9, 12, 15, 30, 40]),
            'harga_double' => $hargaDouble,
            'harga_triple' => $hargaTriple,
            'harga_quad' => $hargaQuad,
            'harga_single' => $hargaDouble + fake()->numberBetween(5_000_000, 12_000_000),
            'dp_minimum' => 5_000_000,
            'maskapai' => fake()->randomElement([
                'Saudia', 'Garuda Indonesia', 'Etihad', 'Emirates', 'Qatar Airways',
            ]),
            'rute_penerbangan' => 'CGK-JED-CGK',
            'kelas_penerbangan' => 'economy',
            'kuota_total' => fake()->randomElement([30, 45, 60]),
            'fasilitas' => [
                ['icon' => 'plane', 'label' => 'Tiket Pesawat PP'],
                ['icon' => 'hotel', 'label' => 'Hotel Bintang 4-5'],
                ['icon' => 'utensils', 'label' => 'Makan 3x Sehari'],
                ['icon' => 'bus', 'label' => 'Transportasi AC'],
                ['icon' => 'book', 'label' => 'Bimbingan Manasik'],
            ],
            'tidak_termasuk' => ['Pengeluaran Pribadi', 'Tips Guide', 'Laundry'],
            'itinerary' => array_map(
                fn ($i) => [
                    'hari' => $i,
                    'judul' => "Hari ke-$i",
                    'detail' => fake()->sentence(),
                ],
                range(1, 9),
            ),
            'syarat_ketentuan' => [
                'Paspor berlaku minimal 7 bulan',
                'Vaksin Meningitis',
                'DP minimal Rp 5.000.000',
            ],
            'is_active' => true,
            'hotel_mekkah_id' => Hotel::factory()->mekkah(),
            'hotel_madinah_id' => Hotel::factory()->madinah(),
            'thumbnail' => SeederImage::unsplash('paket', 'kaaba', $namaPaket, 1200, 750),
            'galeri' => [
                SeederImage::unsplash('paket/galeri', 'mecca', "{$namaPaket}-masjidil-haram", 1200, 750),
                SeederImage::unsplash('paket/galeri', 'madinah', "{$namaPaket}-masjid-nabawi", 1200, 750),
                SeederImage::unsplash('paket/galeri', 'hotel_mekkah', "{$namaPaket}-hotel", 1200, 750),
                SeederImage::unsplash('paket/galeri', 'plane', "{$namaPaket}-penerbangan", 1200, 750),
            ],
        ];
    }

    public function featured(): static
    {
        return $this->state(fn () => ['is_featured' => true]);
    }
}
