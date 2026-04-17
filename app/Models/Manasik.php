<?php

namespace App\Models;

use Database\Factories\ManasikFactory;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

class Manasik extends Model
{
    /** @use HasFactory<ManasikFactory> */
    use HasFactory, HasSlug, HasUlids, SoftDeletes;

    protected $table = 'manasik';

    protected $guarded = ['id'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'tanggal' => 'date',
        ];
    }

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom('judul')
            ->saveSlugsTo('slug');
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public function keberangkatan(): BelongsTo
    {
        return $this->belongsTo(Keberangkatan::class);
    }

    public function pembimbing(): BelongsTo
    {
        return $this->belongsTo(Pembimbing::class);
    }

    public function absensi(): HasMany
    {
        return $this->hasMany(ManasikAbsensi::class);
    }

    public function generateWhatsappInvite(?string $namaJamaah = null): string
    {
        $salutation = $namaJamaah
            ? "Assalamu'alaikum {$namaJamaah},"
            : "Assalamu'alaikum Warahmatullahi Wabarakatuh,";

        $tanggal = $this->tanggal?->translatedFormat('l, d F Y') ?? '-';
        $waktu = $this->waktu_mulai
            ? ($this->waktu_selesai
                ? "Pukul {$this->waktu_mulai} s/d {$this->waktu_selesai} WIB"
                : "Pukul {$this->waktu_mulai} WIB")
            : null;

        $lines = [
            $salutation,
            '',
            "Bapak/Ibu diundang menghadiri manasik berikut:",
            "Agenda: {$this->judul}",
            "Tanggal: {$tanggal}",
        ];

        if ($waktu) {
            $lines[] = $waktu;
        }

        if ($this->lokasi) {
            $lines[] = "Lokasi: {$this->lokasi}";
        }

        if ($this->relationLoaded('pembimbing') && $this->pembimbing) {
            $lines[] = "Pembimbing: {$this->pembimbing->nama}";
        }

        $lines[] = '';
        $lines[] = 'Mohon hadir tepat waktu. Jazakumullahu khairan.';

        return implode("\n", $lines);
    }
}
