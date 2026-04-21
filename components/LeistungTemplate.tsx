import Link from "next/link";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";
import PageHero from "./PageHero";

interface LeistungProps {
  title: string;
  subtitle: string;
  description: string[];
  einsatzbereiche: string[];
  vorteile: string[];
  seoKeywords?: string;
  heroImage?: string;
}

export default function LeistungTemplate({
  title,
  subtitle,
  description,
  einsatzbereiche,
  vorteile,
  heroImage,
}: LeistungProps) {
  return (
    <>
      <PageHero
        badge="Leistungen"
        title={title}
        subtitle={subtitle}
        breadcrumbs={[{ name: "Leistungen", href: "/leistungen" }]}
        cta
        image={heroImage}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Hauptinhalt */}
            <div className="lg:col-span-2">
              <div className="prose prose-slate max-w-none">
                {description.map((para, i) => (
                  <p key={i} className="text-slate-700 leading-relaxed mb-4 text-base">
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-10">
                <h2 className="text-2xl font-black text-slate-900 mb-6">
                  Typische Einsatzbereiche
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {einsatzbereiche.map((eb) => (
                    <div key={eb} className="flex items-start gap-3 bg-slate-50 rounded-xl p-4">
                      <CheckCircle className="w-5 h-5 text-sig-blue flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 text-sm">{eb}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10">
                <h2 className="text-2xl font-black text-slate-900 mb-6">
                  Unsere Leistung auf einen Blick
                </h2>
                <ul className="space-y-3">
                  {vorteile.map((v) => (
                    <li key={v} className="flex items-start gap-3">
                      <span className="text-sig-blue font-bold mt-0.5">✓</span>
                      <span className="text-slate-700">{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <div className="bg-sig-blue rounded-2xl p-6 text-white">
                <h3 className="font-black text-xl mb-3">Jetzt anfragen</h3>
                <p className="text-sig-blue-100 text-sm mb-5">
                  Erhalten Sie zeitnah ein kostenloses, unverbindliches Angebot.
                </p>
                <Link
                  href="/anfrage"
                  className="block text-center bg-white text-sig-blue-dark hover:bg-sig-blue-50 px-5 py-3 rounded-xl font-bold transition-colors mb-3"
                >
                  Angebot anfordern
                </Link>
                <a
                  href="tel:+493620352118"
                  className="flex items-center justify-center gap-2 border border-white/30 text-white hover:bg-white/10 px-5 py-3 rounded-xl font-semibold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Direkt anrufen
                </a>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-4">Weitere Leistungen</h3>
                <ul className="space-y-2">
                  {[
                    { name: "Fassadengerüste", href: "/leistungen/fassadengerueste" },
                    { name: "Raumgerüste", href: "/leistungen/raumgerueste" },
                    { name: "Fluchttreppen", href: "/leistungen/fluchttreppen" },
                    { name: "Treppentürme", href: "/leistungen/treppentuerme" },
                    { name: "Aufzüge", href: "/leistungen/aufzuege" },
                    { name: "Sonderkonstruktionen", href: "/leistungen/sonderkonstruktionen" },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="flex items-center justify-between text-sm text-slate-600 hover:text-sig-blue py-1.5 transition-colors"
                      >
                        {l.name}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-900 mb-3">Downloads</h3>
                <p className="text-sm text-slate-600 mb-4">
                  Aktuelle Zertifikate und Bescheinigungen zum Download.
                </p>
                <Link
                  href="/downloads"
                  className="inline-flex items-center gap-2 text-sig-blue hover:text-sig-blue-dark text-sm font-semibold"
                >
                  Zu den Downloads <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
            Interesse? Sprechen Sie uns an.
          </h2>
          <p className="text-slate-400 mb-8">
            Wir beraten Sie gern und erstellen Ihnen ein maßgeschneidertes Angebot.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/anfrage"
              className="inline-flex items-center justify-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-sig-blue/25 hover:-translate-y-0.5"
            >
              Angebot anfordern
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+493620352118"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold transition-colors"
            >
              <Phone className="w-5 h-5" />
              Direkt anrufen
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
