<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class ManasikRequest extends FormRequest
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
            'judul' => ['required', 'string', 'max:255'],
            'tanggal' => ['required', 'date'],
            'waktu_mulai' => ['nullable', 'date_format:H:i'],
            'waktu_selesai' => ['nullable', 'date_format:H:i', 'after_or_equal:waktu_mulai'],
            'lokasi' => ['nullable', 'string', 'max:255'],
            'pembimbing_id' => ['nullable', 'ulid', 'exists:pembimbing,id'],
            'materi' => ['nullable', 'string'],
            'catatan' => ['nullable', 'string'],
        ];
    }
}
