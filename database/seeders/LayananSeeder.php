<?php

namespace Database\Seeders;

use App\Models\Layanan;
use Illuminate\Database\Seeder;

class LayananSeeder extends Seeder
{
    public function run(): void
    {
        $samples = [
            ['nama' => 'Bus Umroh AC Premium', 'kategori' => 'transportasi', 'ikon' => 'bus', 'harga_default' => 1_500_000, 'satuan' => 'per orang'],
            ['nama' => 'Catering Indonesia 3x Sehari', 'kategori' => 'makan', 'ikon' => 'utensils', 'harga_default' => 2_000_000, 'satuan' => 'per orang'],
            ['nama' => 'City Tour Madinah', 'kategori' => 'ziarah', 'ikon' => 'map', 'harga_default' => 500_000, 'satuan' => 'per orang'],
            ['nama' => 'Asuransi Perjalanan', 'kategori' => 'kesehatan', 'ikon' => 'heart-pulse', 'harga_default' => 350_000, 'satuan' => 'per orang'],
            ['nama' => 'SIM Card Saudi 30GB', 'kategori' => 'komunikasi', 'ikon' => 'wifi', 'harga_default' => 250_000, 'satuan' => 'per orang'],
            ['nama' => 'Dokumentasi Foto + Video', 'kategori' => 'foto_video', 'ikon' => 'camera', 'harga_default' => 5_000_000, 'satuan' => 'per grup'],
            ['nama' => 'Layanan Laundry', 'kategori' => 'laundry', 'ikon' => 'shirt', 'harga_default' => 200_000, 'satuan' => 'per orang'],
            ['nama' => 'Handling Bagasi', 'kategori' => 'handling', 'ikon' => 'package', 'harga_default' => 100_000, 'satuan' => 'per orang'],
            ['nama' => 'Upgrade Kamar Single', 'kategori' => 'upgrade', 'ikon' => 'arrow-up-circle', 'harga_default' => 7_500_000, 'satuan' => 'per orang'],
        ];

        foreach ($samples as $s) {
            Layanan::factory()->create($s);
        }
    }
}
