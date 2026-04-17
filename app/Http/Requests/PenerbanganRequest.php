<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class PenerbanganRequest extends FormRequest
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
            'keberangkatan_id' => ['required', 'ulid', 'exists:keberangkatan,id'],
            'tipe' => ['required', 'in:berangkat,pulang,transit'],
            'maskapai' => ['required', 'string', 'max:255'],
            'nomor_penerbangan' => ['required', 'string', 'max:255'],
            'rute' => ['required', 'string', 'max:255'],
            'terminal' => ['nullable', 'string', 'max:255'],
            'jadwal_berangkat' => ['required', 'date'],
            'jadwal_tiba' => ['required', 'date', 'after:jadwal_berangkat'],
            'pnr' => ['nullable', 'string', 'max:255'],
            'catatan' => ['nullable', 'string'],
        ];
    }
}
