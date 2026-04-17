<?php

namespace App\Models;

use Database\Factories\HotelFactory;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

class Hotel extends Model
{
    /** @use HasFactory<HotelFactory> */
    use HasFactory, HasSlug, HasUlids, SoftDeletes;

    protected $table = 'hotel';

    protected $guarded = ['id'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'galeri' => 'array',
            'tipe_kamar_tersedia' => 'array',
            'fasilitas' => 'array',
            'is_active' => 'boolean',
            'rating' => 'decimal:1',
            'harga_per_malam_double' => 'decimal:2',
            'harga_per_malam_triple' => 'decimal:2',
            'harga_per_malam_quad' => 'decimal:2',
        ];
    }

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom(['kota', 'nama_hotel'])
            ->saveSlugsTo('slug');
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}
