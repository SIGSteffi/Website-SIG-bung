import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum der SIG Gerüstbau GmbH gemäß § 5 TMG.",
};

export default function ImpressumPage() {
  return (
    <>
      <PageHero
        badge="Rechtliches"
        title="Impressum"
        breadcrumbs={[{ name: "Impressum", href: "/impressum" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate max-w-none">
            <h2 className="text-2xl font-black text-slate-900 mb-6">
              Angaben gemäß § 5 TMG
            </h2>

            <div className="space-y-6 text-slate-700">
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3">Unternehmen</h3>
                <p>
                  <strong>SIG Gerüstbau GmbH</strong><br />
                  Am Stausee 1<br />
                  99428 Grammetal, OT Niederzimmern<br />
                  Deutschland
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3">Kontakt</h3>
                <p>
                  Telefon: <a href="tel:+493620352118" className="text-sig-blue hover:underline">036203 / 52118</a><br />
                  Fax: 036203 / 52120<br />
                  E-Mail: <a href="mailto:info@siggeruestbau.de" className="text-sig-blue hover:underline">info@siggeruestbau.de</a>
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3">Vertretungsberechtigte Person</h3>
                <p>
                  Geschäftsführer: Jürgen Maaßen
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3">Registereintrag</h3>
                <p>
                  Eingetragen im Handelsregister.<br />
                  Registergericht: Amtsgericht Jena<br />
                  Registernummer: HRB 109519
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3">Umsatzsteuer-Identifikationsnummer</h3>
                <p>
                  USt-IdNr. gemäß § 27 a Umsatzsteuergesetz:<br />
                  DE 812169961
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3">Redaktionell verantwortlich</h3>
                <p>
                  Steffi Maaßen<br />
                  Anschrift wie oben
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3">Berufsrechtliche Angaben</h3>
                <p>
                  Zuständige Handwerkskammer: Handwerkskammer Erfurt<br />
                  Berufsbezeichnung: Gerüstbauer (verliehen in Deutschland)<br />
                  Berufsrechtliche Regelung: Handwerksordnung (HwO)
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3">EU-Streitschlichtung</h3>
                <p>
                  Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS)
                  bereit: <a href="https://ec.europa.eu/consumers/odr/" className="text-sig-blue hover:underline" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/consumers/odr/</a><br /><br />
                  Unsere E-Mail-Adresse finden Sie oben im Impressum.<br /><br />
                  Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                  Verbraucherschlichtungsstelle teilzunehmen.
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3">Haftung für Inhalte</h3>
                <p className="text-sm leading-relaxed">
                  Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen
                  Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind
                  wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte
                  fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine
                  rechtswidrige Tätigkeit hinweisen.
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3">Urheberrecht</h3>
                <p className="text-sm leading-relaxed">
                  Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
                  unterliegen dem deutschen Urheberrecht. Sämtliche Texte, Fotos und Inhalte auf
                  den einzelnen Seiten sind urheberrechtlich geschützt.<br />
                  Copyright © {new Date().getFullYear()}, SIG Gerüstbau GmbH.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
