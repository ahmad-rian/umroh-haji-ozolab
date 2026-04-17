<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class KeberangkatanRequest extends FormRequest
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
            'paket_id' => ['required', 'exists:paket,id'],
            'nama_grup' => ['required', 'string', 'max:255'],
            'tanggal_berangkat' => ['required', 'date'],
            'tanggal_pulang' => ['required', 'date', 'after:tanggal_berangkat'],
            'kuota' => ['required', 'integer', 'min:1'],
            'status' => ['required', 'in:draft,open,closed,departed,completed,cancelled'],
            'pembimbing_id' => ['nullable', 'exists:pembimbing,id'],
            'muthawwif_id' => ['nullable', 'exists:pembimbing,id'],
            'handling_id' => ['nullable', 'exists:pembimbing,id'],
            'catatan' => ['nullable', 'string'],
        ];
    }
}
