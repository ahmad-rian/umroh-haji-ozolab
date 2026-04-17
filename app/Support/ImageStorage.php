<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ImageStorage
{
    /**
     * Store an uploaded image as .webp in the public disk.
     * Non-image files (e.g. PDF) are stored as-is.
     * Returns the stored relative path, or null if no file.
     */
    public static function store(
        ?UploadedFile $file,
        string $folder,
        int $quality = 82,
        ?int $maxWidth = 2000,
    ): ?string {
        if (! $file || ! $file->isValid()) {
            return null;
        }

        $mime = (string) $file->getMimeType();
        $isImage = str_starts_with($mime, 'image/');
        $isWebpTarget = $isImage && in_array($mime, [
            'image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif', 'image/bmp',
        ], true);

        // Non-convertible files fall back to regular store
        if (! $isWebpTarget || ! function_exists('imagewebp')) {
            return $file->store($folder, 'public');
        }

        $gd = self::loadImage($file->getRealPath(), $mime);
        if ($gd === false) {
            return $file->store($folder, 'public');
        }

        if ($maxWidth !== null) {
            $gd = self::downscale($gd, $maxWidth);
        }

        $filename = Str::uuid().'.webp';
        $relative = trim($folder, '/').'/'.$filename;

        $absolute = Storage::disk('public')->path($relative);
        Storage::disk('public')->makeDirectory($folder);

        imagepalettetotruecolor($gd);
        imagewebp($gd, $absolute, $quality);
        imagedestroy($gd);

        return $relative;
    }

    /**
     * Delete an old image (safe — ignores missing file).
     */
    public static function delete(?string $path): void
    {
        if (! $path) {
            return;
        }
        Storage::disk('public')->delete($path);
    }

    /**
     * Replace: delete old, store new.
     */
    public static function replace(
        ?string $oldPath,
        ?UploadedFile $file,
        string $folder,
        int $quality = 82,
        ?int $maxWidth = 2000,
    ): ?string {
        $new = self::store($file, $folder, $quality, $maxWidth);
        if ($new !== null) {
            self::delete($oldPath);

            return $new;
        }

        return $oldPath;
    }

    /**
     * @return \GdImage|false
     */
    protected static function loadImage(string $path, string $mime): mixed
    {
        return match ($mime) {
            'image/jpeg', 'image/jpg' => @imagecreatefromjpeg($path),
            'image/png' => @imagecreatefrompng($path),
            'image/webp' => @imagecreatefromwebp($path),
            'image/gif' => @imagecreatefromgif($path),
            'image/bmp' => function_exists('imagecreatefrombmp')
                ? @imagecreatefrombmp($path)
                : false,
            default => false,
        };
    }

    protected static function downscale(\GdImage $src, int $maxWidth): \GdImage
    {
        $w = imagesx($src);
        $h = imagesy($src);
        if ($w <= $maxWidth) {
            return $src;
        }

        $newW = $maxWidth;
        $newH = (int) round($h * ($maxWidth / $w));

        $dst = imagecreatetruecolor($newW, $newH);
        // Preserve transparency for PNG/WebP
        imagealphablending($dst, false);
        imagesavealpha($dst, true);
        $transparent = imagecolorallocatealpha($dst, 0, 0, 0, 127);
        imagefill($dst, 0, 0, (int) $transparent);

        imagecopyresampled($dst, $src, 0, 0, 0, 0, $newW, $newH, $w, $h);
        imagedestroy($src);

        return $dst;
    }
}
