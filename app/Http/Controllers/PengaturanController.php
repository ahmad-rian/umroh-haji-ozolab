<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use App\Support\ImageStorage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PengaturanController extends Controller
{
    /**
     * @return array<int, array{key: string, label: string, type: string, group: string, input?: string, description?: string, hint?: string}>
     */
    public static function definitions(): array
    {
        return [
            ['key' => 'company_name', 'label' => 'Nama Perusahaan', 'type' => 'string', 'group' => 'umum', 'input' => 'text'],
            ['key' => 'company_tagline', 'label' => 'Tagline', 'type' => 'string', 'group' => 'umum', 'input' => 'text'],
            ['key' => 'company_address', 'label' => 'Alamat', 'type' => 'string', 'group' => 'umum', 'input' => 'textarea'],
            ['key' => 'company_phone', 'label' => 'Nomor Telepon', 'type' => 'string', 'group' => 'umum', 'input' => 'text'],
            ['key' => 'company_email', 'label' => 'Email', 'type' => 'string', 'group' => 'umum', 'input' => 'text'],
            ['key' => 'company_logo', 'label' => 'Logo', 'type' => 'string', 'group' => 'branding', 'input' => 'image', 'hint' => 'Disarankan rasio 1:1 atau horizontal, PNG/WEBP transparan.'],
            ['key' => 'company_favicon', 'label' => 'Favicon', 'type' => 'string', 'group' => 'branding', 'input' => 'image', 'hint' => 'Ukuran kecil (≤256×256). Akan muncul di tab browser.'],
            ['key' => 'wa_admin_number', 'label' => 'Nomor WA Admin', 'type' => 'string', 'group' => 'whatsapp', 'input' => 'text'],
            ['key' => 'bank_name', 'label' => 'Nama Bank', 'type' => 'string', 'group' => 'rekening', 'input' => 'text'],
            ['key' => 'bank_account_number', 'label' => 'Nomor Rekening', 'type' => 'string', 'group' => 'rekening', 'input' => 'text'],
            ['key' => 'bank_account_name', 'label' => 'Atas Nama', 'type' => 'string', 'group' => 'rekening', 'input' => 'text'],
        ];
    }

    public function edit(): Response
    {
        $defs = self::definitions();
        $values = [];
        $assetUrls = [];

        foreach ($defs as $d) {
            $raw = Setting::get($d['key'], '');
            $values[$d['key']] = $raw ?? '';

            if (($d['input'] ?? null) === 'image' && $raw) {
                $assetUrls[$d['key']] = Storage::disk('public')->url($raw);
            }
        }

        return Inertia::render('pengaturan/index', [
            'definitions' => $defs,
            'values' => $values,
            'assetUrls' => $assetUrls,
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $defs = self::definitions();

        $rules = [];
        foreach ($defs as $d) {
            if (($d['input'] ?? null) === 'image') {
                $rules[$d['key']] = ['nullable', 'file', 'image', 'max:4096'];
                $rules[$d['key'].'_remove'] = ['nullable', 'boolean'];
            } else {
                $rules[$d['key']] = ['nullable', 'string', 'max:2000'];
            }
        }

        $validated = $request->validate($rules);

        foreach ($defs as $d) {
            $key = $d['key'];

            if (($d['input'] ?? null) === 'image') {
                $currentPath = Setting::get($key);
                $folder = $key === 'company_favicon' ? 'branding/favicon' : 'branding/logo';

                if ($request->boolean($key.'_remove')) {
                    ImageStorage::delete($currentPath);
                    Setting::put($key, null, $d['type'], $d['group'], $d['label']);

                    continue;
                }

                $file = $request->file($key);
                if ($file) {
                    $newPath = ImageStorage::replace($currentPath, $file, $folder);
                    Setting::put($key, $newPath, $d['type'], $d['group'], $d['label']);
                }

                continue;
            }

            Setting::put(
                $key,
                $validated[$key] ?? null,
                $d['type'],
                $d['group'],
                $d['label'],
            );
        }

        return redirect()
            ->route('pengaturan.edit')
            ->with('success', 'Pengaturan berhasil diperbarui.');
    }
}
