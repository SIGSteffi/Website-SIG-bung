<?php
/**
 * Plugin Name: SIG Startseitenbilder
 * Description: Liefert drei Fotos der Startseite in passenden Größen aus. Die Originaldateien bleiben erhalten.
 * Version: 1.0.0
 * Requires at least: 6.9
 * Requires PHP: 7.4
 */

namespace SIG\Startbilder;

defined('ABSPATH') || exit;

add_action('template_redirect', static function () {
    if (!is_front_page() || is_feed() || is_preview() || is_customize_preview()) {
        return;
    }

    // BeTheme renders the photos outside the normal WordPress content filters.
    $base = plugin_dir_url(__FILE__) . 'bilder/';
    $uploads = untrailingslashit(content_url('/uploads'));
    $mobile = '(max-width: 620px) calc(100vw - 64px), (max-width: 767px) 560px, ';
    $photos = [
        '/2018/03/Panorama-Bad-Frankenhausen-e1580122753426.jpg' =>
            ['panorama', [600, 900, 1200], 1500, 845, '(max-width: 1320px) 92vw, 1200px'],
        '/2018/03/Schloss-Altenstein.jpg' =>
            ['schloss', [300, 408, 600, 720, 840, 1200], 1920, 2560, '(max-width: 1320px) 30vw, 392px'],
        '/2022/09/Gerüst-mit-Hänger-zur-Miete.jpg' =>
            ['anhaenger', [300, 400, 600, 720, 900, 1200, 1680], 4032, 3024, '(max-width: 1320px) 22vw, 288px'],
    ];

    add_filter('wp_template_enhancement_output_buffer', static function ($html) use ($photos, $base, $uploads, $mobile) {
        $tags = new \WP_HTML_Tag_Processor($html);
        while ($tags->next_tag('IMG')) {
            $src = $tags->get_attribute('src');
            if (!is_string($src) || strpos($src, $uploads . '/') !== 0 || !$tags->has_class('scale-with-grid')) {
                continue;
            }
            $key = rawurldecode(substr($src, strlen($uploads)));
            if (!isset($photos[$key])) {
                continue;
            }
            [$name, $widths, $width, $height, $desktop] = $photos[$key];
            $sources = [];
            foreach ($widths as $size) {
                $file = $name . '-' . $size . '.jpg';
                if (!is_file(__DIR__ . '/bilder/' . $file)) {
                    continue 2;
                }
                $sources[] = $base . $file . ' ' . $size . 'w';
            }
            $sources[] = $src . ' ' . $width . 'w';
            $tags->set_attribute('srcset', implode(', ', $sources));
            $tags->set_attribute('sizes', $mobile . $desktop);
            $tags->set_attribute('width', (string) $width);
            $tags->set_attribute('height', (string) $height);
            if ($name === 'anhaenger') {
                $tags->remove_attribute('fetchpriority');
                $tags->set_attribute('loading', 'lazy');
            }
        }
        return $tags->get_updated_html();
    });
});
