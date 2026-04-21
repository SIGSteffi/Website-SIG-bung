import type { Metadata } from "next";
import LeistungTemplate from "@/components/LeistungTemplate";

export const metadata: Metadata = {
  title: "Fahrgerüste & Rollgerüste — Flexibel im Innenbereich",
  description:
    "Mobile Fahrgerüste und Rollgerüste für Hallen, Theater und Produktionsanlagen — SIG Gerüstbau in Thüringen.",
};

export default function FahrgeruestePage() {
  return (
    <LeistungTemplate
      title="Fahrgerüste & Rollgerüste"
      subtitle="Mobil, flexibel und schnell aufgebaut — für Innenarbeiten in Hallen, Lagerräumen und mehr."
      description={[
        "Fahrgerüste und Rollgerüste (auch Fahrrollgerüste genannt) sind mobile Gerüstkonstruktionen auf Rollen, die ohne feste Verankerung einsetzbar sind. Sie eignen sich besonders für Innenarbeiten in großen Hallen, wo ein festes Gerüst unverhältnismäßig aufwändig wäre.",
        "SIG Gerüstbau liefert und montiert Fahrgerüste für Arbeitshöhen bis zu mehreren Metern. Die Systeme entsprechen der DIN EN 1004 und sind mit Bremsrollen und normgerechten Geländern ausgestattet.",
        "Einsatzgebiete sind u.a. Lagerhallen, Theaterbühnen, Messehallen, Sporthallen, Schulen und Produktionsbetriebe. Die Gerüste können auch zur Miete abgegeben werden.",
      ]}
      einsatzbereiche={[
        "Hallen und Lagerhäuser",
        "Theater, Bühnen und Konzertsäle",
        "Sporthallen und Schulturnhallen",
        "Messehallen und Ausstellungsräume",
        "Produktionshallen",
        "Bürogebäude und Verwaltungsgebäude",
      ]}
      vorteile={[
        "Entspricht DIN EN 1004 — normgerecht und geprüft",
        "Bremsrollen und normkonforme Geländer",
        "Schnelle Auf- und Umbauzeiten",
        "Kauf und Miete möglich",
        "Verschiedene Höhen und Grundflächen verfügbar",
      ]}
      heroImage="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80&auto=format&fit=crop"
    />
  );
}
