import type { Metadata } from "next";
import LeistungTemplate from "@/components/LeistungTemplate";

export const metadata: Metadata = {
  title: "Bauzäune — Absicherung von Baustellen",
  description:
    "Normgerechte Bauzäune für die Absicherung von Baustellen in Thüringen — Lieferung, Montage und Demontage.",
};

export default function BauzaeuunePage() {
  return (
    <LeistungTemplate
      title="Bauzäune"
      subtitle="Zuverlässige Absicherung Ihrer Baustelle — normgerechte Bauzäune für jeden Einsatzbereich."
      description={[
        "Bauzäune sind ein unverzichtbares Element der Baustellensicherheit. Sie schützen Unbefugte vor dem Betreten der Baustelle, sichern öffentliche Bereiche ab und definieren klar die Grenzen des Baufelds.",
        "SIG Gerüstbau liefert und montiert Bauzäune aus stabilen Gitterpaneelen in verschiedenen Ausführungen — mit und ohne Sichtschutzfolie, mit und ohne Fahrbahnüberfahrten und Zugangstoren. Auf Wunsch auch mit Beleuchtung und Bauzaunbannern.",
        "Wir koordinieren auf Wunsch auch die Sondernutzungserlaubnis und stimmen uns mit Ihrer Bauleitung hinsichtlich Aufstellort und Öffnungszeiten ab.",
      ]}
      einsatzbereiche={[
        "Hochbau- und Tiefbaubaustellen",
        "Abbruch- und Sanierungsarbeiten",
        "Straßenbau und Kanalbau",
        "Veranstaltungsabsperrungen",
        "Gewerbegebiete und Industriebaustellen",
        "Innerstädtische Baustellen",
      ]}
      vorteile={[
        "Stabile Gitterpaneele in Standardhöhen",
        "Sichtschutzfolie und Werbebanner möglich",
        "Zugangstore und Fahrbahnüberfahrten lieferbar",
        "Auf- und Abbauservice durch eigenes Personal",
        "Koordination der Sondernutzungserlaubnis",
      ]}
      heroImage="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80&auto=format&fit=crop"
    />
  );
}
