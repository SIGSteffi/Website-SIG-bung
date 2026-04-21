import type { Metadata } from "next";
import LeistungTemplate from "@/components/LeistungTemplate";

export const metadata: Metadata = {
  title: "Raumgerüste — Für Hallen, Industrie & Innenräume",
  description:
    "Raumgerüste für Produktionshallen, Sporthallen, Kirchen und Industriebetriebe in Thüringen. Planung, Montage und Statik aus einer Hand.",
};

export default function RaumgeruestePage() {
  return (
    <LeistungTemplate
      title="Raumgerüste"
      subtitle="Für schwer zugängliche Innenbereiche: Raumgerüste für Hallen, Decken und Industrieanlagen."
      description={[
        "Raumgerüste (auch Innengerüste oder Deckengerüste genannt) werden überall dort eingesetzt, wo Fassadengerüste nicht ausreichen: in Industriehallen, Produktionsstätten, Kirchen, Sporthallen und überall, wo große Flächen auf Deckenhöhe erreichbar gemacht werden müssen.",
        "Im Gegensatz zu einfachen Leitern oder mobilen Hebebühnen bietet das Raumgerüst eine stabile, flächendeckende Arbeitsplattform auf jeder gewünschten Höhe. Das ist insbesondere für Maler-, Stuck- und Sanierungsarbeiten an Hallendecken unverzichtbar.",
        "SIG Gerüstbau plant und errichtet Raumgerüste auch für unebene Böden, Rampen und komplexe Grundrisse. Auf Wunsch erstellen wir eine individuelle Statik und Gerüstplanung, die auf Ihre Halle abgestimmt ist.",
      ]}
      einsatzbereiche={[
        "Produktionshallen und Industriegebäude",
        "Sporthallen und Mehrzweckhallen",
        "Kirchenschiffe und historische Bauwerke",
        "Bahnhofshallen und Flughafengebäude",
        "Theater, Kinos und Veranstaltungsräume",
        "Lagerhallen und Logistikzentren",
        "Deckensanierungen im Wohnungsbau",
        "Lüftungs- und Haustechnikmontagen",
      ]}
      vorteile={[
        "Planung und Statik für jede Hallengröße",
        "Realisierbar auch bei unebenem Untergrund",
        "Eigenes Gerüstmaterial im ausreichenden Bestand",
        "Anpassbar an laufenden Betrieb (z.B. Produktionsunterbrechung minimieren)",
        "Schutznetze und -böden auf Wunsch integrierbar",
        "Vollständige Gerüstdokumentation und Prüfprotokolle",
      ]}
      heroImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80&auto=format&fit=crop"
    />
  );
}
