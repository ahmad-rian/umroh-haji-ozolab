<?php

namespace Database\Factories;

use App\Models\Jamaah;
use App\Support\SeederImage;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Jamaah>
 */
class JamaahFactory extends Factory
{
    protected $model = Jamaah::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $jk = fake()->randomElement(['L', 'P']);
        $nama = fake()->name($jk === 'L' ? 'male' : 'female');

        return [
            'nama_lengkap' => $nama,
            'nik' => fake()->numerify('################'),
            'jenis_kelamin' => $jk,
            'tempat_lahir' => fake()->city(),
            'tanggal_lahir' => fake()->dateTimeBetween('-65 years', '-25 years')->format('Y-m-d'),
            'golongan_darah' => fake()->randomElement(['A', 'B', 'AB', 'O']),
            'telepon' => fake()->numerify('08##########'),
            'whatsapp' => fake()->numerify('08##########'),
            'email' => fake()->safeEmail(),
            'alamat' => fake()->streetAddress(),
            'kelurahan' => fake()->citySuffix(),
            'kecamatan' => fake()->citySuffix(),
            'kabupaten' => fake()->city(),
            'provinsi' => fake()->state(),
            'kode_pos' => fake()->postcode(),
            'status' => fake()->randomElement([
                'calon', 'terdaftar', 'proses_dokumen', 'siap_berangkat',
            ]),
            'pas_foto' => SeederImage::unsplash('jamaah', $jk === 'L' ? 'man' : 'woman', "pas-{$nama}", 400, 500),
            'foto_ktp' => SeederImage::unsplash('jamaah', 'ktp', "ktp-{$nama}", 800, 500),
        ];
    }

    public function withPaspor(): static
    {
        return $this->state(fn (): array => [
            'nomor_paspor' => fake()->bothify('A#######'),
            'paspor_berlaku_sampai' => fake()->dateTimeBetween('+1 year', '+5 years')->format('Y-m-d'),
            'paspor_tempat_terbit' => fake()->city(),
            'foto_paspor' => SeederImage::unsplash('jamaah', 'paspor', 'paspor', 800, 500),
        ]);
    }
}
