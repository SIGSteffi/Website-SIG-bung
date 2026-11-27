import { z } from "zod";

export const telefonSchema = z.string().trim().max(100)
  .refine(value => !value || value.length >= 6, "Bitte prüfen Sie die Telefonnummer.")
  .default("");

export const angebotsanschriftSchema = z.discriminatedUnion("wie_baustelle", [
  z.object({ wie_baustelle: z.literal(true) }),
  z.object({
    wie_baustelle: z.literal(false),
    strasse: z.string().trim().min(1, "Bitte geben Sie Straße und Hausnummer an.").max(300),
    plz: z.string().trim().min(1, "Bitte geben Sie die Postleitzahl an.").max(16),
    ort: z.string().trim().min(1, "Bitte geben Sie den Ort an.").max(200),
  }),
]);

type Angebotsanschrift = z.infer<typeof angebotsanschriftSchema>;

export function formatAngebotsanschrift(anschrift: Angebotsanschrift, baustelle: string) {
  return anschrift.wie_baustelle ? baustelle.trim() : `${anschrift.strasse.trim()}, ${anschrift.plz.trim()} ${anschrift.ort.trim()}`;
}
