<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class JamaahRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'nama_lengkap' => ['required', 'string', 'max:255'],
            'nama_paspor' => ['nullable', 'string', 'max:255'],
            'nik' => ['nullable', 'string', 'size:16'],
            'jenis_kelamin' => ['required', 'in:L,P'],
            'tempat_lahir' => ['nullable', 'string', 'max:255'],
            'tanggal_lahir' => ['required', 'date'],
            'golongan_darah' => ['nullable', 'in:A,B,AB,O'],

            'telepon' => ['nullable', 'string', 'max:20'],
            'whatsapp' => ['nullable', 'string', 'max:20'],
            'email' => ['nullable', 'email', 'max:255'],

            'alamat' => ['nullable', 'string'],
            'kelurahan' => ['nullable', 'string', 'max:255'],
            'kecamatan' => ['nullable', 'string', 'max:255'],
            'kabupaten' => ['nullable', 'string', 'max:255'],
            'provinsi' => ['nullable', 'string', 'max:255'],
            'kode_pos' => ['nullable', 'string', 'max:10'],

            'nomor_paspor' => ['nullable', 'string', 'max:20'],
            'paspor_berlaku_sampai' => ['nullable', 'date'],
            'paspor_tempat_terbit' => ['nullable', 'string', 'max:255'],

            'foto_paspor' => ['nullable', 'image', 'max:4096'],
            'foto_ktp' => ['nullable', 'image', 'max:4096'],
            'foto_kk' => ['nullable', 'image', 'max:4096'],
            'foto_buku_nikah' => ['nullable', 'image', 'max:4096'],
            'foto_akte_lahir' => ['nullable', 'image', 'max:4096'],
            'pas_foto' => ['nullable', 'image', 'max:4096'],
            'foto_vaksin' => ['nullable', 'image', 'max:4096'],

            'riwayat_penyakit' => ['nullable', 'string'],
            'alergi' => ['nullable', 'string'],
            'ukuran_baju' => ['nullable', 'string', 'max:5'],
            'ukuran_sepatu' => ['nullable', 'string', 'max:5'],

            'mahram_id' => ['nullable', 'exists:jamaah,id'],
            'hubungan_mahram' => ['nullable', 'string', 'max:255'],

            'status' => ['required', 'in:calon,terdaftar,proses_dokumen,siap_berangkat,berangkat,selesai,batal'],
            'catatan' => ['nullable', 'string'],
        ];
    }
}
