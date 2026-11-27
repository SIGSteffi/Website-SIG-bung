import { NextRequest, NextResponse } from "next/server";
import { createHash, createHmac } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { arbeitsliste, MAX_ANLAGEN, MAX_DATEI, objektAngaben, objektSchema, SEITEN, sichtbareAngaben } from "@/lib/anfrage-objekt";
import { angebotsanschriftSchema, formatAngebotsanschrift, telefonSchema } from "@/lib/anfrage-kontakt";

const optional = z.string().max(5000).nullish();
const basis = z.object({
  kundentyp: z.string().min(1).max(80), geruest_typ: z.string().min(1).max(80),
  baustellen_adresse: z.string().trim().min(5).max(1000), starttermin: optional, standzeit: optional,
  firma: optional, name: z.string().trim().min(2).max(300), email: z.email().max(320),
  telefon: telefonSchema, angebotsanschrift: angebotsanschriftSchema.optional(), nachricht: optional, besonderheiten: optional,
  zusatzleistungen: z.array(z.string().max(160)).max(30).default([]),
});
const bisher = basis.extend({
  projektart: z.string().min(1).max(300), gebaeude_hoehe: optional, geruest_laenge: optional,
  etagen: optional, innen_aussen: z.string().max(80).optional(), gehweg_betroffen: z.boolean().optional(),
});
const anlageSchema = z.object({
  name: z.string().min(1).max(255), size: z.number().int().positive().max(MAX_DATEI),
  type: z.enum(["image/jpeg", "image/png", "application/pdf"]), sha256: z.string().regex(/^[0-9a-f]{64}$/),
});
const aktuell = basis.extend({
  geruest_typ: basis.shape.geruest_typ.optional(),
  objekt: objektSchema, dsgvo: z.literal(true), vorgang: z.uuid(),
  anlagenliste: z.array(anlageSchema).min(2).max(MAX_ANLAGEN).optional(),
});
const bucket = "anfrage-anlagen";
const fehler = (error: string, status: number) => NextResponse.json({ error }, { status });

function dateityp(bytes: Buffer) {
  if (bytes.subarray(0, 5).toString() === "%PDF-") return { mime: "application/pdf", endung: "pdf" };
  if (bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") return { mime: "image/png", endung: "png" };
  if (bytes.subarray(0, 3).toString("hex") === "ffd8ff") return { mime: "image/jpeg", endung: "jpg" };
}

export async function POST(req: NextRequest) {
  const multipart = req.headers.get("content-type")?.startsWith("multipart/form-data");
  const paketlimit = 4 * 1024 * 1024;
  const transportlimit = paketlimit + 64 * 1024;
  const zuGross = () => fehler("Das Uploadpaket ist zu groß. Bitte versuchen Sie es über das Formular erneut.", 413);
  if (Number(req.headers.get("content-length")) > transportlimit) return zuGross();
  let raw: unknown;
  let dateien: File[] = [];
  let position: number | null = null;
  try {
    const reader = req.body?.getReader();
    if (!reader) return fehler("Die Anfrage ist leer.", 400);
    let groesse = 0;
    const chunks: Uint8Array<ArrayBuffer>[] = [];
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      groesse += value.byteLength;
      if (groesse > transportlimit) {
        await reader.cancel();
        return zuGross();
      }
      chunks.push(new Uint8Array(value));
    }
    const body = new Response(new Blob(chunks), { headers: { "content-type": req.headers.get("content-type") ?? "" } });
    if (multipart) {
      const form = await body.formData();
      const json = form.get("anfrage");
      const anlagen = form.getAll("anlage");
      const index = form.get("position");
      if (typeof json !== "string" || anlagen.length > MAX_ANLAGEN || anlagen.some(a => typeof a === "string")) {
        return fehler("Bitte prüfen Sie das Formular und die Anzahl der Dateien.", 400);
      }
      if (index !== null) {
        if (typeof index !== "string" || !/^\d+$/.test(index)) return fehler("Ungültige Dateiposition.", 400);
        position = Number(index);
      }
      dateien = anlagen as File[];
      if (dateien.reduce((summe, d) => summe + d.size, 0) > paketlimit) return zuGross();
      raw = JSON.parse(json);
    } else {
      raw = await body.json();
    }
  } catch {
    return fehler("Die Anfrage konnte nicht gelesen werden.", 400);
  }

  try {
    const secret = process.env.SUPABASE_SERVICE_ROLE_KEY!;
    const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, secret);
    if (!multipart) {
      const legacy = bisher.safeParse(raw);
      if (!legacy.success) return fehler("Bitte prüfen Sie Ihre Anfrage und die Kontaktdaten.", 400);
      const { angebotsanschrift, ...row } = legacy.data;
      if (angebotsanschrift) {
        row.besonderheiten = ["Anschrift für das Angebot: " + formatAngebotsanschrift(angebotsanschrift, row.baustellen_adresse), row.besonderheiten].filter(Boolean).join("\n");
      }
      const { error } = await db.from("anfragen").insert({ ...row, status: "neu" });
      if (error) throw error;
      return NextResponse.json({ success: true });
    }
    const parsed = aktuell.safeParse(raw);
    if (!parsed.success) return fehler("Bitte prüfen Sie Ihre Anfrage und die Kontaktdaten.", 400);
    const { objekt, vorgang, anlagenliste, dsgvo: einwilligung, angebotsanschrift, ...kontakt } = parsed.data;
    if (objekt.formularversion === 2 && !objekt.anfrageart) return fehler("Bitte wählen Sie die Art der Anfrage.", 400);
    const o = objekt.anfrageart ? sichtbareAngaben(objekt) : objekt;
    if (objekt.formularversion === 2 && kontakt.kundentyp === "privat") delete kontakt.firma;
    const miete = o.anfrageart === "miete";
    if (miete && !o.mietartikel?.length) return fehler("Bitte wählen Sie mindestens einen Mietgegenstand.", 400);
    if (!einwilligung) return fehler("Bitte bestätigen Sie die Datenverarbeitung.", 400);
    if (anlagenliste ? (position === null || position >= anlagenliste.length || dateien.length !== 1) : position !== null) {
      return fehler("Die Datei lässt sich der Anfrage nicht zuordnen.", 400);
    }
    const uploads = [];
    for (const datei of dateien) {
      if (!datei.size || datei.size > MAX_DATEI) return fehler("Jede Datei darf bis zu 3 MB groß sein.", 400);
      const bytes = Buffer.from(await datei.arrayBuffer());
      const typ = dateityp(bytes);
      if (!typ || typ.mime !== datei.type) return fehler("Bitte laden Sie JPG-, PNG- oder PDF-Dateien hoch.", 400);
      const info = { name: datei.name, size: bytes.length, type: typ.mime, sha256: createHash("sha256").update(bytes).digest("hex") };
      const erwartet = anlagenliste?.[position ?? 0];
      if (!anlageSchema.safeParse(info).success || (erwartet && (
        erwartet.name !== info.name || erwartet.size !== info.size || erwartet.type !== info.type || erwartet.sha256 !== info.sha256
      ))) return fehler("Die ausgewählte Datei stimmt nicht mit der Dateiliste überein.", 400);
      uploads.push({ bytes, info });
    }
    const anlagen = anlagenliste ?? uploads.map(upload => upload.info);
    const angaben = objektAngaben(o).map(i => i.label + ": " + i.value);
    if (angebotsanschrift) {
      angaben.push("Anschrift für das Angebot: " + formatAngebotsanschrift(angebotsanschrift, kontakt.baustellen_adresse));
    }
    const aussen = o.bereich === "aussen" || o.bereich === "beides";
    const seiten = o.rundherum ? SEITEN : o.seiten;
    const laengen = seiten.filter(s => o.laengen[s]).map(s => s + ": " + o.laengen[s] + " m");
    const row = {
      ...kontakt, geruest_typ: o.anfrageart ? (miete ? "miete" : "offen") : kontakt.geruest_typ ?? "offen",
      zusatzleistungen: miete ? [] : kontakt.zusatzleistungen,
      status: "neu", projektart: miete ? o.mietartikel!.join(" und ") + " mieten" : arbeitsliste(o) || "Noch offen",
      innen_aussen: miete ? "offen" : o.bereich || "offen", gehweg_betroffen: o.merkmale.includes("Gerüst steht auf öffentlichem Gehweg oder Straße"),
      gebaeude_hoehe: null,
      geruest_laenge: aussen ? laengen.join(", ") || null : null, etagen: aussen ? o.etagen || null : null,
      besonderheiten: [...angaben, kontakt.besonderheiten].filter(Boolean).join("\n"),
    };
    // Retain the original identity and path for single-file and file-free retries.
    const hmac = createHmac("sha256", secret);
    if (anlagen.length <= 1) {
      hmac.update(JSON.stringify([vorgang, row, anlagen[0]?.name])).update(anlagen[0]?.sha256 ?? "");
    } else {
      hmac.update(JSON.stringify([vorgang, row, anlagen.map(a => [a.name, a.size, a.type, a.sha256])]));
    }
    const digest = hmac.digest("hex");
    const id = [digest.slice(0, 8), digest.slice(8, 12), digest.slice(12, 16), digest.slice(16, 20), digest.slice(20, 32)].join("-");
    const namen = anlagen.map((a, i) => {
      const endung = a.type === "application/pdf" ? "pdf" : a.type === "image/png" ? "png" : "jpg";
      return (anlagen.length === 1 ? "anlage" : "anlage-" + (i + 1)) + "." + endung;
    });
    anlagen.forEach((a, i) => {
      row.besonderheiten += "\nAnlage: " + a.name.replace(/[\r\n]/g, " ") + "\nPrivater Dateipfad: " + bucket + "/" + id + "/" + namen[i];
    });
    const wartend = "anlage_ausstehend";
    const { error } = await db.from("anfragen").upsert(
      { ...row, id, status: anlagen.length ? wartend : "neu" }, { onConflict: "id", ignoreDuplicates: true }
    );
    if (error) throw error;
    const storage = db.storage.from(bucket);
    for (const [i, upload] of uploads.entries()) {
      const pfad = id + "/" + namen[position ?? i];
      const result = await storage.upload(pfad, upload.bytes, { contentType: upload.info.type, upsert: true });
      if (result.error) throw result.error;
    }
    if (position !== null) {
      if (position < anlagen.length - 1) return NextResponse.json({ abgeschlossen: false }, { status: 202 });
      const bestand = await storage.list(id, { limit: MAX_ANLAGEN });
      if (bestand.error) throw bestand.error;
      if (!namen.every(name => bestand.data.some(eintrag => eintrag.name === name))) {
        return fehler("Es fehlen noch Dateien. Bitte senden Sie Ihre Anfrage erneut.", 409);
      }
    }
    if (anlagen.length) {
      const freigabe = await db.from("anfragen").update({ status: "neu" }).eq("id", id).eq("status", wartend);
      if (freigabe.error) throw freigabe.error;
    }
    return NextResponse.json({ success: true });
  } catch {
    return fehler("Ihre Anfrage konnte nicht gespeichert werden. Bitte versuchen Sie es erneut.", 500);
  }
}
