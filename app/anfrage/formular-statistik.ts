import { useCallback, useEffect, useRef } from "react";

const schrittCodes = {
  Gebäude: "gebaeude",
  Arbeiten: "arbeiten",
  Projektdaten: "projekt",
  Extras: "extras",
  Kontakt: "kontakt",
  Zusammenfassung: "uebersicht",
  Miete: "miete",
} as const;

type Ereignis = "form_start" | "form_step" | "form_switch" | "form_error" | "form_submit" | "form_success";
export type AnlagenFehler = "dateityp" | "dateigroesse" | "dateisumme" | "dateianzahl";
type Fehler = AnlagenFehler | "pflicht" | "versand" | "kopie";

declare global {
  interface Window {
    SIGStatistik?: { event: (name: Ereignis, code: string) => boolean };
  }
}

export function useFormularStatistik(wordpress: boolean, miete: boolean, schritt: keyof typeof schrittCodes, abgeschlossen: boolean) {
  const gezaehlt = useRef(new Set<string>());
  const weg = miete ? "miete" : "montage";
  const melden = useCallback((name: Ereignis, code: string, einmalig = false) => {
    if (!wordpress) return;
    const schluessel = name + ":" + code;
    if (einmalig && gezaehlt.current.has(schluessel)) return;
    try {
      if (window.SIGStatistik?.event(name, code) === true && einmalig) gezaehlt.current.add(schluessel);
    } catch {
      // Das Formular muss auch ohne funktionierende Statistik bedienbar bleiben.
    }
  }, [wordpress]);

  useEffect(() => {
    if (!wordpress || abgeschlossen) return;
    const schrittMelden = () => melden("form_step", weg + "_" + schrittCodes[schritt], true);
    schrittMelden();
    window.addEventListener("sig-statistik-zustimmung", schrittMelden);
    return () => window.removeEventListener("sig-statistik-zustimmung", schrittMelden);
  }, [wordpress, abgeschlossen, weg, schritt, melden]);

  return {
    start: () => melden("form_start", weg, true),
    wechsel: (ziel: "miete" | "montage") => melden("form_switch", ziel),
    fehler: (code: Fehler) => melden("form_error", weg + "_" + code),
    absenden: () => melden("form_submit", weg, true),
    bestaetigt: () => melden("form_success", weg, true),
  };
}
