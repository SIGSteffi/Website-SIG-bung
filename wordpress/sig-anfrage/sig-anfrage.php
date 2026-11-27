<?php
/**
 * Plugin Name: SIG Gerüstanfrage
 * Description: Gerüst- und Mietanfragen mit Formular-E-Mail und Dateianhängen an SIG.
 * Version: 1.1.0
 * Requires PHP: 7.4
 */
defined('ABSPATH') || exit;

require_once __DIR__ . '/anfragedaten.php';
require_once __DIR__ . '/speicher.php';
require_once __DIR__ . '/navigation.php';

// Must-use plugins are loaded directly by WordPress and have no activation hook.
add_action('init', 'sig_anfrage_einrichten', 20);

function sig_anfrage_einrichten() {
    global $wpdb;
    if (get_option('sig_anfrage_installation') === '1') {
        return;
    }
    $lock = 'sig_install_' . substr(hash('sha256', DB_NAME . $wpdb->prefix), 0, 48);
    if ((int) $wpdb->get_var($wpdb->prepare('SELECT GET_LOCK(%s, 2)', $lock)) !== 1) {
        return;
    }
    try {
        sig_anfrage_install();
        $table = $wpdb->prefix . 'sig_anfragen';
        if ($wpdb->get_var($wpdb->prepare('SHOW TABLES LIKE %s', $wpdb->esc_like($table))) !== $table) {
            return;
        }
        $page = get_page_by_path('geruestanfrage', OBJECT, 'page');
        if (!$page) {
            $id = wp_insert_post([
                'post_title' => 'Gerüstanfrage', 'post_name' => 'geruestanfrage',
                'post_type' => 'page', 'post_status' => 'publish',
                'post_content' => '[sig_anfrage]', 'comment_status' => 'closed', 'ping_status' => 'closed',
            ], true);
            if (is_wp_error($id) || !$id) {
                return;
            }
        }
        update_option('sig_anfrage_installation', '1', false);
    } finally {
        $wpdb->get_var($wpdb->prepare('SELECT RELEASE_LOCK(%s)', $lock));
    }
}
add_shortcode('sig_anfrage', function () {
    $js = 'assets/formular.js';
    $css = 'assets/formular.css';
    wp_enqueue_script('sig-anfrage', plugins_url($js, __FILE__), [], (string) filemtime(__DIR__ . '/' . $js), true);
    return sprintf(
        '<div data-sig-anfrage data-endpoint="%s" data-style="%s" data-privacy="%s" data-home="%s"></div><noscript>Bitte aktivieren Sie JavaScript für das Formular oder rufen Sie uns unter <a href="tel:+493620352118">036203 52118</a> an.</noscript>',
        esc_url(rest_url('sig-anfrage/v1/senden')),
        esc_url(add_query_arg('ver', filemtime(__DIR__ . '/' . $css), plugins_url($css, __FILE__))),
        esc_url(get_privacy_policy_url() ?: home_url('/datenschutz/')),
        esc_url(home_url('/'))
    );
});

add_action('rest_api_init', function () {
    register_rest_route('sig-anfrage/v1', '/senden', [
        'methods' => WP_REST_Server::CREATABLE,
        'permission_callback' => '__return_true',
        'callback' => 'sig_anfrage_senden',
    ]);
});

function sig_anfrage_senden(WP_REST_Request $request) {
    $origin = $request->get_header('origin');
    if ($origin && !is_allowed_http_origin($origin)) {
        return new WP_REST_Response(['error' => 'Bitte verwenden Sie das Formular auf unserer Website.'], 403);
    }
    try {
        $body = $request->get_body_params();
        $json = $body['anfrage'] ?? null;
        if (!is_string($json) || strlen($json) > 100000) {
            throw new InvalidArgumentException('Bitte prüfen Sie das Formular und die Größe der Anlagen.');
        }
        $data = json_decode($json, true, 12);
        if (!is_array($data) || !wp_is_uuid($data['vorgang'] ?? '', 4) || ($data['dsgvo'] ?? false) !== true) {
            throw new InvalidArgumentException('Bitte prüfen Sie Ihre Anfrage und bestätigen Sie die Datenverarbeitung.');
        }
        $rows = sig_anfrage_zeilen($data);
        $files = sig_anfrage_dateien($request->get_file_params(), $data['anzahlAnlagen'] ?? null);
        $identity = array_map(function ($file) {
            return [$file['name'], $file['size'], $file['sha256']];
        }, $files);
        // Preserve existing submission identities across the mail-format change.
        $id = hash_hmac('sha256', wp_json_encode([$data['vorgang'], sig_anfrage_klartext($rows), $identity]), wp_salt('auth'));
        $kopie = ($data['email_kopie'] ?? false) === true;
        $kopie_bestaetigt = sig_anfrage_zustellen($id, $rows, $files, $kopie);
        return new WP_REST_Response(['success' => true, 'referenz' => substr($id, 0, 12), 'kopie_bestaetigt' => $kopie_bestaetigt], 200);
    } catch (InvalidArgumentException $error) {
        return new WP_REST_Response(['error' => $error->getMessage()], 400);
    } catch (Throwable $error) {
        return new WP_REST_Response(['error' => 'Die Übermittlung konnte noch nicht bestätigt werden. Bitte versuchen Sie es erneut.'], 503);
    }
}

function sig_anfrage_dateien(array $params, $count) {
    $uploads = $params['anlagen'] ?? [];
    $names = $uploads['name'] ?? [];
    if (!is_int($count) || $count < 0 || $count > 8 || !is_array($names) || count($names) !== $count) {
        throw new InvalidArgumentException('Die ausgewählten Anlagen wurden nicht vollständig übertragen. Bitte wählen Sie höchstens acht Dateien.');
    }
    $mime = ['jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png', 'pdf' => 'application/pdf'];
    $files = [];
    $used = [];
    $total = 0;
    foreach ($names as $index => $rawname) {
        $path = $uploads['tmp_name'][$index] ?? null;
        if (!is_string($rawname) || !is_string($path) || ($uploads['error'][$index] ?? null) !== UPLOAD_ERR_OK || !is_uploaded_file($path)) {
            throw new InvalidArgumentException('Eine Anlage konnte nicht übertragen werden. Bitte wählen Sie sie erneut aus.');
        }
        $size = filesize($path);
        if (!$size || $size > 10 * MB_IN_BYTES) {
            throw new InvalidArgumentException('Jede Anlage darf bis zu 10 MB groß sein und muss Inhalt haben.');
        }
        $total += $size;
        if ($total > 25 * MB_IN_BYTES) {
            throw new InvalidArgumentException('Alle Anlagen zusammen dürfen höchstens 25 MB groß sein.');
        }
        $name = sanitize_file_name(wp_basename($rawname));
        $extension = strtolower(pathinfo($name, PATHINFO_EXTENSION));
        $expected = $mime[$extension] ?? '';
        $type = (new finfo(FILEINFO_MIME_TYPE))->file($path);
        if (!$expected || $type !== $expected || strlen($name) > 250) {
            throw new InvalidArgumentException('Bitte verwenden Sie JPG-, PNG- oder PDF-Dateien mit passender Dateiendung.');
        }
        // Preserve ordinary spaces and accented letters in the customer-facing MIME name.
        $base = wp_basename(str_replace('\\', '/', $rawname));
        $display = trim(preg_replace('~[\p{C}<>:"/\\\\|?*]+~u', '_', $base) ?? '', " .");
        if ($display === '' || strlen($display) > 250 || strtolower(pathinfo($display, PATHINFO_EXTENSION)) !== $extension) {
            $display = $name;
        }
        $mailname = $display;
        $suffix = 2;
        while (isset($used[strtolower($mailname)])) {
            $mailname = pathinfo($display, PATHINFO_FILENAME) . ' (' . $suffix++ . ').' . $extension;
        }
        $used[strtolower($mailname)] = true;
        $files[] = ['path' => $path, 'name' => $name, 'mailname' => $mailname, 'type' => $type,
            'extension' => $extension, 'size' => $size, 'sha256' => hash_file('sha256', $path)];
    }
    return $files;
}
