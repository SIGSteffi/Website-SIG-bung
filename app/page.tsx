import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  Clock,
  Award,
  Users,
  Phone,
  ArrowRight,
  CheckCircle,
  MapPin,
  Download,
  Briefcase,
  ChevronRight,
  Star,
  HardHat,
  Building2,
  Wrench,
  Layers,
  Move,
  Fence,
  Triangle,
  Package,
} from "lucide-react";

export const metadata: Metadata = {
  title: "SIG Gerüstbau GmbH — Professioneller Gerüstbau in Thüringen",
  description:
    "Zuverlässiger Gerüstbau in Thüringen. Fassadengerüste, Raumgerüste, Sonderkonstruktionen — jetzt kostenloses Angebot anfordern.",
};

const leistungen = [
  {
    icon: Building2,
    title: "Fassadengerüste",
    desc: "Normgerechte Arbeitsgerüste für Fassadensanierung, Malerarbeiten und Dämmung.",
    href: "/leistungen/fassadengerueste",
  },
  {
    icon: Layers,
    title: "Raumgerüste",
    desc: "Raumgerüste für Hallendecken, Industrieanlagen und schwer zugängliche Innenbereiche.",
    href: "/leistungen/raumgerueste",
  },
  {
    icon: Triangle,
    title: "Fluchttreppen & Treppentürme",
    desc: "Temporäre Flucht- und Rettungstreppen für Baustellen und Veranstaltungen.",
    href: "/leistungen/fluchttreppen",
  },
  {
    icon: Package,
    title: "Fußgängertunnel",
    desc: "Schutztunnel für Fußgänger unter Gerüstkonstruktionen — sicher und normkonform.",
    href: "/leistungen/fussgaengertunnel",
  },
  {
    icon: Move,
    title: "Aufzüge",
    desc: "Lasten- und Personenaufzüge für effiziente Materialtransporte auf Ihrer Baustelle.",
    href: "/leistungen/aufzuege",
  },
  {
    icon: Shield,
    title: "Wetterschutzdächer",
    desc: "Witterungsunabhängig arbeiten: Einhausungen und Wetterschutzüberdachungen.",
    href: "/leistungen/wetterschutzdaecher",
  },
  {
    icon: Wrench,
    title: "Sonderkonstruktionen",
    desc: "Individuelle Gerüstlösungen für komplexe Geometrien, Brücken und Industrieanlagen.",
    href: "/leistungen/sonderkonstruktionen",
  },
  {
    icon: Move,
    title: "Fahrgerüste",
    desc: "Flexible Rollgerüste für schnelle Einsätze in Hallen, Theatern und Lagerhäusern.",
    href: "/leistungen/fahrgerueste",
  },
  {
    icon: Fence,
    title: "Bauzäune",
    desc: "Absperrung und Sicherung von Baustellen mit normgerechten Bauzäunen.",
    href: "/leistungen/bauzaeune",
  },
];

const vorteile = [
  {
    icon: Shield,
    title: "Zertifizierte Sicherheit",
    desc: "Alle Gerüste werden nach DGUV- und DIN-Normen errichtet. Regelmäßige Prüfungen und vollständige Dokumentation sind für uns selbstverständlich.",
  },
  {
    icon: Clock,
    title: "Termintreu & zuverlässig",
    desc: "Wir planen Ihr Gerüst so, dass Ihr Bauzeitplan eingehalten wird. Kurzfristige Einsätze sind möglich — sprechen Sie uns an.",
  },
  {
    icon: Award,
    title: "Erfahrung & Kompetenz",
    desc: "Über 25 Jahre Erfahrung im Gerüstbau. Unser Team kennt die Anforderungen verschiedenster Branchen und Baustellen.",
  },
  {
    icon: Users,
    title: "Eigenes Fachpersonal",
    desc: "Wir arbeiten ausschließlich mit eigenem, qualifiziertem Fachpersonal — keine Subunternehmer, volle Verantwortung, gleichbleibende Qualität.",
  },
  {
    icon: HardHat,
    title: "Komplettservice",
    desc: "Von der Planung über Auf- und Abbau bis zur Statik und Dokumentation — alles aus einer Hand, ohne Koordinationsaufwand für Sie.",
  },
  {
    icon: MapPin,
    title: "Regional verwurzelt",
    desc: "Als Thüringer Unternehmen kennen wir die Region, die lokalen Anforderungen und sind schnell vor Ort — für Privat und Gewerbe.",
  },
];

const ablauf = [
  {
    step: "01",
    title: "Anfrage stellen",
    desc: "Füllen Sie unser Anfrageformular aus oder rufen Sie uns direkt an. Wir benötigen nur wenige Angaben zum Projekt.",
  },
  {
    step: "02",
    title: "Beratung & Angebot",
    desc: "Wir melden uns zeitnah mit einem klaren, transparenten Angebot — inkl. Gerüstplan wenn nötig.",
  },
  {
    step: "03",
    title: "Termin & Planung",
    desc: "Nach Auftragserteilung koordinieren wir gemeinsam den Auf- und Abbautermin passend zu Ihrem Bauzeitplan.",
  },
  {
    step: "04",
    title: "Montage & Übergabe",
    desc: "Unsere Fachkräfte montieren das Gerüst termingerecht und sicher. Übergabe mit vollständiger Dokumentation.",
  },
];

const referenzenTeaser = [
  {
    titel: "Wohngebäude Erfurt",
    kategorie: "Fassadengerüst",
    beschreibung:
      "Vollständige Fassadensanierung eines 5-stöckigen Wohngebäudes inkl. Wärmedämmung.",
    bild: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80&auto=format&fit=crop",
  },
  {
    titel: "Industriehalle Jena",
    kategorie: "Raumgerüst",
    beschreibung:
      "Komplexes Raumgerüst für Deckensanierung einer 2.400 m² großen Produktionshalle.",
    bild: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80&auto=format&fit=crop",
  },
  {
    titel: "Krankenhaus Gera",
    kategorie: "Sonderkonstruktion",
    beschreibung:
      "Sondergerüst für laufenden Klinikbetrieb — mit besonderen Anforderungen an Lärm- und Staubschutz.",
    bild: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
  },
];

const faqs = [
  {
    frage: "Welche Gerüstarten bieten Sie an?",
    antwort:
      "Wir realisieren alle gängigen Gerüstarten: Fassadengerüste, Raumgerüste, Fahrgerüste, Fluchttreppen, Treppentürme, Fußgängertunnel, Wetterschutzdächer und Sonderkonstruktionen. Auch Bauzäune und Aufzüge gehören zu unserem Portfolio.",
  },
  {
    frage: "Was kostet ein Gerüst?",
    antwort:
      "Die Kosten hängen von Größe, Standzeit, Zugänglichkeit und Zusatzleistungen ab. Nach einer kurzen Projektbeschreibung erstellen wir Ihnen schnell ein individuelles Angebot — kostenlos und unverbindlich.",
  },
  {
    frage: "Wie schnell kann aufgebaut werden?",
    antwort:
      "In der Regel sind wir innerhalb von 1–3 Werktagen einsatzbereit. Bei dringenden Projekten sprechen Sie uns direkt an — wir finden immer eine Lösung.",
  },
  {
    frage: "Benötige ich eine Genehmigung?",
    antwort:
      "Bei Gerüsten auf öffentlichem Gehweg oder Straße ist in der Regel eine Sondernutzungserlaubnis erforderlich. Wir unterstützen Sie bei der Antragstellung und wissen, was lokal zu beachten ist.",
  },
  {
    frage: "Kann ich ein Gerüst auch nur mieten?",
    antwort:
      "Ja — wir bieten Gerüste zur Miete für den Selbstaufbau sowie mit vollständigem Auf- und Abbauservice an. Sprechen Sie uns auf Ihre individuelle Anforderung an.",
  },
  {
    frage: "Welche Unterlagen erhalten Auftraggeber?",
    antwort:
      "Sie erhalten eine vollständige Gerüstdokumentation inkl. Aufbau- und Verwendungsanleitung, Prüfnachweise und auf Wunsch eine statische Berechnung. Alle aktuellen Bescheinigungen finden Sie auch im Downloads-Bereich.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-slate-900">
        {/* Background photo with dark overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-slate-900/85 to-slate-900/70" />
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-sig-blue via-sig-blue-light to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-sig-blue/10 border border-sig-blue/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-sig-blue" />
              <span className="text-sig-blue-light text-sm font-medium">
                Ihr Gerüstbau-Partner in Thüringen
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              Sicher.{" "}
              <span className="text-sig-blue">Zuverlässig.</span>
              <br />
              Professionell.
            </h1>

            <p className="text-xl text-slate-300 leading-relaxed mb-8 max-w-2xl">
              SIG Gerüstbau GmbH — Ihr erfahrener Spezialist für Gerüstbau in Thüringen.
              Von Fassadengerüsten bis zu Sonderkonstruktionen: Wir planen,
              montieren und betreuen Ihr Gerüst — termingerecht und normkonform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/anfrage"
                className="inline-flex items-center justify-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg shadow-sig-blue/30 hover:shadow-sig-blue/50 hover:-translate-y-0.5"
              >
                Angebot anfordern
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:+493620352118"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200"
              >
                <Phone className="w-5 h-5" />
                Jetzt anrufen
              </a>
            </div>

            <div className="flex flex-wrap gap-8">
              {[
                { value: "25+", label: "Jahre Erfahrung" },
                { value: "500+", label: "Projekte abgeschlossen" },
                { value: "100%", label: "Eigenes Fachpersonal" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="text-3xl font-black text-sig-blue">{item.value}</div>
                  <div className="text-sm text-slate-400 leading-tight">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LEISTUNGEN */}
      <section className="py-20 bg-white" id="leistungen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
                Was wir bieten
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2">
                Gerüstlösungen für jeden Bedarf
              </h2>
              <p className="text-slate-600 mt-3 max-w-xl">
                Ob Standardgerüst oder komplexe Sonderkonstruktion — wir haben die passende
                Lösung für Ihr Bauprojekt.
              </p>
            </div>
            <Link
              href="/leistungen"
              className="flex-shrink-0 inline-flex items-center gap-2 text-sig-blue hover:text-sig-blue-dark font-semibold transition-colors"
            >
              Alle Leistungen <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {leistungen.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group bg-white border border-slate-200 rounded-2xl p-6 hover:border-sig-blue-100 hover:shadow-lg hover:shadow-sig-blue/5 transition-all duration-200 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-sig-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-sig-blue transition-colors duration-200">
                  <item.icon className="w-6 h-6 text-sig-blue group-hover:text-white transition-colors duration-200" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{item.desc}</p>
                <span className="text-sig-blue text-sm font-semibold flex items-center gap-1">
                  Mehr erfahren <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WARUM SIG */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
              Warum SIG Gerüstbau?
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2">
              Ihr Projekt in erfahrenen Händen
            </h2>
            <p className="text-slate-600 mt-3 max-w-2xl mx-auto">
              Wir verstehen, dass ein Gerüst mehr ist als eine Hilfskonstruktion — es ist die
              Grundlage, auf der Ihr Projekt sicher und effizient durchgeführt werden kann.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vorteile.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-sig-blue-50 rounded-xl flex items-center justify-center mb-5">
                  <v.icon className="w-6 h-6 text-sig-blue" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-3">{v.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABLAUF */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
              So einfach geht&apos;s
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2">
              Von der Anfrage bis zum Gerüst
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ablauf.map((a) => (
              <div key={a.step} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-sig-blue text-white text-2xl font-black mb-5">
                  {a.step}
                </div>
                <h3 className="font-bold text-slate-900 mb-3">{a.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/anfrage"
              className="inline-flex items-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-sig-blue/25 hover:shadow-sig-blue/40 hover:-translate-y-0.5"
            >
              Jetzt Anfrage stellen
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* REFERENZEN TEASER */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
                Referenzen
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mt-2">
                Projekte, auf die wir stolz sind
              </h2>
            </div>
            <Link
              href="/referenzen"
              className="flex-shrink-0 inline-flex items-center gap-2 text-sig-blue-light hover:text-sig-blue-light font-semibold transition-colors"
            >
              Alle Referenzen <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {referenzenTeaser.map((ref) => (
              <div
                key={ref.titel}
                className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-sig-blue/30 transition-colors"
              >
                <div className="aspect-video overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={ref.bild}
                    alt={ref.titel}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="text-sig-blue text-xs font-bold uppercase tracking-wider">
                    {ref.kategorie}
                  </span>
                  <h3 className="font-bold text-white mt-1 mb-2">{ref.titel}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{ref.beschreibung}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-sig-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "25+", label: "Jahre Erfahrung" },
              { value: "500+", label: "Projekte realisiert" },
              { value: "50+", label: "Mitarbeiter" },
              { value: "100%", label: "Eigenes Fachpersonal" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl sm:text-5xl font-black text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-sig-blue-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
              Häufige Fragen
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2">
              Antworten auf Ihre Fragen
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.frage}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100"
              >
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

          <div className="text-center mt-10">
            <Link href="/faq" className="text-sig-blue hover:text-sig-blue-dark font-semibold">
              Alle FAQs ansehen →
            </Link>
          </div>
        </div>
      </section>

      {/* DOWNLOADS TEASER */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="w-12 h-12 bg-sig-blue-50 rounded-xl flex items-center justify-center mb-4">
                  <Download className="w-6 h-6 text-sig-blue" />
                </div>
                <h2 className="text-2xl font-black text-slate-900 mb-2">
                  Zertifikate & Unterlagen
                </h2>
                <p className="text-slate-600 max-w-lg">
                  Laden Sie aktuelle Bescheinigungen, Zertifikate und Nachweise herunter —
                  für Ihre Ausschreibungsunterlagen oder zur Vorlage bei Behörden.
                </p>
                <div className="flex flex-wrap gap-3 mt-4">
                  {[
                    "Gewerbeanmeldung",
                    "Versicherungsnachweis",
                    "SOKA-BAU-Bescheinigung",
                    "Unbedenklichkeitsbescheinigung",
                  ].map((doc) => (
                    <span
                      key={doc}
                      className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 text-xs font-medium px-3 py-1.5 rounded-full"
                    >
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      {doc}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href="/downloads"
                className="flex-shrink-0 inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
              >
                <Download className="w-4 h-4" />
                Downloads öffnen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* REGION */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
                Unser Einsatzgebiet
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2 mb-4">
                In ganz Thüringen für Sie da
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                SIG Gerüstbau ist in ganz Thüringen tätig — von Erfurt über Jena und Gera
                bis zu kleineren Gemeinden im ländlichen Raum.
              </p>
              <div className="grid grid-cols-2 gap-2 mb-6">
                {["Erfurt", "Jena", "Gera", "Weimar", "Gotha", "Nordhausen", "Eisenach", "Altenburg"].map(
                  (ort) => (
                    <div key={ort} className="flex items-center gap-2 text-slate-700">
                      <MapPin className="w-4 h-4 text-sig-blue flex-shrink-0" />
                      <span className="text-sm font-medium">{ort}</span>
                    </div>
                  )
                )}
              </div>
              <Link
                href="/einsatzgebiet"
                className="inline-flex items-center gap-2 text-sig-blue hover:text-sig-blue-dark font-semibold"
              >
                Einsatzgebiet ansehen <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:w-1/2">
              <div className="rounded-3xl aspect-video overflow-hidden border border-slate-200 relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80&auto=format&fit=crop"
                  alt="Baustelle mit Gerüst"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-5 h-5 text-sig-blue-light" />
                    <p className="text-lg font-bold">Ganz Thüringen</p>
                  </div>
                  <p className="text-xs text-white/80">
                    Von Erfurt bis in die kleinste Gemeinde — wir kommen zu Ihnen.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KARRIERE TEASER */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
                Karriere
              </span>
              <h2 className="text-3xl font-black text-white mt-2 mb-3">
                Werde Teil des Teams
              </h2>
              <p className="text-slate-400 max-w-lg">
                Wir suchen zuverlässige Fachkräfte und Quereinsteiger, die mit uns wachsen
                wollen. Sichere Anstellung, faire Bezahlung, familiäres Umfeld.
              </p>
              <div className="flex flex-wrap gap-3 mt-5">
                {["Gerüstbauer (m/w/d)", "Monteur (m/w/d)", "Quereinsteiger willkommen"].map(
                  (stelle) => (
                    <span
                      key={stelle}
                      className="bg-slate-800 text-slate-300 text-sm font-medium px-4 py-2 rounded-lg border border-slate-700"
                    >
                      {stelle}
                    </span>
                  )
                )}
              </div>
            </div>
            <Link
              href="/karriere"
              className="flex-shrink-0 inline-flex items-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-sig-blue/30 hover:-translate-y-0.5"
            >
              <Briefcase className="w-5 h-5" />
              Jetzt bewerben
            </Link>
          </div>
        </div>
      </section>

      {/* ABSCHLIESSENDER CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-sig-blue-light fill-sig-blue-light" />
            ))}
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4">
            Bereit für Ihr Projekt?
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Beschreiben Sie uns kurz Ihr Vorhaben — wir melden uns zeitnah
            mit einem transparenten Angebot.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/anfrage"
              className="inline-flex items-center justify-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-sig-blue/25 hover:-translate-y-0.5"
            >
              Kostenloses Angebot anfordern
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+493620352118"
              className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 px-10 py-4 rounded-xl font-bold text-lg transition-colors"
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
