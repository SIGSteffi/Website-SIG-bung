import type { Metadata } from "next";
import Link from "next/link";
import { Users, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Team — Unsere Fachkräfte",
  description:
    "Das Team hinter SIG Gerüstbau GmbH — qualifizierte Gerüstbauer und Fachkräfte in Thüringen.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        badge="Team"
        title="Menschen, die Gerüste bauen"
        subtitle="Hinter jedem Gerüst steckt ein Team aus erfahrenen Fachkräften. Lernen Sie uns kennen."
        breadcrumbs={[{ name: "Team", href: "/team" }]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
              Unser Team
            </span>
            <h2 className="text-3xl font-black text-slate-900 mt-2">
              Kompetenz auf jeder Ebene
            </h2>
            <p className="text-slate-600 mt-3 max-w-xl mx-auto">
              Von der Geschäftsleitung bis zum Monteur: Bei SIG Gerüstbau arbeiten Menschen,
              die ihren Beruf mit Leidenschaft ausüben.
            </p>
          </div>

          {/* Führungsteam */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              {
                name: "TODO: Name eintragen",
                rolle: "Geschäftsführung",
                beschreibung:
                  "Verantwortlich für Strategie, Kundenbeziehungen und Qualitätssicherung. Langjährige Erfahrung im Gerüstbaugewerbe.",
              },
              {
                name: "TODO: Name eintragen",
                rolle: "Bauleitung",
                beschreibung:
                  "Koordiniert Baustellen und Personal, verantwortet die technische Umsetzung aller Projekte.",
              },
              {
                name: "TODO: Name eintragen",
                rolle: "Arbeitssicherheit",
                beschreibung:
                  "Zuständig für die Einhaltung aller Sicherheitsvorschriften und regelmäßige Schulungen des Teams.",
              },
            ].map((person) => (
              <div key={person.name} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <div className="w-16 h-16 bg-sig-blue-100 rounded-2xl flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-sig-blue" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">{person.name}</h3>
                <p className="text-sig-blue text-sm font-semibold mb-3">{person.rolle}</p>
                <p className="text-slate-600 text-sm leading-relaxed">{person.beschreibung}</p>
              </div>
            ))}
          </div>

          {/* Was uns als Arbeitgeber ausmacht */}
          <div className="bg-slate-900 rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
                  Karriere
                </span>
                <h2 className="text-2xl font-black text-white mt-2 mb-4">
                  Werde Teil unseres Teams
                </h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                  Wir sind immer auf der Suche nach engagierten Menschen, die mit uns wachsen
                  wollen — egal ob Fachkraft oder Quereinsteiger.
                </p>
                <ul className="space-y-2 text-slate-400 text-sm">
                  {[
                    "Unbefristete Festanstellung",
                    "Faire Vergütung nach Tarif",
                    "Eigene Fahrzeuge und Ausrüstung",
                    "Weiterbildung und Aufstiegsmöglichkeiten",
                    "Familiäres Arbeitsumfeld",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="text-sig-blue">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-center lg:text-right">
                <Link
                  href="/karriere"
                  className="inline-flex items-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:-translate-y-0.5"
                >
                  Zur Karriereseite <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
