import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { ARBEITEN, DATEITYPEN, MAX_ANLAGEN, MAX_DATEI, MERKMALE, SEITEN, dacharbeiten, type Objekt } from "@/lib/anfrage-objekt";
import { useState } from "react";

type Props = {
  objekt: Objekt;
  update: <K extends keyof Objekt>(feld: K, wert: Objekt[K]) => void;
};

function Auswahl({ text, aktiv, waehlen }: { text: string; aktiv: boolean; waehlen: () => void }) {
  return <button type="button" aria-pressed={aktiv} onClick={waehlen}
    className={`flex items-center gap-2 rounded-xl border-2 px-4 py-3 text-left text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sig-blue ${aktiv ? "border-sig-blue bg-sig-blue-50 text-sig-blue-dark" : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"}`}>
    <span aria-hidden="true" className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${aktiv ? "border-sig-blue bg-sig-blue text-white" : "border-slate-300"}`}>
      {aktiv && <Check size={13} />}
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

function Feld({ titel, wert, eingabe, meter = false }: {
  titel: string; wert?: string; eingabe: (s: string) => void; meter?: boolean;
}) {
  return <label className="block text-sm font-medium text-slate-700">{titel}
    <input value={wert ?? ""} onChange={e => eingabe(e.target.value)} maxLength={meter ? 40 : 500}
      inputMode={meter ? "decimal" : "text"}
      className="mt-1 block w-full rounded-xl border border-slate-300 px-3 py-2.5 text-slate-900 focus:ring-2 focus:ring-sig-blue" />
  </label>;
}

function umschalten<T>(werte: T[], wert: T) {
  return werte.includes(wert) ? werte.filter(v => v !== wert) : [...werte, wert];
}

export function ArbeitenFrage({ objekt, update }: Props) {
  return <div className="space-y-5">
    <h2 className="text-xl font-black text-slate-900">Welche Arbeiten sind geplant?</h2>
    <p className="text-slate-600">Mehrfachauswahl möglich. Falls Sie nur eine Gerüstlösung anfragen oder noch unsicher sind, können Sie direkt weitergehen.</p>
    <div className="grid gap-2 sm:grid-cols-2">
      {ARBEITEN.map(a => <Auswahl key={a} text={a} aktiv={objekt.arbeiten.includes(a)} waehlen={() => update("arbeiten", umschalten(objekt.arbeiten, a))} />)}
    </div>
    {objekt.arbeiten.includes("Sonstiges") && <Feld titel="Welche anderen Arbeiten sind geplant?" wert={objekt.sonstiges} eingabe={v => update("sonstiges", v)} />}
  </div>;
}

export function GebaeudeFragen({ objekt: o, update, dateien, dateienWaehlen }: Props & {
  dateien: File[]; dateienWaehlen: (dateien: File[]) => void;
}) {
  const [dateifehler, setDateifehler] = useState("");
  const seiten = o.rundherum ? SEITEN : o.seiten;
  const dach = dacharbeiten(o);
  return <div className="space-y-6">
    <h2 className="text-xl font-black text-slate-900">Wo wird gearbeitet?</h2>
    <Gruppe titel="Um welches Gebäude geht es?">
      <div className="flex flex-wrap gap-2">{(["Bestehendes Gebäude", "Neubau / in Planung"] as const).map(g =>
        <Auswahl key={g} text={g} aktiv={g === o.gebaeude} waehlen={() => update("gebaeude", o.gebaeude === g ? "" : g)} />)}</div>
    </Gruppe>
    <Gruppe titel="Arbeitsbereich"><div className="flex flex-wrap gap-2">
      {([["aussen", "Außen"], ["innen", "Innen"], ["beides", "Innen und außen"]] as const).map(([v, t]) =>
        <Auswahl key={v} text={t} aktiv={v === o.bereich} waehlen={() => update("bereich", v)} />)}
    </div></Gruppe>
    {o.bereich !== "innen" && <>
      <Gruppe titel="Welche Gebäudeseiten sind betroffen?" hinweis="Links und rechts von der Straße aus gesehen.">
        <div className="flex flex-wrap gap-2">{SEITEN.map(s =>
          <Auswahl key={s} text={s} aktiv={seiten.includes(s)} waehlen={() => {
            update("seiten", umschalten([...seiten], s)); update("rundherum", false);
          }} />)}
          <Auswahl text="Rundherum" aktiv={o.rundherum} waehlen={() => {
            update("seiten", []); update("rundherum", !o.rundherum);
          }} />
        </div>
        <Auswahl text="Nur ein Teil der Fassade" aktiv={o.teilabschnitt} waehlen={() => update("teilabschnitt", !o.teilabschnitt)} />
        {o.teilabschnitt && <Feld titel="Welcher Abschnitt ist gemeint?" wert={o.abschnitt} eingabe={v => update("abschnitt", v)} />}
      </Gruppe>
      <Gruppe titel="Wie groß ist der Arbeitsbereich ungefähr?" hinweis="Schätzwerte reichen. Unbekannte Maße können Sie freilassen oder ein Foto, eine Zeichnung oder einen Bauplan ergänzen.">
        <div className="grid gap-3 sm:grid-cols-2">
          {seiten.map(s => <Feld key={s} titel={`Länge · ${s} (m)`} wert={o.laengen[s]} meter eingabe={v => update("laengen", { ...o.laengen, [s]: v })} />)}
          <Feld titel="Bis zu welcher Höhe wird gearbeitet? (m)" wert={o.arbeitshoehe} meter eingabe={v => update("arbeitshoehe", v)} />
          <Feld titel="Anzahl der Geschosse" wert={o.etagen} meter eingabe={v => update("etagen", v)} />
        </div>
        <div className="flex flex-wrap gap-2">
          {!dach && <Auswahl text="Arbeiten bis zur Dachkante" aktiv={o.bisDach} waehlen={() => update("bisDach", !o.bisDach)} />}
          <Auswahl text="Arbeiten bis zur Giebelspitze" aktiv={o.giebel} waehlen={() => update("giebel", !o.giebel)} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {(dach || o.bisDach || o.giebel) && <Feld titel="Höhe vom Boden bis zur Dachrinne / Dachkante (m)" wert={o.rinne} meter eingabe={v => update("rinne", v)} />}
          {o.giebel && <Feld titel="Höhe vom Boden bis zur Giebelspitze (m)" wert={o.spitze} meter eingabe={v => update("spitze", v)} />}
        </div>
      </Gruppe>
    </>}
    {o.bereich !== "aussen" && <Gruppe titel="Wo im Gebäude wird gearbeitet?"><div className="grid gap-3 sm:grid-cols-2">
      <Feld titel="Raum oder Bereich" wert={o.raum} eingabe={v => update("raum", v)} />
      <Feld titel="Ungefähre Raumhöhe (m)" wert={o.raumhoehe} meter eingabe={v => update("raumhoehe", v)} />
    </div></Gruppe>}
    <Gruppe titel="Was sollten wir vor Ort wissen?"><div className="flex flex-wrap gap-2">
      {MERKMALE.map(m => <Auswahl key={m} text={m} aktiv={o.merkmale.includes(m)} waehlen={() => update("merkmale", umschalten(o.merkmale, m))} />)}
    </div></Gruppe>
    <Gruppe titel="Fotos, Zeichnungen oder Bauplan (optional/hilfreich)" hinweis={`Bis zu ${MAX_ANLAGEN} Dateien als JPG, PNG oder PDF, je maximal 3 MB. Sie können mehrere Dateien auf einmal oder nacheinander hinzufügen.`}>
      <label className="inline-block cursor-pointer rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold focus-within:ring-2 focus-within:ring-sig-blue">
        {dateien.length ? "Weitere Dateien hinzufügen" : "Dateien auswählen"}
        <input type="file" multiple className="sr-only" accept={DATEITYPEN.join(",")} onChange={event => {
          const auswahl = Array.from(event.target.files ?? []);
          event.target.value = "";
          if (!auswahl.length) return;
          const liste = [...dateien];
          const fehler: string[] = [];
          for (const datei of auswahl) {
            if (!DATEITYPEN.includes(datei.type) || !datei.size || datei.size > MAX_DATEI) {
              fehler.push(datei.name + " – bitte als JPG, PNG oder PDF bis 3 MB auswählen.");
            } else if (liste.length >= MAX_ANLAGEN) {
              fehler.push(datei.name + " – die Höchstzahl von " + MAX_ANLAGEN + " Dateien ist erreicht.");
            } else {
              liste.push(datei);
            }
          }
          dateienWaehlen(liste);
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
    </Gruppe>
  </div>;
}
