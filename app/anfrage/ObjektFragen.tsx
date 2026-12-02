import type { ReactNode } from "react";
import type { AnlagenFehler } from "./formular-statistik";
import { Check, ChevronRight } from "lucide-react";
import { ARBEITEN, DATEITYPEN, GEBAEUDEARTEN, MIETARTIKEL, MAX_ANLAGEN, MAX_DATEI, MERKMALE, SEITEN, type Objekt } from "@/lib/anfrage-objekt";
import { useState } from "react";

type Props = {
  objekt: Objekt;
  update: <K extends keyof Objekt>(feld: K, wert: Objekt[K]) => void;
};

function Auswahl({ text, aktiv, waehlen }: { text: string; aktiv: boolean; waehlen: () => void }) {
  return <button type="button" aria-pressed={aktiv} onClick={waehlen}
    className={`flex min-h-11 max-w-full cursor-pointer items-center gap-2 rounded-xl border-2 border-solid px-4 py-3 text-left text-sm font-semibold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sig-navy ${aktiv ? "border-sig-blue-dark bg-sig-blue-100 text-sig-navy" : "border-slate-500 bg-white text-slate-800 hover:border-sig-blue-dark hover:bg-sig-blue-50"}`}>
    <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-solid ${aktiv ? "border-sig-blue-dark bg-sig-blue-dark text-white" : "border-slate-500 bg-white"}`}>
      {aktiv && <Check size={14} strokeWidth={3} />}
    </span>{text}
  </button>;
}

function Gruppe({ titel, hinweis, children }: { titel: string; hinweis?: string; children: ReactNode }) {
  return <fieldset className="min-w-0 space-y-3">
    <legend className="font-bold text-slate-900">{titel}</legend>
    {hinweis && <p className="text-sm text-slate-600">{hinweis}</p>}
    {children}
  </fieldset>;
}

function Feld({ titel, wert, eingabe }: {
  titel: string; wert?: string; eingabe: (s: string) => void;
}) {
  return <label className="block text-sm font-medium text-slate-700">{titel}
    <input value={wert ?? ""} onChange={e => eingabe(e.target.value)} maxLength={500}
      className="mt-1 block w-full rounded-xl border border-slate-300 px-3 py-2.5 text-slate-900 focus:ring-2 focus:ring-sig-blue" />
  </label>;
}

function umschalten<T>(werte: T[], wert: T) {
  return werte.includes(wert) ? werte.filter(v => v !== wert) : [...werte, wert];
}

export function MietFrage({ objekt, update, fehler }: Props & { fehler?: string }) {
  return <div className="space-y-4">
    <h2 className="text-xl font-black text-slate-900">Was möchten Sie mieten?</h2>
    <p className="text-sm text-slate-600">Sie können mehrere Mietgegenstände auswählen.</p>
    <div className="flex flex-wrap gap-2">{MIETARTIKEL.map(m =>
      <Auswahl key={m} text={m} aktiv={!!objekt.mietartikel?.includes(m)} waehlen={() => update("mietartikel", umschalten(objekt.mietartikel ?? [], m))} />)}</div>
    {objekt.mietartikel?.includes("Sonstiges") && <Feld titel="Welches weitere Mietgut wünschen Sie?" wert={objekt.mietSonstiges} eingabe={v => update("mietSonstiges", v)} />}
    {fehler && !objekt.mietartikel?.length && <p role="alert" className="text-sm text-red-700">{fehler}</p>}
    <button type="button" className="py-2 text-sm font-semibold text-sig-blue-dark underline" onClick={() => update("anfrageart", "geruest")}>Zur Gerüstanfrage</button>
  </div>;
}

export function GebaeudeFragen({ objekt: o, update }: Props) {
  const seiten = o.seiten;
  return <div className="space-y-6">
    <button type="button" onClick={() => update("anfrageart", "miete")}
      className="inline-flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 rounded-xl border-2 border-solid border-sig-blue-dark bg-sig-blue-dark px-5 py-3 text-left text-base font-bold text-white hover:border-sig-navy hover:bg-sig-navy focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sig-navy sm:w-auto">
      <span>Gerüst incl. Hänger zum Selbstaufbau, Bauaufzug oder Bauzaun mieten</span>
      <ChevronRight size={20} className="shrink-0" aria-hidden="true" />
    </button>
    <h2 className="text-xl font-black text-slate-900">Was soll eingerüstet werden?</h2>
    <Gruppe titel="Gebäudeart">
      <div className="flex flex-wrap gap-2">{GEBAEUDEARTEN.map(g =>
        <Auswahl key={g} text={g} aktiv={g === o.gebaeudeart} waehlen={() => update("gebaeudeart", g === o.gebaeudeart ? "" : g)} />)}</div>
      {o.gebaeudeart === "Sonstiges" && <Feld titel="Was für ein Gebäude ist es?" wert={o.gebaeudeSonstiges} eingabe={v => update("gebaeudeSonstiges", v)} />}
    </Gruppe>
    <Gruppe titel="Ist das Gebäude bereits gebaut oder in Planung?">
      <div className="flex flex-wrap gap-2">{(["Bestehendes Gebäude", "Neubau / in Planung"] as const).map(g =>
        <Auswahl key={g} text={g} aktiv={g === o.gebaeude} waehlen={() => update("gebaeude", o.gebaeude === g ? "" : g)} />)}</div>
    </Gruppe>
      <Gruppe titel="Soll das komplette Gebäude oder nur ein Teilbereich eingerüstet werden?">
        <div className="flex flex-wrap gap-2">
          <Auswahl text="Komplettes Gebäude" aktiv={o.umfang === "komplett"} waehlen={() => update("umfang", o.umfang === "komplett" ? "" : "komplett")} />
          <Auswahl text="Nur Teilbereich" aktiv={o.umfang === "teilbereich"} waehlen={() => update("umfang", o.umfang === "teilbereich" ? "" : "teilbereich")} />
        </div>
      </Gruppe>
      {o.bereich !== "innen" && o.umfang === "teilbereich" && <Gruppe titel="Welche Gebäudeseiten sind betroffen?" hinweis="Mehrfachauswahl möglich. Links und rechts von der Straße aus gesehen.">
        <div className="flex flex-wrap gap-2">{SEITEN.map(s =>
          <Auswahl key={s} text={s} aktiv={seiten.includes(s)} waehlen={() => update("seiten", umschalten(o.seiten, s))} />)}
        </div>
        <Feld titel="Welcher Abschnitt ist gemeint? (optional)" wert={o.abschnitt} eingabe={v => update("abschnitt", v)} />
      </Gruppe>}
    <Gruppe titel="Arbeitsbereich"><div className="flex flex-wrap gap-2">
      {([["aussen", "Außen"], ["innen", "Innen"], ["beides", "Innen und außen"]] as const).map(([v, t]) =>
        <Auswahl key={v} text={t} aktiv={v === o.bereich} waehlen={() => update("bereich", v === o.bereich ? "" : v)} />)}
    </div></Gruppe>
    {(o.bereich === "innen" || o.bereich === "beides") && <Feld titel="In welchem Raum oder Bereich wird gearbeitet?" wert={o.raum} eingabe={v => update("raum", v)} />}
  </div>;
}

export function ArbeitenFrage({ objekt: o, update }: Props) {
  return <div className="space-y-5">
    <h2 className="text-xl font-black text-slate-900">Welche Arbeiten sind geplant?</h2>
    <p className="text-sm text-slate-600">Mehrfachauswahl möglich. Wenn Sie noch unsicher sind, können Sie direkt weitergehen.</p>
    <div className="grid gap-2 sm:grid-cols-2">{ARBEITEN.map(a =>
      <Auswahl key={a} text={a} aktiv={o.arbeiten.includes(a)} waehlen={() => update("arbeiten", umschalten(o.arbeiten, a))} />)}</div>
    {o.arbeiten.includes("Sonstiges") && <Feld titel="Welche anderen Arbeiten sind geplant?" wert={o.sonstiges} eingabe={v => update("sonstiges", v)} />}
    <Gruppe titel="Was sollten wir vor Ort wissen?">
      <div className="flex flex-wrap gap-2">
        {MERKMALE.map(m => <Auswahl key={m} text={m} aktiv={o.merkmale.includes(m)} waehlen={() => update("merkmale", umschalten(o.merkmale, m))} />)}
      </div>
      {o.merkmale.includes("Sonstiges") && <label className="block text-sm font-medium text-slate-700">
        Welche weitere Besonderheit gibt es vor Ort?
        <textarea rows={3} maxLength={500} value={o.vorOrtSonstiges ?? ""} onChange={e => update("vorOrtSonstiges", e.target.value)}
          className="mt-1 block w-full rounded-xl border border-slate-300 px-3 py-2.5 text-slate-900 focus:ring-2 focus:ring-sig-blue" />
      </label>}
    </Gruppe>
  </div>;
}

export function AnlagenFrage({ dateien, dateienWaehlen, maxDatei = MAX_DATEI, maxGesamt, meldeFehler }: {
  dateien: File[]; dateienWaehlen: (dateien: File[]) => void; maxDatei?: number; maxGesamt?: number;
  meldeFehler?: (code: AnlagenFehler) => void;
}) {
  const [dateifehler, setDateifehler] = useState("");
  const mib = 1024 * 1024;
  const einzelLimit = `${maxDatei / mib} ${maxGesamt ? "MiB" : "MB"}`;
  const gesamtHinweis = maxGesamt ? `, zusammen maximal ${maxGesamt / mib} MiB` : "";
  const ausgewaehlteBytes = dateien.reduce((summe, datei) => summe + datei.size, 0);
  return <Gruppe titel="Fotos, Zeichnungen oder Bauplan (optional/hilfreich)" hinweis={`Bis zu ${MAX_ANLAGEN} Dateien als JPG, PNG oder PDF, je maximal ${einzelLimit}${gesamtHinweis}. Sie können mehrere Dateien auf einmal oder nacheinander hinzufügen.`}>
      <label className="inline-block cursor-pointer rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold focus-within:ring-2 focus-within:ring-sig-blue">
        {dateien.length ? "Weitere Dateien hinzufügen" : "Dateien auswählen"}
        <input type="file" multiple className="sr-only" accept={DATEITYPEN.join(",")} onChange={event => {
          const auswahl = Array.from(event.target.files ?? []);
          event.target.value = "";
          if (!auswahl.length) return;
          const liste = [...dateien];
          let gesamt = ausgewaehlteBytes;
          const fehler: string[] = [];
          const fehlerarten = new Set<AnlagenFehler>();
          for (const datei of auswahl) {
            if (!DATEITYPEN.includes(datei.type) || !datei.size || datei.size > maxDatei) {
              fehlerarten.add(DATEITYPEN.includes(datei.type) ? "dateigroesse" : "dateityp");
              fehler.push(`${datei.name} – bitte als JPG, PNG oder PDF bis ${einzelLimit} auswählen.`);
            } else if (liste.length >= MAX_ANLAGEN) {
              fehlerarten.add("dateianzahl");
              fehler.push(datei.name + " – die Höchstzahl von " + MAX_ANLAGEN + " Dateien ist erreicht.");
            } else if (maxGesamt !== undefined && gesamt + datei.size > maxGesamt) {
              fehlerarten.add("dateisumme");
              fehler.push(`${datei.name} wurde ausgelassen. Die Anhänge dürfen zusammen höchstens ${maxGesamt / mib} MiB groß sein. Sie können eine Datei entfernen oder verkleinern.`);
            } else {
              liste.push(datei);
              gesamt += datei.size;
            }
          }
          dateienWaehlen(liste);
          if (meldeFehler) fehlerarten.forEach(meldeFehler);
          setDateifehler(fehler.join("\n"));
        }} />
      </label>
      {dateien.length > 0 && <ul className="space-y-2">{dateien.map((datei, index) =>
        <li key={index} className="flex items-start justify-between gap-3 text-sm">
          <span className="min-w-0 break-all">{datei.name}</span>
          <button type="button" aria-label={datei.name + " entfernen (Datei " + (index + 1) + ")"}
            className="shrink-0 text-sig-blue underline" onClick={() => {
              dateienWaehlen(dateien.filter((_, i) => i !== index)); setDateifehler("");
            }}>Entfernen</button>
        </li>)}</ul>}
      {dateifehler && <p role="alert" className="whitespace-pre-line break-words text-sm text-red-700">{dateifehler}</p>}
    </Gruppe>;
}
