<?php
/**
 * Plugin Name: SIG Jobs
 * Description: Zeigt die Stellenangebote auf der Jobs-Seite von SIG Gerüstbau.
 * Version: 1.0.0
 */
defined('ABSPATH') || exit;

add_filter('template_include', static function ($template) {
    if (is_page(159) && !post_password_required() && !is_embed() && !is_feed()) {
        return __DIR__ . '/page-159.php';
    }

    return $template;
}, 99);
