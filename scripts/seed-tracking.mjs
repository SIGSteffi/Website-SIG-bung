// Fake-Daten-Seeder für Behavior-Tracking
// Ausführen: node scripts/seed-tracking.mjs
//
// Markiert alle erzeugten Sessions mit user_agent-Prefix "fake-seed-",
// damit sie später per SQL zielgenau gelöscht werden können:
//   DELETE FROM tracking_events WHERE session_id IN (SELECT session_id FROM tracking_sessions WHERE user_agent LIKE 'fake-seed-%');
//   DELETE FROM tracking_sessions WHERE user_agent LIKE 'fake-seed-%';

import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

// ── .env.local laden ─────────────────────────────────────────────────────────
const envText = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
const env = {};
for (const line of envText.split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
  if (m) env[m[1]] = m[2].replace(/^"|"$/g, "");
}

const SUPABASE_URL = env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = env.SUPABASE_SERVICE_ROLE_KEY;
if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error("NEXT_PUBLIC_SUPABASE_URL oder SUPABASE_SERVICE_ROLE_KEY fehlt in .env.local");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY);

// ── Konfiguration ────────────────────────────────────────────────────────────
const TOTAL_SESSIONS = 400;
const DAYS_BACK = 30;

const PAGES = [
  { path: "/",                              weight: 100, title: "SIG Gerüstbau — Startseite" },
  { path: "/leistungen",                    weight: 55,  title: "Leistungen" },
  { path: "/leistungen/fassadengerueste",   weight: 35,  title: "Fassadengerüste" },
  { path: "/leistungen/raumgerueste",       weight: 20,  title: "Raumgerüste" },
  { path: "/leistungen/aufzuege",           weight: 15,  title: "Aufzüge" },
  { path: "/leistungen/treppentuerme",      weight: 12,  title: "Treppentürme" },
  { path: "/leistungen/vermietung",         weight: 18,  title: "Vermietung" },
  { path: "/leistungen/fahrgerueste",       weight: 10,  title: "Fahrgerüste" },
  { path: "/leistungen/wetterschutzdaecher",weight: 8,   title: "Wetterschutzdächer" },
  { path: "/leistungen/fluchttreppen",      weight: 6,   title: "Fluchttreppen" },
  { path: "/leistungen/bauzaeune",          weight: 8,   title: "Bauzäune" },
  { path: "/leistungen/sonderkonstruktionen", weight: 5, title: "Sonderkonstruktionen" },
  { path: "/leistungen/fussgaengertunnel",  weight: 4,   title: "Fußgängertunnel" },
  { path: "/referenzen",                    weight: 25,  title: "Referenzen" },
  { path: "/unternehmen",                   weight: 30,  title: "Unternehmen" },
  { path: "/team",                          weight: 15,  title: "Team" },
  { path: "/einsatzgebiet",                 weight: 10,  title: "Einsatzgebiet" },
  { path: "/karriere",                      weight: 20,  title: "Karriere" },
  { path: "/kontakt",                       weight: 40,  title: "Kontakt" },
  { path: "/anfrage",                       weight: 18,  title: "Anfrage" },
  { path: "/faq",                           weight: 8,   title: "FAQ" },
  { path: "/downloads",                     weight: 5,   title: "Downloads" },
  { path: "/impressum",                     weight: 6,   title: "Impressum" },
  { path: "/datenschutz",                   weight: 4,   title: "Datenschutz" },
];

const REFERRERS = [
  { url: "https://www.google.com/",       weight: 50 },
  { url: null,                            weight: 30 }, // direct
  { url: "https://www.bing.com/",         weight: 5 },
  { url: "https://duckduckgo.com/",       weight: 3 },
  { url: "https://www.linkedin.com/",     weight: 3 },
  { url: "https://www.facebook.com/",     weight: 3 },
  { url: "https://www.ecosia.org/",       weight: 2 },
  { url: "https://www.handwerk.de/",      weight: 2 },
  { url: "https://www.bau-portal.com/",   weight: 2 },
];

const UTM_CAMPAIGNS = [
  { source: "google",   medium: "cpc",    campaign: "fassade-erfurt",      weight: 8 },
  { source: "google",   medium: "cpc",    campaign: "geruestbau-thueringen", weight: 5 },
  { source: "facebook", medium: "social", campaign: "karriere-fruehjahr",  weight: 3 },
  { source: "newsletter", medium: "email", campaign: "fruehjahrsaktion-2026", weight: 2 },
];

const USER_AGENTS = [
  // Desktop Chrome
  "fake-seed-Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0 Safari/537.36",
  // Desktop Firefox
  "fake-seed-Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:128.0) Gecko/20100101 Firefox/128.0",
  // Desktop Safari (Mac)
  "fake-seed-Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/605.1.15 Version/17.5 Safari/605.1.15",
  // iPhone
  "fake-seed-Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 Version/17.5 Mobile/15E148 Safari/604.1",
  // Android
  "fake-seed-Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36",
  // iPad
  "fake-seed-Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 Version/17.5 Mobile/15E148 Safari/604.1",
];

const SCREEN_PROFILES = [
  { sw: 1920, sh: 1080, vw: 1280, vh: 720, weight: 35 }, // Desktop FullHD
  { sw: 2560, sh: 1440, vw: 1680, vh: 900, weight: 15 }, // Desktop WQHD
  { sw: 1440, sh: 900,  vw: 1280, vh: 720, weight: 10 }, // MacBook Air
  { sw: 375,  sh: 812,  vw: 375,  vh: 667, weight: 25 }, // iPhone
  { sw: 414,  sh: 896,  vw: 414,  vh: 780, weight: 10 }, // Android large
  { sw: 1024, sh: 1366, vw: 1024, vh: 1200, weight: 5  }, // iPad
];

// ── Helper ───────────────────────────────────────────────────────────────────
function pickWeighted(items) {
  const total = items.reduce((s, x) => s + x.weight, 0);
  let r = Math.random() * total;
  for (const x of items) {
    r -= x.weight;
    if (r <= 0) return x;
  }
  return items[items.length - 1];
}
function rand(min, max) { return Math.random() * (max - min) + min; }
function randInt(min, max) { return Math.floor(rand(min, max + 1)); }

// Zeitpunkt: Werktag 9-18 Uhr bevorzugt, weniger Abends, selten nachts/WE
function randomTimestamp() {
  const now = new Date();
  const daysBack = Math.random() * DAYS_BACK;
  const d = new Date(now.getTime() - daysBack * 24 * 60 * 60 * 1000);

  // Weekend-Penalty (Sa=6, So=0): 65% Chance weiterzuschieben
  const dow = d.getDay();
  if ((dow === 0 || dow === 6) && Math.random() < 0.65) {
    d.setDate(d.getDate() - dow); // auf Montag vorher schieben (geht nie über 30d hinaus wenn wir max-clampen, ist aber eh gefaked)
  }

  // Stunden-Gewichtung
  const r = Math.random();
  let hour;
  if (r < 0.70)      hour = randInt(9, 17);   // Arbeitszeiten
  else if (r < 0.90) hour = randInt(18, 22);  // Abends
  else               hour = randInt(0, 23);   // Rest
  d.setHours(hour, randInt(0, 59), randInt(0, 59), 0);

  return d;
}

// ── Generierung ──────────────────────────────────────────────────────────────
const sessionRows = [];
const eventRows = [];
let totalPageviews = 0;

for (let i = 0; i < TOTAL_SESSIONS; i++) {
  const session_id = `fake-${randomUUID()}`;
  const startTs = randomTimestamp();
  const ua = USER_AGENTS[randInt(0, USER_AGENTS.length - 1)];
  const screen = pickWeighted(SCREEN_PROFILES);
  const referrer = pickWeighted(REFERRERS).url;
  const landing = pickWeighted(PAGES);

  // 15% Chance auf UTM
  const utm = Math.random() < 0.15 ? pickWeighted(UTM_CAMPAIGNS) : null;

  sessionRows.push({
    session_id,
    created_at: startTs.toISOString(),
    landing_page: landing.path,
    referrer,
    user_agent: ua,
    screen_width: screen.sw,
    screen_height: screen.sh,
    viewport_width: screen.vw,
    viewport_height: screen.vh,
    language: Math.random() < 0.95 ? "de-DE" : "en-US",
    timezone: "Europe/Berlin",
    utm_source: utm?.source ?? null,
    utm_medium: utm?.medium ?? null,
    utm_campaign: utm?.campaign ?? null,
    utm_term: null,
    utm_content: null,
  });

  // ── Events dieser Session ─────────────────────────────────────────────────
  let ts = startTs.getTime();
  const path0 = landing.path;
  const visited = [path0];

  // 1) Erster Pageview
  eventRows.push({
    session_id,
    created_at: new Date(ts).toISOString(),
    event_type: "pageview",
    path: path0,
    data: { title: landing.title, search: "" },
  });
  totalPageviews++;

  // Scroll-Depth für die erste Seite (70% erreichen 25%, davon 70% 50%, davon 60% 75%, davon 50% 100%)
  const thresholds = [25, 50, 75, 100];
  let scrollProb = 0.70;
  for (const d of thresholds) {
    if (Math.random() < scrollProb) {
      ts += randInt(2000, 8000);
      eventRows.push({
        session_id,
        created_at: new Date(ts).toISOString(),
        event_type: "scroll_depth",
        path: path0,
        data: { depth: d },
      });
      scrollProb *= d === 25 ? 0.70 : d === 50 ? 0.60 : 0.50;
    } else break;
  }

  // 30% Chance auf Klick auf der ersten Seite
  if (Math.random() < 0.30) {
    ts += randInt(3000, 12000);
    eventRows.push({
      session_id,
      created_at: new Date(ts).toISOString(),
      event_type: "click",
      path: path0,
      data: { tag: "a", text: "Mehr erfahren", href: "#", cta: null },
    });
  }

  // Folge-Pageviews: 60% besuchen mind. eine weitere Seite
  let pageCount = 1;
  while (Math.random() < (pageCount === 1 ? 0.60 : pageCount === 2 ? 0.40 : 0.20) && pageCount < 6) {
    const next = pickWeighted(PAGES);
    if (visited.includes(next.path)) break;
    visited.push(next.path);
    pageCount++;

    ts += randInt(8000, 45000);
    eventRows.push({
      session_id,
      created_at: new Date(ts).toISOString(),
      event_type: "pageview",
      path: next.path,
      data: { title: next.title, search: "" },
    });
    totalPageviews++;

    // einfacherer Scroll auf Folge-Seiten
    if (Math.random() < 0.50) {
      ts += randInt(2000, 8000);
      eventRows.push({
        session_id,
        created_at: new Date(ts).toISOString(),
        event_type: "scroll_depth",
        path: next.path,
        data: { depth: Math.random() < 0.6 ? 25 : 50 },
      });
    }
  }

  // Formular-Funnel: 8% der Sessions, die mind. auf /kontakt oder /anfrage waren
  const formPath = visited.find((p) => p === "/kontakt" || p === "/anfrage" || p === "/karriere");
  if (formPath && Math.random() < 0.25) {
    const formId = formPath === "/kontakt" ? "kontakt" : formPath === "/anfrage" ? "anfrage" : "bewerbung";
    ts += randInt(5000, 20000);
    eventRows.push({
      session_id,
      created_at: new Date(ts).toISOString(),
      event_type: "form_start",
      path: formPath,
      data: { form_id: formId },
    });
    // Feld-Fokus-Events
    const fields = formPath === "/karriere"
      ? ["name", "email", "telefon", "nachricht"]
      : ["name", "email", "telefon", "nachricht"];
    for (const f of fields) {
      ts += randInt(1500, 6000);
      eventRows.push({
        session_id,
        created_at: new Date(ts).toISOString(),
        event_type: "form_field",
        path: formPath,
        data: { form_id: formId, name: f, type: f === "nachricht" ? "textarea" : "text" },
      });
    }
    // 60% submitten
    if (Math.random() < 0.60) {
      ts += randInt(2000, 8000);
      eventRows.push({
        session_id,
        created_at: new Date(ts).toISOString(),
        event_type: "form_submit",
        path: formPath,
        data: { form_id: formId },
      });
    }
  }

  // time_on_page am Ende
  const sessionMs = ts - startTs.getTime() + randInt(1000, 5000);
  eventRows.push({
    session_id,
    created_at: new Date(ts + randInt(500, 2000)).toISOString(),
    event_type: "time_on_page",
    path: visited[visited.length - 1],
    data: { ms: sessionMs },
  });
}

console.log(`Generiert: ${sessionRows.length} Sessions, ${eventRows.length} Events (davon ${totalPageviews} pageviews)`);

// ── Insert in Supabase ───────────────────────────────────────────────────────
const chunks = (arr, n) => {
  const out = [];
  for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n));
  return out;
};

console.log("Inserte Sessions...");
for (const batch of chunks(sessionRows, 200)) {
  const { error } = await supabase.from("tracking_sessions").insert(batch);
  if (error) { console.error("Session-Insert-Fehler:", error); process.exit(1); }
}

console.log("Inserte Events...");
for (const [idx, batch] of chunks(eventRows, 500).entries()) {
  const { error } = await supabase.from("tracking_events").insert(batch);
  if (error) { console.error(`Event-Batch ${idx}-Fehler:`, error); process.exit(1); }
  process.stdout.write(`  Batch ${idx + 1}/${Math.ceil(eventRows.length / 500)} ok\r`);
}
console.log("\nFertig.");
