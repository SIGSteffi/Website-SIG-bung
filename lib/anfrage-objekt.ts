import { z } from "zod";

export const ARBEITEN = [
  "Malerarbeiten", "Putz / Fassadensanierung", "Fassadendämmung", "Dacharbeiten",
  "Solaranlage / Photovoltaik", "Fensterarbeiten", "Mauerwerk / Klinker / Naturstein",
  "Reinigung / Inspektion", "Abbruch / Rückbau", "Sonstiges",
] as const;

export const SEITEN = ["Straßenseite", "Hof- oder Gartenseite", "Linke Seite", "Rechte Seite"] as const;
export const MERKMALE = ["Wintergarten oder Anbau", "Hanglage", "Enge Zufahrt", "Gehweg direkt am Haus", "Gerüst steht auf öffentlichem Gehweg oder Straße"] as const;
export const MAX_DATEI = 3 * 1024 * 1024;
export const MAX_ANLAGEN = 8;
export const DATEITYPEN = ["application/pdf", "image/jpeg", "image/png"];
const textfeld = z.string().trim().max(500);
const mass = z.string().trim().max(40);

export const objektSchema = z.object({
  arbeiten: z.array(z.enum(ARBEITEN)).max(ARBEITEN.length),
  sonstiges: textfeld,
  gebaeude: z.enum(["", "Bestehendes Gebäude", "Neubau / in Planung"]),
  bereich: z.enum(["innen", "aussen", "beides"]),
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
});

export type Objekt = z.infer<typeof objektSchema>;
export const leeresObjekt: Objekt = {
  arbeiten: [], sonstiges: "", gebaeude: "", bereich: "aussen", seiten: [],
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
  const aussen = o.bereich !== "innen";
  const innen = o.bereich !== "aussen";
  const seiten = aussen && !o.rundherum ? o.seiten : [];
  const laengen: Objekt["laengen"] = {};
  for (const s of aussen && o.rundherum ? SEITEN : seiten) laengen[s] = o.laengen[s];
  return {
    ...o, sonstiges: o.arbeiten.includes("Sonstiges") ? o.sonstiges : "",
    seiten, laengen, rundherum: aussen && o.rundherum, teilabschnitt: aussen && o.teilabschnitt,
    abschnitt: aussen && o.teilabschnitt ? o.abschnitt : "", arbeitshoehe: aussen ? o.arbeitshoehe : "",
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
  add("Gebäude", o.gebaeude);
  add("Bereich", { innen: "Innen", aussen: "Außen", beides: "Innen und außen" }[o.bereich]);
  if (o.bereich !== "innen") {
    const seiten = o.rundherum ? SEITEN : o.seiten;
    add("Gebäudeseiten", o.rundherum ? "Rundherum" : seiten.join(", "));
    if (o.teilabschnitt) add("Teilabschnitt", o.abschnitt || "Ja");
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
  if (o.bereich !== "aussen") {
    add("Innenbereich", o.raum);
    add("Raumhöhe (m)", o.raumhoehe);
  }
  add("Vor Ort", o.merkmale.join(", "));
  return items;
}
