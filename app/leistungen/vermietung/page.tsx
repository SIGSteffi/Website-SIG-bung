import type { Metadata } from "next";
import LeistungTemplate from "@/components/LeistungTemplate";

export const metadata: Metadata = {
  title: "Gerüstvermietung — Material mieten & kaufen",
  description:
    "Gerüstmaterial zur Miete oder zum Kauf — SIG Gerüstbau vermietet und verkauft Systemgerüste in Thüringen.",
};

export default function VermietungPage() {
  return (
    <LeistungTemplate
      title="Gerüstvermietung & -verkauf"
      subtitle="Material mieten oder kaufen — für Selbstaufbauer und Handwerksbetriebe."
      description={[
        "Nicht jeder Betrieb benötigt den Vollservice. SIG Gerüstbau vermietet Systemgerüstmaterial an Handwerksbetriebe, Zimmerer, Maler und andere Gewerke, die ihr eigenes Gerüst aufbauen möchten.",
        "Sie erhalten geprüftes, normgerechtes Systemgerüstmaterial — auf Wunsch inkl. Montage- und Verwendungsanleitung sowie telefonischer Beratung durch unser Fachpersonal. Auf Anfrage besteht auch die Möglichkeit, Gerüstmaterial dauerhaft zu erwerben.",
        "Unser Lager umfasst Rahmengerüste, Modulgerüste und Zubehör wie Beläge, Geländer, Diagonalen, Spindeln und Fußplatten in ausreichender Stückzahl für mittelgroße bis große Projekte.",
      ]}
      einsatzbereiche={[
        "Malerbetriebe und Stuckateure",
        "Zimmererbetriebe und Dachdecker",
        "Gartenbau und Landschaftsbau",
        "Hausbesitzer mit handwerklicher Erfahrung",
        "Kleiner Handwerksbetrieb mit eigenem Personal",
        "Veranstaltungen und temporäre Konstruktionen",
      ]}
      vorteile={[
        "Geprüftes, normgerechtes Systemgerüstmaterial",
        "Beratung durch Fachpersonal vor Ort oder telefonisch",
        "Flexibler Mietzeitraum — tage- und wochenweise",
        "An- und Ablieferung durch SIG-Fahrzeuge möglich",
        "Verkauf von Gerüstmaterial auf Anfrage",
      ]}
      heroImage="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&q=80&auto=format&fit=crop"
    />
  );
}
