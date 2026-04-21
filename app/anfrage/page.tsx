import type { Metadata } from "next";
import { Phone, Mail, Clock } from "lucide-react";
import AnfrageWizard from "./AnfrageWizard";

export const metadata: Metadata = {
  title: "Angebot anfordern",
  description:
    "Fordern Sie jetzt Ihr kostenloses Angebot für Gerüstbau an. Unser mehrstufiges Formular führt Sie schnell durch alle wichtigen Angaben.",
};

export default function AnfragePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
            Kostenlos & unverbindlich
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white mt-3 mb-4">
            Angebot anfordern
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Beschreiben Sie uns Ihr Projekt in wenigen Schritten — wir erstellen Ihnen ein
            transparentes Angebot, in der Regel zeitnah.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 bg-slate-50 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Wizard */}
            <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <AnfrageWizard />
            </div>

            {/* Sidebar */}
            <div className="space-y-5 sticky top-24">
              {/* Kontakt */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">Lieber direkt?</h3>
                <div className="space-y-3">
                  <a
                    href="tel:+493620352118"
                    className="flex items-center gap-3 text-slate-700 hover:text-sig-blue transition-colors"
                  >
                    <div className="w-10 h-10 bg-sig-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-sig-blue" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Telefon</p>
                      <p className="font-semibold">036203 / 52118</p>
                    </div>
                  </a>
                  <a
                    href="mailto:info@siggeruestbau.de"
                    className="flex items-center gap-3 text-slate-700 hover:text-sig-blue transition-colors"
                  >
                    <div className="w-10 h-10 bg-sig-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-sig-blue" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">E-Mail</p>
                      <p className="font-semibold">info@siggeruestbau.de</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Erreichbarkeit */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-sig-blue" />
                  <h3 className="font-bold text-slate-900">Erreichbarkeit</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Mo – Fr</span>
                    <span className="font-medium">07:00 – 17:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Samstag</span>
                    <span className="font-medium">08:00 – 12:00</span>
                  </div>
                </div>
              </div>

              {/* Versprechen */}
              <div className="bg-sig-blue-50 rounded-2xl border border-sig-blue-100 p-6">
                <h3 className="font-bold text-slate-900 mb-3">Unser Versprechen</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {[
                    "Antwort zeitnah",
                    "Kostenloses & unverbindliches Angebot",
                    "Transparente Preisgestaltung",
                    "Individuelle Beratung",
                  ].map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="text-sig-blue font-bold mt-0.5">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
