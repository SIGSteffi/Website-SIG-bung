"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Startseite", href: "/" },
  {
    name: "Leistungen",
    href: "/leistungen",
    dropdown: [
      { name: "Fassadengerüste", href: "/leistungen/fassadengerueste" },
      { name: "Raumgerüste", href: "/leistungen/raumgerueste" },
      { name: "Fluchttreppen", href: "/leistungen/fluchttreppen" },
      { name: "Treppentürme", href: "/leistungen/treppentuerme" },
      { name: "Fußgängertunnel", href: "/leistungen/fussgaengertunnel" },
      { name: "Aufzüge", href: "/leistungen/aufzuege" },
      { name: "Wetterschutzdächer", href: "/leistungen/wetterschutzdaecher" },
      { name: "Sonderkonstruktionen", href: "/leistungen/sonderkonstruktionen" },
      { name: "Fahrgerüste", href: "/leistungen/fahrgerueste" },
      { name: "Bauzäune", href: "/leistungen/bauzaeune" },
      { name: "Vermietung", href: "/leistungen/vermietung" },
    ],
  },
  { name: "Referenzen", href: "/referenzen" },
  { name: "Unternehmen", href: "/unternehmen" },
  { name: "Downloads", href: "/downloads" },
  { name: "Karriere", href: "/karriere" },
  { name: "Kontakt", href: "/kontakt" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg shadow-slate-900/5"
          : "bg-white/90 backdrop-blur-sm"
      )}
    >
      {/* Top bar */}
      <div className="border-b border-slate-100 bg-slate-50/60 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-10 text-sm">
            <span className="text-slate-600">
              Zuverlässiger Gerüstbau in Thüringen
            </span>
            <div className="flex items-center gap-6">
              <a
                href="tel:+493620352118"
                className="flex items-center gap-2 font-medium text-slate-700 transition-colors hover:text-sig-blue"
              >
                <Phone className="w-4 h-4" />
                036203 / 52118
              </a>
              <a
                href="mailto:info@siggeruestbau.de"
                className="text-slate-600 transition-colors hover:text-sig-blue"
              >
                info@siggeruestbau.de
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0" aria-label="SIG Gerüstbau GmbH — Startseite">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="SIG Gerüstbau GmbH"
              width={531}
              height={50}
              style={{ height: '40px', width: 'auto', display: 'block' }}
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigation.map((item) =>
              item.dropdown ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(item.name)}
                  onMouseLeave={() => setDropdownOpen(null)}
                >
                  <button
                    className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:text-sig-blue hover:bg-sig-blue-50 transition-colors"
                  >
                    {item.name}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  {dropdownOpen === item.name && (
                    <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl shadow-slate-900/10 border border-slate-100 py-1 z-50">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-4 py-2 text-sm text-slate-700 hover:text-sig-blue hover:bg-sig-blue-50 transition-colors"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:text-sig-blue hover:bg-sig-blue-50 transition-colors"
                >
                  {item.name}
                </Link>
              )
            )}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/anfrage"
              className="hidden sm:inline-flex items-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 shadow-lg shadow-sig-blue/25 hover:shadow-sig-blue/40 hover:-translate-y-0.5"
            >
              Angebot anfragen
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Menü öffnen"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 mb-2">
              <Phone className="w-4 h-4 text-sig-blue" />
              <a
                href="tel:+493620352118"
                className="font-semibold text-slate-800"
              >
                036203 / 52118
              </a>
            </div>
            {navigation.map((item) => (
              <div key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:text-sig-blue hover:bg-sig-blue-50 transition-colors"
                >
                  {item.name}
                </Link>
                {item.dropdown && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-3 py-2 rounded-lg text-slate-500 text-sm hover:text-sig-blue hover:bg-sig-blue-50 transition-colors"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-slate-100">
              <Link
                href="/anfrage"
                onClick={() => setMobileOpen(false)}
                className="block text-center bg-sig-blue hover:bg-sig-blue-dark text-white px-4 py-3 rounded-lg font-semibold transition-colors"
              >
                Angebot anfragen
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
