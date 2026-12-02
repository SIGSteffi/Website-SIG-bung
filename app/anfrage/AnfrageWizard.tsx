"use client";

import { useEffect, useRef, useState } from "react";
import { AnlagenFrage, ArbeitenFrage, GebaeudeFragen, MietFrage } from "./ObjektFragen";
import { useFormularStatistik } from "./formular-statistik";
import { arbeitsliste, leeresObjekt, objektAngaben, sichtbareAngaben, type Objekt } from "@/lib/anfrage-objekt";
import { angebotsanschriftSchema, formatAngebotsanschrift, telefonSchema } from "@/lib/anfrage-kontakt";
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
  Building,
  Landmark,
  Home,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Schema ───────────────────────────────────────────────────────────────────

const schema = z.object({
  kundentyp: z.enum(["privat", "gewerbe_industrie", "oeffentlich"], { error: "Bitte wählen Sie einen Kundentyp." }),
  baustellen_adresse: z.string().trim().max(1000).min(5, "Bitte geben Sie die Baustellenadresse ein"),
  starttermin: z.string().optional(),
  standzeit: z.string().optional(),
  besonderheiten: z.string().optional(),
  zusatzleistungen: z.array(z.string()).default([]),
  firma: z.string().optional(),
  name: z.string().trim().max(300).min(2, "Bitte geben Sie Ihren Namen ein"),
  email: z.string().trim().max(320).email("Bitte geben Sie eine gültige E-Mail-Adresse ein"),
  telefon: telefonSchema,
  angebotsanschrift: angebotsanschriftSchema,
  nachricht: z.string().optional(),
  dsgvo: z.literal(true, { error: "Bitte stimmen Sie der Datenschutzerklärung zu." }).refine((v) => v === true, {
    message: "Bitte stimmen Sie der Datenschutzerklärung zu",
  }),
});

type FormData = z.infer<typeof schema>;

// ─── Step config ──────────────────────────────────────────────────────────────

const KUNDEN = [
  { value: "privat", icon: Home, title: "Privatkunde" },
  { value: "gewerbe_industrie", icon: Building, title: "Gewerbe / Handwerk / Industrie" },
  { value: "oeffentlich", icon: Landmark, title: "Öffentlicher Auftraggeber" },
] as const;

const STANDZEITEN: Record<string, string> = {
  "<1w": "Weniger als 1 Woche",
  "1-2w": "1–2 Wochen",
  "2-4w": "2–4 Wochen",
  "1-3m": "1–3 Monate",
  "3-6m": "3–6 Monate",
  ">6m": "Mehr als 6 Monate"
};

const GERUEST_SCHRITTE = ["Gebäude", "Arbeiten", "Projektdaten", "Extras", "Kontakt", "Zusammenfassung"] as const;
const MIET_SCHRITTE = ["Miete", "Projektdaten", "Kontakt", "Zusammenfassung"] as const;

// ─── Option cards ─────────────────────────────────────────────────────────────

function OptionCard({
  selected,
  onClick,
  icon: Icon,
  title,
}: {
  selected: boolean;
  onClick: () => void;
  icon: React.ElementType;
  title: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "flex min-h-12 w-full min-w-0 cursor-pointer items-center gap-2 rounded-xl border-2 border-solid px-3 py-2 text-left text-sm font-semibold leading-snug transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sig-navy",
        selected
          ? "border-sig-blue-dark bg-sig-blue-100 text-sig-blue-dark"
          : "border-slate-500 bg-white text-slate-800 hover:border-sig-blue-dark hover:bg-sig-blue-50"
      )}
    >
      {selected ? <CheckCircle aria-hidden="true" className="size-5 shrink-0" /> : <Icon aria-hidden="true" className="size-5 shrink-0" />}
      <span>{title}</span>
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
        "flex min-h-11 cursor-pointer items-center gap-3 w-full text-left rounded-xl border-2 border-solid px-4 py-3 transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sig-navy",
        checked
          ? "border-sig-blue-dark bg-sig-blue-100"
          : "border-slate-500 bg-white hover:border-sig-blue-dark hover:bg-sig-blue-50"
      )}
    >
      <div
        className={cn(
          "w-5 h-5 rounded-md border-2 border-solid flex items-center justify-center flex-shrink-0 transition-colors",
          checked ? "border-sig-blue-dark bg-sig-blue-dark" : "border-slate-500 bg-white"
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

type WordPressFormular = { endpoint: string; datenschutz: string; startseite: string };

export default function AnfrageWizard({ vorschau = false, wordpress, startart = "geruest" }: { vorschau?: boolean; wordpress?: WordPressFormular; startart?: "geruest" | "miete" }) {
  const [objekt, setObjekt] = useState<Objekt>({ ...leeresObjekt, formularversion: 2, anfrageart: startart });
  const [dateien, setDateien] = useState<File[]>([]);
  const [sendestatus, setSendestatus] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const letzterSchritt = useRef("Gebäude");
  const vorgang = useRef("");
  const [step, setStep] = useState(0);
  const [mietFehler, setMietFehler] = useState("");
  const miete = objekt.anfrageart === "miete";
  const schritte = miete ? MIET_SCHRITTE : GERUEST_SCHRITTE;
  const schritt = schritte[step];
  const [submitted, setSubmitted] = useState(false);
  const statistik = useFormularStatistik(!!wordpress, miete, schritt, submitted);
  const update = <K extends keyof Objekt>(feld: K, wert: Objekt[K]) => {
    if (feld === "anfrageart") statistik.wechsel(wert === "miete" ? "miete" : "montage");
    setObjekt(alt => ({ ...alt, [feld]: wert }));
  };
  const [emailKopie, setEmailKopie] = useState(false);
  const [kopieBestaetigt, setKopieBestaetigt] = useState(false);
  const [referenz, setReferenz] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    watch,
    setValue,
    getFieldState,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      zusatzleistungen: [],
      telefon: "",
      angebotsanschrift: { wie_baustelle: false, strasse: "", plz: "", ort: "" },
    },
  });

  const values = watch();
  useEffect(() => {
    if (letzterSchritt.current === schritt) return;
    letzterSchritt.current = schritt;
    const titel = formRef.current?.querySelector("h2");
    if (titel) {
      titel.tabIndex = -1;
      titel.focus({ preventScroll: true });
      formRef.current?.scrollIntoView({ block: "start" });
    }
  }, [schritt]);

  const validateStep = async () => {
    if (schritt === "Miete" && !objekt.mietartikel?.length) {
      setMietFehler("Bitte wählen Sie mindestens einen Mietgegenstand aus.");
      return false;
    }
    if (schritt === "Projektdaten") return trigger("baustellen_adresse");
    if (schritt === "Kontakt") return trigger(["kundentyp", "name", "angebotsanschrift", "email", "telefon", "dsgvo"]);
    return true;
  };

  const next = async () => {
    const ok = await validateStep();
    if (ok) setStep((s) => Math.min(s + 1, schritte.length - 1));
    else statistik.fehler("pflicht");
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (data: FormData) => {
    if (step !== schritte.length - 1 || isSubmitting) return;
    if (vorschau) {
      setSubmitted(true);
      return;
    }
    setIsSubmitting(true);
    setSubmitError(null);
    if (!submitted) statistik.absenden();
    try {
      if (!vorgang.current) vorgang.current = crypto.randomUUID();
      const anfrage = { ...data, firma: data.kundentyp === "privat" ? undefined : data.firma, zusatzleistungen: miete ? [] : data.zusatzleistungen, objekt: sichtbareAngaben(objekt), vorgang: vorgang.current };
      if (wordpress) {
        const body = new window.FormData();
        body.set("anfrage", JSON.stringify({ ...anfrage, email_kopie: emailKopie, anzahlAnlagen: dateien.length }));
        for (const datei of dateien) body.append("anlagen[]", datei);
        const res = await fetch(wordpress.endpoint, { method: "POST", body, credentials: "same-origin" });
        const result = await res.json().catch(() => null);
        if (!res.ok || result?.success !== true) {
          statistik.fehler(submitted ? "kopie" : "versand");
          setSubmitError(result?.error ?? (res.status === 413 ? "Die Dateien sind zusammen zu groß. Bitte verkleinern Sie die Anhänge und versuchen Sie es erneut." : "Der Versand wurde nicht bestätigt. Bitte versuchen Sie es erneut."));
          return;
        }
        if (!submitted) statistik.bestaetigt();
        if (emailKopie && result.kopie_bestaetigt !== true) statistik.fehler("kopie");
        setReferenz(result.referenz ?? "");
        setKopieBestaetigt(result.kopie_bestaetigt === true);
        setSubmitted(true);
        return;
      }
      const anlagenliste = dateien.length > 1 ? await Promise.all(dateien.map(async datei => {
        const hash = await crypto.subtle.digest("SHA-256", await datei.arrayBuffer());
        const sha256 = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
        return { name: datei.name, size: datei.size, type: datei.type, sha256 };
      })) : undefined;
      const json = JSON.stringify({ ...anfrage, anlagenliste });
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
      statistik.fehler(submitted ? "kopie" : "versand");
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
        <h2 role="status" className="text-2xl font-black text-slate-900 mb-3">
          {vorschau ? "Vorschau abgeschlossen" : "Anfrage erfolgreich eingegangen!"}
        </h2>
        <p className="text-slate-600 max-w-md mx-auto mb-8">
          {vorschau ? "Sie haben den gesamten Ablauf getestet. Ihre Angaben wurden nur in dieser Vorschau angezeigt." : "Vielen Dank für Ihre Anfrage. Wir melden uns bei Ihnen."}
          {referenz && <span className="block mt-2">Ihre Anfragenummer: {referenz}</span>}
          {wordpress && emailKopie && <span className="mt-3 block break-words">
            {kopieBestaetigt
              ? `Die Kopie Ihrer Anfrage wurde an ${values.email} versendet.`
              : `Der Versand Ihrer Kopie an ${values.email} konnte noch nicht bestätigt werden.`}
          </span>}
        </p>
        {wordpress && emailKopie && !kopieBestaetigt && <div className="mb-5">
          <button type="button" disabled={isSubmitting} onClick={handleSubmit(onSubmit)}
            className="rounded-xl border-2 border-sig-blue-dark px-4 py-2 font-semibold text-sig-blue-dark">
            {isSubmitting ? "Kopie wird erneut angefordert …" : "Versand der Kopie erneut versuchen"}
          </button>
          {submitError && <p role="alert" className="mt-2 text-sm text-red-700">{submitError}</p>}
        </div>}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {vorschau ? <button type="button" className="rounded-xl bg-sig-blue px-6 py-3 font-semibold text-white" onClick={() => window.location.reload()}>Vorschau neu starten</button> : <><a
            href="tel:+493620352118"
            className="inline-flex items-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-6 py-3 rounded-xl font-semibold transition-colors"
          >
            <Phone className="w-4 h-4" />
            Jetzt anrufen
          </a>
          <a
            href={wordpress?.startseite ?? "/"}
            className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 px-6 py-3 rounded-xl font-semibold transition-colors"
          >
            Zur Startseite
          </a></>}
        </div>
      </div>
    );
  }

  // ── Fortschrittsanzeige ───────────────────────────────────────────────────

  const progress = ((step + 1) / schritte.length) * 100;
  const anlagenAuswahl = <AnlagenFrage dateien={dateien} dateienWaehlen={setDateien} meldeFehler={statistik.fehler}
    maxDatei={wordpress ? 10 * 1024 * 1024 : undefined} maxGesamt={wordpress ? 25 * 1024 * 1024 : undefined} />;

  return (
    <form ref={formRef} className="scroll-mt-24" onClickCapture={event => {
      if (event.target instanceof Element && event.target.closest("button, input, select, textarea")) statistik.start();
    }} onChangeCapture={statistik.start}
      onSubmit={handleSubmit(onSubmit, () => statistik.fehler("pflicht"))} noValidate>
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span aria-live="polite" className="text-sm font-medium text-slate-600">
            Schritt {step + 1} von {schritte.length}
          </span>
          <span className="text-sm font-medium text-sig-blue">{schritt}</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-sig-blue rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        {/* Step dots */}
        <div className="flex gap-1.5 mt-3">
          {schritte.map((_, i) => (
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

      {schritt === "Gebäude" && <GebaeudeFragen objekt={objekt} update={update} />}
      {schritt === "Miete" && <MietFrage objekt={objekt} update={update} fehler={mietFehler} />}
      {schritt === "Arbeiten" && <div className="space-y-6">
        <ArbeitenFrage objekt={objekt} update={update} />
        {anlagenAuswahl}
      </div>}

      {schritt === "Projektdaten" && (
        <div>
          <h2 className="text-xl font-black text-slate-900 mb-2">{miete ? "Wo und wann möchten Sie mieten?" : "Projektdetails"}</h2>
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
                  {miete ? "Voraussichtliche Mietdauer" : "Voraussichtliche Standzeit"}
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
            {miete && anlagenAuswahl}
          </div>
        </div>
      )}

      {schritt === "Extras" && (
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

      {schritt === "Kontakt" && (
        <div className="@container">
          <h2 className="text-xl font-black text-slate-900 mb-2">Für wen fragen Sie an?</h2>
          {errors.kundentyp && (
            <p className="text-red-500 text-sm mb-4 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" /> {errors.kundentyp.message}
            </p>
          )}
          <div className="grid grid-cols-1 gap-2 @min-[36rem]:grid-cols-3">
            {KUNDEN.map((opt) => (
              <OptionCard
                key={opt.value}
                icon={opt.icon}
                title={opt.title}
                selected={values.kundentyp === opt.value}
                onClick={() => setValue("kundentyp", opt.value)}
              />
            ))}
          </div>
        </div>
      )}

      {schritt === "Kontakt" && (
        <div>
          <h2 className="text-xl font-black text-slate-900 mb-2">Ihre Kontaktdaten</h2>
          <p className="text-slate-500 text-sm mb-6">
            Damit wir Ihnen Ihr Angebot zukommen lassen können.
          </p>
          <div className="space-y-4">
            <div className={cn("grid grid-cols-1 gap-4", values.kundentyp !== "privat" && "sm:grid-cols-2")}>
              {values.kundentyp !== "privat" && <div>
                <label htmlFor="firma" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Firma (optional)
                </label>
                <input
                  id="firma" maxLength={5000}
                {...register("firma")}
                  placeholder="Ihr Unternehmen"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sig-blue"
                />
              </div>}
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
                  Telefon (optional)
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    id="telefon" maxLength={100}
                {...register("telefon")}
                    autoComplete="tel"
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

            <fieldset className="space-y-3">
              <legend className="font-semibold text-slate-900">Anschrift für das Angebot</legend>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input type="checkbox" {...register("angebotsanschrift.wie_baustelle")} />
                Baustellenadresse übernehmen
              </label>
              {values.angebotsanschrift?.wie_baustelle ? (
                <p className="break-words text-sm text-slate-700">{values.baustellen_adresse}</p>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {([
                    ["strasse", "Straße und Hausnummer", "billing address-line1", 300],
                    ["plz", "Postleitzahl", "billing postal-code", 16],
                    ["ort", "Ort", "billing address-level2", 200],
                  ] as const).map(([key, label, autocomplete, max]) => {
                    const field = `angebotsanschrift.${key}` as const;
                    const id = `angebotsanschrift-${key}`;
                    const { error } = getFieldState(field);
                    return <div key={key} className={key === "strasse" ? "sm:col-span-2" : undefined}>
                      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">{label} *</label>
                      <input id={id} autoComplete={autocomplete} maxLength={max} {...register(field)}
                        aria-required="true" aria-invalid={!!error} aria-describedby={error ? id + "-fehler" : undefined}
                        className={cn("w-full rounded-xl border px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sig-blue", error ? "border-red-400" : "border-slate-200")} />
                      {error && <p id={id + "-fehler"} className="mt-1 text-xs text-red-500">{error.message}</p>}
                    </div>;
                  })}
                </div>
              )}
            </fieldset>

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
                  <a href={wordpress?.datenschutz ?? (vorschau ? "https://siggeruestbau.de/datenschutz/" : "/datenschutz")} target="_blank" rel="noreferrer" className="text-sig-blue hover:underline">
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

      {schritt === "Zusammenfassung" && (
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
                  { label: "Anfrage", value: miete ? "Miete" : "Gerüst am Gebäude" },
                  ...(!miete ? [{ label: "Geplante Arbeiten", value: arbeitsliste(objekt) || "Noch offen" }] : []),
                ],
              },
              {
                title: "Standort & Zeitraum",
                items: [
                  { label: "Baustellenadresse", value: values.baustellen_adresse },
                  { label: "Starttermin", value: values.starttermin || "–" },
                  { label: miete ? "Mietdauer" : "Standzeit", value: STANDZEITEN[values.standzeit ?? ""] || "–" },
                ],
              },
              {
                title: miete ? "Mietdetails" : "Gebäude und Baustelle",
                items: [
                  ...objektAngaben(objekt),
                  { label: "Weitere Besonderheiten", value: values.besonderheiten },
                  ...dateien.map((datei, i) => ({ label: (wordpress ? "Anhang " : "Datei ") + (i + 1), value: datei.name })),
                ].filter(item => item.value),
              },
              {
                title: "Kontakt",
                items: [
                  { label: "Name", value: values.name },
                  { label: "E-Mail", value: values.email },
                  ...(values.telefon?.trim() ? [{ label: "Telefon", value: values.telefon }] : []),
                  ...(values.kundentyp === "privat" ? [] : [{ label: "Firma", value: values.firma || "–" }]),
                  { label: "Anschrift für das Angebot", value: formatAngebotsanschrift(values.angebotsanschrift, values.baustellen_adresse) },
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
            {!miete && (values.zusatzleistungen?.length ?? 0) > 0 && (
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

          {(wordpress || vorschau) && <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border-2 border-slate-400 bg-white p-4 text-sm">
            <input type="checkbox" checked={emailKopie} onChange={event => setEmailKopie(event.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-sig-blue-dark" />
            <span className="min-w-0">
              <span className="block font-semibold text-slate-800">Kopie an meine E-Mail-Adresse senden</span>
              <span className="mt-1 block break-words text-slate-600">Empfänger: {values.email}</span>
            </span>
          </label>}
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

        {step < schritte.length - 1 ? (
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
