import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "FAQ — Häufig gestellte Fragen",
  description:
    "Antworten auf die häufigsten Fragen rund um Gerüstbau, Kosten, Genehmigungen und Leistungen von SIG Gerüstbau GmbH.",
};

const faqKategorien = [
  {
    titel: "Allgemeines",
    faqs: [
      {
        frage: "Welche Gerüstarten bieten Sie an?",
        antwort:
          "Wir bieten das gesamte Spektrum moderner Gerüstbaudienstleistungen: Fassadengerüste, Raumgerüste, Fahrgerüste, Fluchttreppen, Treppentürme, Fußgängertunnel, Wetterschutzdächer, Sonderkonstruktionen und Bauzäune. Außerdem vermieten und verkaufen wir Gerüstmaterial.",
      },
      {
        frage: "Wie schnell kann ein Gerüst aufgebaut werden?",
        antwort:
          "In der Regel können wir innerhalb von 1–3 Werktagen nach Auftragserteilung mit dem Aufbau beginnen. Bei dringenden Projekten sprechen Sie uns bitte direkt an — wir versuchen immer, flexibel zu reagieren.",
      },
      {
        frage: "In welchen Regionen sind Sie tätig?",
        antwort:
          "Unser Einsatzgebiet ist Thüringen — Erfurt, Jena, Gera, Weimar, Gotha, Nordhausen, Eisenach und alle umliegenden Gemeinden. Sprechen Sie uns an.",
      },
    ],
  },
  {
    titel: "Kosten & Angebot",
    faqs: [
      {
        frage: "Was kostet ein Gerüst?",
        antwort:
          "Die Kosten hängen von Gerüstgröße, -art, Standzeit, Zugänglichkeit der Baustelle und etwaigen Zusatzleistungen ab. Grundsätzlich rechnen wir nach m² Gerüstfläche. Nach einer kurzen Projektbeschreibung erstellen wir Ihnen kostenlos und unverbindlich ein individuelles Angebot.",
      },
      {
        frage: "Wie schnell erhalte ich ein Angebot?",
        antwort:
          "Wir bemühen uns, Ihnen zeitnah ein Angebot zu unterbreiten. Bei komplexen Projekten, die eine Begehung erfordern, kann es etwas länger dauern.",
      },
      {
        frage: "Ist die Beratung kostenlos?",
        antwort:
          "Ja. Die erste Beratung und das Erstangebot sind für Sie vollständig kostenlos und unverbindlich.",
      },
    ],
  },
  {
    titel: "Genehmigungen",
    faqs: [
      {
        frage: "Benötige ich eine Genehmigung für ein Gerüst?",
        antwort:
          "Wenn das Gerüst ausschließlich auf privatem Grund steht, ist in der Regel keine behördliche Genehmigung erforderlich. Sobald öffentlicher Gehweg oder Straßenraum in Anspruch genommen wird, ist eine Sondernutzungserlaubnis bei der zuständigen Gemeinde oder Stadt einzuholen.",
      },
      {
        frage: "Helfen Sie bei der Genehmigung?",
        antwort:
          "Ja, wir unterstützen Sie gern beim Antrag auf Sondernutzungserlaubnis und kennen die lokalen Anforderungen in Thüringen sehr gut.",
      },
    ],
  },
  {
    titel: "Sicherheit & Normen",
    faqs: [
      {
        frage: "Nach welchen Normen werden Ihre Gerüste errichtet?",
        antwort:
          "Alle unsere Gerüste werden nach der DIN EN 12811 (Arbeitsgerüste) sowie den geltenden DGUV-Vorschriften errichtet. Auf Anfrage erstellen wir zusätzlich eine statische Berechnung nach DIN EN 12810.",
      },
      {
        frage: "Welche Dokumente erhalten wir nach der Montage?",
        antwort:
          "Nach der Montage erhalten Sie eine vollständige Gerüstdokumentation: Aufbau- und Verwendungsanleitung, Prüfprotokoll, Übergabeprotokoll und auf Wunsch eine statische Berechnung.",
      },
      {
        frage: "Ist SIG Gerüstbau versichert?",
        antwort:
          "Ja, wir verfügen über eine Betriebshaftpflichtversicherung und alle erforderlichen gewerberechtlichen Bescheinigungen. Diese stehen Ihnen im Downloads-Bereich zur Verfügung.",
      },
    ],
  },
  {
    titel: "Vermietung & Selbstaufbau",
    faqs: [
      {
        frage: "Kann ich ein Gerüst auch nur mieten?",
        antwort:
          "Ja. Wir vermieten Gerüstmaterial an Handwerksbetriebe und Selbstbauer. Auf Anfrage liefern wir das Material auch und holen es nach Projektende wieder ab. Telefonische Beratung ist inklusive.",
      },
      {
        frage: "Kann ich Gerüstmaterial kaufen?",
        antwort:
          "Ja, der Kauf von Gerüstmaterial ist auf Anfrage möglich. Sprechen Sie uns an, um zu besprechen, was benötigt wird.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        badge="FAQ"
        title="Häufig gestellte Fragen"
        subtitle="Hier finden Sie Antworten auf die am häufigsten gestellten Fragen rund um Gerüstbau, Kosten, Genehmigungen und unsere Leistungen."
        breadcrumbs={[{ name: "FAQ", href: "/faq" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {faqKategorien.map((kat) => (
              <div key={kat.titel}>
                <h2 className="text-xl font-black text-slate-900 mb-5 pb-3 border-b border-slate-100">
                  {kat.titel}
                </h2>
                <div className="space-y-4">
                  {kat.faqs.map((faq) => (
                    <div key={faq.frage} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-sig-blue-100 flex items-center justify-center mt-0.5">
                          <span className="text-sig-blue-dark text-xs font-bold">?</span>
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 mb-2">{faq.frage}</h3>
                          <p className="text-slate-600 text-sm leading-relaxed">{faq.antwort}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 bg-sig-blue rounded-3xl p-8 text-center text-white">
            <h2 className="text-2xl font-black mb-3">Ihre Frage ist nicht dabei?</h2>
            <p className="text-sig-blue-100 mb-6">
              Kontaktieren Sie uns direkt — wir beantworten jede Frage gern persönlich.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/kontakt" className="bg-white text-sig-blue-dark hover:bg-sig-blue-50 px-8 py-3 rounded-xl font-bold transition-colors">
                Kontakt aufnehmen
              </Link>
              <Link href="/anfrage" className="border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-xl font-bold transition-colors flex items-center gap-2">
                Angebot anfordern <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
