<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class HotelRequest extends FormRequest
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
            'nama_hotel' => ['required', 'string', 'max:255'],
            'kota' => ['required', 'in:mekkah,madinah'],
            'bintang' => ['required', 'integer', 'min:1', 'max:5'],
            'alamat' => ['nullable', 'string'],
            'jarak_ke_masjid' => ['nullable', 'string', 'max:50'],
            'jarak_meter' => ['nullable', 'integer', 'min:0'],
            'latitude' => ['nullable', 'numeric', 'between:-90,90'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180'],
            'telepon' => ['nullable', 'string', 'max:50'],
            'website' => ['nullable', 'url', 'max:255'],

            'thumbnail' => ['nullable', 'image', 'max:4096'],
            'galeri' => ['nullable', 'array'],
            'galeri.*' => ['image', 'max:4096'],

            'fasilitas' => ['nullable', 'array'],
            'fasilitas.*.icon' => ['nullable', 'string', 'max:50'],
            'fasilitas.*.label' => ['required_with:fasilitas.*.icon', 'string', 'max:100'],

            'tipe_kamar_tersedia' => ['nullable', 'array'],
            'tipe_kamar_tersedia.*.tipe' => ['required_with:tipe_kamar_tersedia', 'string', 'max:20'],
            'tipe_kamar_tersedia.*.kapasitas' => ['nullable', 'integer', 'min:1', 'max:10'],
            'tipe_kamar_tersedia.*.luas_m2' => ['nullable', 'numeric', 'min:0'],
            'tipe_kamar_tersedia.*.deskripsi' => ['nullable', 'string'],

            'harga_per_malam_double' => ['nullable', 'numeric', 'min:0'],
            'harga_per_malam_triple' => ['nullable', 'numeric', 'min:0'],
            'harga_per_malam_quad' => ['nullable', 'numeric', 'min:0'],

            'rating' => ['nullable', 'numeric', 'between:0,5'],
            'jumlah_review' => ['nullable', 'integer', 'min:0'],

            'deskripsi' => ['nullable', 'string'],
            'catatan' => ['nullable', 'string'],
            'is_active' => ['nullable', 'boolean'],
            'urutan' => ['nullable', 'integer'],
        ];
    }
}
