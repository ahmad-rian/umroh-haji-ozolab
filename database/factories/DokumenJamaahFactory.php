<?php

namespace Database\Factories;

use App\Models\DokumenJamaah;
use App\Models\Jamaah;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<DokumenJamaah>
 */
class DokumenJamaahFactory extends Factory
{
    protected $model = DokumenJamaah::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $tipe = fake()->randomElement([
            'ktp', 'kk', 'paspor', 'foto', 'vaksin_meningitis',
            'vaksin_covid', 'buku_nikah', 'akte_lahir', 'surat_mahram', 'lainnya',
        ]);

        return [
            'jamaah_id' => Jamaah::factory(),
            'pendaftaran_id' => null,
            'tipe_dokumen' => $tipe,
            'file_path' => null,
            'nomor_dokumen' => $tipe === 'paspor' ? fake()->bothify('A#######') : null,
            'tanggal_terbit' => fake()->optional()->dateTimeBetween('-5 years', '-1 year')?->format('Y-m-d'),
            'tanggal_kadaluarsa' => $tipe === 'paspor'
                ? fake()->dateTimeBetween('+1 year', '+5 years')->format('Y-m-d')
                : null,
            'status' => fake()->randomElement(['belum_upload', 'diupload', 'diverifikasi', 'ditolak']),
            'catatan' => fake()->optional()->sentence(),
        ];
    }

    public function uploaded(): static
    {
        return $this->state(fn (): array => [
            'file_path' => 'dokumen/'.fake()->uuid().'.jpg',
            'status' => 'diupload',
        ]);
    }

    public function verified(): static
    {
        return $this->state(fn (): array => [
            'file_path' => 'dokumen/'.fake()->uuid().'.jpg',
            'status' => 'diverifikasi',
        ]);
    }

    public function paspor(): static
    {
        return $this->state(fn (): array => [
            'tipe_dokumen' => 'paspor',
            'nomor_dokumen' => fake()->bothify('A#######'),
            'tanggal_kadaluarsa' => fake()->dateTimeBetween('+1 year', '+5 years')->format('Y-m-d'),
        ]);
    }

    public function pasporExpiringSoon(): static
    {
        return $this->state(fn (): array => [
            'tipe_dokumen' => 'paspor',
            'nomor_dokumen' => fake()->bothify('A#######'),
            'tanggal_kadaluarsa' => now()->addMonths(3)->format('Y-m-d'),
        ]);
    }
}
