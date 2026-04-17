@php
    $siteLogoPath = \App\Models\Setting::get('company_logo');
    $siteFaviconPath = \App\Models\Setting::get('company_favicon');
    $siteName = \App\Models\Setting::get('company_name') ?: config('app.name', 'Laravel');
    $siteLogoUrl = $siteLogoPath ? \Illuminate\Support\Facades\Storage::disk('public')->url($siteLogoPath) : null;
    $siteFaviconUrl = $siteFaviconPath ? \Illuminate\Support\Facades\Storage::disk('public')->url($siteFaviconPath) : null;
    $waNumber = preg_replace('/\D/', '', (string) \App\Models\Setting::get('wa_admin_number', ''));
@endphp
<!DOCTYPE html>
<html lang="id" class="{{ request()->cookie('appearance') === 'dark' ? 'dark' : '' }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('code') — @yield('title') · {{ $siteName }}</title>

    @if ($siteFaviconUrl)
        <link rel="icon" href="{{ $siteFaviconUrl }}">
    @else
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    @endif

    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=inter:400,500,600,700|amiri:400,700" rel="stylesheet" />

    <style>
        :root {
            --bg-from: #faf9f6;
            --bg-to: #ffffff;
            --text: #2a231e;
            --muted: #7c6e60;
            --primary-600: #0f766e;
            --primary-700: #115e59;
            --accent: #e0b168;
        }
        .dark {
            --bg-from: #0d0c0a;
            --bg-to: #1a1614;
            --text: #f5f3ee;
            --muted: #a8998a;
        }
        * { box-sizing: border-box; }
        html, body {
            margin: 0;
            padding: 0;
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            background: linear-gradient(135deg, var(--bg-from) 0%, var(--bg-to) 100%);
            color: var(--text);
            min-height: 100vh;
            -webkit-font-smoothing: antialiased;
        }
        .page {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 2rem 1.25rem;
            position: relative;
            overflow: hidden;
        }
        .page::before, .page::after {
            content: '';
            position: absolute;
            border-radius: 9999px;
            filter: blur(100px);
            z-index: 0;
            pointer-events: none;
        }
        .page::before {
            width: 420px;
            height: 420px;
            background: color-mix(in srgb, var(--primary-600) 25%, transparent);
            top: -180px;
            left: -120px;
        }
        .page::after {
            width: 460px;
            height: 460px;
            background: color-mix(in srgb, var(--accent) 20%, transparent);
            bottom: -200px;
            right: -160px;
        }
        .dark .page::before { background: color-mix(in srgb, var(--primary-600) 30%, transparent); opacity: 0.55; }
        .dark .page::after { background: color-mix(in srgb, var(--accent) 25%, transparent); opacity: 0.4; }

        .card {
            position: relative;
            z-index: 1;
            width: 100%;
            max-width: 560px;
            padding: 2.5rem 2rem 2rem;
            text-align: center;
        }
        .brand {
            display: inline-flex;
            align-items: center;
            gap: 0.625rem;
            margin-bottom: 2.5rem;
        }
        .brand-logo {
            width: 40px;
            height: 40px;
            border-radius: 12px;
            background: linear-gradient(135deg, var(--primary-600), var(--accent));
            display: inline-flex;
            align-items: center;
            justify-content: center;
            color: white;
            overflow: hidden;
            box-shadow: 0 8px 16px -6px rgba(0,0,0,0.25);
        }
        .brand-logo img { width: 100%; height: 100%; object-fit: contain; background: white; }
        .brand-name {
            font-weight: 700;
            font-size: 1rem;
            letter-spacing: -0.015em;
        }
        .code {
            font-weight: 700;
            font-size: clamp(5rem, 18vw, 9rem);
            line-height: 0.9;
            letter-spacing: -0.05em;
            background: linear-gradient(135deg, var(--primary-600) 0%, var(--primary-700) 40%, var(--accent) 100%);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            margin: 0;
        }
        .divider {
            width: 60px;
            height: 3px;
            background: var(--accent);
            margin: 1.25rem auto 1.5rem;
            border-radius: 999px;
        }
        h1 {
            font-size: clamp(1.375rem, 3.5vw, 1.875rem);
            font-weight: 600;
            letter-spacing: -0.02em;
            margin: 0 0 0.625rem;
        }
        .message {
            font-size: 0.975rem;
            line-height: 1.6;
            color: var(--muted);
            max-width: 460px;
            margin: 0 auto 2rem;
        }
        .actions {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 0.75rem;
        }
        .btn {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.75rem 1.25rem;
            border-radius: 10px;
            font-size: 0.875rem;
            font-weight: 600;
            text-decoration: none;
            transition: all 0.2s;
            border: 0;
            cursor: pointer;
        }
        .btn-primary {
            background: linear-gradient(135deg, var(--primary-600), var(--primary-700));
            color: white;
            box-shadow: 0 8px 16px -6px color-mix(in srgb, var(--primary-700) 50%, transparent);
        }
        .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 12px 20px -6px color-mix(in srgb, var(--primary-700) 55%, transparent); }
        .btn-secondary {
            background: rgba(255,255,255,0.6);
            color: var(--text);
            border: 1px solid rgba(0,0,0,0.08);
            backdrop-filter: blur(10px);
        }
        .dark .btn-secondary { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.1); }
        .btn-secondary:hover { background: rgba(255,255,255,0.85); }
        .dark .btn-secondary:hover { background: rgba(255,255,255,0.1); }
        .btn-wa {
            background: linear-gradient(135deg, #059669, #047857);
            color: white;
        }
        .btn-wa:hover { transform: translateY(-1px); }

        .footer-note {
            position: relative;
            z-index: 1;
            margin-top: 2.5rem;
            font-size: 0.75rem;
            color: var(--muted);
            text-align: center;
        }
        .footer-note a { color: var(--primary-700); font-weight: 600; text-decoration: none; }
        .dark .footer-note a { color: var(--accent); }

        /* Geometric ornament */
        .ornament {
            width: 48px;
            height: 48px;
            margin: 0 auto 1.75rem;
            opacity: 0.35;
            color: var(--accent);
        }
    </style>
</head>
<body>
    <div class="page">
        <div class="card">
            <div class="brand">
                <span class="brand-logo">
                    @if ($siteLogoUrl)
                        <img src="{{ $siteLogoUrl }}" alt="{{ $siteName }}">
                    @else
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>
                    @endif
                </span>
                <span class="brand-name">{{ $siteName }}</span>
            </div>

            <svg class="ornament" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 2 L46 24 L24 46 L2 24 Z M24 12 L36 24 L24 36 L12 24 Z" stroke="currentColor" stroke-width="1.5" fill="none"/>
            </svg>

            <p class="code">@yield('code')</p>
            <div class="divider"></div>
            <h1>@yield('title')</h1>
            <p class="message">@yield('message')</p>

            <div class="actions">
                <a href="/" class="btn btn-primary">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                    Kembali ke Beranda
                </a>
                <button type="button" onclick="history.back()" class="btn btn-secondary">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
                    Halaman Sebelumnya
                </button>
                @if ($waNumber)
                    <a href="https://wa.me/{{ $waNumber }}?text=Assalamualaikum%2C%20saya%20perlu%20bantuan" target="_blank" rel="noopener noreferrer" class="btn btn-wa">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>
                        Hubungi Admin
                    </a>
                @endif
            </div>
        </div>

        <p class="footer-note">
            &copy; {{ date('Y') }} {{ $siteName }} · Developed by <a href="https://ozolab.id" target="_blank" rel="noopener noreferrer">ozolab.id</a>
        </p>
    </div>
</body>
</html>
