# Entscheidungen — SIG Website (Next.js)

Kurze, knappe Entscheidungen mit Verweis auf den Log-Eintrag für den vollen Kontext.

## Entscheidungen

| Nr | Datum | Entscheidung | Referenz |
|----|-------|-------------|----------|
| [#d-001] | 2026-04-20 | Eigenes Wissensmanagement für das Next.js-Website-Projekt — getrennt vom Haupt-Log in `SIG_Geruestbau/`. Große Teilprojekte bekommen eigene log/learnings/decisions | [#log-001] |
| [#d-002] | 2026-04-20 | Eigenes Supabase-Projekt für die Website (`dazqmifrnoeiaiacqmig`) — getrennt vom DMS, damit öffentliche Formular-Daten und interne Dokumenten-DB nicht vermischt werden | [#log-002] |
| [#d-003] | 2026-04-20 | Corporate-Farben in Theme-Variablen definiert: sig-navy `#081c3f`, sig-blue `#0095eb` (+ dark/light/50/100-Shades). Akzentfarbe der Website komplett von Tailwind-Orange auf SIG-Blau umgestellt | [#log-003] |
| [#d-004] | 2026-04-20 | Logo liegt zentral in `public/logo.png` — Next.js `<Image>` mit `brightness-0 invert` für die Darstellung auf dunklen Hintergründen, statt zweite Logo-Variante in Weiß zu pflegen | [#log-003] |
| [#d-005] | 2026-04-20 | Finale SIG-Akzentfarbe: `#2596be` (statt zunächst `#0095eb`) — auf Basis von Steffis CI-Referenz | [#log-004] |
| [#d-006] | 2026-04-20 | Header durchgehend mit leicht weißem Hintergrund (`bg-white/90`) statt transparent-über-Hero. Grund: Navy-Logo ist damit immer lesbar, kein zweifarbiger Invert-Trick nötig | [#log-005] |
| [#d-007] | 2026-04-20 | Logo über `<img>` statt `next/image` einbinden, bis der Rendering-Bug in Turbopack/Next.js 16 behoben ist | [#log-005] |
| [#d-008] | 2026-04-20 | Inhalte werden 1:1 aus der produktiven Website www.siggeruestbau.de übernommen (Stammdaten, Öffnungszeiten, Slogan). Kein eigenes Marketing-Texting, bis die Grundausstattung live ist | [#log-006] |
| [#d-009] | 2026-04-20 | Datenschutz-TODOs für Hosting-Anbieter, AVV und Google-Fonts bleiben offen — werden erst nach Hosting-Entscheidung und rechtsfachlicher Prüfung finalisiert | [#log-006] |
| [#d-010] | 2026-04-20 | „Angebot innerhalb von 24 Stunden" wird auf der gesamten Website nicht mehr kommuniziert, da operativ nicht durchhaltbar. Ersetzt durch „zeitnah" | [#log-008] |
| [#d-011] | 2026-04-20 | SIG ist ausschließlich in Thüringen tätig — alle Formulierungen wie „überregional" / „darüber hinaus" wurden entfernt | [#log-008] |
| [#d-012] | 2026-04-20 | Visueller Quick-Win mit Unsplash-Stockfotos (Gerüstbau-Thema) bis eigene Baustellenfotos vorliegen — eingebunden als einfache `<img>`-Tags mit URL-Query-Parametern für Größe/Qualität | [#log-008] |
| [#d-013] | 2026-04-21 | Hero-Bild für Unterseiten zentral über `PageHero image`-Prop, durchgereicht via `LeistungTemplate heroImage`. Ein Style-Ort, 11 Seiten nur mit URL ergänzt. Duplikate unter 5 Unsplash-IDs in Kauf genommen, bis echte SIG-Fotos da sind | [#log-010] |
| [#d-014] | 2026-04-21 | Für jedes Supabase-Projekt eigener MCP-Server (Namen: `supabase` = DMS, `supabase-website` = Website). Kein Umkonfigurieren einer einzelnen Verbindung — zwei parallele Server sind klarer und sicherer vor DDL-Fehlschüssen in die falsche DB | [#log-012] |
| [#d-015] | 2026-04-21 | Internes Dashboard unter `/intern` mit HTTP Basic Auth über `proxy.ts`. Einfachster praktikabler Schutz, kein User-System nötig, Passwort in `.env.local` (`DASHBOARD_USER`, `DASHBOARD_PASS`). Reversibel, wenn wir später auf Magic Link / OAuth umsteigen wollen | [#log-013] |
| [#d-016] | 2026-04-21 | Fake-Daten-Seeder als standalone Node-Script (`scripts/seed-tracking.mjs`, keine extra Deps). Markiert alle Fake-Daten per `user_agent`-Prefix `fake-seed-` für späteren zielgenauen Cleanup | [#log-013] |
| [#d-017] | 2026-04-21 | `/intern`-Traffic wird vom Tracker nicht erfasst. Guard sitzt im Client-Tracker (`enqueue`/`initSession`), damit Admin-Aufrufe die Statistik nicht verfälschen | [#log-013] |
| [#d-018] | 2026-04-21 | Erster Deploy auf Netlify-Subdomain `sig-geruestbau-uebung.netlify.app` (Übungs-Umgebung). Produktive Domain `siggeruestbau.de` bewusst nicht umgestellt — erst nach DSGVO-Bewertung (US-Hoster, AVV, EU-US Data Privacy Framework) und rechtlicher Abnahme | [#log-014] |
| [#d-019] | 2026-04-21 | Deploy-Weg: GitHub-Repo `SIGSteffi/Website-SIG-bung` + Netlify-Auto-Deploy. Lokaler Netlify-CLI-Deploy scheitert an Windows-Pfad mit Leerzeichen — GitHub-Weg umgeht das und gibt zusätzlich Push-basierte CI/CD | [#log-014] |
