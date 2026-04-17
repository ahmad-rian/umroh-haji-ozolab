<?php

namespace App\Models;

use Database\Factories\DokumenJamaahFactory;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class DokumenJamaah extends Model
{
    /** @use HasFactory<DokumenJamaahFactory> */
    use HasFactory, HasUlids, SoftDeletes;

    protected $table = 'dokumen_jamaah';

    protected $guarded = ['id'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'tanggal_terbit' => 'date',
            'tanggal_kadaluarsa' => 'date',
        ];
    }

    public function jamaah(): BelongsTo
    {
        return $this->belongsTo(Jamaah::class);
    }

    public function pendaftaran(): BelongsTo
    {
        return $this->belongsTo(Pendaftaran::class);
    }

    public function isPasporExpired(): bool
    {
        if ($this->tipe_dokumen !== 'paspor' || ! $this->tanggal_kadaluarsa) {
            return false;
        }

        return $this->tanggal_kadaluarsa->lt(now()->addMonths(7));
    }
}
