import { z } from "zod";

export const ARBEITEN = [
  "Malerarbeiten", "Putz / Fassadensanierung", "Fassadendämmung", "Dacharbeiten",
  "Solaranlage / Photovoltaik", "Fensterarbeiten", "Mauerwerk / Klinker / Naturstein",
  "Reinigung / Inspektion", "Abbruch / Rückbau", "Sonstiges",
] as const;

export const GEBAEUDEARTEN = ["Einfamilienhaus", "Doppel-/Reihenhaus", "Mehrfamilienhaus", "Gewerbe-/Industriegebäude", "Sonstiges"] as const;
export const MIETARTIKEL = ["Gerüst incl. Hänger", "Bauaufzug", "Bauzaun", "Sonstiges"] as const;
export const SEITEN = ["Straßenseite", "Hof- oder Gartenseite", "Linke Seite", "Rechte Seite"] as const;
export const MERKMALE = ["Wintergarten oder Anbau", "Hanglage", "Enge Zufahrt", "Gehweg direkt am Haus", "Gerüst steht auf öffentlichem Gehweg oder Straße", "Sonstiges"] as const;
export const MAX_DATEI = 3 * 1024 * 1024;
export const MAX_ANLAGEN = 8;
export const DATEITYPEN = ["application/pdf", "image/jpeg", "image/png"];
const textfeld = z.string().trim().max(500);
const mass = z.string().trim().max(40);

export const objektSchema = z.object({
  formularversion: z.literal(2).optional(),
  anfrageart: z.enum(["geruest", "miete"]).optional(),
  mietartikel: z.array(z.enum(MIETARTIKEL)).max(MIETARTIKEL.length).optional(),
  mietSonstiges: textfeld.optional(),
  gebaeudeart: z.enum(["", ...GEBAEUDEARTEN]).optional(),
  gebaeudeSonstiges: textfeld.optional(),
  gebaeudeumfang: mass.optional(),
  umfang: z.enum(["", "komplett", "teilbereich"]).optional(),
  arbeiten: z.array(z.enum(ARBEITEN)).max(ARBEITEN.length),
  sonstiges: textfeld,
  gebaeude: z.enum(["", "Bestehendes Gebäude", "Neubau / in Planung"]),
  bereich: z.enum(["", "innen", "aussen", "beides"]),
  seiten: z.array(z.enum(SEITEN)).max(SEITEN.length),
  rundherum: z.boolean(),
  teilabschnitt: z.boolean(),
  abschnitt: textfeld,
  laengen: z.partialRecord(z.enum(SEITEN), mass),
  arbeitshoehe: mass,
  bisDach: z.boolean(),
  rinne: mass,
  giebel: z.boolean(),
  spitze: mass,
  etagen: mass,
  raum: textfeld,
  raumhoehe: mass,
  merkmale: z.array(z.enum(MERKMALE)).max(MERKMALE.length),
  vorOrtSonstiges: textfeld.optional(),
});

export type Objekt = z.infer<typeof objektSchema>;
export const leeresObjekt: Objekt = {
  anfrageart: "geruest", mietartikel: [], gebaeudeart: "", gebaeudeSonstiges: "", umfang: "", gebaeudeumfang: "",
  arbeiten: [], sonstiges: "", gebaeude: "", bereich: "", seiten: [],
  rundherum: false, teilabschnitt: false, abschnitt: "", laengen: {},
  arbeitshoehe: "", bisDach: false, rinne: "", giebel: false, spitze: "",
  etagen: "", raum: "", raumhoehe: "", merkmale: [],
};

export function dacharbeiten(o: Objekt) {
  return o.arbeiten.includes("Dacharbeiten") || o.arbeiten.includes("Solaranlage / Photovoltaik");
}

export function arbeitsliste(o: Objekt) {
  return o.arbeiten.map(a => a === "Sonstiges" && o.sonstiges.trim() ? a + " – " + o.sonstiges.trim() : a).join(", ");
}

// Keep prior answers for back navigation, but transmit only the current branch.
export function sichtbareAngaben(o: Objekt): Objekt {
  if (o.anfrageart === "miete") {
    return {
      ...leeresObjekt, formularversion: o.formularversion, anfrageart: "miete", mietartikel: o.mietartikel ?? [],
      mietSonstiges: o.mietartikel?.includes("Sonstiges") ? o.mietSonstiges?.trim() : undefined,
    };
  }
  const aussen = o.bereich === "aussen" || o.bereich === "beides";
  const innen = o.bereich === "innen" || o.bereich === "beides";
  // Building sides are answered before the optional work area.
  const teilbereich = o.bereich !== "innen" && o.umfang === "teilbereich";
  const seiten = teilbereich ? o.seiten : [];
  if (o.formularversion === 2) {
    return {
      ...leeresObjekt, formularversion: 2, gebaeudeart: o.gebaeudeart,
      gebaeudeSonstiges: o.gebaeudeart === "Sonstiges" ? o.gebaeudeSonstiges : "",
      gebaeude: o.gebaeude, umfang: o.umfang, bereich: o.bereich, seiten,
      abschnitt: teilbereich ? o.abschnitt : "", raum: innen ? o.raum : "",
      arbeiten: o.arbeiten, sonstiges: o.arbeiten.includes("Sonstiges") ? o.sonstiges : "", merkmale: o.merkmale,
      vorOrtSonstiges: o.merkmale.includes("Sonstiges") ? o.vorOrtSonstiges?.trim() : undefined,
    };
  }
  const laengen: Objekt["laengen"] = {};
  for (const s of seiten) laengen[s] = o.laengen[s];
  return {
    ...o, sonstiges: o.arbeiten.includes("Sonstiges") ? o.sonstiges : "",
    mietartikel: [], mietSonstiges: undefined, gebaeudeSonstiges: o.gebaeudeart === "Sonstiges" ? o.gebaeudeSonstiges : "",
    gebaeudeumfang: aussen && o.umfang === "komplett" ? o.gebaeudeumfang : "",
    umfang: aussen ? o.umfang : "", seiten, laengen, rundherum: false, teilabschnitt: false,
    abschnitt: teilbereich ? o.abschnitt : "", arbeitshoehe: aussen ? o.arbeitshoehe : "",
    bisDach: aussen && o.bisDach, giebel: aussen && o.giebel,
    rinne: aussen && (o.bisDach || dacharbeiten(o) || o.giebel) ? o.rinne : "",
    spitze: aussen && o.giebel ? o.spitze : "", etagen: aussen ? o.etagen : "",
    raum: innen ? o.raum : "", raumhoehe: innen ? o.raumhoehe : "",
  };
}

export function objektAngaben(o: Objekt) {
  const items: { label: string; value: string }[] = [];
  function add(label: string, value: string | undefined) {
    if (value?.trim()) items.push({ label, value: value.trim() });
  }
  if (o.anfrageart === "miete") {
    add("Mietgegenstand", o.mietartikel?.join(" und "));
    if (o.mietartikel?.includes("Sonstiges")) add("Gewünschtes Mietgut", o.mietSonstiges);
    return items;
  }
  if (o.anfrageart) {
    add("Gebäudeart", o.gebaeudeart === "Sonstiges" && o.gebaeudeSonstiges?.trim() ? "Sonstiges – " + o.gebaeudeSonstiges.trim() : o.gebaeudeart);
  }
  add(o.anfrageart ? "Bauzustand" : "Gebäude", o.gebaeude);
  const bereich = { "": "", innen: "Innen", aussen: "Außen", beides: "Innen und außen" }[o.bereich];
  const innen = o.bereich === "innen" || o.bereich === "beides";
  const einruestung = o.umfang === "komplett" ? "Komplettes Gebäude" : o.umfang === "teilbereich" ? "Nur Teilbereich" : "";
  if (o.formularversion === 2) {
    add("Einrüstung", einruestung);
    add("Bereich", bereich);
    if (o.umfang === "teilbereich" && o.bereich !== "innen") {
      add("Gebäudeseiten", o.seiten.join(", "));
      add("Beschreibung des Teilbereichs", o.abschnitt);
    }
    if (innen) add("Innenbereich", o.raum);
    add("Vor Ort", o.merkmale.map(m => m === "Sonstiges" && o.vorOrtSonstiges?.trim()
      ? "Sonstiges – " + o.vorOrtSonstiges.trim() : m).join(", "));
    return items;
  }
  add("Bereich", bereich);
  if (o.bereich === "aussen" || o.bereich === "beides") {
    const seiten = o.anfrageart ? (o.umfang === "teilbereich" ? o.seiten : []) : (o.rundherum ? SEITEN : o.seiten);
    if (o.anfrageart) {
      add("Einrüstung", einruestung);
      if (o.umfang === "komplett") add("Gebäudeumfang (m)", o.gebaeudeumfang);
      if (o.umfang === "teilbereich") add("Beschreibung des Teilbereichs", o.abschnitt);
    }
    add("Gebäudeseiten", !o.anfrageart && o.rundherum ? "Rundherum" : seiten.join(", "));
    if (!o.anfrageart && o.teilabschnitt) add("Teilabschnitt", o.abschnitt || "Ja");
    for (const seite of seiten) add("Länge · " + seite + " (m)", o.laengen[seite]);
    add("Arbeitshöhe an der Fassade (m)", o.arbeitshoehe);
    if (o.bisDach || dacharbeiten(o)) add("Arbeiten bis zum Dach", "Ja");
    if (o.bisDach || dacharbeiten(o) || o.giebel) add("Boden bis Dachrinne / Dachkante (m)", o.rinne);
    if (o.giebel) {
      add("Arbeiten bis zur Giebelspitze", "Ja");
      add("Boden bis Giebelspitze (m)", o.spitze);
    }
    add("Geschosse", o.etagen);
  }
  if (innen) {
    add("Innenbereich", o.raum);
    add("Raumhöhe (m)", o.raumhoehe);
  }
  add("Vor Ort", o.merkmale.join(", "));
  return items;
}
