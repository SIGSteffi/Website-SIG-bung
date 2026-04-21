-- SIG Gerüstbau — Behavior-Tracking Schema
-- Diese SQL-Datei im Supabase SQL-Editor ausführen (zusätzlich zu supabase-schema.sql).
-- Zweck: Anonymes Besucher-Tracking (Seitenaufrufe, Scrollverhalten, Klicks, Formular-Interaktionen).
-- Einwilligung: nur mit Cookie-Consent "accepted". Kein IP-Log, keine personenbezogenen Daten.

-- ── Sessions ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tracking_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now(),
  session_id TEXT NOT NULL UNIQUE,       -- vom Client generierte UUID (localStorage)
  landing_page TEXT,
  referrer TEXT,                          -- document.referrer
  user_agent TEXT,                        -- nur Klartext, kein Fingerprint
  screen_width INTEGER,
  screen_height INTEGER,
  viewport_width INTEGER,
  viewport_height INTEGER,
  language TEXT,                          -- navigator.language
  timezone TEXT,                          -- Intl.DateTimeFormat().resolvedOptions().timeZone
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  utm_term TEXT,
  utm_content TEXT
);

-- ── Events ───────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tracking_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now(),
  session_id TEXT NOT NULL,               -- lose gekoppelt an tracking_sessions.session_id
  event_type TEXT NOT NULL,               -- pageview, scroll_depth, click, form_start, form_field, form_submit, time_on_page
  path TEXT,                              -- window.location.pathname zur Zeit des Events
  data JSONB                              -- event-spezifische Nutzdaten
);

-- ── Row Level Security ───────────────────────────────────────────────────────
ALTER TABLE tracking_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracking_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "service_role_only_tracking_sessions" ON tracking_sessions
  FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "service_role_only_tracking_events" ON tracking_events
  FOR ALL USING (auth.role() = 'service_role');

-- ── Indizes ──────────────────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS tracking_sessions_created_idx ON tracking_sessions (created_at DESC);
CREATE INDEX IF NOT EXISTS tracking_sessions_referrer_idx ON tracking_sessions (referrer);
CREATE INDEX IF NOT EXISTS tracking_events_session_idx ON tracking_events (session_id);
CREATE INDEX IF NOT EXISTS tracking_events_created_idx ON tracking_events (created_at DESC);
CREATE INDEX IF NOT EXISTS tracking_events_type_idx ON tracking_events (event_type);
CREATE INDEX IF NOT EXISTS tracking_events_path_idx ON tracking_events (path);
