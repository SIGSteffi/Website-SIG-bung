import type { Metadata } from "next";
import LeistungTemplate from "@/components/LeistungTemplate";

export const metadata: Metadata = {
  title: "Fluchttreppen — Temporäre Rettungswege für Baustellen",
  description:
    "Normkonforme temporäre Fluchttreppen für Baustellen und Veranstaltungen in Thüringen. Schnelle Montage, DGUV-konform.",
};

export default function FluchttreppePage() {
  return (
    <LeistungTemplate
      title="Fluchttreppen"
      subtitle="Sichere Rettungswege auf Baustellen und bei Veranstaltungen — normkonform und zuverlässig."
      description={[
        "Temporäre Fluchttreppen sind auf Baustellen vorgeschrieben, wenn die regulären Zugänge als Rettungsweg nicht ausreichen oder wenn mehr als eine Fluchtwegeebene benötigt wird. SIG Gerüstbau errichtet Fluchttreppen nach den Vorgaben der DGUV-Vorschrift 38 und den technischen Baubestimmungen.",
        "Unsere Fluchttreppen sind als Systemlösungen aufgebaut, tragfähig und witterungsbeständig. Sie verfügen über normgerechte Geländer und Handläufe sowie rutschhemmende Stufenbeläge.",
        "Neben dem klassischen Einsatz auf Baustellen werden unsere Fluchttreppen auch bei Veranstaltungen, temporären Ausstellungen oder als Notausgang bei Gebäudesanierungen eingesetzt.",
      ]}
      einsatzbereiche={[
        "Baustellen als zweiter Rettungsweg",
        "Veranstaltungen und Messen",
        "Temporäre Gebäudezugänge bei Sanierungen",
        "Industriebaustellen mit erhöhten Sicherheitsanforderungen",
        "Gerüstkonstruktionen mit mehreren Ebenen",
        "Rüstbaustellen mit erschwerten Zugangsbedingungen",
      ]}
      vorteile={[
        "Montage nach DGUV-Vorschrift 38 und DIN-Normen",
        "Normgerechte Geländer, Handläufe und Stufenbeläge",
        "Vollständige Prüfdokumentation",
        "Kombinierbar mit Treppenturm-Systemen",
        "Kurze Aufbauzeiten durch bewährte Systemtechnik",
      ]}
      heroImage="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80&auto=format&fit=crop"
    />
  );
}
