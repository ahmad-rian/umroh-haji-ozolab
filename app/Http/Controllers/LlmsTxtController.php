<?php

namespace App\Http\Controllers;

use App\Models\Paket;
use App\Models\Setting;
use Illuminate\Http\Response;

class LlmsTxtController extends Controller
{
    public function __invoke(): Response
    {
        $settings = Setting::allKeyed();
        $companyName = $settings['company_name'] ?? config('app.name');
        $tagline = $settings['company_tagline'] ?? 'Layanan Umroh & Haji Terpercaya';
        $address = $settings['company_address'] ?? '';
        $phone = $settings['company_phone'] ?? '';
        $email = $settings['company_email'] ?? '';

        $pakets = Paket::query()
            ->where('is_active', true)
            ->orderByDesc('is_featured')
            ->orderBy('harga_quad')
            ->get(['nama_paket', 'slug', 'jenis', 'kategori', 'durasi_hari', 'harga_quad', 'deskripsi_singkat', 'maskapai']);

        $jenisLabels = [
            'umroh' => 'Umroh',
            'haji_reguler' => 'Haji Reguler',
            'haji_plus' => 'Haji Plus',
            'haji_furoda' => 'Haji Furoda',
        ];

        $lines = [];
        $lines[] = "# {$companyName}";
        $lines[] = '';
        $lines[] = "> {$tagline}";
        $lines[] = '';
        $lines[] = '## Tentang';
        $lines[] = '';
        $lines[] = "{$companyName} adalah travel umroh dan haji terpercaya yang terdaftar di Kementerian Agama Republik Indonesia sebagai PPIU & PIHK. Kami menyediakan paket umroh dan haji dengan pembimbing bersertifikat, hotel bintang 4 & 5 dekat Masjidil Haram dan Masjid Nabawi, penerbangan langsung, serta layanan 24 jam dengan harga transparan tanpa biaya tersembunyi.";
        $lines[] = '';

        if ($address || $phone || $email) {
            $lines[] = '## Kontak';
            $lines[] = '';
            if ($address) {
                $lines[] = "- Alamat: {$address}";
            }
            if ($phone) {
                $lines[] = "- Telepon: {$phone}";
            }
            if ($email) {
                $lines[] = "- Email: {$email}";
            }
            $lines[] = '- Website: '.url('/');
            $lines[] = '';
        }

        $lines[] = '## Layanan';
        $lines[] = '';
        $lines[] = '- Paket Umroh (reguler, premium, VIP)';
        $lines[] = '- Paket Haji Reguler';
        $lines[] = '- Paket Haji Plus';
        $lines[] = '- Paket Haji Furoda (tanpa antrian)';
        $lines[] = '- Manasik (bimbingan ibadah sebelum keberangkatan)';
        $lines[] = '- Perlengkapan ibadah';
        $lines[] = '- Handling bandara dan visa';
        $lines[] = '';

        if ($pakets->isNotEmpty()) {
            $lines[] = '## Daftar Paket';
            $lines[] = '';
            foreach ($pakets as $paket) {
                $jenis = $jenisLabels[$paket->jenis] ?? $paket->jenis;
                $harga = $paket->harga_quad ? 'Rp '.number_format($paket->harga_quad, 0, ',', '.') : 'Hubungi kami';
                $lines[] = "### {$paket->nama_paket}";
                $lines[] = '';
                $lines[] = "- Jenis: {$jenis}";
                $lines[] = '- Kategori: '.ucfirst($paket->kategori ?? 'standard');
                $lines[] = "- Durasi: {$paket->durasi_hari} hari";
                $lines[] = "- Harga mulai: {$harga}";
                if ($paket->maskapai) {
                    $lines[] = "- Maskapai: {$paket->maskapai}";
                }
                if ($paket->deskripsi_singkat) {
                    $lines[] = "- {$paket->deskripsi_singkat}";
                }
                $lines[] = '- Detail: '.url("/paket/{$paket->slug}");
                $lines[] = '';
            }
        }

        $lines[] = '## Halaman';
        $lines[] = '';
        $lines[] = '- [Beranda]('.url('/').')';
        $lines[] = '- [Daftar Paket]('.url('/paket').')';
        $lines[] = '- [Jadwal Keberangkatan]('.url('/keberangkatan').')';
        $lines[] = '- [Tentang Kami]('.url('/tentang-kami').')';
        $lines[] = '- [Kontak]('.url('/kontak').')';

        $content = implode("\n", $lines);

        return response($content, 200, [
            'Content-Type' => 'text/plain; charset=utf-8',
        ]);
    }
}
