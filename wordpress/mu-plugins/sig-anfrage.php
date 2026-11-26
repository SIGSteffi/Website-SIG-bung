<?php
/**
 * Plugin Name: SIG Gerüstanfrage (Loader)
 * Description: Lädt das Anfrageformular aus dem Unterordner sig-anfrage.
 */
defined('ABSPATH') || exit;
$sig_anfrage_plugin = __DIR__ . '/sig-anfrage/sig-anfrage.php';
if (is_file($sig_anfrage_plugin)) {
    require_once $sig_anfrage_plugin;
}
unset($sig_anfrage_plugin);
