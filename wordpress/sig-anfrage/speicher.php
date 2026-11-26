<?php
defined('ABSPATH') || exit;

// Smaller than the usual max_allowed_packet, including the hex-encoded SQL input.
const SIG_ANFRAGE_CHUNK = 262144;

function sig_anfrage_install() {
    global $wpdb;
    require_once ABSPATH . 'wp-admin/includes/upgrade.php';
    $collation = $wpdb->get_charset_collate();
    dbDelta("CREATE TABLE {$wpdb->prefix}sig_anfragen (
        referenz char(64) NOT NULL,
        anlagen longtext NOT NULL,
        versandt tinyint unsigned NOT NULL DEFAULT 0,
        erstellt datetime NOT NULL,
        PRIMARY KEY  (referenz)
    ) ENGINE=InnoDB $collation;");
}

// Supply the validated upload with its real extension so WordPress / PHPMailer
// detect its MIME type. PHP's original temporary name has no usable extension.
function sig_anfrage_mail($id, array $rows, array $files) {
    $dir = '';
    $paths = [];
    $cleanup = static function () use (&$dir, &$paths) {
        foreach ($paths as $path) {
            if (is_file($path)) {
                unlink($path);
            }
        }
        if ($dir !== '' && is_dir($dir)) {
            rmdir($dir);
        }
        $paths = [];
        $dir = '';
    };
    $ref = substr($id, 0, 12);
    $host = wp_parse_url(home_url('/'), PHP_URL_HOST);
    $staging = wp_get_environment_type() === 'staging' || preg_match('/^staging\d*\./i', (string) $host);
    $subject = ($staging ? '[Staging] ' : '') . 'SIG Website-Anfrage ' . $ref;
    $prepared = false;
    $inspect = static function ($mailer) use ($subject, $rows, $files, &$paths, &$prepared) {
        if ($mailer->Subject !== $subject) {
            return;
        }
        $found = [];
        foreach ($mailer->getAttachments() as $part) {
            // PHPMailer documents an attachment's path, name, MIME type and disposition.
            if ($part[6] === 'attachment') {
                $found[$part[0]] = [$part[2], $part[4]];
            }
        }
        foreach ($files as $file) {
            $path = $paths[$file['mailname']];
            if (($found[$path] ?? null) !== [$file['mailname'], $file['type']]) {
                throw new RuntimeException('Eine Dateianlage fehlt in der E-Mail.');
            }
        }
        $mailer->AltBody = sig_anfrage_klartext($rows);
        if ($files) {
            $mailer->AltBody .= "\n\nDateianhänge:\n" . implode("\n", array_column($files, 'mailname'));
        }
        $prepared = true;
    };
    try {
        if ($files) {
            $dir = dirname($files[0]['path']) . '/sig-anfrage-' . bin2hex(random_bytes(16));
            if (!mkdir($dir, 0700)) {
                throw new RuntimeException('Temporärer Speicher nicht verfügbar.');
            }
            register_shutdown_function($cleanup);
            foreach ($files as $index => $file) {
                $path = $dir . '/' . $index . '.' . $file['extension'];
                if (!move_uploaded_file($file['path'], $path)) {
                    throw new RuntimeException('Anlage konnte nicht für die Mail vorbereitet werden.');
                }
                $paths[$file['mailname']] = $path;
            }
        }
        $html = sig_anfrage_html($rows, $ref, $files);
        $headers = ['Content-Type: text/html; charset=UTF-8', 'Reply-To: ' . $rows['E-Mail']];
        // WordPress skips attachments if addAttachment fails. Detect that before
        // transport rather than acknowledging a message missing customer documents.
        add_action('phpmailer_init', $inspect, PHP_INT_MAX);
        if (!wp_mail('info@siggeruestbau.de', $subject, $html, $headers, $paths) || !$prepared) {
            throw new RuntimeException('Mailtransport hat die vollständige Anfrage nicht bestätigt.');
        }
    } finally {
        remove_action('phpmailer_init', $inspect, PHP_INT_MAX);
        $cleanup();
    }
}

function sig_anfrage_zustellen($id, array $rows, array $files) {
    global $wpdb;
    $table = $wpdb->prefix . 'sig_anfragen';
    // Serialize retries from multiple tabs and release automatically on disconnect.
    $lock = substr('sig_anfrage_' . $id, 0, 64);
    if ((int) $wpdb->get_var($wpdb->prepare('SELECT GET_LOCK(%s, 2)', $lock)) !== 1) {
        throw new RuntimeException('Diese Übermittlung wird bereits verarbeitet.');
    }
    try {
        $sent = $wpdb->get_var($wpdb->prepare("SELECT versandt FROM $table WHERE referenz=%s", $id));
        if ($wpdb->last_error !== '') {
            throw new RuntimeException('Anfrage konnte nicht geladen werden.');
        }
        if ((string) $sent === '1') {
            return;
        }
        if ($sent === null) {
            $reserved = $wpdb->insert($table, [
                'referenz' => $id, 'anlagen' => '[]', 'erstellt' => current_time('mysql', true),
            ]);
            if ($reserved !== 1) {
                throw new RuntimeException('Anfragereferenz konnte nicht reserviert werden.');
            }
        }
        sig_anfrage_mail($id, $rows, $files);
        if ($wpdb->update($table, ['versandt' => 1], ['referenz' => $id]) !== 1) {
            throw new RuntimeException('Versandbestätigung konnte nicht gespeichert werden.');
        }
    } finally {
        $wpdb->get_var($wpdb->prepare('SELECT RELEASE_LOCK(%s)', $lock));
    }
}

add_action('admin_post_nopriv_sig_anfrage_download', 'auth_redirect');
add_action('admin_post_sig_anfrage_download', 'sig_anfrage_download');

function sig_anfrage_download() {
    global $wpdb;
    if (!current_user_can('manage_options')) {
        wp_die('Für diese Anlage ist ein Administratorkonto erforderlich.', '', ['response' => 403]);
    }
    $id = $_GET['ref'] ?? '';
    $number = $_GET['datei'] ?? '';
    if (!is_string($id) || !preg_match('/^[a-f0-9]{64}$/D', $id) || !is_string($number) || !preg_match('/^[0-7]$/D', $number)) {
        wp_die('Anlage nicht gefunden.', '', ['response' => 404]);
    }
    $sql = $wpdb->prepare("SELECT anlagen FROM {$wpdb->prefix}sig_anfragen WHERE referenz=%s", $id);
    $manifest = json_decode((string) $wpdb->get_var($sql), true);
    $file = $manifest[(int) $number] ?? null;
    if (!$file) {
        wp_die('Anlage nicht gefunden.', '', ['response' => 404]);
    }
    nocache_headers();
    header('Cache-Control: private, no-store, max-age=0');
    header('X-Content-Type-Options: nosniff');
    header('Content-Type: application/octet-stream');
    header('Content-Length: ' . (int) $file['size']);
    header("Content-Disposition: attachment; filename*=UTF-8''" . rawurlencode($file['name']));
    $blocks = (int) ceil($file['size'] / SIG_ANFRAGE_CHUNK);
    for ($block = 0; $block < $blocks; $block++) {
        $sql = $wpdb->prepare(
            "SELECT inhalt FROM {$wpdb->prefix}sig_anfrage_dateien WHERE referenz=%s AND datei=%d AND blocknr=%d",
            $id, $number, $block
        );
        $chunk = $wpdb->get_var($sql);
        if ($chunk === null) {
            exit;
        }
        echo $chunk; // Binary attachment, never rendered as HTML.
    }
    exit;
}
