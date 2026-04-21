import type { Metadata } from "next";
import LeistungTemplate from "@/components/LeistungTemplate";

export const metadata: Metadata = {
  title: "Fassadengerüste — Sicher & normkonform",
  description:
    "Professionelle Fassadengerüste in Thüringen — für Malerarbeiten, Fassadensanierung, WDVS und Natursteinarbeiten. Schnelle Montage, vollständige Dokumentation.",
};

export default function FassadengeruestePage() {
  return (
    <LeistungTemplate
      title="Fassadengerüste"
      subtitle="Das meistgenutzte Gerüst im Wohn- und Gewerbebau — normgerecht, sicher und schnell montiert."
      description={[
        "Das Fassadengerüst ist die häufigste Gerüstart im Bauwesen. Es ermöglicht sicheres Arbeiten an Gebäudefassaden auf jeder Höhe und ist Voraussetzung für Putzarbeiten, Malerarbeiten, das Anbringen von Wärmedämmsystemen (WDVS) sowie für Dachdeckerarbeiten und Sanierungsmaßnahmen.",
        "SIG Gerüstbau errichtet Fassadengerüste nach den geltenden DGUV-Vorschriften und DIN-Normen (DIN EN 12811). Für jedes Projekt erhalten Sie eine vollständige Gerüstdokumentation inkl. Montageanleitung, Prüfprotokoll und Übergabenachweis.",
        "Wir setzen auf bewährte Systemgerüste namhafter Hersteller und verfügen über ausreichend Materialdepot, um auch größere Objekte zügig einrüsten zu können. Ob Einfamilienhaus, Mehrfamilienhaus, Gewerbeobjekt oder Industriehalle — wir haben die passende Lösung.",
      ]}
      einsatzbereiche={[
        "Fassadensanierung & Neuputz",
        "Wärmedämmverbundsysteme (WDVS)",
        "Malerarbeiten an Außenfassaden",
        "Dacharbeiten und Dachdeckergewerbe",
        "Naturstein- und Klinkerarbeiten",
        "Fenster- und Türmontage",
        "Balkonsanierungen",
        "Denkmalschutz-Objekte",
      ]}
      vorteile={[
        "Montage nach DIN EN 12811 und DGUV-Vorschrift 38",
        "Vollständige Gerüstdokumentation inkl. Übergabeprotokoll",
        "Eigenes Fachpersonal — keine Subunternehmer",
        "Schnelle Reaktionszeiten: Angebot zeitnah",
        "Statische Berechnung für besondere Anforderungen auf Wunsch",
        "Schutznetze, Planen und Wetterschutz als Zusatzleistung",
        "Sondernutzungserlaubnis-Service bei Gehwegbelegung",
      ]}
      heroImage="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80&auto=format&fit=crop"
    />
  );
}
