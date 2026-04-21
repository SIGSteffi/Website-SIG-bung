import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink, Share2, Link2 } from "lucide-react";

const leistungen = [
  { name: "Fassadengerüste", href: "/leistungen/fassadengerueste" },
  { name: "Raumgerüste", href: "/leistungen/raumgerueste" },
  { name: "Fluchttreppen", href: "/leistungen/fluchttreppen" },
  { name: "Treppentürme", href: "/leistungen/treppentuerme" },
  { name: "Aufzüge", href: "/leistungen/aufzuege" },
  { name: "Wetterschutzdächer", href: "/leistungen/wetterschutzdaecher" },
  { name: "Sonderkonstruktionen", href: "/leistungen/sonderkonstruktionen" },
  { name: "Bauzäune", href: "/leistungen/bauzaeune" },
];

const unternehmen = [
  { name: "Über uns", href: "/unternehmen" },
  { name: "Team", href: "/team" },
  { name: "Referenzen", href: "/referenzen" },
  { name: "Downloads", href: "/downloads" },
  { name: "Karriere", href: "/karriere" },
  { name: "FAQ", href: "/faq" },
  { name: "Einsatzgebiet", href: "/einsatzgebiet" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">
      {/* CTA Banner */}
      <div className="bg-sig-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white">
                Bereit für Ihr Gerüstprojekt?
              </h3>
              <p className="text-sig-blue-100 mt-1">
                Kostenlose Beratung und schnelles Angebot — wir melden uns zeitnah.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <Link
                href="/anfrage"
                className="bg-white text-sig-blue-dark hover:bg-sig-blue-50 px-6 py-3 rounded-lg font-semibold transition-colors text-center"
              >
                Angebot anfragen
              </Link>
              <a
                href="tel:+493620352118"
                className="border-2 border-white text-white hover:bg-white/10 px-6 py-3 rounded-lg font-semibold transition-colors text-center"
              >
                Jetzt anrufen
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company info */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="SIG Gerüstbau GmbH"
                width={531}
                height={50}
                className="brightness-0 invert"
                style={{ height: '36px', width: 'auto', display: 'block' }}
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Ihre Spezialisten im Gerüstbau — seit über 25 Jahren in Thüringen
              im Einsatz. Qualität, Sicherheit und Termintreue.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-sig-blue mt-0.5 flex-shrink-0" />
                <span>Am Stausee 1, 99428 Grammetal, OT Niederzimmern</span>
              </div>
              <a
                href="tel:+493620352118"
                className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-sig-blue flex-shrink-0" />
                036203 / 52118
              </a>
              <a
                href="mailto:info@siggeruestbau.de"
                className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-sig-blue flex-shrink-0" />
                info@siggeruestbau.de
              </a>
            </div>
            <div className="flex gap-3 mt-6">
              <a
                href="https://www.instagram.com/siggeruestbau.de"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-lg bg-slate-800 hover:bg-sig-blue transition-colors text-slate-400 hover:text-white"
                aria-label="Instagram"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-lg bg-slate-800 hover:bg-sig-blue transition-colors text-slate-400 hover:text-white"
                aria-label="Facebook"
              >
                <Link2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Leistungen */}
          <div>
            <h4 className="font-bold text-white mb-5">Leistungen</h4>
            <ul className="space-y-2.5">
              {leistungen.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 hover:text-sig-blue-light transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/leistungen"
                  className="text-sm text-sig-blue-light hover:text-sig-blue-light transition-colors flex items-center gap-1"
                >
                  Alle Leistungen <ExternalLink className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Unternehmen */}
          <div>
            <h4 className="font-bold text-white mb-5">Unternehmen</h4>
            <ul className="space-y-2.5">
              {unternehmen.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 hover:text-sig-blue-light transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Öffnungszeiten & Kontakt */}
          <div>
            <h4 className="font-bold text-white mb-5">Erreichbarkeit</h4>
            <div className="space-y-3 text-sm text-slate-400 mb-6">
              <div className="flex justify-between">
                <span>Mo – Do</span>
                <span className="text-white">07:30 – 16:00 Uhr</span>
              </div>
              <div className="flex justify-between">
                <span>Freitag</span>
                <span className="text-white">07:30 – 15:00 Uhr</span>
              </div>
              <div className="flex justify-between">
                <span>Sa / So</span>
                <span className="text-slate-600">Geschlossen</span>
              </div>
            </div>
            <div className="bg-slate-800 rounded-xl p-4">
              <p className="text-sm font-semibold text-white mb-1">Schnellanfrage</p>
              <p className="text-xs text-slate-400 mb-3">
                Angebot zeitnah
              </p>
              <Link
                href="/anfrage"
                className="block text-center bg-sig-blue hover:bg-sig-blue-dark text-white text-sm font-semibold py-2.5 rounded-lg transition-colors"
              >
                Angebot anfordern →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <p>© {currentYear} SIG Gerüstbau GmbH. Alle Rechte vorbehalten.</p>
            <div className="flex items-center gap-6">
              <Link href="/impressum" className="hover:text-sig-blue-light transition-colors">
                Impressum
              </Link>
              <Link href="/datenschutz" className="hover:text-sig-blue-light transition-colors">
                Datenschutz
              </Link>
              <Link href="/kontakt" className="hover:text-sig-blue-light transition-colors">
                Kontakt
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
