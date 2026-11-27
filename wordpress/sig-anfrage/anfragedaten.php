<?php
defined('ABSPATH') || exit;

function sig_anfrage_feld(array $fields, $key, $max = 500, $min = 0) {
    $value = $fields[$key] ?? '';
    if (!is_string($value)) {
        throw new InvalidArgumentException('Bitte prüfen Sie Ihre Angaben.');
    }
    $value = trim($value);
    $length = function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
    if ($length < $min || $length > $max || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $value)) {
        throw new InvalidArgumentException('Bitte prüfen Sie die Länge und den Inhalt Ihrer Angaben.');
    }
    return $value;
}

function sig_anfrage_liste(array $fields, $key, $maximum) {
    $entries = $fields[$key] ?? [];
    if (!is_array($entries) || count($entries) > $maximum) {
        throw new InvalidArgumentException('Bitte prüfen Sie Ihre Mehrfachauswahl.');
    }
    $items = [];
    foreach ($entries as $i => $unused) {
        $items[] = sig_anfrage_feld($entries, $i, 160, 1);
    }
    return array_unique($items);
}

function sig_anfrage_zeilen(array $data) {
    $obj = $data['objekt'] ?? null;
    $kunden = ['privat' => 'Privatkunde', 'gewerbe_industrie' => 'Gewerbe / Handwerk / Industrie',
        'gewerbe' => 'Gewerbe / Handwerk', 'industrie' => 'Industrie', 'oeffentlich' => 'Öffentlicher Auftraggeber'];
    $bereiche = ['innen' => 'Innen', 'aussen' => 'Außen', 'beides' => 'Innen und außen'];
    $umfang = ['komplett' => 'Komplettes Gebäude', 'teilbereich' => 'Nur Teilbereich'];
    $dauer = ['<1w' => 'Weniger als 1 Woche', '1-2w' => '1–2 Wochen', '2-4w' => '2–4 Wochen', '1-3m' => '1–3 Monate', '3-6m' => '3–6 Monate', '>6m' => 'Mehr als 6 Monate'];
    $kunde = sig_anfrage_feld($data, 'kundentyp', 20, 1);
    $email = sig_anfrage_feld($data, 'email', 320, 3);
    if (!isset($kunden[$kunde]) || !is_email($email) || preg_match('/[\r\n]/', $email) || !is_array($obj)) {
        throw new InvalidArgumentException('Bitte prüfen Sie den Kundentyp, die E-Mail-Adresse und die Objektangaben.');
    }
    $art = sig_anfrage_feld($obj, 'anfrageart', 20);
    if (!in_array($art, ['geruest', 'miete'], true)) {
        throw new InvalidArgumentException('Bitte wählen Sie eine Anfrageart.');
    }
    $miete = $art === 'miete';
    $telefon = sig_anfrage_feld($data, 'telefon', 100);
    if ($telefon !== '') {
        $telefon = sig_anfrage_feld($data, 'telefon', 100, 6);
    }
    $baustelle = sig_anfrage_feld($data, 'baustellen_adresse', 1000, 5);
    $angebotsanschrift = '';
    // Requests from older forms have no separate offer address.
    if (array_key_exists('angebotsanschrift', $data)) {
        $adresse = $data['angebotsanschrift'];
        if (!is_array($adresse) || !is_bool($adresse['wie_baustelle'] ?? null)) {
            throw new InvalidArgumentException('Bitte prüfen Sie die Anschrift für das Angebot.');
        }
        $angebotsanschrift = $adresse['wie_baustelle'] ? $baustelle :
            sig_anfrage_feld($adresse, 'strasse', 300, 1) . ', ' .
            sig_anfrage_feld($adresse, 'plz', 16, 1) . ' ' . sig_anfrage_feld($adresse, 'ort', 200, 1);
    }
    $rows = [
        'Anfrage' => $miete ? 'Miete' : 'Gerüstbau mit Montage',
        'Kundentyp' => $kunden[$kunde],
        'Ansprechpartner' => sig_anfrage_feld($data, 'name', 300, 2),
        'Firma' => $kunde === 'privat' ? '' : sig_anfrage_feld($data, 'firma', 5000),
        'E-Mail' => $email,
        'Telefon' => $telefon,
        'Anschrift für das Angebot' => $angebotsanschrift,
        'Baustellenadresse' => $baustelle,
        'Gewünschter Starttermin' => sig_anfrage_feld($data, 'starttermin', 80),
        ($miete ? 'Mietdauer' : 'Standzeit') => $dauer[sig_anfrage_feld($data, 'standzeit', 20)] ?? '',
    ];
    if ($miete) {
        $items = sig_anfrage_liste($obj, 'mietartikel', 4);
        if (!$items || array_diff($items, ['Gerüst incl. Hänger', 'Bauaufzug', 'Bauzaun', 'Sonstiges'])) {
            throw new InvalidArgumentException('Bitte wählen Sie mindestens einen der angebotenen Mietgegenstände.');
        }
        $rows['Mietgegenstand'] = implode(', ', $items);
        if (in_array('Sonstiges', $items, true)) {
            $rows['Gewünschtes Mietgut'] = sig_anfrage_feld($obj, 'mietSonstiges');
        }
    } else {
        $rows['Gebäudeart'] = sig_anfrage_feld($obj, 'gebaeudeart');
        if ($rows['Gebäudeart'] === 'Sonstiges') {
            $rows['Weitere Angaben zum Gebäude'] = sig_anfrage_feld($obj, 'gebaeudeSonstiges');
        }
        $rows['Bauzustand'] = sig_anfrage_feld($obj, 'gebaeude');
        $einruestung = sig_anfrage_feld($obj, 'umfang', 30);
        $bereich = sig_anfrage_feld($obj, 'bereich', 30);
        $rows['Einrüstung'] = $umfang[$einruestung] ?? '';
        if ($einruestung === 'teilbereich' && $bereich !== 'innen') {
            $rows['Gebäudeseiten'] = implode(', ', sig_anfrage_liste($obj, 'seiten', 4));
            $rows['Beschreibung des Teilbereichs'] = sig_anfrage_feld($obj, 'abschnitt');
        }
        $rows['Arbeitsbereich'] = $bereiche[$bereich] ?? '';
        if ($bereich === 'innen' || $bereich === 'beides') {
            $rows['Innenbereich'] = sig_anfrage_feld($obj, 'raum');
        }
        $arbeiten = sig_anfrage_liste($obj, 'arbeiten', 10);
        $rows['Arbeiten'] = implode(', ', $arbeiten);
        if (in_array('Sonstiges', $arbeiten, true)) {
            $rows['Weitere Arbeiten'] = sig_anfrage_feld($obj, 'sonstiges');
        }
        $vorort = sig_anfrage_liste($obj, 'merkmale', 6);
        $rows['Vor Ort'] = implode(', ', $vorort);
        if (in_array('Sonstiges', $vorort, true)) {
            $rows['Weitere Angaben vor Ort'] = sig_anfrage_feld($obj, 'vorOrtSonstiges');
        }
        $rows['Zusatzleistungen'] = implode(', ', sig_anfrage_liste($data, 'zusatzleistungen', 7));
    }
    $rows['Weitere Besonderheiten'] = sig_anfrage_feld($data, 'besonderheiten', 5000);
    $rows['Nachricht'] = sig_anfrage_feld($data, 'nachricht', 5000);
    return array_filter($rows, static function ($value) { return $value !== ''; });
}

function sig_anfrage_klartext(array $rows) {
    $lines = [];
    foreach ($rows as $label => $value) {
        $lines[] = $label . ': ' . $value;
    }
    return implode("\n", $lines);
}

function sig_anfrage_html(array $rows, $reference, array $files) {
    $kontakt = array_intersect_key($rows, array_flip(['Ansprechpartner', 'Kundentyp', 'Firma', 'E-Mail', 'Telefon', 'Anschrift für das Angebot']));
    $projekt = array_intersect_key($rows, array_flip(['Baustellenadresse', 'Gewünschter Starttermin', 'Mietdauer', 'Standzeit']));
    $nachricht = array_intersect_key($rows, array_flip(['Weitere Besonderheiten', 'Nachricht']));
    $objekt = array_diff_key($rows, $kontakt, $projekt, $nachricht, ['Anfrage' => true]);
    $miete = $rows['Anfrage'] === 'Miete';
    $sections = ['Kontakt' => $kontakt, 'Baustelle und Zeitraum' => $projekt,
        ($miete ? 'Mietwunsch' : 'Gebäude und Arbeiten') => $objekt, 'Weitere Angaben' => $nachricht];
    $html = '<!doctype html><html lang="de"><body style="font:16px/1.45 Arial,sans-serif;color:#192735">'
        . '<h1 style="font-size:24px">' . ($miete ? 'Mietanfrage' : 'Gerüstanfrage') . '</h1>'
        . '<p>Referenz ' . esc_html($reference) . '</p>';
    foreach ($sections as $title => $fields) {
        if (!$fields) {
            continue;
        }
        $html .= '<h2 style="font-size:18px;margin:24px 0 6px">' . esc_html($title) . '</h2>'
            . '<table style="width:100%;max-width:680px;table-layout:fixed;border-collapse:collapse" cellpadding="6">';
        foreach ($fields as $label => $value) {
            $html .= '<tr><th scope="row" style="width:36%;text-align:left;vertical-align:top;overflow-wrap:anywhere;word-wrap:break-word;border-bottom:1px solid #dce1e5">'
                . esc_html($label) . '</th><td style="vertical-align:top;overflow-wrap:anywhere;word-wrap:break-word;border-bottom:1px solid #dce1e5">'
                . nl2br(esc_html($value), false) . '</td></tr>';
        }
        $html .= '</table>';
    }
    if ($files) {
        $html .= '<h2 style="font-size:18px;margin:24px 0 6px">Dateianhänge (' . count($files) . ')</h2><ul>';
        foreach ($files as $file) {
            $html .= '<li style="overflow-wrap:anywhere;word-wrap:break-word">' . esc_html($file['mailname']) . ' (' . esc_html(size_format($file['size'], 1)) . ')</li>';
        }
        $html .= '</ul>';
    }
    return $html . '</body></html>';
}
