"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver as _zodResolver } from "@hookform/resolvers/zod";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const zodResolver = _zodResolver as any;
import { z } from "zod";
import Link from "next/link";
import {
  Briefcase,
  Shield,
  Heart,
  TrendingUp,
  Users,
  CheckCircle,
  Send,
  Loader2,
  Phone,
  Mail,
} from "lucide-react";

const bewerbungSchema = z.object({
  stelle: z.string().min(1, "Bitte wählen Sie eine Stelle"),
  vorname: z.string().min(2, "Vorname erforderlich"),
  nachname: z.string().min(2, "Nachname erforderlich"),
  email: z.string().email("Gültige E-Mail erforderlich"),
  telefon: z.string().min(6, "Telefonnummer erforderlich"),
  nachricht: z.string().optional(),
  dsgvo: z.literal(true, "Bitte stimmen Sie der Datenschutzerklärung zu"),
});

type BewerbungData = z.infer<typeof bewerbungSchema>;

const stellen = [
  {
    titel: "Gerüstbauer (m/w/d)",
    typ: "Vollzeit",
    beschreibung:
      "Sie errichten und montieren Gerüste auf verschiedensten Baustellen. Teamarbeit, Verantwortungsbewusstsein und handwerkliches Geschick sind gefragt.",
    anforderungen: [
      "Abgeschlossene Ausbildung als Gerüstbauer oder vergleichbarer Beruf",
      "Körperliche Belastbarkeit und Schwindelfreiheit",
      "Führerschein Klasse B",
      "Teamfähigkeit und Zuverlässigkeit",
    ],
  },
  {
    titel: "Gerüstbau-Monteur (m/w/d)",
    typ: "Vollzeit",
    beschreibung:
      "Als Monteur unterstützen Sie unsere Teams auf der Baustelle. Auch als Quereinsteiger mit handwerklicher Erfahrung sehr willkommen.",
    anforderungen: [
      "Handwerkliche Grundkenntnisse",
      "Körperliche Fitness und Schwindelfreiheit",
      "Führerschein von Vorteil",
      "Zuverlässigkeit und Pünktlichkeit",
    ],
  },
  {
    titel: "Quereinsteiger (m/w/d)",
    typ: "Vollzeit",
    beschreibung:
      "Kein Gerüstbau-Hintergrund? Kein Problem. Wer motiviert ist und anpacken kann, ist bei uns willkommen. Wir bilden Sie ein.",
    anforderungen: [
      "Körperliche Belastbarkeit",
      "Handwerkliches Interesse",
      "Lernbereitschaft",
      "Verlässlichkeit",
    ],
  },
];

const benefits = [
  { icon: Shield, title: "Sichere Festanstellung", desc: "Unbefristeter Arbeitsvertrag, kein Saisonbetrieb." },
  { icon: Heart, title: "Familiäres Team", desc: "Kurze Wege, offene Kommunikation, echter Zusammenhalt." },
  { icon: TrendingUp, title: "Entwicklung & Aufstieg", desc: "Wir fördern Weiterbildungen und interne Karriereschritte." },
  { icon: Users, title: "Faire Bezahlung", desc: "Tarifgerechte Vergütung und Sonderzahlungen." },
  { icon: Briefcase, title: "Moderne Ausstattung", desc: "Eigene Fahrzeuge, PSA und Arbeitsmittel werden gestellt." },
  { icon: CheckCircle, title: "Regionaler Arbeitgeber", desc: "Kurze Fahrwege — wir sind in Ihrer Region zu Hause." },
];

function BewerbungsFormular() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<BewerbungData>({
    resolver: zodResolver(bewerbungSchema),
  });

  const values = watch();

  const onSubmit = async (data: BewerbungData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/bewerbung", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setError("Fehler beim Senden. Bitte versuchen Sie es erneut oder kontaktieren Sie uns direkt.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-10">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-500" />
        </div>
        <h3 className="text-xl font-black text-slate-900 mb-2">Bewerbung eingegangen!</h3>
        <p className="text-slate-600">
          Vielen Dank für Ihre Bewerbung. Wir melden uns in Kürze bei Ihnen.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Stelle *</label>
        <select
          {...register("stelle")}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sig-blue"
        >
          <option value="">Bitte wählen…</option>
          {stellen.map((s) => (
            <option key={s.titel} value={s.titel}>
              {s.titel}
            </option>
          ))}
          <option value="Initiativbewerbung">Initiativbewerbung</option>
        </select>
        {errors.stelle && <p className="text-red-500 text-xs mt-1">{errors.stelle.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Vorname *</label>
          <input
            {...register("vorname")}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sig-blue"
          />
          {errors.vorname && <p className="text-red-500 text-xs mt-1">{errors.vorname.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Nachname *</label>
          <input
            {...register("nachname")}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sig-blue"
          />
          {errors.nachname && <p className="text-red-500 text-xs mt-1">{errors.nachname.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">E-Mail *</label>
          <input
            type="email"
            {...register("email")}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sig-blue"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Telefon *</label>
          <input
            type="tel"
            {...register("telefon")}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sig-blue"
          />
          {errors.telefon && <p className="text-red-500 text-xs mt-1">{errors.telefon.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Kurze Vorstellung (optional)
        </label>
        <textarea
          {...register("nachricht")}
          rows={4}
          placeholder="Erzählen Sie uns kurz von sich und Ihrer Erfahrung…"
          className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sig-blue resize-none"
        />
      </div>

      <div className="bg-slate-50 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => setValue("dsgvo", (values.dsgvo ? undefined : true) as true)}
            className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
              values.dsgvo ? "border-sig-blue bg-sig-blue" : "border-slate-300"
            }`}
          >
            {values.dsgvo && <CheckCircle className="w-3.5 h-3.5 text-white" />}
          </button>
          <label className="text-sm text-slate-600">
            Ich stimme der Verarbeitung meiner Bewerbungsdaten zu. Details in der{" "}
            <Link href="/datenschutz" className="text-sig-blue hover:underline">
              Datenschutzerklärung
            </Link>
            . *
          </label>
        </div>
        {errors.dsgvo && <p className="text-red-500 text-xs mt-2 ml-8">{errors.dsgvo.message}</p>}
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 bg-sig-blue hover:bg-sig-blue-dark disabled:opacity-60 text-white py-3.5 rounded-xl font-bold transition-all"
      >
        {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        {isSubmitting ? "Wird gesendet…" : "Bewerbung absenden"}
      </button>
    </form>
  );
}

export default function KarrierePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
              Karriere bei SIG Gerüstbau
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-white mt-2 mb-4">
              Bauen Sie Ihre Zukunft mit uns
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              Wir suchen Menschen, die anpacken wollen. Egal ob Fachkraft oder Quereinsteiger —
              wer zuverlässig und motiviert ist, ist bei uns richtig.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
              Was wir bieten
            </span>
            <h2 className="text-3xl font-black text-slate-900 mt-2">
              Warum SIG Gerüstbau?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b) => (
              <div key={b.title} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <div className="w-11 h-11 bg-sig-blue-50 rounded-xl flex items-center justify-center mb-4">
                  <b.icon className="w-5 h-5 text-sig-blue" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1">{b.title}</h3>
                <p className="text-slate-600 text-sm">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offene Stellen */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
              Offene Stellen
            </span>
            <h2 className="text-3xl font-black text-slate-900 mt-2">
              Aktuell gesucht
            </h2>
          </div>

          <div className="space-y-5">
            {stellen.map((stelle) => (
              <div key={stelle.titel} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-black text-slate-900">{stelle.titel}</h3>
                    <span className="inline-block mt-1 bg-sig-blue-100 text-sig-blue-dark text-xs font-semibold px-3 py-1 rounded-full">
                      {stelle.typ}
                    </span>
                  </div>
                  <a
                    href="#bewerbung"
                    className="flex-shrink-0 bg-sig-blue hover:bg-sig-blue-dark text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors"
                  >
                    Jetzt bewerben
                  </a>
                </div>
                <p className="text-slate-700 mb-4">{stelle.beschreibung}</p>
                <div>
                  <p className="text-sm font-semibold text-slate-700 mb-2">Anforderungen:</p>
                  <ul className="space-y-1">
                    {stelle.anforderungen.map((a) => (
                      <li key={a} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="text-sig-blue mt-0.5">✓</span>
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bewerbungsformular */}
      <section id="bewerbung" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
                Bewerbung
              </span>
              <h2 className="text-3xl font-black text-slate-900 mt-2 mb-6">
                Jetzt bewerben
              </h2>
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                <BewerbungsFormular />
              </div>
            </div>

            <div className="space-y-5">
              <div className="bg-sig-blue-50 rounded-2xl p-6 border border-sig-blue-100">
                <h3 className="font-bold text-slate-900 mb-3">Persönlich bewerben</h3>
                <p className="text-sm text-slate-600 mb-4">
                  Sie können sich auch direkt melden — per Telefon oder E-Mail.
                </p>
                <div className="space-y-3">
                  <a href="tel:+493620352118" className="flex items-center gap-3 text-slate-700 hover:text-sig-blue transition-colors">
                    <Phone className="w-4 h-4 text-sig-blue" />
                    <span className="text-sm font-medium">036203 / 52118</span>
                  </a>
                  <a href="mailto:jobs@siggeruestbau.de" className="flex items-center gap-3 text-slate-700 hover:text-sig-blue transition-colors">
                    <Mail className="w-4 h-4 text-sig-blue" />
                    <span className="text-sm font-medium">jobs@siggeruestbau.de</span>
                  </a>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3">Quereinstieg möglich</h3>
                <p className="text-sm text-slate-600">
                  Kein Gerüstbau-Background? Wir schulen Sie umfassend ein und geben Ihnen alle
                  nötigen Zertifikate. Wichtig ist, dass Sie anpacken wollen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
