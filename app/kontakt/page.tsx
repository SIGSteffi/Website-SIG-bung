"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver as _zodResolver } from "@hookform/resolvers/zod";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const zodResolver = _zodResolver as any;
import { z } from "zod";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, CheckCircle, Send, Loader2 } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name erforderlich"),
  email: z.string().email("Gültige E-Mail erforderlich"),
  telefon: z.string().optional(),
  betreff: z.string().min(2, "Betreff erforderlich"),
  nachricht: z.string().min(10, "Nachricht zu kurz"),
  dsgvo: z.literal(true, "Bitte zustimmen"),
});

type FormData = z.infer<typeof schema>;

export default function KontaktPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const values = watch();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setError("Fehler beim Senden. Bitte versuchen Sie es erneut oder rufen Sie uns an.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
              Kontakt
            </span>
            <h1 className="text-4xl font-black text-white mt-2 mb-4">
              Sprechen Sie uns an
            </h1>
            <p className="text-slate-300 text-lg">
              Ob Frage, Anfrage oder Beratungswunsch — wir sind für Sie da.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Formular */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-100">
                  <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-2">Nachricht angekommen!</h3>
                  <p className="text-slate-600">Wir melden uns in Kürze bei Ihnen.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <h2 className="text-2xl font-black text-slate-900 mb-6">Schreiben Sie uns</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Name *</label>
                      <input
                        {...register("name")}
                        className={`w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sig-blue ${errors.name ? "border-red-400" : "border-slate-200"}`}
                        placeholder="Ihr Name"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">E-Mail *</label>
                      <input
                        type="email"
                        {...register("email")}
                        className={`w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sig-blue ${errors.email ? "border-red-400" : "border-slate-200"}`}
                        placeholder="ihre@email.de"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Telefon (optional)</label>
                      <input
                        type="tel"
                        {...register("telefon")}
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sig-blue"
                        placeholder="+49 …"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Betreff *</label>
                      <input
                        {...register("betreff")}
                        className={`w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sig-blue ${errors.betreff ? "border-red-400" : "border-slate-200"}`}
                        placeholder="Worum geht es?"
                      />
                      {errors.betreff && <p className="text-red-500 text-xs mt-1">{errors.betreff.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Nachricht *</label>
                    <textarea
                      {...register("nachricht")}
                      rows={6}
                      className={`w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sig-blue resize-none ${errors.nachricht ? "border-red-400" : "border-slate-200"}`}
                      placeholder="Beschreiben Sie Ihr Anliegen…"
                    />
                    {errors.nachricht && <p className="text-red-500 text-xs mt-1">{errors.nachricht.message}</p>}
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => setValue("dsgvo", (values.dsgvo ? undefined : true) as true)}
                        className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${values.dsgvo ? "border-sig-blue bg-sig-blue" : "border-slate-300"}`}
                      >
                        {values.dsgvo && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                      </button>
                      <label className="text-sm text-slate-600">
                        Ich stimme der Verarbeitung meiner Daten zu. Weitere Informationen in der{" "}
                        <Link href="/datenschutz" className="text-sig-blue hover:underline">
                          Datenschutzerklärung
                        </Link>. *
                      </label>
                    </div>
                    {errors.dsgvo && <p className="text-red-500 text-xs mt-1 ml-8">{errors.dsgvo.message}</p>}
                  </div>

                  {error && <p className="text-red-500 text-sm">{error}</p>}

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center justify-center gap-2 bg-sig-blue hover:bg-sig-blue-dark disabled:opacity-60 text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-sig-blue/25"
                    >
                      {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                      {isSubmitting ? "Wird gesendet…" : "Nachricht senden"}
                    </button>
                    <Link
                      href="/anfrage"
                      className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 px-8 py-3.5 rounded-xl font-bold transition-colors"
                    >
                      Angebot anfordern
                    </Link>
                  </div>
                </form>
              )}
            </div>

            {/* Kontaktinfo */}
            <div className="space-y-5">
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-4">Kontaktdaten</h3>
                <div className="space-y-4">
                  <a href="tel:+493620352118" className="flex items-start gap-3 text-slate-700 hover:text-sig-blue transition-colors">
                    <div className="w-10 h-10 bg-sig-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-sig-blue" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5">Telefon</p>
                      <p className="font-semibold">036203 / 52118</p>
                    </div>
                  </a>
                  <a href="mailto:info@siggeruestbau.de" className="flex items-start gap-3 text-slate-700 hover:text-sig-blue transition-colors">
                    <div className="w-10 h-10 bg-sig-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-sig-blue" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5">E-Mail</p>
                      <p className="font-semibold">info@siggeruestbau.de</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-3 text-slate-700">
                    <div className="w-10 h-10 bg-sig-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-sig-blue" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5">Adresse</p>
                      <p className="font-semibold">Am Stausee 1<br />99428 Grammetal, OT Niederzimmern</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-sig-blue" />
                  <h3 className="font-bold text-slate-900">Öffnungszeiten</h3>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    { day: "Mo – Do", time: "07:30 – 16:00 Uhr" },
                    { day: "Freitag", time: "07:30 – 15:00 Uhr" },
                    { day: "Sa / So", time: "Geschlossen" },
                  ].map((entry) => (
                    <div key={entry.day} className="flex justify-between">
                      <span className="text-slate-500">{entry.day}</span>
                      <span className="font-medium text-slate-800">{entry.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-sig-blue rounded-2xl p-6 text-white">
                <h3 className="font-black text-lg mb-2">Schnelles Angebot?</h3>
                <p className="text-sig-blue-100 text-sm mb-4">
                  Für Angebotsanfragen nutzen Sie bitte unser strukturiertes Anfrageformular
                  — so kommen wir schneller zu einem Ergebnis.
                </p>
                <Link
                  href="/anfrage"
                  className="block text-center bg-white text-sig-blue-dark hover:bg-sig-blue-50 font-bold py-2.5 rounded-xl transition-colors"
                >
                  Zum Anfrageformular →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
