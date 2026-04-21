-- SIG Gerüstbau GmbH — Supabase Datenbankschema
-- Dieses SQL in Ihrem Supabase-Projekt ausführen (SQL Editor)

-- ── Anfragen (Angebotsformular) ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS anfragen (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now(),
  kundentyp TEXT NOT NULL,
  projektart TEXT NOT NULL,
  geruest_typ TEXT NOT NULL,
  baustellen_adresse TEXT NOT NULL,
  starttermin TEXT,
  standzeit TEXT,
  gebaeude_hoehe TEXT,
  geruest_laenge TEXT,
  etagen TEXT,
  innen_aussen TEXT NOT NULL DEFAULT 'aussen',
  gehweg_betroffen BOOLEAN DEFAULT false,
  besonderheiten TEXT,
  zusatzleistungen TEXT[] DEFAULT '{}',
  firma TEXT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  telefon TEXT NOT NULL,
  nachricht TEXT,
  status TEXT NOT NULL DEFAULT 'neu'
);

-- Row Level Security für anfragen
ALTER TABLE anfragen ENABLE ROW LEVEL SECURITY;

-- Nur Service Role darf lesen/schreiben (kein öffentlicher Zugriff)
CREATE POLICY "service_role_only_anfragen" ON anfragen
  FOR ALL USING (auth.role() = 'service_role');

-- ── Kontaktnachrichten ───────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS kontakt_nachrichten (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  telefon TEXT,
  betreff TEXT NOT NULL,
  nachricht TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'neu'
);

ALTER TABLE kontakt_nachrichten ENABLE ROW LEVEL SECURITY;

CREATE POLICY "service_role_only_kontakt" ON kontakt_nachrichten
  FOR ALL USING (auth.role() = 'service_role');

-- ── Bewerbungen ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bewerbungen (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now(),
  stelle TEXT NOT NULL,
  vorname TEXT NOT NULL,
  nachname TEXT NOT NULL,
  email TEXT NOT NULL,
  telefon TEXT NOT NULL,
  nachricht TEXT,
  status TEXT NOT NULL DEFAULT 'neu'
);

ALTER TABLE bewerbungen ENABLE ROW LEVEL SECURITY;

CREATE POLICY "service_role_only_bewerbungen" ON bewerbungen
  FOR ALL USING (auth.role() = 'service_role');

-- ── Insert-Policies für anonyme Nutzer (Formulareinsendungen via API) ────────
-- Die API-Routes verwenden den service_role Key, daher sind keine anon-Policies nötig.
-- Falls die Formulare direkt vom Client Supabase nutzen, hier anpassen.

-- ── Indizes für Performance ──────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS anfragen_status_idx ON anfragen (status);
CREATE INDEX IF NOT EXISTS anfragen_created_at_idx ON anfragen (created_at DESC);
CREATE INDEX IF NOT EXISTS kontakt_status_idx ON kontakt_nachrichten (status);
CREATE INDEX IF NOT EXISTS bewerbungen_status_idx ON bewerbungen (status);
