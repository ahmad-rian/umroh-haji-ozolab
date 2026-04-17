<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class PaketRequest extends FormRequest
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
            'jenis' => ['required', 'in:umroh,haji_reguler,haji_plus,haji_furoda'],
            'kategori' => ['required', 'in:ekonomi,standard,premium,vip,vvip'],
            'nama_paket' => ['required', 'string', 'max:255'],
            'deskripsi' => ['nullable', 'string'],
            'deskripsi_singkat' => ['nullable', 'string', 'max:500'],
            'durasi_hari' => ['required', 'integer', 'min:1', 'max:60'],

            'harga_double' => ['required', 'numeric', 'min:0'],
            'harga_triple' => ['required', 'numeric', 'min:0'],
            'harga_quad' => ['required', 'numeric', 'min:0'],
            'harga_single' => ['nullable', 'numeric', 'min:0'],
            'dp_minimum' => ['required', 'numeric', 'min:0'],
            'harga_anak' => ['nullable', 'numeric', 'min:0'],
            'harga_termasuk_handling' => ['nullable', 'boolean'],

            'hotel_mekkah_id' => ['nullable', 'exists:hotel,id'],
            'hotel_madinah_id' => ['nullable', 'exists:hotel,id'],

            'maskapai' => ['nullable', 'string', 'max:100'],
            'rute_penerbangan' => ['nullable', 'string', 'max:100'],
            'kelas_penerbangan' => ['required', 'in:economy,premium_economy,business'],

            'kuota_total' => ['required', 'integer', 'min:1'],

            'thumbnail' => ['nullable', 'image', 'max:4096'],
            'galeri' => ['nullable', 'array'],
            'galeri.*' => ['image', 'max:4096'],

            'fasilitas' => ['nullable', 'array'],
            'fasilitas.*.label' => ['required_with:fasilitas', 'string', 'max:100'],
            'fasilitas.*.icon' => ['nullable', 'string', 'max:50'],

            'tidak_termasuk' => ['nullable', 'array'],
            'tidak_termasuk.*' => ['string'],

            'itinerary' => ['nullable', 'array'],
            'itinerary.*.hari' => ['required_with:itinerary', 'integer', 'min:1'],
            'itinerary.*.judul' => ['required_with:itinerary', 'string', 'max:255'],
            'itinerary.*.detail' => ['nullable', 'string'],

            'syarat_ketentuan' => ['nullable', 'array'],
            'syarat_ketentuan.*' => ['string'],

            'harga_coret' => ['nullable', 'numeric', 'min:0'],
            'label_promo' => ['nullable', 'string', 'max:100'],
            'promo_berlaku_sampai' => ['nullable', 'date'],

            'is_active' => ['nullable', 'boolean'],
            'is_featured' => ['nullable', 'boolean'],
            'urutan' => ['nullable', 'integer'],

            'layanan' => ['nullable', 'array'],
            'layanan.*.id' => ['required_with:layanan', 'exists:layanan,id'],
            'layanan.*.included' => ['nullable', 'boolean'],
            'layanan.*.harga_tambahan' => ['nullable', 'numeric', 'min:0'],
            'layanan.*.catatan' => ['nullable', 'string'],
        ];
    }
}
