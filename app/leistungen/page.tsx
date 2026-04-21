import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Building2, Layers, Triangle, Package, Move, Shield, Wrench, Fence } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Leistungen — Gerüstbau aus einer Hand",
  description:
    "Fassadengerüste, Raumgerüste, Sonderkonstruktionen und mehr — SIG Gerüstbau bietet alle Gerüstlösungen für Privat, Gewerbe und Industrie in Thüringen.",
};

const leistungen = [
  {
    icon: Building2,
    title: "Fassadengerüste",
    desc: "Normgerechte Systemgerüste für Fassadenanstriche, Wärmedämmung, Putzarbeiten und Fassadensanierung. Schnelle Montage, sichere Ausführung.",
    href: "/leistungen/fassadengerueste",
  },
  {
    icon: Layers,
    title: "Raumgerüste",
    desc: "Für Hallenbau, Industrieanlagen und schwer zugängliche Deckenbereiche. Auch auf mehreren Ebenen und bei unebenen Böden realisierbar.",
    href: "/leistungen/raumgerueste",
  },
  {
    icon: Triangle,
    title: "Fluchttreppen",
    desc: "Temporäre Fluchttreppen als Rettungsweg auf Baustellen oder als Eventstruktur — normkonform nach DGUV-Vorschriften errichtet.",
    href: "/leistungen/fluchttreppen",
  },
  {
    icon: Triangle,
    title: "Treppentürme",
    desc: "Selbsttragende Treppentürme für den schnellen Zugang zu höheren Etagen — flexibel auf- und abbaubar.",
    href: "/leistungen/treppentuerme",
  },
  {
    icon: Package,
    title: "Fußgängertunnel",
    desc: "Schutztunnel und Überdachungen für Gehwege unter Gerüstkonstruktionen. Absicherung nach aktuellen Normen.",
    href: "/leistungen/fussgaengertunnel",
  },
  {
    icon: Move,
    title: "Aufzüge",
    desc: "Lasten- und Personenaufzüge für eine effiziente Materiallogistik auf Ihrer Baustelle. Geprüft und betriebssicher.",
    href: "/leistungen/aufzuege",
  },
  {
    icon: Shield,
    title: "Wetterschutzdächer",
    desc: "Witterungsschutz für Baustellen: Einhausungen und Wetterschutzdächer ermöglichen ganzjähriges Arbeiten unabhängig vom Wetter.",
    href: "/leistungen/wetterschutzdaecher",
  },
  {
    icon: Wrench,
    title: "Sonderkonstruktionen",
    desc: "Spezialgerüste für komplexe Anforderungen: Industrieanlagen, Brücken, Denkmäler, Kraftwerke. Mit statischer Berechnung.",
    href: "/leistungen/sonderkonstruktionen",
  },
  {
    icon: Move,
    title: "Fahrgerüste",
    desc: "Mobile Rollgerüste für den Innenbereich: ideal für Hallen, Theater, Sporthallen und Produktionsstätten.",
    href: "/leistungen/fahrgerueste",
  },
  {
    icon: Fence,
    title: "Bauzäune",
    desc: "Absicherung und Abgrenzung von Baustellen: Baustellenzäune, Gitter und Absperrsysteme normkonform und zuverlässig.",
    href: "/leistungen/bauzaeune",
  },
  {
    icon: Package,
    title: "Vermietung",
    desc: "Gerüstmaterial zur Miete für den Selbstaufbau oder als Ergänzung zu Ihrem Bestand — mit fachlicher Unterstützung.",
    href: "/leistungen/vermietung",
  },
];

export default function LeistungenPage() {
  return (
    <>
      <PageHero
        badge="Leistungen"
        title="Gerüstbau aus einer Hand"
        subtitle="Von Standardgerüsten bis zu individuellen Sonderkonstruktionen — wir haben die passende Lösung für jedes Bauprojekt. Planung, Montage, Demontage und Dokumentation aus einer Hand."
        cta
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {leistungen.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group bg-white border border-slate-200 rounded-2xl p-6 hover:border-sig-blue-100 hover:shadow-xl hover:shadow-sig-blue/5 transition-all duration-200 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-sig-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-sig-blue transition-colors">
                  <l.icon className="w-6 h-6 text-sig-blue group-hover:text-white transition-colors" />
                </div>
                <h2 className="font-bold text-slate-900 text-lg mb-2">{l.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{l.desc}</p>
                <span className="text-sig-blue text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Mehr erfahren <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Komplettservice Banner */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-black text-white mb-4">
                  Komplettlösung aus einer Hand
                </h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                  Kein Koordinationsaufwand für Sie: Wir übernehmen Planung, Statik,
                  Auf- und Abbau sowie vollständige Dokumentation — alles aus einer Hand,
                  mit einem Ansprechpartner.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "Gerüstplanung",
                    "Statische Berechnung",
                    "Auf- & Abbau",
                    "Vollständige Dokumentation",
                    "Prüfnachweise",
                    "Genehmigungsservice",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-slate-300 text-sm">
                      <span className="text-sig-blue">✓</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-center lg:text-right">
                <Link
                  href="/anfrage"
                  className="inline-flex items-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-sig-blue/25 hover:-translate-y-0.5"
                >
                  Angebot anfordern
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
