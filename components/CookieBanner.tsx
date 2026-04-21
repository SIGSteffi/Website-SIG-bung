"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";

function notifyConsentChange() {
  try {
    window.dispatchEvent(new Event("sig-consent-change"));
  } catch {
    /* swallow */
  }
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    notifyConsentChange();
    setVisible(false);
  };

  const reject = () => {
    localStorage.setItem("cookie-consent", "rejected");
    notifyConsentChange();
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl shadow-slate-900/20 border border-slate-100 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-bold text-slate-900 mb-2">
              🍪 Cookies & anonymes Besucher-Tracking
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Technisch notwendige Cookies werden für den Betrieb der Website gesetzt. Zusätzlich
              würden wir gerne <strong>anonyme Nutzungsdaten</strong> erheben (Seitenaufrufe,
              Scrollverhalten, Klicks, Formular-Interaktionen), um die Website zu verbessern. Dabei
              werden keine personenbezogenen Daten gespeichert — keine IP-Adresse, keine Cookies zur
              Wiedererkennung. Details in der{" "}
              <Link href="/datenschutz" className="text-sig-blue hover:underline">
                Datenschutzerklärung
              </Link>
              .
            </p>
          </div>
          <button
            onClick={reject}
            className="text-slate-400 hover:text-slate-600 p-1 transition-colors flex-shrink-0"
            aria-label="Schließen"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <button
            onClick={accept}
            className="bg-sig-blue hover:bg-sig-blue-dark text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-colors"
          >
            Alle akzeptieren
          </button>
          <button
            onClick={reject}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-2.5 rounded-lg font-semibold text-sm transition-colors"
          >
            Nur notwendige (kein Tracking)
          </button>
        </div>
      </div>
    </div>
  );
}
