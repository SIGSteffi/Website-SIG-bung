import type { Metadata } from "next";
import LeistungTemplate from "@/components/LeistungTemplate";

export const metadata: Metadata = {
  title: "Lasten- & Personenaufzüge — Effiziente Baustellen-Logistik",
  description:
    "Baustellenaufzüge für Material und Personen — SIG Gerüstbau liefert und montiert geprüfte Aufzugsanlagen in Thüringen.",
};

export default function AufzuegePage() {
  return (
    <LeistungTemplate
      title="Lasten- & Personenaufzüge"
      subtitle="Effiziente Materiallogistik auf jeder Baustelle — geprüfte Aufzugsanlagen für Lasten und Personen."
      description={[
        "Baustellenaufzüge sind überall dort unverzichtbar, wo Materialien regelmäßig in höhere Etagen transportiert werden müssen. Sie sparen Zeit, schonen das Personal und senken das Unfallrisiko beim Materialtransport.",
        "SIG Gerüstbau liefert, montiert und betreut Mast-Kletteraufzüge und Schrägaufzüge für Materiallasten sowie Personen-Lastaufzüge nach den geltenden Sicherheitsvorschriften (DGUV V 54). Alle Aufzüge werden vor Inbetriebnahme geprüft und mit vollständiger Dokumentation übergeben.",
        "Die Aufzüge werden an der Fassade oder am Gerüst befestigt und können so dimensioniert werden, dass sie für Europaletten, Dachziegel, Gerüstbauteile oder Baumaterial geeignet sind.",
      ]}
      einsatzbereiche={[
        "Hochbau mit mehreren Geschossen",
        "Dachdeckerarbeiten und Zimmerer",
        "Fassadensanierungen mit hohem Materialaufwand",
        "Industriebau und Industriemontage",
        "Denkmalsanierungen",
        "Projekte mit eingeschränktem Kraneneinsatz",
      ]}
      vorteile={[
        "Zulassung und Prüfung nach DGUV V 54",
        "Verschiedene Traglasten und Mastlängen verfügbar",
        "Montage am Gerüst oder freistehend an der Fassade",
        "Regelmäßige Sicherheitsprüfungen inklusive",
        "Kombinierbar mit Gerüstsystemen von SIG",
        "Demontage und Rücknahme durch eigenes Personal",
      ]}
      heroImage="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&q=80&auto=format&fit=crop"
    />
  );
}
