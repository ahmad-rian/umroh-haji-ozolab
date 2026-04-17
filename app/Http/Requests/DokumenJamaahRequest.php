<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class DokumenJamaahRequest extends FormRequest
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
            'jamaah_id' => ['required', 'exists:jamaah,id'],
            'pendaftaran_id' => ['nullable', 'exists:pendaftaran,id'],
            'tipe_dokumen' => ['required', 'in:ktp,kk,paspor,foto,vaksin_meningitis,vaksin_covid,buku_nikah,akte_lahir,surat_mahram,lainnya'],
            'file' => ['nullable', 'file', 'max:10240', 'mimes:jpg,jpeg,png,pdf'],
            'nomor_dokumen' => ['nullable', 'string', 'max:255'],
            'tanggal_terbit' => ['nullable', 'date'],
            'tanggal_kadaluarsa' => ['nullable', 'date'],
            'catatan' => ['nullable', 'string'],
        ];
    }
}
