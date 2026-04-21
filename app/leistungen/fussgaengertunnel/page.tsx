import type { Metadata } from "next";
import LeistungTemplate from "@/components/LeistungTemplate";

export const metadata: Metadata = {
  title: "Fußgängertunnel — Schutz auf Gehwegen und Straßen",
  description:
    "Normkonforme Fußgängertunnel und Schutztunnel für Baustellen — Schutz für Passanten unter Gerüsten in Thüringen.",
};

export default function FussgaengertunnelPage() {
  return (
    <LeistungTemplate
      title="Fußgängertunnel"
      subtitle="Schutz für Passanten: Normkonforme Schutztunnel unter Gerüsten — sicher und genehmigungskonform."
      description={[
        "Überall dort, wo Gerüste über öffentliche Gehwege ragen oder wo Personen den Baubereich passieren müssen, ist ein Fußgängertunnel vorgeschrieben. Er schützt Passanten vor herabfallenden Teilen, Staub und Spritzwasser und schafft einen klar definierten Sicherheitsbereich.",
        "SIG Gerüstbau errichtet Fußgängertunnel aus robustem Systemgerüstmaterial mit normierten Schutzböden und -dächern. Die Konstruktion wird nach den Anforderungen der Straßenbaubehörde und dem geltenden Sicherheitsrecht ausgeführt.",
        "Wir koordinieren auf Wunsch auch die Sondernutzungserlaubnis mit den zuständigen Behörden und stellen sicher, dass alle Anforderungen hinsichtlich Beleuchtung, Beschilderung und Breitenmaßen erfüllt werden.",
      ]}
      einsatzbereiche={[
        "Innerstädtische Baustellen an Gehwegen",
        "Fassadengerüste über Bürgersteigen",
        "Sanierungen im Bereich öffentlicher Straßen",
        "Shopping- und Einkaufsstraßen",
        "Passagen und Unterführungen",
        "Schulen, Krankenhäuser und öffentliche Gebäude",
      ]}
      vorteile={[
        "Normkonforme Ausführung nach geltenden Sicherheitsvorschriften",
        "Koordination der Sondernutzungserlaubnis auf Wunsch",
        "Beleuchtung, Beschilderung und Handlauf inklusive",
        "Anpassbar an jede Gehwegbreite",
        "Vollständige Dokumentation für Behörden",
      ]}
      heroImage="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80&auto=format&fit=crop"
    />
  );
}
