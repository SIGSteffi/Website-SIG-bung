"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArbeitenFrage, GebaeudeFragen } from "./ObjektFragen";
import { arbeitsliste, leeresObjekt, objektAngaben, sichtbareAngaben, type Objekt } from "@/lib/anfrage-objekt";
import { useForm } from "react-hook-form";
import { zodResolver as _zodResolver } from "@hookform/resolvers/zod";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const zodResolver = _zodResolver as any;
import { z } from "zod";
import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  Send,
  AlertCircle,
  Loader2,
  User,
  Building,
  Factory,
  Landmark,
  Home,
  Construction,
  HardHat,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Schema ───────────────────────────────────────────────────────────────────

const schema = z.object({
  // Schritt 1
  kundentyp: z.enum(["privat", "gewerbe", "industrie", "oeffentlich"], { error: "Bitte wählen Sie einen Kundentyp." }).refine(
    (v) => !!v,
    { message: "Bitte wählen Sie einen Kundentyp" }
  ),
  // Schritt 3
  geruest_typ: z
    .enum([
      "fassade",
      "raum",
      "fahr",
      "flucht",
      "treppen",
      "tunnel",
      "wetter",
      "sonder",
      "bauzaun",
      "beratung",
    ], { error: "Bitte wählen Sie eine Gerüstlösung." })
    .refine((v) => !!v, { message: "Bitte wählen Sie eine Gerüstlösung" }),
  // Schritt 4
  baustellen_adresse: z.string().trim().max(1000).min(5, "Bitte geben Sie die Baustellenadresse ein"),
  starttermin: z.string().optional(),
  standzeit: z.string().optional(),
  besonderheiten: z.string().optional(),
  // Schritt 5
  zusatzleistungen: z.array(z.string()).default([]),
  // Schritt 6
  firma: z.string().optional(),
  name: z.string().trim().max(300).min(2, "Bitte geben Sie Ihren Namen ein"),
  email: z.string().trim().max(320).email("Bitte geben Sie eine gültige E-Mail-Adresse ein"),
  telefon: z.string().trim().max(100).min(6, "Bitte geben Sie Ihre Telefonnummer ein"),
  nachricht: z.string().optional(),
  dsgvo: z.literal(true, { error: "Bitte stimmen Sie der Datenschutzerklärung zu." }).refine((v) => v === true, {
    message: "Bitte stimmen Sie der Datenschutzerklärung zu",
  }),
});

type FormData = z.infer<typeof schema>;

// ─── Step config ──────────────────────────────────────────────────────────────

const LOESUNGEN = [
  { value: "fassade", icon: Building, title: "Fassadengerüst" },
  { value: "raum", icon: Factory, title: "Raumgerüst" },
  { value: "fahr", icon: ChevronRight, title: "Fahrgerüst" },
  { value: "flucht", icon: HardHat, title: "Fluchttreppe" },
  { value: "treppen", icon: ChevronRight, title: "Treppenturm" },
  { value: "tunnel", icon: Construction, title: "Fußgängertunnel" },
  { value: "wetter", icon: Home, title: "Wetterschutzdach" },
  { value: "sonder", icon: Landmark, title: "Sonderkonstruktion" },
  { value: "bauzaun", icon: HardHat, title: "Bauzaun" },
  { value: "beratung", icon: User, title: "Beratung gewünscht" },
];

const KUNDEN = [
  { value: "privat", icon: Home, title: "Privatkunde", desc: "Haus, Wohnung, privates Objekt" },
  { value: "gewerbe", icon: Building, title: "Gewerbe / Handwerk", desc: "Betrieb, Handwerker, Unternehmen" },
  { value: "industrie", icon: Factory, title: "Industrie", desc: "Fabrik, Werk, Produktionsanlage" },
  { value: "oeffentlich", icon: Landmark, title: "Öffentlicher Auftraggeber", desc: "Stadt, Gemeinde, Behörde" },
];

const STANDZEITEN: Record<string, string> = {
  "<1w": "Weniger als 1 Woche",
  "1-2w": "1–2 Wochen",
  "2-4w": "2–4 Wochen",
  "1-3m": "1–3 Monate",
  "3-6m": "3–6 Monate",
  ">6m": "Mehr als 6 Monate"
};

const STEPS = [
  "Arbeiten",
  "Gebäude",
  "Gerüstlösung",
  "Projektdaten",
  "Extras",
  "Kontakt",
  "Zusammenfassung",
];

// ─── Option cards ─────────────────────────────────────────────────────────────

function OptionCard({
  selected,
  onClick,
  icon: Icon,
  title,
  desc,
}: {
  selected: boolean;
  onClick: () => void;
  icon: React.ElementType;
  title: string;
  desc?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "relative w-full text-left rounded-2xl border-2 p-5 transition-all duration-150",
        selected
          ? "border-sig-blue bg-sig-blue-50 shadow-md shadow-sig-blue/10"
          : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
      )}
    >
      {selected && (
        <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-sig-blue flex items-center justify-center">
          <CheckCircle className="w-4 h-4 text-white" />
        </div>
      )}
      <div
        className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-colors",
          selected ? "bg-sig-blue" : "bg-slate-100"
        )}
      >
        <Icon
          className={cn("w-5 h-5", selected ? "text-white" : "text-slate-500")}
        />
      </div>
      <p className={cn("font-semibold", selected ? "text-sig-blue-dark" : "text-slate-800")}>
        {title}
      </p>
      {desc && <p className="text-xs text-slate-500 mt-1 leading-relaxed">{desc}</p>}
    </button>
  );
}

function CheckboxCard({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "flex items-center gap-3 w-full text-left rounded-xl border-2 px-4 py-3 transition-all",
        checked
          ? "border-sig-blue bg-sig-blue-50"
          : "border-slate-200 bg-white hover:border-slate-300"
      )}
    >
      <div
        className={cn(
          "w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors",
          checked ? "border-sig-blue bg-sig-blue" : "border-slate-300"
        )}
      >
        {checked && <CheckCircle className="w-3.5 h-3.5 text-white" />}
      </div>
      <span className={cn("text-sm font-medium", checked ? "text-sig-blue-dark" : "text-slate-700")}>
        {label}
      </span>
    </button>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function AnfrageWizard({ vorschau = false }: { vorschau?: boolean }) {
  const [objekt, setObjekt] = useState<Objekt>(leeresObjekt);
  const [dateien, setDateien] = useState<File[]>([]);
  const [sendestatus, setSendestatus] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const letzterSchritt = useRef(0);
  const vorgang = useRef("");
  const update = <K extends keyof Objekt>(feld: K, wert: Objekt[K]) =>
    setObjekt(alt => ({ ...alt, [feld]: wert }));
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    watch,
    setValue,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      zusatzleistungen: [],
    },
  });

  const values = watch();
  useEffect(() => {
    if (letzterSchritt.current === step) return;
    letzterSchritt.current = step;
    const titel = formRef.current?.querySelector("h2");
    if (titel) {
      titel.tabIndex = -1;
      titel.focus({ preventScroll: true });
      formRef.current?.scrollIntoView({ block: "start" });
    }
  }, [step]);

  const validateStep = async () => {
    const fieldsByStep: (keyof FormData)[][] = [
      [],
      [],
      ["geruest_typ"],
      ["baustellen_adresse"],
      ["zusatzleistungen"],
      ["kundentyp", "name", "email", "telefon", "dsgvo"],
      [],
    ];
    return fieldsByStep[step].length === 0 || await trigger(fieldsByStep[step]);
  };

  const next = async () => {
    const ok = await validateStep();
    if (ok) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (data: FormData) => {
    if (step !== STEPS.length - 1 || isSubmitting) return;
    if (vorschau) {
      setSubmitted(true);
      return;
    }
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      if (!vorgang.current) vorgang.current = crypto.randomUUID();
      const anlagenliste = dateien.length > 1 ? await Promise.all(dateien.map(async datei => {
        const hash = await crypto.subtle.digest("SHA-256", await datei.arrayBuffer());
        const sha256 = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
        return { name: datei.name, size: datei.size, type: datei.type, sha256 };
      })) : undefined;
      const json = JSON.stringify({ ...data, objekt: sichtbareAngaben(objekt), vorgang: vorgang.current, anlagenliste });
      // Each photo travels in its own request, even when the visitor selects them together.
      for (let i = 0; i < Math.max(1, dateien.length); i++) {
        const body = new window.FormData();
        body.set("anfrage", json);
        if (dateien[i]) body.set("anlage", dateien[i]);
        if (anlagenliste) {
          body.set("position", String(i));
          setSendestatus(`Datei ${i + 1} von ${dateien.length} wird gesendet…`);
        }
        const res = await fetch("/api/anfrage", { method: "POST", body });
        const result = await res.json().catch(() => null);
        if (!res.ok) {
          setSubmitError(result?.error ?? "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut.");
          return;
        }
        const weitereDateien = i + 1 < dateien.length;
        const bestaetigt = weitereDateien
          ? res.status === 202 && result?.abgeschlossen === false
          : result?.success === true;
        if (!bestaetigt) {
          setSubmitError("Der Eingang wurde noch nicht bestätigt. Bitte senden Sie die Anfrage erneut.");
          return;
        }
      }
      setSubmitted(true);
    } catch {
      setSubmitError(
        "Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder rufen Sie uns an."
      );
    } finally {
      setSendestatus("");
      setIsSubmitting(false);
    }
  };

  // ── Erfolgsmeldung ────────────────────────────────────────────────────────

  if (submitted) {
    return (
      <div className="text-center py-16 px-6">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-3">
          {vorschau ? "Vorschau abgeschlossen" : "Anfrage erfolgreich eingegangen!"}
        </h2>
        <p className="text-slate-600 max-w-md mx-auto mb-8">
          {vorschau ? "Sie haben den gesamten Ablauf getestet. Ihre Angaben wurden nur in dieser Vorschau angezeigt." : "Vielen Dank für Ihre Anfrage. Wir melden uns bei Ihnen."}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {vorschau ? <button type="button" className="rounded-xl bg-sig-blue px-6 py-3 font-semibold text-white" onClick={() => window.location.reload()}>Vorschau neu starten</button> : <><a
            href="tel:+493620352118"
            className="inline-flex items-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-6 py-3 rounded-xl font-semibold transition-colors"
          >
            <Phone className="w-4 h-4" />
            Jetzt anrufen
          </a>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 px-6 py-3 rounded-xl font-semibold transition-colors"
          >
            Zur Startseite
          </Link></>}
        </div>
      </div>
    );
  }

  // ── Fortschrittsanzeige ───────────────────────────────────────────────────

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <form ref={formRef} className="scroll-mt-24" onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span aria-live="polite" className="text-sm font-medium text-slate-600">
            Schritt {step + 1} von {STEPS.length}
          </span>
          <span className="text-sm font-medium text-sig-blue">{STEPS[step]}</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-sig-blue rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        {/* Step dots */}
        <div className="flex gap-1.5 mt-3">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1.5 rounded-full flex-1 transition-colors",
                i < step
                  ? "bg-sig-blue"
                  : i === step
                  ? "bg-sig-blue-light"
                  : "bg-slate-100"
              )}
            />
          ))}
        </div>
      </div>

      {step === 0 && <ArbeitenFrage objekt={objekt} update={update} />}
      {step === 1 && <GebaeudeFragen objekt={objekt} update={update} dateien={dateien} dateienWaehlen={setDateien} />}

      {/* ── Schritt 3: Gerüstlösung ──────────────────────────────────────────── */}
      {step === 2 && (
        <div>
          <h2 className="text-xl font-black text-slate-900 mb-2">
            Welche Gerüstlösung brauchen Sie?
          </h2>
          <p className="text-slate-500 text-sm mb-6">
            Unsicher? Wählen Sie einfach &quot;Beratung gewünscht&quot;.
          </p>
          {errors.geruest_typ && (
            <p role="alert" className="text-red-500 text-sm mb-4 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" /> {errors.geruest_typ.message}
            </p>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {LOESUNGEN.map((opt) => (
              <OptionCard
                key={opt.value}
                icon={opt.icon}
                title={opt.title}
                selected={values.geruest_typ === opt.value}
                onClick={() => setValue("geruest_typ", opt.value as FormData["geruest_typ"])}
              />
            ))}
          </div>
        </div>
      )}

      {/* ── Schritt 4: Projektdaten ──────────────────────────────────────────── */}
      {step === 3 && (
        <div>
          <h2 className="text-xl font-black text-slate-900 mb-2">Projektdetails</h2>
          <p className="text-slate-500 text-sm mb-6">
            Je mehr Sie angeben, desto genauer kann unser Angebot werden.
          </p>
          <div className="space-y-4">
            <div>
              <label htmlFor="baustellen_adresse" className="block text-sm font-medium text-slate-700 mb-1.5">
                Baustellenadresse *
              </label>
              <input
                id="baustellen_adresse" maxLength={1000}
                {...register("baustellen_adresse")}
                placeholder="Straße, Hausnummer, PLZ, Ort"
                className={cn(
                  "w-full rounded-xl border px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sig-blue transition-shadow",
                  errors.baustellen_adresse ? "border-red-400" : "border-slate-200"
                )}
              />
              {errors.baustellen_adresse && (
                <p className="text-red-500 text-xs mt-1">{errors.baustellen_adresse.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Gewünschter Starttermin
                </label>
                <input
                  type="date"
                  {...register("starttermin")}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sig-blue"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Voraussichtliche Standzeit
                </label>
                <select
                  {...register("standzeit")}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sig-blue"
                >
                  <option value="">Bitte wählen…</option>
                  {Object.entries(STANDZEITEN).map(([wert, titel]) => <option key={wert} value={wert}>{titel}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="besonderheiten" className="block text-sm font-medium text-slate-700 mb-1.5">
                Besonderheiten / Erschwernisse
              </label>
              <textarea
                id="besonderheiten" maxLength={5000}
                {...register("besonderheiten")}
                rows={3}
                placeholder="z.B. schwierige Zufahrt, Denkmalschutz, besondere Statikanforderungen…"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sig-blue resize-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* ── Schritt 5: Zusatzleistungen ──────────────────────────────────────── */}
      {step === 4 && (
        <div>
          <h2 className="text-xl font-black text-slate-900 mb-2">Zusatzleistungen</h2>
          <p className="text-slate-500 text-sm mb-6">
            Was benötigen Sie zusätzlich? (Mehrfachauswahl möglich)
          </p>
          <div className="space-y-2.5">
            {[
              "Schutznetze / Planen",
              "Personenaufzug",
              "Lastenaufzug",
              "Wetterschutzdach",
              "Bauzaun",
              "Statik / Nachweise",
              "Beratung vor Ort",
            ].map((label) => (
              <CheckboxCard
                key={label}
                label={label}
                checked={values.zusatzleistungen?.includes(label) ?? false}
                onChange={(checked) => {
                  const current = values.zusatzleistungen ?? [];
                  setValue(
                    "zusatzleistungen",
                    checked ? [...current, label] : current.filter((l) => l !== label)
                  );
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* ── Schritt 1: Kundentyp ─────────────────────────────────────────────── */}
      {step === 5 && (
        <div>
          <h2 className="text-xl font-black text-slate-900 mb-2">Für wen fragen Sie an?</h2>
          {errors.kundentyp && (
            <p className="text-red-500 text-sm mb-4 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" /> {errors.kundentyp.message}
            </p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {KUNDEN.map((opt) => (
              <OptionCard
                key={opt.value}
                icon={opt.icon}
                title={opt.title}
                desc={opt.desc}
                selected={values.kundentyp === opt.value}
                onClick={() => setValue("kundentyp", opt.value as FormData["kundentyp"])}
              />
            ))}
          </div>
        </div>
      )}

      {/* ── Schritt 6: Kontakt ───────────────────────────────────────────────── */}
      {step === 5 && (
        <div>
          <h2 className="text-xl font-black text-slate-900 mb-2">Ihre Kontaktdaten</h2>
          <p className="text-slate-500 text-sm mb-6">
            Damit wir Ihnen Ihr Angebot zukommen lassen können.
          </p>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firma" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Firma (optional)
                </label>
                <input
                  id="firma" maxLength={5000}
                {...register("firma")}
                  placeholder="Ihr Unternehmen"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sig-blue"
                />
              </div>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Name *
                </label>
                <input
                  id="name" maxLength={300}
                {...register("name")}
                  placeholder="Vor- und Nachname"
                  className={cn(
                    "w-full rounded-xl border px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sig-blue",
                    errors.name ? "border-red-400" : "border-slate-200"
                  )}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  E-Mail-Adresse *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    id="email" maxLength={320}
                {...register("email")}
                    placeholder="ihre@email.de"
                    className={cn(
                      "w-full rounded-xl border pl-10 pr-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sig-blue",
                      errors.email ? "border-red-400" : "border-slate-200"
                    )}
                  />
                </div>
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="telefon" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Telefon *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    id="telefon" maxLength={100}
                {...register("telefon")}
                    placeholder="+49 …"
                    className={cn(
                      "w-full rounded-xl border pl-10 pr-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sig-blue",
                      errors.telefon ? "border-red-400" : "border-slate-200"
                    )}
                  />
                </div>
                {errors.telefon && (
                  <p className="text-red-500 text-xs mt-1">{errors.telefon.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="nachricht" className="block text-sm font-medium text-slate-700 mb-1.5">
                Nachricht (optional)
              </label>
              <textarea
                id="nachricht" maxLength={5000}
                {...register("nachricht")}
                rows={4}
                placeholder="Weitere Hinweise oder Fragen…"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sig-blue resize-none"
              />
            </div>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  aria-label="Einwilligung zur Angebotsbearbeitung" role="checkbox" aria-checked={!!values.dsgvo}
                  id="einwilligung" onClick={() => setValue("dsgvo", (values.dsgvo ? undefined : true) as true)}
                  className={cn(
                    "mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors",
                    values.dsgvo ? "border-sig-blue bg-sig-blue" : "border-slate-300"
                  )}
                >
                  {values.dsgvo && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                </button>
                <label htmlFor="einwilligung" className="text-sm text-slate-600 leading-relaxed">
                  Ich stimme der Verarbeitung meiner Daten zur Angebotsbearbeitung zu. Die{" "}
                  <a href={vorschau ? "https://siggeruestbau.de/datenschutz/" : "/datenschutz"} target="_blank" rel="noreferrer" className="text-sig-blue hover:underline">
                    Datenschutzerklärung
                  </a>{" "}
                  habe ich gelesen und akzeptiere sie. *
                </label>
              </div>
              {errors.dsgvo && (
                <p className="text-red-500 text-xs mt-2 ml-8">{errors.dsgvo.message}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Schritt 7: Zusammenfassung ───────────────────────────────────────── */}
      {step === 6 && (
        <div>
          <h2 className="text-xl font-black text-slate-900 mb-2">Ihre Anfrage im Überblick</h2>
          <p className="text-slate-500 text-sm mb-6">
            Bitte prüfen Sie Ihre Angaben, bevor Sie die Anfrage absenden.
          </p>
          <div className="space-y-4">
            {[
              {
                title: "Projekt",
                items: [
                  { label: "Kundentyp", value: KUNDEN.find(k => k.value === values.kundentyp)?.title },
                  { label: "Geplante Arbeiten", value: arbeitsliste(objekt) || "Noch offen" },
                  { label: "Gerüstlösung", value: LOESUNGEN.find(l => l.value === values.geruest_typ)?.title },
                ],
              },
              {
                title: "Standort & Zeitraum",
                items: [
                  { label: "Adresse", value: values.baustellen_adresse },
                  { label: "Starttermin", value: values.starttermin || "–" },
                  { label: "Standzeit", value: STANDZEITEN[values.standzeit ?? ""] || "–" },
                ],
              },
              {
                title: "Gebäude und Baustelle",
                items: [
                  ...objektAngaben(objekt),
                  { label: "Weitere Besonderheiten", value: values.besonderheiten },
                  ...dateien.map((datei, i) => ({ label: "Datei " + (i + 1), value: datei.name })),
                ].filter(item => item.value),
              },
              {
                title: "Kontakt",
                items: [
                  { label: "Name", value: values.name },
                  { label: "E-Mail", value: values.email },
                  { label: "Telefon", value: values.telefon },
                  { label: "Firma", value: values.firma || "–" },
                  { label: "Nachricht", value: values.nachricht || "–" },
                ],
              },
            ].map((section) => (
              <div key={section.title} className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                <h3 className="font-bold text-slate-700 text-sm mb-3 uppercase tracking-wide">
                  {section.title}
                </h3>
                <dl className="space-y-1.5">
                  {section.items.map((item) => (
                    <div key={item.label} className="flex justify-between gap-4 text-sm">
                      <dt className="text-slate-500">{item.label}</dt>
                      <dd className="min-w-0 break-words font-medium text-slate-800 text-right">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            {(values.zusatzleistungen?.length ?? 0) > 0 && (
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                <h3 className="font-bold text-slate-700 text-sm mb-3 uppercase tracking-wide">
                  Zusatzleistungen
                </h3>
                <div className="flex flex-wrap gap-2">
                  {values.zusatzleistungen?.map((zl) => (
                    <span key={zl} className="bg-sig-blue-100 text-sig-blue-dark text-xs font-medium px-3 py-1 rounded-full">
                      {zl}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {submitError && (
            <div role="alert" className="mt-4 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{submitError}</p>
            </div>
          )}
        </div>
      )}

      {/* ── Navigation ───────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
        <button
          type="button"
          onClick={back}
          disabled={step === 0 || isSubmitting}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all",
            step === 0
              ? "text-slate-300 cursor-not-allowed"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          )}
        >
          <ChevronLeft className="w-4 h-4" />
          Zurück
        </button>

        {step < STEPS.length - 1 ? (
          <button
            type="button"
            key="weiter"
            onClick={next}
            className="flex items-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-md shadow-sig-blue/20 hover:-translate-y-0.5"
          >
            Weiter
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            key="senden"
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 bg-sig-blue hover:bg-sig-blue-dark disabled:opacity-60 text-white px-8 py-2.5 rounded-xl font-bold text-sm transition-all shadow-md shadow-sig-blue/20 hover:-translate-y-0.5"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span role="status">{sendestatus || "Wird gesendet…"}</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                {vorschau ? "Vorschau abschließen" : "Anfrage absenden"}
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}
