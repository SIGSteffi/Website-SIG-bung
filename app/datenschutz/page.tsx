import type { Metadata } from "next";
import { AlertCircle } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description:
    "Datenschutzerklärung der SIG Gerüstbau GmbH gemäß DSGVO und BDSG.",
};

export default function DatenschutzPage() {
  return (
    <>
      <PageHero
        badge="Rechtliches"
        title="Datenschutzerklärung"
        breadcrumbs={[{ name: "Datenschutz", href: "/datenschutz" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* TODO-Banner */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex gap-4 mb-10">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-amber-900 mb-1">
                ⚠ Vor Livegang durch Rechtsanwalt prüfen lassen
              </p>
              <p className="text-sm text-amber-800">
                Diese Datenschutzerklärung ist eine Vorlage und muss vor dem Livegang auf
                Vollständigkeit und Richtigkeit geprüft werden. Insbesondere die mit <strong>[TODO]</strong> markierten Stellen müssen ausgefüllt werden. Ein Datenschutzbeauftragter oder Rechtsanwalt
                sollte die finale Version abnehmen.
              </p>
            </div>
          </div>

          <div className="space-y-8 text-slate-700">
            <div>
              <h2 className="text-2xl font-black text-slate-900 mb-4">1. Datenschutz auf einen Blick</h2>
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4 text-sm leading-relaxed">
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Allgemeine Hinweise</h3>
                  <p>
                    Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
                    personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene
                    Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Datenerfassung auf dieser Website</h3>
                  <p>
                    Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen
                    Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-900 mb-4">2. Verantwortlicher</h2>
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-sm">
                <p>
                  <strong>SIG Gerüstbau GmbH</strong><br />
                  Am Stausee 1<br />
                  99428 Grammetal, OT Niederzimmern<br />
                  E-Mail: info@siggeruestbau.de<br />
                  Telefon: 036203 / 52118
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-900 mb-4">3. Datenerfassung auf dieser Website</h2>
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-sm space-y-4">
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Cookies</h3>
                  <p>
                    Diese Website verwendet ausschließlich technisch notwendige Cookies.
                    Es werden keine Tracking- oder Analyse-Cookies ohne Ihre ausdrückliche
                    Einwilligung gesetzt. Die Einwilligung kann über unseren Cookie-Banner
                    gegeben oder widerrufen werden.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Server-Log-Dateien</h3>
                  <p>
                    Der Provider dieser Website erhebt und speichert automatisch Informationen
                    in sogenannten Server-Log-Dateien, die Ihr Browser automatisch übermittelt.
                    Dies sind: Browsertyp und Browserversion, verwendetes Betriebssystem,
                    Referrer URL, Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage
                    und IP-Adresse. Diese Daten werden nicht mit anderen Datenquellen zusammengeführt.
                  </p>
                  <p className="mt-2">
                    Hosting-Anbieter: <span className="text-amber-600">[TODO: Hosting-Anbieter und Serverstandort eintragen]</span>
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Kontaktformular</h3>
                  <p>
                    Wenn Sie uns über das Kontaktformular eine Anfrage zukommen lassen, werden die
                    Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen
                    Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen
                    bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
                  </p>
                  <p className="mt-2">
                    Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b
                    DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt, oder
                    auf Grundlage unserer berechtigten Interessen (Art. 6 Abs. 1 lit. f DSGVO) an
                    der effektiven Bearbeitung der an uns gerichteten Anfragen.
                  </p>
                  <p className="mt-2 text-amber-600">
                    [TODO: Angaben zum Speicherort der Formulardaten — hier: Supabase-Datenbank,
                    Serverstandort, Auftragsverarbeitungsvertrag mit Supabase prüfen/eintragen]
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-900 mb-4">4. Webfonts</h2>
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-sm">
                <p>
                  Diese Website verwendet Google Fonts (Schriftart: Inter). Die Schriften werden
                  beim ersten Seitenaufruf vom Server von Google heruntergeladen. Dabei wird Ihre
                  IP-Adresse an Google übertragen.
                </p>
                <p className="mt-2 text-amber-600">
                  [TODO: Falls Google Fonts DSGVO-konform lokal gehostet werden sollen,
                  Fonts in den Build-Prozess einbinden und diese Passage entsprechend anpassen.]
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-900 mb-4">5. Externe Dienste</h2>
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-sm space-y-4">
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Supabase (Datenbankdienst)</h3>
                  <p>
                    Zur Speicherung von Kontaktanfragen, Angebots-Anfragen und Bewerbungen nutzen
                    wir den Dienst Supabase (Supabase, Inc.). Die Datenschutzrichtlinie von Supabase
                    finden Sie unter: https://supabase.com/privacy
                  </p>
                  <p className="mt-2 text-amber-600">
                    [TODO: Auftragsverarbeitungsvertrag (AVV) mit Supabase abschließen und hier
                    referenzieren. Serverstandort von Supabase prüfen (bevorzugt EU-Region).]
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Karten</h3>
                  <p>
                    Für die Einbindung von Karten (z.B. zur Darstellung des Einsatzgebietes) wird
                    auf Ihren ausdrücklichen Wunsch hin ein externer Kartendienst geladen. Erst nach
                    Ihrer Einwilligung über den Cookie-Banner werden entsprechende Daten übertragen.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-900 mb-4">6. Ihre Rechte</h2>
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-sm">
                <p className="mb-3">
                  Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten
                  personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der
                  Datenverarbeitung. Sie haben außerdem das Recht auf Berichtigung, Sperrung oder
                  Löschung dieser Daten.
                </p>
                <p>
                  Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit
                  unter der im Impressum angegebenen Adresse an uns wenden.
                </p>
                <p className="mt-3">
                  Außerdem steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.
                  In Thüringen ist dies der Thüringer Landesbeauftragte für den Datenschutz und die
                  Informationsfreiheit (TLfDI), www.tlfdi.de.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-900 mb-4">7. Reichweitenanalyse (anonymes Besucher-Tracking)</h2>
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-sm space-y-4">
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Was wir erfassen</h3>
                  <p>
                    Ausschließlich nach Ihrer ausdrücklichen Einwilligung über den Cookie-Banner
                    erfassen wir anonymisierte Nutzungsstatistiken, um diese Website kontinuierlich zu
                    verbessern. Erhoben werden:
                  </p>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>aufgerufene Seiten und Scroll-Tiefe</li>
                    <li>Klicks auf Links und Buttons</li>
                    <li>Interaktionen mit Formularen (Start, Feld-Fokus, Absenden) — <strong>ohne</strong> die von Ihnen eingegebenen Werte</li>
                    <li>Verweildauer pro Seite</li>
                    <li>Referrer (die vorherige Seite, über die Sie zu uns gekommen sind) sowie UTM-Kampagnen­parameter</li>
                    <li>Browsertyp, Betriebssystem-Familie, Sprache, Zeitzone, Bildschirm- und Fenstergröße</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Was wir <em>nicht</em> erfassen</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Keine IP-Adresse.</strong> Weder roh noch gekürzt noch gehasht — in den Tracking-Tabellen wird keine IP gespeichert.</li>
                    <li><strong>Keine Cookies zur Wiedererkennung.</strong> Die Sitzungs-Kennung lebt nur in Ihrem Browser-Tab (<code>sessionStorage</code>) und verschwindet beim Schließen des Tabs.</li>
                    <li><strong>Kein Fingerprinting.</strong> Kein Canvas-Hash, keine Schriftarten-Enumeration, kein WebGL-Readout.</li>
                    <li><strong>Keine Formular-Inhalte.</strong> Beim Ausfüllen wird nur erfasst, <em>welches</em> Feld fokussiert wird — nie <em>was</em> Sie eintragen.</li>
                    <li><strong>Keine Weitergabe an Dritte.</strong> Die Daten verlassen unser Supabase-Backend nicht.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Rechtsgrundlage und Widerruf</h3>
                  <p>
                    Die Verarbeitung erfolgt ausschließlich auf Grundlage Ihrer Einwilligung gemäß
                    Art. 6 Abs. 1 lit. a DSGVO. Ohne Einwilligung wird <strong>kein</strong>
                    &nbsp;Tracking-Request an unseren Server gesendet.
                  </p>
                  <p className="mt-2">
                    Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen.
                    Dazu genügt es, die Website-Daten in Ihrem Browser für diese Domain zu löschen
                    oder uns eine formlose Mitteilung an die im Impressum angegebenen Kontaktdaten
                    zu senden. Bereits gespeicherte, anonyme Daten können mangels Personenbezug
                    nicht mehr einzelnen Personen zugeordnet und gelöscht werden.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Speicherung</h3>
                  <p>
                    Die erfassten Daten werden in unserer Supabase-Datenbank gespeichert (siehe
                    Abschnitt 5). Eine automatische Löschung älterer Daten ist vorgesehen; der
                    konkrete Zeitraum wird derzeit festgelegt.
                  </p>
                  <p className="mt-2 text-amber-600">
                    [TODO: Aufbewahrungsfrist festlegen (Empfehlung: 12 Monate) und hier eintragen.]
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-900 mb-4">8. Datensicherheit</h2>
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-sm">
                <p>
                  Diese Website nutzt aus Sicherheitsgründen und zum Schutz der Übertragung
                  vertraulicher Inhalte, wie zum Beispiel Anfragen, die Sie an uns als Seitenbetreiber
                  senden, eine SSL-/TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie
                  daran, dass die Adresszeile des Browsers von &quot;http://&quot; auf &quot;https://&quot; wechselt.
                </p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
              <h3 className="font-bold text-amber-900 mb-3">
                Checkliste — vor Livegang zu vervollständigen
              </h3>
              <ul className="space-y-2 text-sm text-amber-800">
                {[
                  "Adresse des Verantwortlichen eintragen",
                  "Telefonnummer eintragen",
                  "Hosting-Anbieter und Serverstandort eintragen",
                  "AVV mit Supabase abschließen und Serverstandort prüfen",
                  "Google Fonts: Lokal hosten oder Einwilligung einholen",
                  "Cookie-Banner auf Vollständigkeit prüfen",
                  "Tracking: Aufbewahrungsfrist für anonyme Sessions/Events festlegen (Empfehlung: 12 Monate)",
                  "Datenschutzerklärung von Rechtsanwalt abnehmen lassen",
                  "Datenschutzbeauftragter — Pflicht prüfen (ab 20 Mitarbeiter mit regelmäßiger Datenverarbeitung)",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold mt-0.5">☐</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
