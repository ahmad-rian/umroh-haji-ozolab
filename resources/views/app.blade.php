@php
    $siteLogoPath = \App\Models\Setting::get('company_logo');
    $siteFaviconPath = \App\Models\Setting::get('company_favicon');
    $siteName = \App\Models\Setting::get('company_name') ?: config('app.name', 'Laravel');
    $siteTagline = \App\Models\Setting::get('company_tagline') ?: 'Layanan Umroh & Haji Terpercaya';
    $siteLogoUrl = $siteLogoPath ? \Illuminate\Support\Facades\Storage::disk('public')->url($siteLogoPath) : null;
    $siteFaviconUrl = $siteFaviconPath ? \Illuminate\Support\Facades\Storage::disk('public')->url($siteFaviconPath) : null;
    $defaultDescription = $siteName . ' — ' . $siteTagline . '. Paket umroh dan haji dengan pembimbing bersertifikat, hotel dekat Masjidil Haram & Masjid Nabawi, harga transparan.';
@endphp
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" dir="ltr" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="#1e3a5f">
        <meta name="description" content="{{ $defaultDescription }}">
        <meta property="og:site_name" content="{{ $siteName }}">
        @if ($siteLogoUrl)
            <meta property="og:image" content="{{ $siteLogoUrl }}">
        @endif

        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
        <script>
            (function() {
                const appearance = '{{ $appearance ?? "system" }}';

                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: #fafaf8;
            }

            html.dark {
                background-color: #1a1917;
            }
        </style>

        @if ($siteFaviconUrl)
            <link rel="icon" href="{{ $siteFaviconUrl }}">
            <link rel="apple-touch-icon" href="{{ $siteFaviconUrl }}">
        @else
            <link rel="icon" href="/favicon.ico" sizes="any">
            <link rel="icon" href="/favicon.svg" type="image/svg+xml">
            <link rel="apple-touch-icon" href="/apple-touch-icon.png">
        @endif

        @if ($siteLogoUrl)
            <link rel="preload" as="image" href="{{ $siteLogoUrl }}">
        @endif

        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=inter:400,500,600,700|amiri:400,700" rel="stylesheet" />

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ $siteName }}</title>
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
