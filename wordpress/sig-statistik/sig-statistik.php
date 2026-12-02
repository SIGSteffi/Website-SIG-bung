<?php
/**
 * Plugin Name: SIG Website-Statistik
 * Description: Zählt nach Zustimmung Seitenaufrufe und Anfrageschritte und zeigt die aggregierten Ergebnisse unter Werkzeuge.
 * Version: 1.0.0
 * Requires at least: 5.3
 * Requires PHP: 7.4
 */

namespace SIG\Statistik;

defined('ABSPATH') || exit;

const RETENTION_DAYS = 90;
const MAX_PER_MINUTE = 2400;
const MINUTE_OPTION = 'sig_statistik_minutenbudget';
const CLEANUP_HOOK = 'sig_statistik_tagesbereinigung';

function pages() {
    return [
        'start' => 'Startseite', 'referenzen' => 'Referenzen', 'anfrage' => 'Gerüstanfrage', 'vermietung' => 'Vermietung',
        'jobs' => 'Jobs', 'downloads' => 'Downloads', 'datenschutz' => 'Datenschutz',
        'impressum' => 'Impressum', 'sonstige' => 'Weitere Seiten',
    ];
}

function routes() {
    return ['montage' => 'Gerüstbau mit Montage', 'miete' => 'Vermietung'];
}

function steps() {
    return [
        'montage' => [
            'gebaeude' => 'Gebäude', 'arbeiten' => 'Arbeiten', 'projekt' => 'Projektdaten',
            'extras' => 'Extras', 'kontakt' => 'Kontakt', 'uebersicht' => 'Zusammenfassung',
        ],
        'miete' => [
            'miete' => 'Mietgut', 'projekt' => 'Projektdaten', 'kontakt' => 'Kontakt',
            'uebersicht' => 'Zusammenfassung',
        ],
    ];
}

function errors() {
    return [
        'pflicht' => 'Pflichtangabe', 'dateityp' => 'Dateityp', 'dateigroesse' => 'Größe einer Datei',
        'dateisumme' => 'Gesamtgröße der Dateien', 'dateianzahl' => 'Anzahl der Dateien',
        'versand' => 'Versand der Anfrage', 'kopie' => 'Versand der E-Mail-Kopie',
    ];
}

function catalog() {
    $events = [
        'page_view' => pages(), 'active_15s' => pages(),
        'section_view' => [
            'unternehmen' => 'Unternehmen', 'leistungen' => 'Leistungen', 'kontakt' => 'Kontakt',
            'vermietung' => 'Vermietung', 'stellen' => 'Stellenangebote',
        ],
        'click' => [
            'anfrage' => 'Gerüstanfrage', 'miete' => 'Mietanfrage', 'telefon' => 'Telefon',
            'email' => 'E-Mail', 'bewerbung' => 'Bewerbung', 'referenzen' => 'Referenzen',
            'jobs' => 'Jobs', 'downloads' => 'Downloads', 'navigation' => 'Weitere Navigation',
        ],
        'click_area' => [
            'kopf' => 'Seitenkopf', 'startbild' => 'Startbild', 'inhalt' => 'Seiteninhalt',
            'kontakt' => 'Kontaktbereich', 'fuss' => 'Seitenfuß',
        ],
        'form_start' => routes(), 'form_switch' => routes(), 'form_submit' => routes(),
        'form_success' => routes(), 'form_step' => [], 'form_error' => [], 'anfrage_einstieg' => [],
    ];
    foreach ($events['click_area'] as $area => $label) {
        $events['anfrage_einstieg']['anfrage_' . $area] = 'Gerüstanfrage · ' . $label;
        $events['anfrage_einstieg']['miete_' . $area] = 'Mietanfrage · ' . $label;
    }
    foreach (steps() as $route => $route_steps) {
        foreach ($route_steps as $key => $label) {
            $events['form_step'][$route . '_' . $key] = $label;
        }
        foreach (errors() as $key => $label) {
            $events['form_error'][$route . '_' . $key] = $label;
        }
    }
    return $events;
}

function table_name() {
    global $wpdb;
    return $wpdb->prefix . 'sig_statistik_tag';
}

function activate() {
    global $wpdb;
    require_once ABSPATH . 'wp-admin/includes/upgrade.php';
    $table = table_name();
    $collation = $wpdb->get_charset_collate();
    dbDelta("CREATE TABLE $table (
        tag date NOT NULL,
        ereignis varchar(24) NOT NULL,
        code varchar(32) NOT NULL,
        anzahl bigint(20) unsigned NOT NULL DEFAULT 0,
        PRIMARY KEY  (tag,ereignis,code)
    ) $collation;");
    add_option(MINUTE_OPTION, '0', '', 'no');
    cleanup();
    if (!wp_next_scheduled(CLEANUP_HOOK)) {
        wp_schedule_event(time() + HOUR_IN_SECONDS, 'daily', CLEANUP_HOOK);
    }
}

function cutoff($days) {
    return current_datetime()->modify('-' . ($days - 1) . ' days')->format('Y-m-d');
}

function cleanup() {
    global $wpdb;
    $wpdb->query($wpdb->prepare('DELETE FROM ' . table_name() . ' WHERE tag < %s', cutoff(RETENTION_DAYS)));
}

register_activation_hook(__FILE__, __NAMESPACE__ . '\\activate');
add_action(CLEANUP_HOOK, __NAMESPACE__ . '\\cleanup');
register_deactivation_hook(__FILE__, static function () {
    wp_clear_scheduled_hook(CLEANUP_HOOK);
});

add_action('wp_enqueue_scripts', static function () {
    $base = plugin_dir_url(__FILE__);
    wp_enqueue_style('sig-statistik', $base . 'frontend.css', [], '1.0.0');
    wp_enqueue_script('sig-statistik', $base . 'frontend.js', [], '1.0.0', true);
    wp_localize_script('sig-statistik', 'SIGStatistikConfig', [
        'endpoint' => rest_url('sig-statistik/v1/ereignis'),
        'privacyUrl' => get_privacy_policy_url() ?: home_url('/impressum/datenschutz/'),
    ]);
});

function privacy_notice() {
    static $shown = false;
    if ($shown || !(is_privacy_policy() || is_page('datenschutz'))) {
        return;
    }
    $shown = true;
    ?>
    <section id="sig-statistik-datenschutz" aria-labelledby="sig-statistik-info">
        <h2 id="sig-statistik-info">Freiwillige Website-Statistik</h2>
        <p>Mit Ihrer Einwilligung zählt SIG Gerüstbau, welche Seiten und Bereiche angesehen werden, welche Links genutzt werden und wie weit Besucher bei Montage- und Mietanfragen kommen. Die sichtbare Zeit erfassen wir in Abschnitten von 15 Sekunden, bis zu zehn Minuten je Seitenaufruf. Fehlerkategorien und bestätigte Übermittlungen helfen uns, Schwierigkeiten im Anfrageformular zu erkennen.</p>
        <p>Ihre Wahl speichern wir für bis zu 180 Tage im Cookie <code>sig_statistik_v1</code> auf dieser Website. Die Statistik in unserem WordPress enthält für 90 Tage zusammengefasste Tageszahlen. Namen, Kontaktdaten, IP-Adressen, Freitexte, Dateinamen und individuelle Besucherkennungen werden nicht in die Statistik übernommen.</p>
        <p>Die Statistik ist freiwillig. Sie können das Formular auch bei Ablehnung vollständig nutzen. Über „Datenschutzeinstellungen“ im Seitenfuß können Sie Ihre Wahl jederzeit für die Zukunft ändern.</p>
    </section>
    <?php
}
add_action('mfn_after_content', __NAMESPACE__ . '\\privacy_notice');
add_action('wp_footer', __NAMESPACE__ . '\\privacy_notice', 5);

// A single site-wide technical counter limits bursts without identifying senders.
// The minute and consumed slots share one integer so concurrent updates are atomic.
function reserve_slot() {
    global $wpdb;
    $base = intdiv(time(), 60) * (MAX_PER_MINUTE + 1);
    return $wpdb->query($wpdb->prepare(
        "UPDATE {$wpdb->options}
        SET option_value = GREATEST(CAST(option_value AS UNSIGNED), %d) + 1
        WHERE option_name = %s AND CAST(option_value AS UNSIGNED) < %d",
        $base, MINUTE_OPTION, $base + MAX_PER_MINUTE
    ));
}

function own_origin() {
    $url = wp_parse_url(home_url('/'));
    return $url['scheme'] . '://' . $url['host'] . (isset($url['port']) ? ':' . $url['port'] : '');
}

function response($status) {
    return new \WP_REST_Response(null, $status, ['Cache-Control' => 'no-store']);
}

function collect($request) {
    if (($_COOKIE['sig_statistik_v1'] ?? '') !== 'ja' || $request->get_header('origin') !== own_origin()) {
        return response(403);
    }
    $content_type = $request->get_content_type();
    if (!$content_type || strtolower($content_type['value']) !== 'application/json') {
        return response(415);
    }
    if (strlen($request->get_body()) > 256) {
        return response(413);
    }
    $data = $request->get_json_params();
    if (!is_array($data) || count($data) !== 2 || !isset($data['event'], $data['code'])
        || !is_string($data['event']) || !is_string($data['code'])
        || !isset(catalog()[$data['event']][$data['code']])) {
        return response(400);
    }
    $slot = reserve_slot();
    if ($slot === false) {
        return response(503);
    }
    if ($slot === 0) {
        return response(429);
    }
    global $wpdb;
    $updated = $wpdb->query($wpdb->prepare(
        'INSERT INTO ' . table_name() . ' (tag, ereignis, code, anzahl) VALUES (%s, %s, %s, 1)
        ON DUPLICATE KEY UPDATE anzahl = anzahl + 1',
        current_datetime()->format('Y-m-d'), $data['event'], $data['code']
    ));
    return response($updated === false ? 503 : 204);
}

add_action('rest_api_init', static function () {
    register_rest_route('sig-statistik/v1', '/ereignis', [
        'methods' => 'POST', 'permission_callback' => '__return_true',
        'callback' => __NAMESPACE__ . '\\collect',
    ]);
});

add_action('admin_menu', static function () {
    add_management_page('Website-Statistik', 'Website-Statistik', 'manage_options', 'sig-statistik', __NAMESPACE__ . '\\report');
});

function render_table($headings, $rows) {
    echo '<table class="widefat striped"><thead><tr>';
    foreach ($headings as $heading) {
        echo '<th scope="col">' . esc_html($heading) . '</th>';
    }
    echo '</tr></thead><tbody>';
    foreach ($rows as $row) {
        echo '<tr>';
        foreach ($row as $index => $value) {
            $value = is_int($value) ? number_format_i18n($value) : $value;
            echo $index === 0 ? '<th scope="row">' . esc_html($value) . '</th>' : '<td>' . esc_html($value) . '</td>';
        }
        echo '</tr>';
    }
    echo '</tbody></table>';
}

function report() {
    if (!current_user_can('manage_options')) {
        wp_die('Dafür fehlt die Berechtigung.', '', ['response' => 403]);
    }
    global $wpdb;
    $period = isset($_GET['tage']) && is_string($_GET['tage']) ? intval($_GET['tage']) : 30;
    if (!in_array($period, [7, 30, 90], true)) {
        $period = 30;
    }
    $end = current_datetime()->format('Y-m-d');
    $start = cutoff($period);
    cleanup();
    $result = $wpdb->get_results($wpdb->prepare(
        'SELECT ereignis, code, SUM(anzahl) AS gesamt FROM ' . table_name() .
        ' WHERE tag BETWEEN %s AND %s GROUP BY ereignis, code', $start, $end
    ));
    echo '<div class="wrap"><h1>Website-Statistik</h1><p>Gezählt werden Ereignisse nach Zustimmung. Mehrere Aufrufe können von derselben Person stammen.</p>';
    echo '<form method="get"><input type="hidden" name="page" value="sig-statistik"><label for="sig-statistik-period">Zeitraum</label> <select id="sig-statistik-period" name="tage">';
    foreach ([7, 30, 90] as $days) {
        echo '<option value="' . $days . '"' . selected($period, $days, false) . '>Letzte ' . $days . ' Tage</option>';
    }
    echo '</select> ';
    submit_button('Anzeigen', 'secondary', 'anzeigen', false);
    echo '</form>';
    if ($wpdb->last_error) {
        echo '<p role="alert">Die Statistikdaten konnten nicht geladen werden.</p></div>';
        return;
    }
    if (!$result) {
        echo '<p>Für diesen Zeitraum liegen noch keine Zählungen vor.</p></div>';
        return;
    }
    $counts = [];
    foreach ($result as $row) {
        $counts[$row->ereignis][$row->code] = (int) $row->gesamt;
    }
    $rows = [];
    foreach (pages() as $code => $label) {
        $seconds = 15 * ($counts['active_15s'][$code] ?? 0);
        $rows[] = [$label, $counts['page_view'][$code] ?? 0, number_format_i18n($seconds / 60, 1)];
    }
    echo '<h2>Seiten und Sichtzeit</h2><p>Die Sichtzeit ist die Summe sichtbarer 15-Sekunden-Abschnitte, bis zu zehn Minuten je Aufruf.</p>';
    render_table(['Seite', 'Aufrufe', 'Sichtbare Minuten gesamt'], $rows);

    echo '<h2>Anfrageverlauf</h2><p>Jede Stufe wird pro Durchlauf und Anfrageweg einmal gezählt. Unterschiede zwischen Stufen geben Hinweise auf mögliche Abbrüche. Zeitgrenzen, ein Wegwechsel oder ein später Widerruf können die Zahlen ebenfalls beeinflussen.</p>';
    foreach (routes() as $route => $name) {
        echo '<h3>' . esc_html($name) . '</h3>';
        $rows = [['Erste Bedienung', $counts['form_start'][$route] ?? 0]];
        foreach (steps()[$route] as $key => $label) {
            $rows[] = [$label, $counts['form_step'][$route . '_' . $key] ?? 0];
        }
        $rows[] = ['Erster Absendeversuch', $counts['form_submit'][$route] ?? 0];
        $rows[] = ['Versand vom Server bestätigt', $counts['form_success'][$route] ?? 0];
        $rows[] = ['Wechsel in diesen Anfrageweg', $counts['form_switch'][$route] ?? 0];
        render_table(['Ereignis', 'Anzahl'], $rows);
    }
    echo '<h2>Hindernisse im Formular</h2>';
    $rows = [];
    foreach (errors() as $key => $label) {
        $rows[] = [$label, $counts['form_error']['montage_' . $key] ?? 0, $counts['form_error']['miete_' . $key] ?? 0];
    }
    render_table(['Fehlerkategorie', 'Gerüstbau mit Montage', 'Vermietung'], $rows);
    $catalog = catalog();
    echo '<h2>Einstiege in die Anfrage</h2><p>Die Spalten zeigen, welchen Einstieg Besucher angeklickt haben. Den Anfrageweg können sie im Formular wechseln.</p>';
    $rows = [];
    foreach ($catalog['click_area'] as $area => $label) {
        $rows[] = [
            $label,
            $counts['anfrage_einstieg']['anfrage_' . $area] ?? 0,
            $counts['anfrage_einstieg']['miete_' . $area] ?? 0,
        ];
    }
    render_table(['Position', 'Gerüstanfrage', 'Mietanfrage'], $rows);
    foreach (['section_view' => 'Angesehene Bereiche', 'click' => 'Klickziele', 'click_area' => 'Klickpositionen'] as $event => $title) {
        echo '<h2>' . esc_html($title) . '</h2>';
        $rows = [];
        foreach ($catalog[$event] as $code => $label) {
            $rows[] = [$label, $counts[$event][$code] ?? 0];
        }
        render_table(['Bereich', 'Anzahl'], $rows);
    }
    echo '</div>';
}
