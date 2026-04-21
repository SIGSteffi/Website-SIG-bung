import type { Metadata } from "next";
import LeistungTemplate from "@/components/LeistungTemplate";

export const metadata: Metadata = {
  title: "Sonderkonstruktionen & Spezialgerüste",
  description:
    "Individuelle Gerüstlösungen für komplexe Anforderungen — Sonderkonstruktionen mit Statik für Industrie, Brücken und Denkmäler.",
};

export default function SonderkonstruktionenPage() {
  return (
    <LeistungTemplate
      title="Sonderkonstruktionen & Spezialgerüste"
      subtitle="Wenn Standardlösungen nicht reichen: Individuelle Gerüstplanung für jede Herausforderung."
      description={[
        "Manche Projekte erfordern mehr als ein Standardgerüst. Sonderkonstruktionen kommen immer dann zum Einsatz, wenn besondere Geometrien, schwierige Zugangssituationen, hohe Lasten oder spezifische Branchenanforderungen berücksichtigt werden müssen.",
        "SIG Gerüstbau plant und realisiert Sondergerüste für Brücken, Türme, Schornsteine, Windkraftanlagen, Kraftwerke, Chemie- und Petrochemiebetriebe sowie historische Gebäude unter Denkmalschutz. Jede Sonderkonstruktion wird individuell berechnet und mit statischem Nachweis ausgeführt.",
        "Unser Team verfügt über die nötige Erfahrung und Zertifizierungen, um auch in Sicherheitsbereichen und unter laufendem Betrieb zu arbeiten. Wir stimmen uns eng mit Bauleitung, Statikern und Arbeitssicherheitsexperten ab.",
      ]}
      einsatzbereiche={[
        "Brücken und Überführungen",
        "Schornsteine, Türme und Silos",
        "Windkraftanlagen",
        "Kraftwerke und chemische Industrie",
        "Denkmäler und historische Bauwerke",
        "Hänge- und Konsolgerüste",
        "Temporäre Tribünen und Bühnenkonstruktionen",
        "Gerüste in Sicherheitsbereichen",
      ]}
      vorteile={[
        "Individuelle Planung mit statischem Nachweis",
        "Erfahrung in der Industrie und im Denkmalbereich",
        "Enge Abstimmung mit Bauleitung und Statikern",
        "Arbeit unter laufendem Betrieb möglich",
        "Sicherheitskonzept nach Anforderung",
        "Vollständige Dokumentation für alle Behörden und Auftraggeber",
      ]}
      heroImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80&auto=format&fit=crop"
    />
  );
}
