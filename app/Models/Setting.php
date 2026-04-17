<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class Setting extends Model
{
    use HasUlids;

    protected $guarded = ['id'];

    protected const CACHE_KEY = 'settings:all';

    public static function allKeyed(): array
    {
        return Cache::rememberForever(self::CACHE_KEY, function (): array {
            return self::query()
                ->get()
                ->mapWithKeys(fn (Setting $s) => [$s->key => self::castValue($s->value, $s->type)])
                ->all();
        });
    }

    public static function get(string $key, mixed $default = null): mixed
    {
        return self::allKeyed()[$key] ?? $default;
    }

    public static function put(string $key, mixed $value, string $type = 'string', string $group = 'general', ?string $description = null): void
    {
        $stored = match ($type) {
            'json' => json_encode($value),
            'bool' => $value ? '1' : '0',
            'int' => (string) (int) $value,
            default => $value === null ? null : (string) $value,
        };

        self::updateOrCreate(
            ['key' => $key],
            [
                'value' => $stored,
                'type' => $type,
                'group' => $group,
                'description' => $description,
            ],
        );

        Cache::forget(self::CACHE_KEY);
    }

    protected static function castValue(mixed $value, string $type): mixed
    {
        if ($value === null) {
            return null;
        }

        return match ($type) {
            'json' => json_decode((string) $value, true),
            'bool' => (bool) $value,
            'int' => (int) $value,
            default => (string) $value,
        };
    }

    protected static function booted(): void
    {
        static::saved(fn () => Cache::forget(self::CACHE_KEY));
        static::deleted(fn () => Cache::forget(self::CACHE_KEY));
    }
}
