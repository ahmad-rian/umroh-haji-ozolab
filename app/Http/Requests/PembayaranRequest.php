<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class PembayaranRequest extends FormRequest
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
            'pendaftaran_id' => ['required', 'exists:pendaftaran,id'],
            'jumlah' => ['required', 'numeric', 'min:1'],
            'tipe' => ['required', 'in:dp,cicilan,pelunasan,tambahan,refund'],
            'metode' => ['required', 'in:transfer_bank,cash,qris,lainnya'],
            'bukti_bayar' => ['nullable', 'image', 'max:4096'],
            'rekening_pengirim' => ['nullable', 'string', 'max:255'],
            'tanggal_bayar' => ['required', 'date'],
            'keterangan' => ['nullable', 'string'],
        ];
    }
}
