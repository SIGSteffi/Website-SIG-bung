# Logbuch — SIG Website (Next.js)

Chronologisches Logbuch für das Next.js-Website-Projekt unter `D:\Programmieren\SIG Website\sig-website\`.
Regeln siehe `D:\Programmieren\CLAUDE.md` (Wissensmanagement-Pflicht).

---

## [#log-001] — 2026-04-20, vormittags

**Wissensmanagement für das Next.js-Website-Projekt angelegt.**

Kontext: Bisher lief das gesamte SIG-Wissensmanagement in `D:\Programmieren\SIG_Geruestbau\` (log.md, learnings.md, decisions.md). Dort sind Einträge zu DMS, BauFakt, Rechnungs-Tools und Website-Notizen bunt gemischt.

**Entscheidung:** Größere eigenständige Teilprojekte wie `sig-website/` und `sig-dms/` bekommen jeweils ein eigenes Wissensmanagement. Kleine Einzelskripte (Rechnungs-Tools, Kundenbrief, Umbenennen) bleiben im Haupt-Log.

**Ausgangslage dieses Projekts:**
- Next.js 16.2.2 (Turbopack) + React 19.2.4 + Tailwind 4
- Supabase-SDKs installiert (`@supabase/ssr`, `@supabase/supabase-js`)
- Form-Stack: `react-hook-form` + `zod` + `@hookform/resolvers`
- UI: `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`
- Projekt zuletzt bearbeitet: 08.04.2026 (vor ~12 Tagen)

**Bereits gebaut (Stand heute):**
- 13 Top-Level-Seiten: anfrage, datenschutz, downloads, einsatzgebiet, faq, impressum, karriere (380 Zeilen — größte Seite), kontakt, leistungen, referenzen, team, unternehmen + Homepage (653 Zeilen)
- 11 Leistungs-Unterseiten: aufzuege, bauzaeune, fahrgerueste, fassadengerueste, fluchttreppen, fussgaengertunnel, raumgerueste, sonderkonstruktionen, treppentuerme, vermietung, wetterschutzdaecher
- 3 API-Routes: `/api/anfrage`, `/api/bewerbung`, `/api/kontakt`
- Komponenten: `Header`, `Footer`, `CookieBanner`, `PageHero`, `LeistungTemplate`
- Supabase-Schema in `supabase-schema.sql` (79 Zeilen)

**Offen erkannt:**
- `.env.local` enthält nur Platzhalter (`XXXXXXXXXXXXX`) — Supabase ist noch nicht konfiguriert, Formulare speichern aktuell nichts.

**Wichtiger Hinweis (aus `AGENTS.md`):** Next.js 16 hat Breaking Changes gegenüber bekannten Versionen. Vor jeder Code-Änderung die relevante Doku in `node_modules/next/dist/docs/` konsultieren.

**Dev-Server läuft aktuell auf http://localhost:3000** (gestartet während der heutigen Session).

---

## [#log-002] — 2026-04-20, vormittags

**Supabase angebunden — eigenes Projekt angelegt.**

Steffi hat im Supabase-Dashboard ein neues, eigenständiges Projekt angelegt (getrennt vom DMS-Projekt `xvqiwupkdtspzauhwnrc`):

- **Projekt-ID:** `dazqmifrnoeiaiacqmig`
- **URL:** `https://dazqmifrnoeiaiacqmig.supabase.co`
- **Tabellen:** `anfragen`, `kontakt_nachrichten`, `bewerbungen` (aus `supabase-schema.sql` im SQL-Editor ausgeführt)
- **RLS:** aktiv auf allen drei Tabellen; Policy `service_role_only_*` — nur Server-seitige Zugriffe mit service_role Key
- **.env.local:** mit den drei echten Keys (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY) befüllt

**Stolperstein beim Neustart des Dev-Servers:**
- `TaskStop` über Claudes Tool-Handle beendet nicht den Node-Prozess selbst — der hing als Zombie auf Port 3000 weiter (PID 18884).
- Beim zweiten `npm run dev` → "Port 3000 in use, falling back to 3001" → danach "Another next dev server is already running" → exit code 1.
- Fix: `taskkill //PID 18884 //F` → dann sauberer Neustart auf :3000.

**Ende-zu-Ende-Test (Smoke-Test):**
- `curl -X POST http://localhost:3000/api/kontakt` mit Testdaten → HTTP 200 `{"success":true}`
- Verifikation direkt gegen Supabase REST-API: Eintrag `a5b3a923-f147-4f9d-a9dd-d78670732101` in `kontakt_nachrichten` angelegt.
- Test-Eintrag anschließend wieder gelöscht (HTTP 204).

**Damit funktioniert die komplette Pipeline:** Formular → API-Route → Supabase-Client (service_role) → RLS-geschützte Tabelle.

**Noch nicht getestet:** `/api/anfrage` und `/api/bewerbung` — sollten aber analog funktionieren, da gleicher Client-Pattern.

---

## [#log-003] — 2026-04-20, nachmittags

**Corporate Identity: Logo integriert & Farben auf SIG-Blau/Navy umgestellt.**

Steffi hat das SIG-Logo in `D:\Programmieren\SIG Website\Logo.png` bereitgestellt (531×50 px, Navy auf transparent). Außerdem wollte sie die durchgängig orange Akzentfarbe durch die SIG-Firmenfarben ersetzen.

**Farb-Setup (globals.css):**
Neue Theme-Variablen unter `@theme inline`:
- `--color-sig-navy: #081c3f` (Corporate Navy, für Hero/Footer)
- `--color-sig-navy-light: #0b2855`
- `--color-sig-blue: #0095eb` (Corporate Akzent, für CTAs)
- `--color-sig-blue-dark: #007ac4` (Hover/Active)
- `--color-sig-blue-light: #33aef0`
- `--color-sig-blue-50: #e6f4fd` (sanfte Hover-Hintergründe)
- `--color-sig-blue-100: #cce9fb`

Zusätzlich semantische Aliase `--color-primary`, `--color-accent` auf die SIG-Farben umgelegt. Focus-Ring-Farbe und `.hero-gradient` von Orange/Slate auf Navy umgestellt.

**Logo-Integration:**
- `Logo.png` kopiert nach `sig-website/public/logo.png`.
- `Header.tsx`: Fake-Logo (oranges S-Kästchen + Text) durch `<Image src="/logo.png" ... priority>` mit `h-9 w-auto` ersetzt.
- `Footer.tsx`: analog.
- **Darkmode-Trick:** Wenn der Header transparent über dem Hero liegt, ist das Navy-Logo unsichtbar → `brightness-0 invert` dreht die Farbe zu Weiß. Beim Scrollen (weißer Header) fällt das Filter weg und das echte Navy-Logo erscheint. Der Footer (dunkler Hintergrund) bekommt das Filter dauerhaft.

**Farb-Replacements (alle `*.tsx` in app/ + components/, via sed):**
- `orange-700` → `sig-blue-dark`
- `orange-600` → `sig-blue-dark`
- `orange-500` → `sig-blue`
- `orange-400` → `sig-blue-light`
- `orange-300` → `sig-blue-light`
- `orange-200` → `sig-blue-100`
- `orange-100` → `sig-blue-100`
- `orange-50`  → `sig-blue-50`

Reihenfolge wichtig: längere Patterns zuerst, damit `orange-50` nicht den Substring in `orange-500` trifft.

Betroffene Dateien (16): Header, Footer, PageHero, LeistungTemplate, CookieBanner und alle Seiten (page.tsx, leistungen, kontakt, karriere, referenzen, team, unternehmen, anfrage inkl. Wizard, faq, downloads, einsatzgebiet, impressum).

Verifikation: `grep -rhoE 'orange-[0-9]+'` über app/ und components/ → leer.

**Next.js Hot-Reload** hat alle Änderungen ohne Fehler übernommen (Compiled in 65ms).

**Noch offen / möglich:**
- Die dunklen Section-Hintergründe `bg-slate-900` (#0f172a) sind nicht identisch mit SIG-Navy (#081c3f) — bewusst nicht getauscht, um unbeabsichtigte Kollateralschäden zu vermeiden. Kann auf Wunsch noch global umgestellt werden.
- Logo-Höhe `h-9` (36 px) ist eine Schätzung — bei Bedarf anpassen.
- Homepage-Hero nutzt wahrscheinlich eigene Hintergrundbilder / Gradients, die noch nicht angefasst wurden.

---

## [#log-004] — 2026-04-20, nachmittags

**Farbanpassung: Blau auf Corporate-Hex `#2596be` geändert.**

Steffis Rückmeldung nach dem ersten Durchgang: Das anfangs gewählte Blau (`#0095eb`) wirkte zu grünlich-türkis. Korrektur auf den offiziell verwendeten Firmenfarbton `#2596be`.

**Alle Shades neu abgeleitet:**
- `sig-blue: #2596be` (Basis)
- `sig-blue-dark: #1d7898` (ca. 20% dunkler — Hover/Active)
- `sig-blue-light: #4fb4d6` (ca. 25% heller — Links)
- `sig-blue-50: #e9f4f8` (sanfter Hover-Hintergrund)
- `sig-blue-100: #cae2eb`

Focus-Ring ebenfalls auf `#2596be` umgestellt. Die Navy-Farbe (`#081c3f`) bleibt unverändert.

Komponenten mussten nicht angefasst werden — Änderung lief über die zentralen Theme-Variablen in `globals.css`. Hot-Reload hat direkt umgezeichnet.

---

## [#log-005] — 2026-04-20, nachmittags

**Logo-Rendering-Bug: `next/image` hat das Logo unsichtbar gemacht → auf normales `<img>` umgestellt.**

**Symptom:** Nach dem Einbau des Logos über `<Image>` (next/image) war es weder im Header noch im Footer sichtbar — auch nach mehrfachem Hard-Refresh. Laut DOM-Dump (`curl` auf die Homepage) war das `<img>`-Tag korrekt gerendert, die Datei `/_next/image?url=%2Flogo.png&w=1080&q=75` lieferte HTTP 200 mit 3505 Byte PNG zurück, Tailwind-CSS enthielt `.h-10 { height: calc(var(--spacing)*10) }` und `.w-auto { width: auto }`. Alles sah also korrekt aus — aber im Browser war nichts zu sehen.

**Debug-Ansatz:** Link-Container temporär mit `border-4 border-red-500 bg-yellow-200` eingefärbt + `<Image>` durch `<img>` mit Inline-Style `{ height: '40px', width: 'auto', display: 'block' }` ersetzt. → Logo sofort sichtbar. Damit war klar: Das Problem lag bei der Kombination `next/image` + Tailwind-Klassen in diesem Turbopack-Setup.

**Finale Lösung:**
- Import von `Image` aus `next/image` entfernt (Header + Footer).
- Stattdessen einfaches `<img>`-Tag mit expliziten Inline-Styles für Größe + `display: block`.
- ESLint-Disable-Kommentar für `@next/next/no-img-element` drübergeschrieben, da Regel nur eine Warnung ist.
- Header-Logo: 40 px hoch, Original-Navy. Footer-Logo: 36 px, mit `brightness-0 invert` → weiß auf dunklem Footer.

**Weiterer Fix im Zuge des Debuggings:** Der Header hatte ursprünglich einen transparenten Hintergrund oberhalb des Hero-Bereichs (`bg-transparent` wenn nicht gescrollt). Über dem dunklen Hero hätten wir eine weiße Logo-Version gebraucht — der vorherige `brightness-0 invert`-Trick machte das Logo aber auf scrollten Seiten unsichtbar, weil die Top-Bar hellgrau ist. Jetzt ist der Header **immer** mit `bg-white/90 backdrop-blur-sm` → dunkle Texte und Navy-Logo durchgehend sichtbar. Der transparente-über-Hero-Effekt entfällt, dafür ist alles klar lesbar.

**Ergebnis:** Logo erscheint jetzt im Header (Navy auf Hell) und im Footer (weiß invertiert auf dunkel). Steffi bestätigt: "jetzt sehe ich das logo".

---

## [#log-006] — 2026-04-20, nachmittags

**Inhalte finalisiert: Echte Firmendaten aus www.siggeruestbau.de übernommen.**

Über `WebFetch` die Startseite und das Impressum der produktiven Website abgerufen und alle wichtigen Stammdaten extrahiert. Anschließend alle Platzhalter im Next.js-Projekt ersetzt (51 Treffer vor der Bereinigung).

**Übernommene Stammdaten:**
- **Firma:** SIG Gerüstbau GmbH
- **Anschrift:** Am Stausee 1, 99428 Grammetal, OT Niederzimmern
- **Telefon:** 036203 / 52118  (→ `tel:+493620352118`)
- **Fax:** 036203 / 52120
- **E-Mail:** info@siggeruestbau.de
- **Geschäftsführer:** Jürgen Maaßen
- **HRB:** Amtsgericht Jena, HRB 109519
- **USt-IdNr.:** DE 812169961
- **Redaktionell verantwortlich:** Steffi Maaßen
- **Öffnungszeiten:** Mo–Do 07:30–16:00 Uhr, Fr 07:30–15:00 Uhr, Sa/So geschlossen
- **Firmen-Claim:** "Ihre Spezialisten im Gerüstbau" (seit über 25 Jahren)

**Durchgeführte Änderungen:**

1. **Universelles sed-Replace** über `app/` und `components/`:
   - `tel:+49XXXXXXXXXX` → `tel:+493620352118`
   - `+49 (0) XXX XXXXXXX` → `036203 / 52118`
   - `Musterstraße 1` → `Am Stausee 1`
   - `99XXX Musterstadt` → `99428 Grammetal`

2. **Impressum komplett neu geschrieben** (`app/impressum/page.tsx`): TODO-Banner entfernt, alle `[TODO: …]`-Platzhalter durch echte Daten ersetzt (Adresse, Kontakt inkl. Fax, Geschäftsführung, Handelsregister, USt-IdNr., redaktionell verantwortliche Person). Copyright-Jahr per `new Date().getFullYear()` dynamisch.

3. **Datenschutz** (`app/datenschutz/page.tsx`): TODO-Platzhalter für Verantwortlichen-Adresse + Telefonnummer durch echte Daten ersetzt. Rechtsfachliche TODOs (Hosting, Supabase-AVV, Google-Fonts-Lokalisierung) bewusst stehen gelassen.

4. **Öffnungszeiten** im Footer und auf `/kontakt` von alt (Mo–Fr 07:00–17:00 + Sa 08:00–12:00) auf echt (Mo–Do 07:30–16:00 + Fr 07:30–15:00 + Sa/So zu) korrigiert.

5. **Erfahrungsjahre**: Auf der Homepage und im Footer von "über 20 Jahre" bzw. "20+" auf **25+** aktualisiert (echter Website-Stand).

6. **Footer-Claim** auf den echten Marketing-Slogan umgestellt: „Ihre Spezialisten im Gerüstbau — seit über 25 Jahren …".

7. **Tote TODO-Kommentare** (Header, Footer, Kontakt) entfernt, nachdem die daneben stehenden Werte echt waren.

**Noch offen (bewusst nicht angefasst):**
- **Team-Seite** `app/team/page.tsx`: 3x „TODO: Name eintragen" — Namen/Fotos der Teammitglieder fehlen.
- **Referenzen** `app/referenzen/page.tsx`: „Echte Projektfotos einfügen".
- **Downloads** `app/downloads/page.tsx`: Datei-Uploads + Download-Links einrichten.
- **Karten-Einbindung** (Homepage, Einsatzgebiet): Google Maps / OpenStreetMap nach DSGVO-Einwilligung.
- **Datenschutz**: Hosting-Anbieter-Angabe, AVV mit Supabase, ggf. Google-Fonts lokal hosten — rechtsfachliche Klärung.

Kommentar: Der Impressum-Eintrag nutzt als Berufsbezeichnung "Gerüstbauer" — die Handwerkskammer-Angabe (die auf der produktiven Website fehlt) wurde auch hier weggelassen. Falls die zuständige HWK bekannt ist (Erfurt?), nachträglich ergänzen.

---

## [#log-007] — 2026-04-20, nachmittags

**Handwerkskammer im Impressum ergänzt.** Steffi bestätigt: zuständig ist die **Handwerkskammer Erfurt**. Eintrag im Impressum-Block "Berufsrechtliche Angaben" ergänzt — oberhalb der Berufsbezeichnung.

---

## [#log-008] — 2026-04-20, nachmittags

**Inhalte präzisiert & Stockfotos eingebunden.**

**A) Copy-Korrekturen:**

1. **„Innerhalb von 24 Stunden"-Versprechen komplett entfernt** (Steffis Hinweis: das ist im Alltag nicht haltbar). An 12 Stellen per sed auf „zeitnah" umgestellt: AnfrageWizard, `/anfrage`, FAQ, Leistungen/Fassadengerüste, Homepage (mehrfach), LeistungTemplate, Footer. Die Homepage-Stat-Kachel „24h / Angebotslaufzeit" durch „100% / Eigenes Fachpersonal" ersetzt (konsistent mit der Hero-Sekundär-Stat).

2. **Einsatzgebiet präzisiert auf „nur Thüringen"** — „& darüber hinaus", „und der Region", „überregional" etc. an 7 Stellen entfernt:
   - Header-Topbar-Claim
   - Footer-Firmenbeschreibung
   - Homepage meta description, Hero-Text, Einsatzgebiet-Section-Überschrift
   - `/einsatzgebiet` Subtitle + Card „Auch überregional tätig" → „Kurze Wege, schneller Einsatz"
   - FAQ-Antwort („Hauptgebiet" → „Einsatzgebiet")

**B) Stockfoto-Integration (Unsplash):**

Da eigene SIG-Baustellenfotos noch nicht vorliegen, wurden freie Unsplash-Fotos als visuelle Aufwertung eingebaut (Steffi: Option 2). Alle URLs vorab per curl getestet, funktionierten mit HTTP 200.

Eingebaut an 4 prominenten Stellen:

| Stelle | Unsplash-Photo-ID | Thema |
|--------|------------------|-------|
| Homepage Hero (Hintergrundbild, dunkler Navy-Overlay drüber) | `1541888946425-d81bb19240f5` | Fassaden-Gerüst |
| Homepage Referenzen-Teaser, Karte 1 (Wohngebäude Erfurt) | `1581094794329-c8112a89af12` | Fassade Gerüst |
| Homepage Referenzen-Teaser, Karte 2 (Industriehalle Jena) | `1486325212027-8081e485255e` | Industrie Bau |
| Homepage Referenzen-Teaser, Karte 3 (Krankenhaus Gera) | `1504307651254-35680f356dfd` | Baustelle |
| Homepage Einsatzgebiet-Visual (ersetzt leeren `bg-slate-100`-Platzhalter) | `1503387762-592deb58ef4e` | Bauarbeiter auf Gerüst, mit Gradient-Overlay + Text „Ganz Thüringen" |
| Referenzen-Grid (6 Projekte) | je eigene ID | siehe projekte[] in `app/referenzen/page.tsx` |

**Technisches Detail:** Alle Bilder als normales `<img>` eingebunden (nicht `next/image`), da wir wegen des zuvor dokumentierten Turbopack-Rendering-Bugs (#log-005) durchgängig auf `<img>` umgestellt haben. Dadurch auch keine `next.config.ts`-Anpassung mit `remotePatterns` nötig. URLs enthalten `?w=800&q=80&auto=format&fit=crop` — das liefert Unsplash direkt in optimierter Größe aus.

**Hover-Effekt:** Projektbilder zoomen bei Hover sanft rein (`hover:scale-105 transition-transform duration-500`).

**Noch offen:**
- Leistungs-Unterseiten (11x) haben noch keine Bilder — könnten später einheitlich ergänzt werden.
- Karriere, Unternehmen, Kontakt haben auch noch keine Bilder.
- Wenn echte SIG-Baustellenfotos vorliegen: URLs in `projekte[]`-Array und Homepage-Teaser-Array einfach tauschen.

---

## [#log-009] — 2026-04-20, Sessionende

**Pause — wir machen morgen hier weiter.**

**Heutiger Stand (Session vom 20.04.2026):**

✅ **Erledigt:**
- Eigenes Wissensmanagement angelegt (log/learnings/decisions) — `[#log-001]`
- Supabase-Projekt `dazqmifrnoeiaiacqmig` angelegt, Schema ausgeführt, `.env.local` konfiguriert, End-zu-End-Test erfolgreich — `[#log-002]`
- Farbwelt auf SIG-Corporate umgestellt: Navy `#081c3f` + Blau `#2596be` (final nach Steffis Korrektur von `#0095eb`) — `[#log-003]` / `[#log-004]`
- Logo in Header + Footer integriert — Bug mit `next/image` identifiziert und auf plain `<img>` umgestellt — `[#log-005]`
- Header durchgehend hell (nicht mehr transparent über Hero), alle Navigations-Texte schwarz/slate
- Firmendaten von www.siggeruestbau.de übernommen (Adresse Am Stausee 1, Telefon 036203/52118, HRB 109519, USt DE 812169961, Geschäftsführer Jürgen Maaßen, Redaktion Steffi Maaßen, HWK Erfurt) — `[#log-006]` / `[#log-007]`
- Öffnungszeiten korrigiert: Mo–Do 07:30–16:00, Fr 07:30–15:00
- 24-h-Angebots­versprechen komplett entfernt (operativ nicht haltbar) — `[#log-008]`
- Einsatzgebiet ausschließlich Thüringen, „überregional"/„darüber hinaus" weg
- Erste Unsplash-Stockfotos eingebaut: Hero, Homepage-Teaser (3), Einsatzgebiet-Visual, Referenzen-Grid (6)

🟡 **Offen — für morgen oder später:**

**Bilder weiter einbauen:**
- 11 Leistungs-Unterseiten (Fassadengerüste, Raumgerüste, Fluchttreppen …) noch ohne Foto
- Karriere, Unternehmen, Kontakt ohne Fotos
- Bei Live-Gang: Unsplash-URLs durch echte SIG-Baustellenfotos ersetzen (URLs stehen im `projekte[]`-Array in `app/referenzen/page.tsx` und im `referenzenTeaser[]` in `app/page.tsx`)

**Inhalte noch zu vervollständigen:**
- Team-Seite `app/team/page.tsx`: 3x „TODO: Name eintragen" — echte Namen + Fotos nötig
- Downloads `app/downloads/page.tsx`: PDFs bereitstellen + Download-Links
- Karten-Einbindung (Homepage-Einsatzgebiet, `/einsatzgebiet`): DSGVO-konforme Google-Maps/OSM

**Datenschutz-TODOs (rechtsfachliche Klärung):**
- Hosting-Anbieter eintragen (sobald Hosting-Entscheidung getroffen — Vercel? Netlify? eigener Server?)
- Auftragsverarbeitungsvertrag (AVV) mit Supabase abschließen, dann im Datenschutz referenzieren
- Google Fonts ggf. lokal hosten

**Design-Feinarbeit (optional):**
- `bg-slate-900` auf SIG-Navy (`#081c3f`) umstellen, wenn gewünscht (Footer, Hero-Overlay, einzelne Sections)

**Nächster Start — so kommt ihr wieder rein:**

```
cd 'D:\Programmieren\SIG Website\sig-website'
npm run dev
# → http://localhost:3000
```

Log-Nummern stehen bei `[#log-009]`, `[#l-012]`, `[#d-012]`. Der Dev-Server muss bei der nächsten Session neu gestartet werden, der aus dieser Session wird beim Schließen automatisch beendet.

---

## [#log-010] — 2026-04-21, vormittags

**Leistungs-Unterseiten: Hero-Bilder auf allen 11 Seiten eingebaut.**

Fortsetzung des Website-Projekts. Steffi wollte den Punkt "Bilder auf Leistungs-Unterseiten" als erstes angehen, da er sichtbaren Fortschritt ohne Rückfragen ermöglicht.

**Architektur-Entscheidung:**

Das Hero-Bild kommt in den vorhandenen `PageHero`, nicht als neue Section im `LeistungTemplate`. Begründung: Auf der Homepage haben wir dasselbe Muster (Fassaden-Foto mit dunklem Navy-Overlay), das wirkt konsistent über alle Seiten. Dazu nur eine Stelle zum Erweitern statt 11 Einzelseiten umbauen.

**Änderungen am Code:**

1. `components/PageHero.tsx`:
   - Neue optionale Prop `image?: string`.
   - Section bekommt `relative overflow-hidden`, damit das absolut positionierte Bild nicht überquillt.
   - Wenn `image` gesetzt: `<img>` absolut auf die ganze Section gelegt, darüber ein `bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-slate-900/60` für den Lesbarkeits-Overlay.
   - Inhalt (Breadcrumbs, Titel, Subtitle, CTA) bekam `relative`, damit sie über dem Bild liegen.
   - Eingebunden als normales `<img>` mit eslint-disable-Kommentar (wie gestern in `[#log-005]` entschieden).

2. `components/LeistungTemplate.tsx`:
   - Neue Prop `heroImage?: string` wird durchgereicht an `<PageHero image={heroImage} />`.

3. Alle 11 Leistungs-Unterseiten (`app/leistungen/<slug>/page.tsx`): jeweils Prop `heroImage="..."` am `<LeistungTemplate>`-Aufruf ergänzt.

**Bild-Zuordnung (Unsplash-IDs):**

Ich habe die 5 gestern verifizierten IDs auf die 11 Seiten thematisch verteilt. Mehrfachverwendung bewusst in Kauf genommen (Nutzer sieht pro Session meist nur 1–2 Leistungsseiten, Duplikate fallen kaum auf):

| Seite | Unsplash-ID | Motiv |
|-------|-------------|-------|
| fassadengerueste | `1541888946425-d81bb19240f5` | Fassaden-Gerüst (Klassiker) |
| treppentuerme | `1541888946425-d81bb19240f5` | Fassade (Duplikat) |
| aufzuege | `1581094794329-c8112a89af12` | Fassade mit Gerüst |
| vermietung | `1581094794329-c8112a89af12` | Fassade (Duplikat) |
| raumgerueste | `1486325212027-8081e485255e` | Industriehalle |
| sonderkonstruktionen | `1486325212027-8081e485255e` | Industrie (Duplikat) |
| bauzaeune | `1504307651254-35680f356dfd` | Baustelle allgemein |
| fussgaengertunnel | `1504307651254-35680f356dfd` | Baustelle (Duplikat) |
| wetterschutzdaecher | `1504307651254-35680f356dfd` | Baustelle (Duplikat) |
| fahrgerueste | `1503387762-592deb58ef4e` | Arbeiter auf Gerüst |
| fluchttreppen | `1503387762-592deb58ef4e` | Arbeiter (Duplikat) |

Alle IDs liefern HTTP 200 von `images.unsplash.com`. URL-Format wie gestern: `?w=1920&q=80&auto=format&fit=crop` — für Hero-Nutzung auf 1920 px Breite statt 800 hochgezogen.

**Wichtig für die Zukunft:** Sobald echte SIG-Baustellenfotos vorliegen, einfach die URLs in den `heroImage`-Props pro Seite tauschen. Suchbar per `grep -r 'heroImage=' app/leistungen/`.

**Verifikation:**
- `npm run dev` lief durch (Next.js 16.2.2, Ready in 12.2s, kein Compile-Error).
- Alle 11 Seiten per `curl` geprüft → alle HTTP 200.
- Im HTML-Response der Fassadengerüste-Seite ist die korrekte Unsplash-Photo-ID 4x sichtbar (Preload-Hints + srcset + src).

**Nebenbefund:** Turbopack warnt bei Start "Slow filesystem detected" (387ms). Vermutlich die Windows-Freigabe / OneDrive-Sync. Kein Blocker.

---

## [#log-011] — 2026-04-21, mittags

**Behavior-Tracking (Phase 1) — Code fertig, Supabase-Schema bereit zur Ausführung.**

Kontext: Steffi hat aus ihrem KI-Coaching mit Marco die Aufgabe mitgebracht, ein anonymes Besucher-Tracking zu bauen — Seitenaufrufe, Scrollverhalten, Klicks, Formular-Interaktionen, Verweildauer, Referrer. Daten in Supabase. Mit Opt-In-Consent (DSGVO: bei Ablehnung wirklich nichts tracken, keine IP speichern, keine Fingerprint-Features).

**Aufteilung:** Phase 1 = Tracking live, Phase 2 = Dashboard + Fake-Daten + Datenschutz-Text.

**Was in Phase 1 gebaut wurde:**

1. **`tracking-schema.sql`** (neue Datei, 50 Zeilen): Zwei Tabellen mit RLS (nur service_role hat Zugriff):
   - `tracking_sessions`: session_id (client-UUID, UNIQUE), landing_page, referrer, user_agent, screen/viewport, language, timezone, utm_{source,medium,campaign,term,content}
   - `tracking_events`: session_id, event_type, path, data (JSONB — flexibel für event-spezifische Nutzdaten)
   - 6 Indizes (created_at, referrer, session_id, event_type, path)

2. **`app/api/track/route.ts`** (neue API-Route): Zwei Payload-Typen:
   - `{kind:"session", ...}` → `upsert` in `tracking_sessions` mit `onConflict: "session_id", ignoreDuplicates: true` (Doppel-Init schadet nicht)
   - `{kind:"events", session_id, events:[...]}` → Batch-Insert in `tracking_events`, max. 100 pro Call, String-Längen begrenzt (event_type 64, path 512)
   - Gleicher Pattern wie `/api/kontakt`: service_role Key serverseitig, RLS wirksam für alle anderen.

3. **`components/Tracker.tsx`** (neue Client-Komponente, ~280 Zeilen): Die Kern-Logik.
   - **Consent-Aware:** Liest `localStorage["cookie-consent"] === "accepted"`. Ohne Consent passiert **nichts** — keine Session-ID in sessionStorage, keine API-Calls. Hört auf Custom-Event `sig-consent-change` (vom Banner dispatcht), um ohne Reload zu starten.
   - **Session-ID:** `crypto.randomUUID()` in `sessionStorage` — lebt nur so lange wie der Browser-Tab offen ist, kein Cross-Session-Cookie. Init-Call nur einmal pro Tab (Flag `sig-session-initialized`).
   - **Events:**
     - `pageview` — bei jedem `usePathname`-Change (App Router Hook), mit Titel + Query
     - `scroll_depth` — bei 25/50/75/100 % (pro Seite nur einmal je Schwelle), scroll-Listener mit 250 ms Throttle
     - `click` — Capture-Phase, matcht `a, button, [role=button]`, erfasst Tag, Text (max 120), href, data-cta
     - `form_start` — erster Focus in einem `<form>` (WeakSet als Dedup)
     - `form_field` — pro Fokus auf input/textarea/select: **nur** name/id + type, **keine Feldwerte**
     - `form_submit` — form_id
     - `time_on_page` — Dauer ms, gefeuert bei `visibilitychange`→hidden und `beforeunload` via `sendBeacon` (keepalive)
   - **Batching:** Event-Queue, flush bei 10 Events oder nach 1.5 s Idle. Flush nutzt `navigator.sendBeacon` wenn möglich (überlebt Tab-Close), sonst `fetch` mit `keepalive:true`.

4. **`components/CookieBanner.tsx`** (umgeschrieben):
   - Neuer Text macht transparent, dass anonymes Tracking erhoben würde (Seitenaufrufe, Scroll, Klicks, Formulare) und dass keine IP/keine Cookies zur Wiedererkennung anfallen
   - Button-Labels: „Alle akzeptieren" vs. „Nur notwendige (kein Tracking)"
   - Dispatcht `window.dispatchEvent(new Event("sig-consent-change"))` bei beiden Button-Clicks → Tracker kann sofort starten/bleiben ruhig, ohne Reload

5. **`app/layout.tsx`**: `<Tracker />` direkt nach `<CookieBanner />` im Body eingehängt.

**Datenschutz-Prinzipien, die ich implementiert habe:**
- Opt-In required: Tracker macht ohne `cookie-consent === "accepted"` **keinerlei** Netzwerk-Request.
- Keine IP: Der Server protokolliert bewusst nicht mit (auch nicht aus `req.ip`). Supabase loggt intern natürlich die Connection, aber die API-Route schreibt keine IP in eine Tabelle.
- Keine Cookies: Session-ID lebt in `sessionStorage` (tab-scoped, kein Cross-Site).
- Kein Fingerprinting: Nur User-Agent als Freitext + Screen-Size. Kein Canvas, kein Font-Enum, kein WebGL.
- Formular-Felder: **nur** das Feld-Event (name/type), nie der eingegebene Wert.
- Reject funktioniert: `cookie-consent="rejected"` ist bereits der explizite Off-Schalter.

**Verifikation heute:**
- Next.js 16.2.2 kompiliert sauber („Compiled in 858ms"), kein TS-Fehler
- Test-POST auf `/api/track` mit Session-Payload → 500 mit `PGRST205 Could not find the table 'public.tracking_sessions'` — **erwartet**: Route funktioniert, DB-Tabellen fehlen noch

**Offener Punkt für Steffi:**
- `tracking-schema.sql` im Supabase-SQL-Editor des Projekts `dazqmifrnoeiaiacqmig` ausführen. Danach End-to-End-Test (curl + Supabase-Verifikation analog zu [#log-002]).

**Nicht in Phase 1 enthalten (geht in Phase 2):**
- Admin-Dashboard zur Auswertung
- Fake-Daten-Seeder
- Update der Datenschutzerklärung um den Tracking-Abschnitt

---

## [#log-012] — 2026-04-21, nachmittags

**Behavior-Tracking Phase 1: Schema eingespielt, End-to-End verifiziert.**

Steffi war kurz weg und wollte danach weitermachen. Offener Punkt aus [#log-011]: `tracking-schema.sql` muss im Supabase-Projekt `dazqmifrnoeiaiacqmig` ausgeführt werden.

**Nebenbei-Entdeckung zum Tooling:** Das Supabase-MCP in `D:\Programmieren\.mcp.json` ist auf das **DMS-Projekt** `xvqiwupkdtspzauhwnrc` verdrahtet. Hätte ich dort `apply_migration` aufgerufen, wären die Tabellen in der falschen Datenbank gelandet. Kurzer Check via `get_project_url` hat das vor dem Schuss offengelegt.

**Lösung:** In `C:\Users\mail\.claude.json` existiert bereits ein zweiter Supabase-Server `supabase-website` mit `project_ref=dazqmifrnoeiaiacqmig` — allerdings nicht authentifiziert. Workflow:

1. `mcp__supabase-website__authenticate` → OAuth-URL bekommen
2. Erster Versuch: Supabase antwortete mit `Unrecognized client_id` (Client-Registrierung wohl abgelaufen)
3. Zweiter `authenticate`-Call erzeugte eine frische Client-ID → Steffi autorisiert → Tools sofort verfügbar ohne Claude-Code-Neustart

**Schema-Einspielung:**
- `apply_migration` mit dem Inhalt von `tracking-schema.sql` → `{"success":true}`
- `list_tables` bestätigt `tracking_sessions` + `tracking_events` (beide RLS aktiv, rows=0)

**End-to-End-Test:**
1. Session-POST: `curl -X POST /api/track -d '{"kind":"session","session_id":"e2e-test-001",...}'` → `{"success":true}` HTTP 200
2. Events-Batch-POST: 3 Events (pageview, scroll_depth, click) → `{"success":true,"count":3}` HTTP 200
3. Supabase-Query: Session-Zeile mit allen Feldern vorhanden, alle 3 Events mit korrektem JSONB-`data` in `tracking_events`
4. Test-Daten danach per `DELETE` entfernt (damit das Dashboard später nicht verfälscht wird)

**Status Phase 1: abgeschlossen.** Tracking ist live, sobald ein echter Besucher Consent gibt.

**Nächste Schritte (Phase 2) weiterhin offen:**
- Admin-Dashboard
- Fake-Daten-Seeder
- Datenschutzerklärung um Tracking-Abschnitt ergänzen

---

## [#log-013] — 2026-04-21, nachmittags

**Behavior-Tracking Phase 2: Fake-Seeder, Admin-Dashboard (HTTP Basic Auth), Datenschutz-Abschnitt.**

Nach dem grünen Licht von Steffi („Option 1 reicht") für HTTP Basic Auth habe ich alle drei Phase-2-Punkte umgesetzt.

### 1. Fake-Seeder (`scripts/seed-tracking.mjs`)

Plain-Node-ES-Module, keine extra Dependencies nötig (Supabase-JS ist ohnehin im Projekt, `.env.local` wird per Regex geparst). Generiert:

- **400 Sessions** über 30 Tage, verteilt mit Werktags-/Bürozeiten-Bias (70% 9–17 Uhr, 20% abends, 10% Rest; Wochenenden stark reduziert)
- **2072 Events** (742 pageviews + Scroll-Tiefen + Klicks + Formular-Funnels + time_on_page)
- **Realistische Gewichtung:** Homepage, Leistungen, /kontakt und /anfrage stark vertreten; Pflichtseiten wie /impressum/datenschutz klein
- **Referrer-Verteilung:** 50% Google, 30% direct, Rest Bing/DDG/LinkedIn/Facebook/Ecosia/Handwerk.de/Bau-Portal
- **6 User-Agent-Profile** (Win/Mac Desktop, iPhone, Android, iPad) mit Prefix `fake-seed-` als Cleanup-Marker
- **15% UTM-Tagging** (Google Ads, Facebook Social, Newsletter)

Cleanup über den UA-Prefix:
```sql
DELETE FROM tracking_events WHERE session_id IN (SELECT session_id FROM tracking_sessions WHERE user_agent LIKE 'fake-seed-%');
DELETE FROM tracking_sessions WHERE user_agent LIKE 'fake-seed-%';
```

### 2. Admin-Dashboard (`/intern`)

**Auth-Schicht — `proxy.ts`:** Wichtiger Next.js-16-Fund unterwegs: Die Datei heißt nicht mehr `middleware.ts`, sondern `proxy.ts` (Funktion `proxy()` statt `middleware()`). Die Docs unter `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md` waren eindeutig. Implementierung: HTTP Basic Auth, Expected User/Pass aus `DASHBOARD_USER`/`DASHBOARD_PASS` in `.env.local`, Matcher auf `/intern/:path*` und `/api/intern/:path*`. Bei Miss 401 mit `WWW-Authenticate: Basic realm="SIG Intern"` — Browser zeigt Standard-Dialog.

Zugangsdaten (vorläufig, bitte später ändern): `steffi` / `[Dashboard-Passwort entfernt]`.

**Dashboard — `app/intern/page.tsx`:** Server Component, lädt alle Sessions + Events der letzten 30 Tage mit service_role-Key. Bei `tracking_events`-Query musste ich **manuell paginieren** (500er Batches in `range(from, to)`), weil Supabase-JS Default-Page-Size 1000 ist und wir schon mit den 2072 Fake-Events drüber liegen — bei echtem Traffic später erst recht. Ohne Pagination wären Pageviews und Funnel deutlich zu niedrig angezeigt worden.

Der Dashboard-Inhalt:

- **8 KPI-Kacheln:** Sessions 24h / 7d / 30d, Pageviews 30d, Form-Starts, Form-Submits, Submit-Rate, Ø Sessions pro Tag
- **Balken-Chart:** Sessions pro Tag (30 Tage) mit Hover-Zahl, reine CSS-Divs, keine Chart-Library
- **Top-Seiten (15):** Pfad, Pageviews, Ø Scroll-Tiefe, Ø Verweildauer
- **Top-Referrer (10):** Host, Sessions, %-Anteil
- **UTM-Kampagnen:** Source/Medium/Campaign, Sessions (leer-State wenn keine)
- **Formular-Funnel:** kontakt/anfrage/bewerbung, Starts/Submits/Rate
- **Letzte 20 Sessions:** Zeit, Landing, Referrer, Browser, OS (UA wird per Regex geparst — simpel, ohne Library)

Helpers inline: `hostOfReferrer()`, `parseUA()`, `fmtDate()`, `fmtDuration()`. Keine neuen Komponenten-Dateien, alles in einer 300-Zeilen-Page.

**Layout `app/intern/layout.tsx`:** Minimal, setzt `robots: noindex` und einen eigenen hellgrauen Hintergrund. Header/Footer/CookieBanner des Root-Layouts bleiben sichtbar — das ist pragmatisch vertretbar (Steffi kommt als Admin selten hier rein). Wenn das später stört, lässt sich das via Route Groups (`(site)` vs `(intern)`) refactoren.

**Tracker-Ausschluss:** Damit Admin-Aufrufe das Dashboard nicht verfälschen, habe ich in `components/Tracker.tsx` einen Guard eingebaut: `enqueue()` verwirft Events auf `/intern`-Pfaden, `initSession()` macht keinen Init-Call, wenn die aktuelle Seite mit `/intern` anfängt. Wichtig: Der Guard musste *innerhalb* der Callbacks liegen, nicht als Early Return vor den useRef-Hooks — React-Rules-of-Hooks verbietet das.

### 3. Datenschutzerklärung (`app/datenschutz/page.tsx`)

Neuer Abschnitt **7. Reichweitenanalyse (anonymes Besucher-Tracking)** eingefügt (alter Abschnitt 7 „Datensicherheit" ist jetzt 8). Vier Unterblöcke:

- **Was wir erfassen:** Seiten, Scroll-Tiefe, Klicks, Formular-Interaktionen (ohne Werte!), Verweildauer, Referrer, UTM, Browser/OS/Sprache/Zeitzone/Bildschirmgröße
- **Was wir NICHT erfassen:** keine IP, keine Wiedererkennungs-Cookies, kein Fingerprinting, keine Formular-Werte, keine Weitergabe
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. a DSGVO (Einwilligung), Widerruf jederzeit möglich
- **Speicherung:** Supabase (Verweis auf Abschnitt 5), Aufbewahrungsfrist als TODO (Empfehlung 12 Monate)

Checkliste am Ende der Seite um einen neuen Punkt ergänzt („Tracking: Aufbewahrungsfrist festlegen").

### Verifikation

- `curl -u steffi:[Dashboard-Passwort entfernt] http://localhost:3000/intern` → 200, ~138 kB HTML, KPIs korrekt (Sessions30: 390, Pageviews30: 727, Form-Submit-Rate: 73%)
- `curl http://localhost:3000/intern` ohne Auth → 401 mit `WWW-Authenticate`
- `curl http://localhost:3000/datenschutz` → 200, neuer Abschnitt 7 vollständig sichtbar

### Offen / Nice-to-have

- Dashboard-Passwort sollte Steffi auf einen persönlichen Wert ändern (aktuell platzhalterhaftes `[Dashboard-Passwort entfernt]`)
- Auto-Cleanup älterer Tracking-Daten (z.B. pg_cron Job: „DELETE WHERE created_at < now() - interval '12 months'")
- Route Groups für sauberen Admin-Layout ohne Website-Header/Footer — pragmatisch verschoben

---

## [#log-014] — 2026-04-21, nachmittags

**Erster Netlify-Deploy: Staging-Subdomain `sig-geruestbau-uebung.netlify.app` ist live.**

Steffi wollte die Website zum Üben auf Netlify-Subdomain veröffentlichen. Produktive Umstellung von `siggeruestbau.de` bewusst nicht heute — DSGVO-Bewertung (US-Hoster + AVV) steht vor dem echten Livegang.

### Phase 1: Lokaler Build-Test und Commit

- `npm run build` lokal erfolgreich durchgelaufen (31 Seiten, Next.js 16.2.2, Proxy erkannt)
- `.gitignore` um `.netlify` ergänzt, `netlify.toml` angelegt (`command = npm run build`, `publish = .next`, `NODE_VERSION = 20`)
- Git-User lokal konfiguriert (`user.name`, `user.email` als `--local`, nicht global)
- Alles committet (54 Dateien, 7510 Zeilen) auf Branch `master`

### Phase 2: Deploy-Versuch via Netlify CLI (Weg A) — gescheitert

Geplant war schnelles Direkt-Deploy ohne GitHub-Umweg:
1. `npx netlify-cli login` über Browser-OAuth → ok (Steffi → `Steffi Maaßen`)
2. `netlify sites:create --name sig-geruestbau-uebung --account-slug s-maassen` → Site angelegt, Project-ID `251f2e41-efb1-49db-8afc-e0b8c1f8e281`
3. 5 Env-Vars per `netlify env:set` gesetzt (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DASHBOARD_USER`, `DASHBOARD_PASS`)
4. `netlify deploy --build --prod` → **Fehler**: Der Netlify-Next.js-Adapter konnte den Proxy (HTTP Basic Auth) **auf Windows mit Leerzeichen im Pfad** nicht als Edge Function bundeln. Fehlermeldung zeigt einen kaputt zusammengesetzten Doppelpfad (`file:///Programmieren/SIG%20Website/sig-website/D:/Programmieren/SIG%20Website/sig-website/...`). Bekanntes Issue mit `@netlify/plugin-nextjs` + Windows-Space-Pfaden.

### Phase 3: Umschwenk auf Weg B (GitHub) — funktioniert

Auf Linux (Netlify-Build-Server) tritt das Pfad-Problem nicht auf.

1. Steffi legte privates GitHub-Repo `SIGSteffi/Website-SIG-bung` an (Umlaut „Ü" in „Übung" wurde vom GitHub-URL-Slugger weggeschnitten — Name bleibt halt so, für Übungs-Zwecke OK)
2. `git remote add origin ... && git branch -M main && git push -u origin main` — Browser-Auth via Windows Git Credential Manager, Push erfolgreich
3. In Netlify-UI: „Continuous Deployment → Link to an existing repository → GitHub → Autorize → Repo auswählen → Branch `main`"
4. Netlify erkannte Build-Settings aus `netlify.toml` automatisch und startete den ersten Build

**Build-Ergebnis:** `state: ready` nach 44 Sekunden, keine Fehler. Deploy-URL: https://sig-geruestbau-uebung.netlify.app

### Verifikation (Live)

- `GET /` → 200, 143 kB HTML
- `GET /kontakt` → 200
- `GET /intern` ohne Auth → 401 (Basic-Auth-Prompt)
- `GET /intern` mit Creds → 200 (Dashboard mit allen KPIs)
- `POST /api/track` → 200, `{"success":true}` — Tracking-API funktioniert auch in Prod
- Test-Session danach per `DELETE` entfernt

### Konsequenzen

- **Auto-Deploy aktiv:** Jeder Push nach `main` triggert einen neuen Build. Kein manuelles Deployen mehr nötig.
- **Wissen für später:** Der CLI-Deploy-Weg auf Windows mit Space-Pfaden scheitert am Edge-Function-Bundling. Alternative für lokale Deploys wäre ein Projekt-Pfad ohne Leerzeichen.

### Offen (über Übungs-Status hinaus)

- DSGVO-Dokumentation Netlify (US-Hoster, AVV, EU-US Data Privacy Framework) — vor dem echten Livegang
- Domain-Umstellung `siggeruestbau.de` → Netlify — erst nach finalem Content-Check und DSGVO-Freigabe
- Funktions-Region von US-East (Ohio) auf EU wechseln (möglich in Netlify Pro; Gratis-Plan ist US)

---
