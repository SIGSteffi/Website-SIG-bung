# Learnings — SIG Website (Next.js)

Kurze, knappe Erkenntnisse mit Verweis auf den Log-Eintrag, wo die ganze Geschichte steht.

## Learnings

| Nr | Datum | Learning | Referenz |
|----|-------|----------|----------|
| [#l-001] | 2026-04-20 | Next.js 16 hat Breaking Changes — vor jeder Code-Änderung die Docs unter `node_modules/next/dist/docs/` konsultieren (Hinweis aus `AGENTS.md`) | [#log-001] |
| [#l-002] | 2026-04-20 | Claude's `TaskStop` beendet nur das Tool-Handle, nicht den Node-Prozess. Bei Port-Konflikten: `taskkill //PID <pid> //F` (Windows) am echten Prozess | [#log-002] |
| [#l-003] | 2026-04-20 | API-Routes mit `SUPABASE_SERVICE_ROLE_KEY` umgehen RLS — richtiger Ansatz für Formulare, die anonym abgesendet werden und deren Daten nur intern sichtbar sein sollen | [#log-002] |
| [#l-004] | 2026-04-20 | Tailwind v4 `@theme inline { --color-X: ... }` erzeugt automatisch utilities wie `bg-X`, `text-X`, `border-X` — keine separate Config-Datei nötig | [#log-003] |
| [#l-005] | 2026-04-20 | Bei sed-Replacements mit überlappenden Prefixen IMMER längere Patterns zuerst ersetzen (`orange-500` vor `orange-50`), sonst trifft der kürzere den Substring im längeren | [#log-003] |
| [#l-006] | 2026-04-20 | Einfarbige Logos auf dunklen Hintergründen sichtbar machen: `brightness-0 invert` (Tailwind) verwandelt jede Farbe in Weiß — spart eine zweite Logo-Variante | [#log-003] |
| [#l-007] | 2026-04-20 | Farben zentral in `@theme inline` definieren zahlt sich aus: CI-Korrekturen brauchen nur eine Datei-Änderung, keine Component-Refactors | [#log-004] |
| [#l-008] | 2026-04-20 | Next.js 16 + Turbopack + `next/image` hatte in dieser Codebase einen Rendering-Bug: Bild war im DOM korrekt, aber visuell unsichtbar. Workaround: normales `<img>`-Tag mit Inline-Style für Größe + `display: block` | [#log-005] |
| [#l-009] | 2026-04-20 | Beim Debuggen „unsichtbarer" Elemente: Debug-Rahmen (`border-4 border-red-500 bg-yellow-200`) am Container zeigt sofort, ob es ein Positioning/Layout-Problem oder ein Rendering-Problem ist | [#log-005] |
| [#l-010] | 2026-04-20 | WebFetch eignet sich gut, um Stammdaten einer bestehenden Website strukturiert zu extrahieren — das AI-Modell erfasst Adresse, Telefon, Impressum-Daten zuverlässig, wenn man die Felder explizit anfragt | [#log-006] |
| [#l-011] | 2026-04-20 | Unsplash-Direkt-URLs (`https://images.unsplash.com/photo-<ID>?w=…&q=…&auto=format&fit=crop`) sind stabil und ohne API-Key nutzbar — Query-Parameter machen Unsplash CDN zum On-the-fly-Resizer | [#log-008] |
| [#l-012] | 2026-04-20 | Externe Bild-URLs funktionieren mit normalem `<img>` out-of-the-box — `next/image` würde zusätzlich `images.remotePatterns` in `next.config.ts` verlangen | [#log-008] |
| [#l-013] | 2026-04-21 | Hintergrundbild in einer Section: äußeres `<section class="relative overflow-hidden">`, `<img class="absolute inset-0 w-full h-full object-cover">` darunter, Gradient-Overlay darüber, Content in `<div class="relative">` damit es auf oberster Ebene landet | [#log-010] |
| [#l-014] | 2026-04-21 | Mehrere Supabase-Projekte: pro Projekt einen eigenen MCP-Server in `.claude.json` / `.mcp.json` mit `project_ref=<id>` in der URL. Vor jedem `apply_migration` / `execute_sql` mit `get_project_url` verifizieren, welches Projekt man gerade bedient — sonst landet DDL in der falschen DB | [#log-012] |
| [#l-015] | 2026-04-21 | Supabase-MCP-OAuth mit „Unrecognized client_id": ein zweiter `authenticate`-Aufruf generiert frische Client-Credentials. Auth wird nach erfolgreicher Autorisierung sofort wirksam — kein Claude-Code-Neustart nötig | [#log-012] |
| [#l-016] | 2026-04-21 | Next.js 16 Breaking Change: `middleware.ts` heißt jetzt `proxy.ts`, exportierte Funktion `proxy()` statt `middleware()`. Codemod: `npx @next/codemod@canary middleware-to-proxy .`. Runtime ist Node.js default, `runtime`-Config im Proxy ist verboten | [#log-013] |
| [#l-017] | 2026-04-21 | Supabase-JS default Page-Size ist 1000 Zeilen — bei mehr Daten `.range(from, to)` manuell paginieren, sonst werden Rest-Daten stillschweigend abgeschnitten (bei uns: 727 statt 354 pageviews nach dem Fix) | [#log-013] |
| [#l-018] | 2026-04-21 | React Rules of Hooks: Early Return vor den `useRef/useEffect`-Aufrufen ist verboten. Pfad-abhängige Tracker-Logik stattdessen *innerhalb* der Callbacks (`enqueue`, `initSession`) prüfen — Hook-Reihenfolge bleibt stabil | [#log-013] |
| [#l-019] | 2026-04-21 | Fake-Daten-Seeder für Supabase: plain Node-Script (`.mjs`), `.env.local` manuell parsen (3 Zeilen Regex), `@supabase/supabase-js` direkt nutzen, Batch-Insert mit 500er-Chunks. Keine extra Dep nötig. Cleanup-Marker (z.B. `user_agent LIKE 'fake-seed-%'`) mitdenken | [#log-013] |
| [#l-020] | 2026-04-21 | `@netlify/plugin-nextjs` scheitert beim lokalen `netlify deploy --build` auf Windows, wenn der Projekt-Pfad ein Leerzeichen enthält — das Edge-Function-Bundle wird mit einem kaputten Doppelpfad gesucht. Workaround: Deploy über GitHub-Push, dann baut Netlify auf Linux. Alternativ: Projekt in einen Pfad ohne Leerzeichen verschieben | [#log-014] |
| [#l-021] | 2026-04-21 | Netlify-CLI-Login ist Ticket-basiert: `netlify-cli login` liefert eine `authorize`-URL + Ticket-ID, man klickt im Browser „Authorize", dann `netlify-cli login --check <ticket-id>` bestätigt die Session. Kein Restart nötig | [#log-014] |
| [#l-022] | 2026-04-21 | Netlify-Gratis-Plan: Functions-Region ist per Default US-East (Ohio). Für EU-Hosting braucht man Pro-Plan. Relevant bei DSGVO-Bewertung vor produktivem Einsatz | [#log-014] |
