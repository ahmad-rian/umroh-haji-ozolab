<?php

test('sitemap.xml returns valid XML', function () {
    $response = $this->get('/sitemap.xml');

    $response->assertStatus(200);
    $response->assertHeader('Content-Type', 'application/xml');
    $response->assertSee('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', false);
    $response->assertSee('<loc>', false);
});

test('llms.txt returns plain text with company info', function () {
    $response = $this->get('/llms.txt');

    $response->assertStatus(200);
    $response->assertHeader('Content-Type', 'text/plain; charset=utf-8');
    $response->assertSee('## Tentang');
    $response->assertSee('## Layanan');
    $response->assertSee('## Halaman');
});
