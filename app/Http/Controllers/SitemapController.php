<?php

namespace App\Http\Controllers;

use App\Models\Paket;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function __invoke(): Response
    {
        $pakets = Paket::query()
            ->where('is_active', true)
            ->select(['slug', 'updated_at'])
            ->orderByDesc('updated_at')
            ->get();

        $xml = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

        $staticPages = [
            ['loc' => url('/'), 'priority' => '1.0', 'changefreq' => 'daily'],
            ['loc' => url('/paket'), 'priority' => '0.9', 'changefreq' => 'daily'],
            ['loc' => url('/keberangkatan'), 'priority' => '0.8', 'changefreq' => 'daily'],
            ['loc' => url('/tentang-kami'), 'priority' => '0.6', 'changefreq' => 'monthly'],
            ['loc' => url('/kontak'), 'priority' => '0.6', 'changefreq' => 'monthly'],
        ];

        foreach ($staticPages as $page) {
            $xml .= '<url>';
            $xml .= '<loc>'.e($page['loc']).'</loc>';
            $xml .= '<changefreq>'.$page['changefreq'].'</changefreq>';
            $xml .= '<priority>'.$page['priority'].'</priority>';
            $xml .= '</url>';
        }

        foreach ($pakets as $paket) {
            $xml .= '<url>';
            $xml .= '<loc>'.e(url('/paket/'.$paket->slug)).'</loc>';
            $xml .= '<lastmod>'.$paket->updated_at->toW3cString().'</lastmod>';
            $xml .= '<changefreq>weekly</changefreq>';
            $xml .= '<priority>0.8</priority>';
            $xml .= '</url>';
        }

        $xml .= '</urlset>';

        return response($xml, 200, [
            'Content-Type' => 'application/xml',
        ]);
    }
}
