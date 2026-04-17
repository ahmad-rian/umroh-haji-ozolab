<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class PendaftaranRequest extends FormRequest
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
            'paket_id' => ['required', 'exists:paket,id'],
            'keberangkatan_id' => ['nullable', 'exists:keberangkatan,id'],
            'tipe_kamar' => ['required', 'in:quad,triple,double,single'],
            'harga_paket' => ['required', 'numeric', 'min:0'],
            'diskon' => ['nullable', 'numeric', 'min:0'],
            'status' => ['required', 'in:pending,confirmed,lunas,proses_dokumen,siap_berangkat,berangkat,selesai,batal'],
            'catatan' => ['nullable', 'string'],

            'layanan' => ['nullable', 'array'],
            'layanan.*.id' => ['required_with:layanan', 'exists:layanan,id'],
            'layanan.*.harga' => ['nullable', 'numeric', 'min:0'],
            'layanan.*.qty' => ['nullable', 'integer', 'min:1'],
            'layanan.*.catatan' => ['nullable', 'string'],
        ];
    }
}
