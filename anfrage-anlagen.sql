-- Einmalig für den Foto-/Plan-Upload im SIG-Website-Entwurf ausführen.
-- Der Service-Role-Zugriff der API benötigt keine öffentlichen Storage-Policies.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('anfrage-anlagen', 'anfrage-anlagen', false, 3145728,
        ARRAY['image/jpeg', 'image/png', 'application/pdf'])
ON CONFLICT (id) DO NOTHING;
