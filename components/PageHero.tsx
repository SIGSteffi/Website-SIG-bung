import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Breadcrumb {
  name: string;
  href: string;
}

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  cta?: boolean;
  image?: string;
}

export default function PageHero({
  badge,
  title,
  subtitle,
  breadcrumbs,
  cta = false,
  image,
}: PageHeroProps) {
  return (
    <section className="relative bg-slate-900 pt-32 pb-16 overflow-hidden">
      {image && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-slate-900/60" />
        </>
      )}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
            <Link href="/" className="hover:text-slate-300 transition-colors">
              Startseite
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.href} className="flex items-center gap-2">
                <ChevronRight className="w-3 h-3" />
                <Link href={crumb.href} className="hover:text-slate-300 transition-colors">
                  {crumb.name}
                </Link>
              </span>
            ))}
          </nav>
        )}

        <div className="max-w-3xl">
          {badge && (
            <span className="text-sig-blue font-semibold text-sm uppercase tracking-wider">
              {badge}
            </span>
          )}
          <h1
            className={`font-black text-white leading-tight ${badge ? "mt-2" : ""} text-3xl sm:text-4xl lg:text-5xl`}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-slate-300 text-lg mt-4 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
          {cta && (
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link
                href="/anfrage"
                className="inline-flex items-center gap-2 bg-sig-blue hover:bg-sig-blue-dark text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-sig-blue/25 hover:-translate-y-0.5"
              >
                Angebot anfordern
              </Link>
              <a
                href="tel:+493620352118"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3 rounded-xl font-bold transition-colors"
              >
                Jetzt anrufen
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
