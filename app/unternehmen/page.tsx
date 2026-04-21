import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Users, Award, MapPin, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Über uns — SIG Gerüstbau GmbH",
  description:
    "Lernen Sie SIG Gerüstbau kennen: Ihr zuverlässiger Partner für professionellen Gerüstbau in Thüringen seit über 20 Jahren.",
};

export default function UnternehmenPage() {
  return (
    <>
      <PageHero
        badge="Über uns"
        title="SIG Gerüstbau GmbH"
        subtitle="Seit über 20 Jahren Ihr verlässlicher Gerüstbau-Partner in Thüringen — bodenständig, zuverlässig, professionell."
        breadcrumbs={[{ name: "Unternehmen", href: "/unternehmen" }]}
      />

      {/* Unternehmensgeschichte */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
                Unsere Geschichte
              </span>
              <h2 className="text-3xl font-black text-slate-900 mt-2 mb-6">
                Gewachsenes Handwerk mit modernem Anspruch
              </h2>
              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  SIG Gerüstbau GmbH wurde in Thüringen gegründet und hat sich in den
                  vergangenen Jahrzehnten zu einem der verlässlichsten Gerüstbauunternehmen
                  in der Region entwickelt. Was klein begann, ist heute ein Betrieb mit
                  eigenem Fachpersonal, einem umfangreichen Gerüstdepot und einem breiten
                  Leistungsspektrum.
                </p>
                <p>
                  Unser Anspruch war von Anfang an klar: Qualität vor Quantität, Sicherheit
                  vor Schnelligkeit, Verlässlichkeit als Grundprinzip. Diese Werte haben
                  uns geholfen, langfristige Kundenbeziehungen zu aufzubauen — mit Privat-
                  kunden genauso wie mit Gewerbebetrieben, Industrieunternehmen und
                  öffentlichen Auftraggebern.
                </p>
                <p>
                  Heute bieten wir das gesamte Spektrum moderner Gerüstbaudienstleistungen
                  an — von der einfachen Fassadeneinrüstung bis zur komplexen Sonderkonstruktion
                  mit statischem Nachweis. Unser Team wächst kontinuierlich, und wir bilden
                  aktiv eigene Fachkräfte aus.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {[
                {
                  icon: Shield,
                  title: "Sicherheit ist Pflicht",
                  desc: "Alle unsere Gerüste entsprechen den aktuellen DGUV-Vorschriften und DIN-Normen. Vollständige Dokumentation ist für uns selbstverständlich.",
                },
                {
                  icon: Users,
                  title: "Eigenes Fachpersonal",
                  desc: "Wir arbeiten ausschließlich mit eigenem, ausgebildetem Fachpersonal. Kein Outsourcing, volle Verantwortung — von Anfang bis Ende.",
                },
                {
                  icon: Award,
                  title: "Zertifiziert & versichert",
                  desc: "Alle notwendigen Bescheinigungen, Versicherungen und Zertifikate sind stets aktuell. Downloads im Bereich Unterlagen.",
                },
                {
                  icon: MapPin,
                  title: "Regional verwurzelt",
                  desc: "Als Thüringer Unternehmen kennen wir die Region, die lokalen Anforderungen und sind schnell vor Ort — egal wo in Thüringen.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-11 h-11 bg-sig-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-sig-blue" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Zahlen */}
      <section className="py-16 bg-sig-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "20+", label: "Jahre im Gerüstbau" },
              { value: "500+", label: "Projekte realisiert" },
              { value: "50+", label: "Fachkräfte im Team" },
              { value: "100%", label: "Eigenes Personal" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-4xl font-black text-white mb-1">{s.value}</div>
                <div className="text-sig-blue-100 text-sm font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qualitätversprechen */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
              Was uns auszeichnet
            </span>
            <h2 className="text-3xl font-black text-slate-900 mt-2">
              Unser Qualitätsversprechen
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                nr: "01",
                title: "Planung vor Ort",
                desc: "Jedes Gerüstprojekt beginnt mit einer sorgfältigen Planung. Wir kommen für komplexe Objekte gern persönlich vorbei.",
              },
              {
                nr: "02",
                title: "Fachgerechte Montage",
                desc: "Unsere Gerüstbauer sind ausgebildete Fachkräfte. Wir arbeiten schnell, sauber und mit Respekt für Ihre Baustelle.",
              },
              {
                nr: "03",
                title: "Vollständige Übergabe",
                desc: "Kein Gerüst verlässt unseren Betrieb ohne vollständige Dokumentation. Sie bekommen alles, was Sie für Ihre Unterlagen brauchen.",
              },
            ].map((item) => (
              <div key={item.nr} className="bg-slate-50 rounded-2xl p-7 border border-slate-100">
                <div className="text-5xl font-black text-sig-blue-100 mb-4">{item.nr}</div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-black text-white mb-4">
            Lernen Sie uns persönlich kennen
          </h2>
          <p className="text-slate-400 mb-8">
            Wir beraten Sie gern — telefonisch, per Mail oder direkt auf Ihrer Baustelle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/kontakt" className="inline-flex items-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-sig-blue/25 hover:-translate-y-0.5">
              Kontakt aufnehmen <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/team" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold transition-colors">
              Team ansehen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
