import type { Metadata } from "next";
import LeistungTemplate from "@/components/LeistungTemplate";

export const metadata: Metadata = {
  title: "Wetterschutzdächer & Einhausungen — Ganzjährig bauen",
  description:
    "Wetterschutzdächer und Einhausungen für witterungsunabhängiges Arbeiten — SIG Gerüstbau in Thüringen.",
};

export default function WetterschutzPage() {
  return (
    <LeistungTemplate
      title="Wetterschutzdächer & Einhausungen"
      subtitle="Witterungsunabhängig arbeiten — zu jeder Jahreszeit, bei jedem Wetter."
      description={[
        "Wetterschutzdächer und Einhausungen ermöglichen es, auf Baustellen ganzjährig arbeiten zu können — unabhängig von Regen, Schnee, Frost oder starker Sonneneinstrahlung. Sie schützen Materialien, Konstruktionen und Mitarbeiter gleichermaßen.",
        "SIG Gerüstbau errichtet Schutzdächer als flächige Überdachung auf Gerüstkonstruktionen sowie vollständige Einhausungen, die das gesamte Bauwerk oder einzelne Bereiche umhüllen. Einsatzgebiete reichen vom Privathaus bis zur großen Industriehalle.",
        "Wetterschutzdächer können an bestehende Gerüste angeschlossen oder als eigenständige Konstruktion gebaut werden. Die Folienbespannung ist wasserdicht und UV-beständig.",
      ]}
      einsatzbereiche={[
        "Dacharbeiten im Winter",
        "Fassadensanierungen bei Regen- und Frostgefahr",
        "Holzbaustellen und Zimmererarbeiten",
        "Denkmalsanierungen mit Schutzauflagen",
        "Trockenbau und Innenarbeiten im Rohbau",
        "Veranstaltungen und temporäre Strukturen",
      ]}
      vorteile={[
        "Wasserdichte, UV-beständige Folienbespannung",
        "Anschlussmöglichkeit an vorhandene Gerüste",
        "Verschiedene Formen: Pultdach, Satteldach, Flachdach",
        "Windlastberechnung auf Anfrage",
        "Integrierte Beleuchtung möglich",
        "Eigenes Montagepersonal — schnelle Realisierung",
      ]}
      heroImage="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80&auto=format&fit=crop"
    />
  );
}
