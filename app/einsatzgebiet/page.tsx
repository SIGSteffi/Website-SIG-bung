import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Einsatzgebiet — Gerüstbau in Thüringen",
  description:
    "SIG Gerüstbau ist in ganz Thüringen tätig — von Erfurt über Jena und Gera bis zu allen Landkreisen. Jetzt Angebot anfordern.",
};

const staedte = [
  { name: "Erfurt", beschreibung: "Landeshauptstadt, größtes Einsatzgebiet" },
  { name: "Jena", beschreibung: "Universitätsstadt & Industrieregion" },
  { name: "Gera", beschreibung: "Drittgrößte Stadt Thüringens" },
  { name: "Weimar", beschreibung: "Kulturstadt & Tourismusregion" },
  { name: "Gotha", beschreibung: "Westthüringen & Thüringer Becken" },
  { name: "Nordhausen", beschreibung: "Südlicher Harz & Kyffhäuserland" },
  { name: "Eisenach", beschreibung: "Westliches Thüringen & Wartburgregion" },
  { name: "Altenburg", beschreibung: "Altenburger Land & Region Ostthüringen" },
  { name: "Ilmenau", beschreibung: "Thüringer Wald & Ilm-Kreis" },
  { name: "Suhl", beschreibung: "Südthüringen & Thüringer Wald" },
  { name: "Sonneberg", beschreibung: "Spielzeugland & Frankenwald-Vorland" },
  { name: "Mühlhausen", beschreibung: "Nordwestliches Thüringen" },
];

export default function EinsatzgebietPage() {
  return (
    <>
      <PageHero
        badge="Einsatzgebiet"
        title="In ganz Thüringen für Sie da"
        subtitle="SIG Gerüstbau ist in ganz Thüringen tätig — von der Landeshauptstadt bis zur kleinsten Gemeinde."
        breadcrumbs={[{ name: "Einsatzgebiet", href: "/einsatzgebiet" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Karte */}
            <div>
              <div className="bg-slate-100 rounded-3xl aspect-video flex items-center justify-center border border-slate-200 mb-6">
                <div className="text-center text-slate-400 p-8">
                  <MapPin className="w-16 h-16 mx-auto mb-3 text-slate-300" />
                  <p className="font-medium text-slate-500">Thüringen & Umgebung</p>
                  <p className="text-xs mt-1">
                    {/* TODO: Karte nach DSGVO-konformer Einbindung aktivieren */}
                    Interaktive Karte wird nach Ihrer Einwilligung geladen
                  </p>
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                <strong>Hinweis:</strong> Für die Einbindung einer interaktiven Karte
                (Google Maps oder OpenStreetMap) ist nach DSGVO eine Einwilligung des Nutzers
                erforderlich. Diese wird über unseren Cookie-Banner eingeholt.
              </p>
            </div>

            {/* Städteliste */}
            <div>
              <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
                Regionen & Städte
              </span>
              <h2 className="text-3xl font-black text-slate-900 mt-2 mb-6">
                Wo wir tätig sind
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {staedte.map((stadt) => (
                  <div key={stadt.name} className="flex items-start gap-3 bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <MapPin className="w-4 h-4 text-sig-blue flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{stadt.name}</p>
                      <p className="text-xs text-slate-500">{stadt.beschreibung}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-sig-blue-50 border border-sig-blue-100 rounded-2xl p-5">
                <h3 className="font-bold text-slate-900 mb-2">Kurze Wege, schneller Einsatz</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Durch unseren festen Standort in Grammetal erreichen wir jede Baustelle
                  in Thüringen zuverlässig und termingerecht — von der Landeshauptstadt
                  bis in die kleinste Gemeinde.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              In Ihrer Region ein Projekt?
            </h2>
            <p className="text-slate-600 mb-6">
              Egal wo in Thüringen — wir sind schnell vor Ort und erstellen Ihnen ein Angebot.
            </p>
            <Link
              href="/anfrage"
              className="inline-flex items-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-sig-blue/25 hover:-translate-y-0.5"
            >
              Angebot anfordern <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
