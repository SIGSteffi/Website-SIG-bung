import type { Metadata } from "next";
import LeistungTemplate from "@/components/LeistungTemplate";

export const metadata: Metadata = {
  title: "Treppentürme — Flexibler Zugang auf jeder Höhe",
  description:
    "Selbsttragende Treppentürme für Baustellen, Industrie und Veranstaltungen — schnell montiert, sicher und flexibel.",
};

export default function TreppentuerPage() {
  return (
    <LeistungTemplate
      title="Treppentürme"
      subtitle="Selbsttragende Zugangssysteme für schnellen, sicheren Höhenzugang — unabhängig vom Gebäude."
      description={[
        "Treppentürme sind selbsttragende Gerüstkonstruktionen, die einen sicheren Zugang zu höher gelegenen Arbeitsbereichen ermöglichen — ohne auf das Gebäude angewiesen zu sein. Sie werden dort eingesetzt, wo weder Leitern noch ein einfacher Gerüstzugang ausreichen.",
        "SIG Gerüstbau errichtet Treppentürme aus bewährtem Systemgerüstmaterial — schnell auf- und abbaubar, standsicher durch Verankerung oder Abspannung, und normkonform nach den geltenden Sicherheitsvorschriften.",
        "Treppentürme können freistehend oder in Kombination mit einem Fassadengerüst gebaut werden. Auf Wunsch mit Podesten, Plattformen und Überdachung für Witterungsschutz.",
      ]}
      einsatzbereiche={[
        "Zugang zu Dächern und oberen Geschossen",
        "Veranstaltungen und Outdoor-Events",
        "Industriebaustellen mit laufendem Betrieb",
        "Sanierungen mit erschwertem Gebäudezugang",
        "Als Rettungs- und Fluchtweg-Ergänzung",
        "Temporärer Zugang zu Silos, Türmen und Schornsteinen",
      ]}
      vorteile={[
        "Freistehend oder gebäudeunabhängig möglich",
        "Kombination mit Fassadengerüst oder Raumgerüst",
        "Normgerechte Geländer, Handläufe und Zwischenpodeste",
        "Überdachung für witterungsgeschützten Zugang möglich",
        "Vollständige Standsicherheitsberechnung auf Anfrage",
      ]}
      heroImage="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80&auto=format&fit=crop"
    />
  );
}
