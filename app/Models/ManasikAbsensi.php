<?php

namespace App\Models;

use Database\Factories\ManasikAbsensiFactory;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ManasikAbsensi extends Model
{
    /** @use HasFactory<ManasikAbsensiFactory> */
    use HasFactory, HasUlids;

    protected $table = 'manasik_absensi';

    protected $guarded = ['id'];

    public function manasik(): BelongsTo
    {
        return $this->belongsTo(Manasik::class);
    }

    public function jamaah(): BelongsTo
    {
        return $this->belongsTo(Jamaah::class);
    }
}
