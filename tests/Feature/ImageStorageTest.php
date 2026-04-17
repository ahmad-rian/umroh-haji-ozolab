<?php

use App\Support\ImageStorage;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

beforeEach(function () {
    Storage::fake('public');
});

test('ImageStorage converts uploaded jpeg to webp', function () {
    $file = UploadedFile::fake()->image('photo.jpg', 400, 300);

    $path = ImageStorage::store($file, 'test');

    expect($path)->toEndWith('.webp');
    expect($path)->toStartWith('test/');
    Storage::disk('public')->assertExists($path);
});

test('ImageStorage converts uploaded png to webp', function () {
    $file = UploadedFile::fake()->image('photo.png', 500, 500);
    $path = ImageStorage::store($file, 'test');

    expect($path)->toEndWith('.webp');
});

test('ImageStorage returns null when no file provided', function () {
    expect(ImageStorage::store(null, 'test'))->toBeNull();
});

test('ImageStorage keeps non-image files as-is', function () {
    $file = UploadedFile::fake()->create('dokumen.pdf', 50, 'application/pdf');
    $path = ImageStorage::store($file, 'test');

    expect($path)->not->toEndWith('.webp');
    Storage::disk('public')->assertExists($path);
});

test('ImageStorage::replace deletes old file and stores new webp', function () {
    $file1 = UploadedFile::fake()->image('first.jpg');
    $oldPath = ImageStorage::store($file1, 'test');

    $file2 = UploadedFile::fake()->image('second.jpg');
    $newPath = ImageStorage::replace($oldPath, $file2, 'test');

    expect($newPath)->not->toBe($oldPath);
    expect($newPath)->toEndWith('.webp');
    Storage::disk('public')->assertExists($newPath);
    Storage::disk('public')->assertMissing($oldPath);
});

test('ImageStorage::replace keeps old path when no new file provided', function () {
    $file = UploadedFile::fake()->image('keep.jpg');
    $path = ImageStorage::store($file, 'test');

    $result = ImageStorage::replace($path, null, 'test');

    expect($result)->toBe($path);
    Storage::disk('public')->assertExists($path);
});

test('ImageStorage::delete ignores null path', function () {
    expect(fn () => ImageStorage::delete(null))->not->toThrow(Exception::class);
});
