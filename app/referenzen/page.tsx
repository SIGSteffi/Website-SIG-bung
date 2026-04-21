import type { Metadata } from "next";
import Link from "next/link";
import { HardHat, ArrowRight, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Referenzen — Abgeschlossene Projekte",
  description:
    "Abgeschlossene Gerüstbauprojekte von SIG Gerüstbau GmbH — Fassadengerüste, Industriebaustellen, Sonderkonstruktionen in Thüringen.",
};

const kategorien = ["Alle", "Fassadengerüst", "Raumgerüst", "Sonderkonstruktion", "Industrie", "Wohnungsbau"];

const projekte = [
  {
    titel: "Mehrfamilienhaus Erfurt-Mitte",
    ort: "Erfurt",
    kategorie: "Fassadengerüst",
    beschreibung: "Komplette Einrüstung eines 6-stöckigen Altbaus für Putz- und Malerarbeiten inkl. Wärmedämmung. Besonderheit: Einengende Hofeinfahrt, Anliegerverkehr.",
    standzeit: "8 Wochen",
    flaeche: "ca. 1.200 m²",
    bild: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80&auto=format&fit=crop",
  },
  {
    titel: "Produktionshalle Jena",
    ort: "Jena",
    kategorie: "Raumgerüst",
    beschreibung: "Raumgerüst für Deckensanierung und Haustechnikinstallation in einer laufenden Produktionsanlage. Aufbau in Nachtschichten, um den Betrieb nicht zu unterbrechen.",
    standzeit: "12 Wochen",
    flaeche: "ca. 2.400 m²",
    bild: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80&auto=format&fit=crop",
  },
  {
    titel: "Klinikum Gera",
    ort: "Gera",
    kategorie: "Sonderkonstruktion",
    beschreibung: "Sondergerüst für Fassadensanierung eines Krankenhauses bei laufendem Klinikbetrieb. Besondere Anforderungen: Lärm- und Staubschutz, Zugang für Rettungsfahrzeuge.",
    standzeit: "20 Wochen",
    flaeche: "ca. 3.800 m²",
    bild: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
  },
  {
    titel: "Industrieschornstein Weimar",
    ort: "Weimar",
    kategorie: "Sonderkonstruktion",
    beschreibung: "Freitragendes Gerüst für Sanierung eines 65 m hohen Industrieschornsteins. Mit vollständiger Standsicherheitsberechnung und Windlastnachweisen.",
    standzeit: "6 Wochen",
    flaeche: "Schornstein Ø 4,2 m",
    bild: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?w=800&q=80&auto=format&fit=crop",
  },
  {
    titel: "Wohnanlage Gotha",
    ort: "Gotha",
    kategorie: "Wohnungsbau",
    beschreibung: "Fassadengerüste für 3 zusammenhängende Gebäude einer Wohnanlage — koordiniert mit 3 verschiedenen Gewerken gleichzeitig.",
    standzeit: "16 Wochen",
    flaeche: "ca. 4.200 m²",
    bild: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80&auto=format&fit=crop",
  },
  {
    titel: "Zementwerk Nordhausen",
    ort: "Nordhausen",
    kategorie: "Industrie",
    beschreibung: "Rüstung für Revisionsarbeiten an Silos und Industriebehältern. Höchste Sicherheitsanforderungen, Arbeiten im Ex-Bereich.",
    standzeit: "10 Wochen",
    flaeche: "mehrere Einheiten",
    bild: "https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?w=800&q=80&auto=format&fit=crop",
  },
];

export default function ReferenzenPage() {
  return (
    <>
      <PageHero
        badge="Referenzen"
        title="Projekte, auf die wir stolz sind"
        subtitle="Eine Auswahl unserer abgeschlossenen Projekte — von der einfachen Fassadeneinrüstung bis zur komplexen Sonderkonstruktion."
        breadcrumbs={[{ name: "Referenzen", href: "/referenzen" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {kategorien.map((k) => (
              <button
                key={k}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  k === "Alle"
                    ? "bg-sig-blue text-white border-sig-blue"
                    : "bg-white text-slate-600 border-slate-200 hover:border-sig-blue-light hover:text-sig-blue"
                }`}
              >
                {k}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projekte.map((projekt) => (
              <div
                key={projekt.titel}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-slate-900/5 transition-all hover:-translate-y-1"
              >
                <div className="aspect-video overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={projekt.bild}
                    alt={projekt.titel}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sig-blue text-xs font-bold uppercase tracking-wider">
                      {projekt.kategorie}
                    </span>
                    <div className="flex items-center gap-1 text-slate-400 text-xs">
                      <MapPin className="w-3 h-3" />
                      {projekt.ort}
                    </div>
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{projekt.titel}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{projekt.beschreibung}</p>
                  <div className="flex gap-4 text-xs text-slate-500 pt-4 border-t border-slate-100">
                    <div>
                      <span className="font-medium text-slate-700">Standzeit:</span> {projekt.standzeit}
                    </div>
                    <div>
                      <span className="font-medium text-slate-700">Fläche:</span> {projekt.flaeche}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mehr Projekte CTA */}
          <div className="mt-16 bg-slate-50 rounded-3xl p-8 md:p-12 text-center border border-slate-100">
            <h2 className="text-2xl font-black text-slate-900 mb-3">
              Ihr Projekt könnte das nächste sein
            </h2>
            <p className="text-slate-600 mb-6 max-w-xl mx-auto">
              Wir freuen uns auf jedes neue Projekt — ob klein oder groß, ob Standard oder Sonderlösung.
            </p>
            <Link
              href="/anfrage"
              className="inline-flex items-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-sig-blue/25 hover:-translate-y-0.5"
            >
              Angebot anfordern
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
