import type { Metadata } from "next";
import { Download, FileText, Shield, AlertCircle } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Downloads — Zertifikate & Unterlagen",
  description:
    "Aktuelle Zertifikate, Bescheinigungen und Nachweise von SIG Gerüstbau GmbH zum Download.",
};

const downloadKategorien = [
  {
    titel: "Gewerbliche Nachweise",
    icon: Shield,
    dokumente: [
      {
        name: "Gewerbeanmeldung",
        beschreibung: "Aktuelle Gewerbeanmeldung der SIG Gerüstbau GmbH",
        typ: "PDF",
        aktuell: true,
      },
      {
        name: "Handelsregisterauszug",
        beschreibung: "Aktueller Auszug aus dem Handelsregister",
        typ: "PDF",
        aktuell: true,
      },
    ],
  },
  {
    titel: "Versicherungen",
    icon: Shield,
    dokumente: [
      {
        name: "Betriebshaftpflicht-Bescheinigung",
        beschreibung: "Nachweis über die bestehende Betriebshaftpflichtversicherung",
        typ: "PDF",
        aktuell: true,
      },
      {
        name: "Bauwesenversicherung",
        beschreibung: "Bescheinigung der Bauwesenversicherung",
        typ: "PDF",
        aktuell: true,
      },
    ],
  },
  {
    titel: "SOKA-BAU & Arbeitnehmerrechte",
    icon: FileText,
    dokumente: [
      {
        name: "SOKA-BAU Unbedenklichkeitsbescheinigung",
        beschreibung: "Aktuelle Unbedenklichkeitsbescheinigung der SOKA-BAU",
        typ: "PDF",
        aktuell: true,
      },
      {
        name: "Mindestlohnerklärung",
        beschreibung: "Erklärung zur Einhaltung der gesetzlichen Mindestlohnpflicht",
        typ: "PDF",
        aktuell: true,
      },
    ],
  },
  {
    titel: "Qualität & Zertifizierung",
    icon: Shield,
    dokumente: [
      {
        name: "Zertifikat Gerüstbau",
        beschreibung: "Nachweis der Fachbetriebseigenschaft im Gerüstbaugewerbe",
        typ: "PDF",
        aktuell: true,
      },
      {
        name: "BGBau-Mitgliedschaft",
        beschreibung: "Nachweis der Mitgliedschaft in der Berufsgenossenschaft",
        typ: "PDF",
        aktuell: true,
      },
    ],
  },
];

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        badge="Downloads"
        title="Zertifikate & Unterlagen"
        subtitle="Alle relevanten Bescheinigungen und Nachweise stehen Ihnen hier zum Download bereit — für Ausschreibungen, Behörden oder Ihre eigenen Unterlagen."
        breadcrumbs={[{ name: "Downloads", href: "/downloads" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Info-Banner */}
          <div className="bg-sig-blue-50 border border-sig-blue-100 rounded-2xl p-5 flex gap-4 mb-12">
            <AlertCircle className="w-5 h-5 text-sig-blue flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-slate-900 mb-1">Aktualität der Dokumente</p>
              <p className="text-sm text-slate-600">
                Wir aktualisieren unsere Unterlagen regelmäßig. Alle Dokumente sind mit einem
                Aktualitätsstatus gekennzeichnet. Benötigen Sie ein bestimmtes Dokument oder
                eine aktuellere Version, kontaktieren Sie uns gern direkt.
              </p>
            </div>
          </div>

          {/* Kategorien */}
          <div className="space-y-10">
            {downloadKategorien.map((kat) => (
              <div key={kat.titel}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-8 h-8 bg-sig-blue-50 rounded-lg flex items-center justify-center">
                    <kat.icon className="w-4 h-4 text-sig-blue" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">{kat.titel}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {kat.dokumente.map((dok) => (
                    <div
                      key={dok.name}
                      className="flex items-center justify-between bg-slate-50 rounded-2xl p-5 border border-slate-100 hover:border-slate-200 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-white rounded-xl border border-slate-200 flex items-center justify-center flex-shrink-0 shadow-sm">
                          <FileText className="w-5 h-5 text-sig-blue" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 mb-0.5">{dok.name}</p>
                          <p className="text-xs text-slate-500">{dok.beschreibung}</p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className="text-xs bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                              {dok.typ}
                            </span>
                            {dok.aktuell && (
                              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                                Aktuell
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      {/* TODO: Echte Download-URLs eintragen */}
                      <button
                        className="flex items-center gap-2 bg-white hover:bg-sig-blue-50 border border-slate-200 hover:border-sig-blue-100 text-slate-700 hover:text-sig-blue-dark px-4 py-2 rounded-xl text-sm font-medium transition-colors flex-shrink-0 ml-4"
                        title="TODO: Datei-Upload und Download-Link einrichten"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Weitere Unterlagen */}
          <div className="mt-16 bg-slate-900 rounded-3xl p-8 md:p-10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-black text-white mb-2">
                  Unterlagen nicht gefunden?
                </h3>
                <p className="text-slate-400 text-sm">
                  Wenn Sie ein bestimmtes Dokument benötigen, das hier nicht aufgeführt ist,
                  sprechen Sie uns direkt an. Wir stellen Ihnen gern weitere Nachweise zur Verfügung.
                </p>
              </div>
              <a
                href="mailto:info@siggeruestbau.de"
                className="flex-shrink-0 inline-flex items-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-6 py-3 rounded-xl font-semibold transition-colors"
              >
                Jetzt anfragen
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
