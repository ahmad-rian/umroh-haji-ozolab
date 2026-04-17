<?php

namespace App\Http\Middleware;

use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $user,
                'roles' => $user?->getRoleNames()->values()->all() ?? [],
                'permissions' => $user?->getAllPermissions()->pluck('name')->values()->all() ?? [],
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            'siteSettings' => fn () => $this->siteSettings(),
            'flash' => fn () => [
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
                'info' => $request->session()->get('info'),
                'warning' => $request->session()->get('warning'),
            ],
        ];
    }

    /**
     * Public site settings yang dibutuhkan di layout (logo, favicon, identitas).
     *
     * @return array<string, mixed>
     */
    protected function siteSettings(): array
    {
        $all = Setting::allKeyed();

        $logoPath = $all['company_logo'] ?? null;
        $faviconPath = $all['company_favicon'] ?? null;

        return [
            'company_name' => $all['company_name'] ?? config('app.name'),
            'company_tagline' => $all['company_tagline'] ?? null,
            'company_address' => $all['company_address'] ?? null,
            'company_phone' => $all['company_phone'] ?? null,
            'company_email' => $all['company_email'] ?? null,
            'company_logo_url' => $logoPath ? Storage::disk('public')->url($logoPath) : null,
            'company_favicon_url' => $faviconPath ? Storage::disk('public')->url($faviconPath) : null,
            'wa_admin_number' => $all['wa_admin_number'] ?? null,
            'bank_name' => $all['bank_name'] ?? null,
            'bank_account_number' => $all['bank_account_number'] ?? null,
            'bank_account_name' => $all['bank_account_name'] ?? null,
        ];
    }
}
