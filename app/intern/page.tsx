import { createClient } from "@supabase/supabase-js";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type EventRow = {
  created_at: string;
  session_id: string;
  event_type: string;
  path: string | null;
  data: Record<string, unknown> | null;
};

type SessionRow = {
  created_at: string;
  session_id: string;
  landing_page: string | null;
  referrer: string | null;
  user_agent: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
};

function server() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function hostOfReferrer(ref: string | null): string {
  if (!ref) return "(direct)";
  try {
    return new URL(ref).hostname.replace(/^www\./, "");
  } catch {
    return ref.slice(0, 40);
  }
}

function parseUA(ua: string | null): { browser: string; os: string } {
  if (!ua) return { browser: "?", os: "?" };
  const s = ua.replace(/^fake-seed-/, "");
  let browser = "?";
  if (/Firefox\//.test(s)) browser = "Firefox";
  else if (/Edg\//.test(s)) browser = "Edge";
  else if (/Chrome\//.test(s)) browser = "Chrome";
  else if (/Safari\//.test(s)) browser = "Safari";
  let os = "?";
  if (/Windows/.test(s)) os = "Windows";
  else if (/Macintosh|Mac OS X/.test(s)) os = "macOS";
  else if (/iPhone|iPad/.test(s)) os = "iOS";
  else if (/Android/.test(s)) os = "Android";
  else if (/Linux/.test(s)) os = "Linux";
  return { browser, os };
}

function fmtDate(iso: string): string {
  return new Date(iso).toLocaleString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function fmtDuration(ms: number): string {
  if (!Number.isFinite(ms) || ms <= 0) return "–";
  if (ms < 1000) return `${ms} ms`;
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")} min`;
}

// ── Datenabfragen ─────────────────────────────────────────────────────────────
async function loadData() {
  const supabase = server();
  const now = new Date();
  const start30 = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const start7 = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const start24 = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();

  // Supabase default-Limit ist 1000 Zeilen pro Call — bei mehr Events paginieren wir manuell
  const PAGE = 1000;
  async function loadAllEvents(): Promise<EventRow[]> {
    const out: EventRow[] = [];
    for (let from = 0; ; from += PAGE) {
      const { data, error } = await supabase
        .from("tracking_events")
        .select("created_at, session_id, event_type, path, data")
        .gte("created_at", start30)
        .range(from, from + PAGE - 1);
      if (error || !data || data.length === 0) break;
      out.push(...(data as EventRow[]));
      if (data.length < PAGE) break;
    }
    return out;
  }

  const [{ data: sessions30 }, events30] = await Promise.all([
    supabase
      .from("tracking_sessions")
      .select("created_at, session_id, landing_page, referrer, user_agent, utm_source, utm_medium, utm_campaign")
      .gte("created_at", start30)
      .order("created_at", { ascending: false })
      .limit(10000),
    loadAllEvents(),
  ]);

  return {
    sessions30: (sessions30 ?? []) as SessionRow[],
    events30,
    start7,
    start24,
  };
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
export default async function InternDashboard() {
  const { sessions30, events30, start7, start24 } = await loadData();

  // KPIs
  const sessions24 = sessions30.filter((s) => s.created_at >= start24).length;
  const sessions7 = sessions30.filter((s) => s.created_at >= start7).length;
  const total30 = sessions30.length;
  const pageviews30 = events30.filter((e) => e.event_type === "pageview").length;
  const formSubmits30 = events30.filter((e) => e.event_type === "form_submit").length;
  const formStarts30 = events30.filter((e) => e.event_type === "form_start").length;
  const submitRate = formStarts30 > 0 ? Math.round((formSubmits30 / formStarts30) * 100) : 0;

  // Sessions pro Tag (30 Tage)
  const dayBuckets = new Map<string, number>();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
    const key = d.toISOString().slice(0, 10);
    dayBuckets.set(key, 0);
  }
  for (const s of sessions30) {
    const key = s.created_at.slice(0, 10);
    if (dayBuckets.has(key)) dayBuckets.set(key, (dayBuckets.get(key) ?? 0) + 1);
  }
  const maxDay = Math.max(...dayBuckets.values(), 1);

  // Top-Seiten (nach Pageviews)
  const pageStats = new Map<string, { views: number; scrolls: number[]; times: number[] }>();
  for (const e of events30) {
    if (!e.path) continue;
    if (e.event_type === "pageview") {
      const x = pageStats.get(e.path) ?? { views: 0, scrolls: [], times: [] };
      x.views++;
      pageStats.set(e.path, x);
    } else if (e.event_type === "scroll_depth") {
      const x = pageStats.get(e.path) ?? { views: 0, scrolls: [], times: [] };
      const depth = Number((e.data as Record<string, unknown>)?.depth ?? 0);
      if (depth > 0) x.scrolls.push(depth);
      pageStats.set(e.path, x);
    } else if (e.event_type === "time_on_page") {
      const x = pageStats.get(e.path) ?? { views: 0, scrolls: [], times: [] };
      const ms = Number((e.data as Record<string, unknown>)?.ms ?? 0);
      if (ms > 0 && ms < 30 * 60 * 1000) x.times.push(ms);
      pageStats.set(e.path, x);
    }
  }
  const topPages = [...pageStats.entries()]
    .map(([path, s]) => ({
      path,
      views: s.views,
      avgScroll: s.scrolls.length ? Math.round(s.scrolls.reduce((a, b) => a + b, 0) / s.scrolls.length) : 0,
      avgTime: s.times.length ? Math.round(s.times.reduce((a, b) => a + b, 0) / s.times.length) : 0,
    }))
    .filter((x) => x.views > 0)
    .sort((a, b) => b.views - a.views)
    .slice(0, 15);

  // Top-Referrer
  const refMap = new Map<string, number>();
  for (const s of sessions30) {
    const host = hostOfReferrer(s.referrer);
    refMap.set(host, (refMap.get(host) ?? 0) + 1);
  }
  const topReferrers = [...refMap.entries()]
    .map(([host, count]) => ({ host, count, pct: Math.round((count / total30) * 100) }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  // UTM-Kampagnen
  const utmMap = new Map<string, number>();
  for (const s of sessions30) {
    if (!s.utm_source) continue;
    const key = `${s.utm_source} / ${s.utm_medium ?? "–"} / ${s.utm_campaign ?? "–"}`;
    utmMap.set(key, (utmMap.get(key) ?? 0) + 1);
  }
  const topUtm = [...utmMap.entries()]
    .map(([k, v]) => ({ label: k, count: v }))
    .sort((a, b) => b.count - a.count);

  // Formular-Funnel
  const formIds = ["kontakt", "anfrage", "bewerbung"];
  const funnel = formIds.map((id) => {
    const starts = events30.filter(
      (e) => e.event_type === "form_start" && ((e.data as Record<string, unknown>)?.form_id as string) === id
    ).length;
    const submits = events30.filter(
      (e) => e.event_type === "form_submit" && ((e.data as Record<string, unknown>)?.form_id as string) === id
    ).length;
    return { id, starts, submits, rate: starts > 0 ? Math.round((submits / starts) * 100) : 0 };
  });

  // Letzte 20 Sessions
  const lastSessions = sessions30.slice(0, 20);

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="flex items-center justify-between mb-8">
        <div>
          <div className="text-xs uppercase tracking-wider text-slate-500 mb-1">SIG Intern</div>
          <h1 className="text-3xl font-black text-slate-900">Besucher-Analyse</h1>
          <p className="text-sm text-slate-600 mt-1">Zeitraum: letzte 30 Tage · Nur Besucher mit Opt-In-Einwilligung</p>
        </div>
        <Link href="/" className="text-sm text-slate-600 hover:text-slate-900 underline underline-offset-4">
          ← Zur Website
        </Link>
      </header>

      {/* KPI-Kacheln */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <Kpi label="Sessions 24 h" value={sessions24} />
        <Kpi label="Sessions 7 Tage" value={sessions7} />
        <Kpi label="Sessions 30 Tage" value={total30} />
        <Kpi label="Pageviews 30 Tage" value={pageviews30} />
        <Kpi label="Formular-Starts" value={formStarts30} />
        <Kpi label="Formular-Submits" value={formSubmits30} />
        <Kpi label="Submit-Rate" value={`${submitRate} %`} />
        <Kpi label="Ø Sessions / Tag" value={Math.round(total30 / 30)} />
      </div>

      {/* Sessions pro Tag */}
      <Card title="Sessions pro Tag (letzte 30 Tage)">
        <div className="flex items-end gap-1 h-40">
          {[...dayBuckets.entries()].map(([day, n]) => {
            const h = Math.round((n / maxDay) * 100);
            const label = new Date(day).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" });
            return (
              <div key={day} className="flex-1 flex flex-col items-center justify-end group">
                <div className="w-full bg-slate-200 rounded-t relative transition-colors group-hover:bg-[#2596be]" style={{ height: `${h}%` }}>
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-xs font-semibold text-slate-700 opacity-0 group-hover:opacity-100 whitespace-nowrap">
                    {n}
                  </span>
                </div>
                <div className="text-[9px] text-slate-500 mt-1 rotate-45 origin-left">{label}</div>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6 mb-10 mt-6">
        {/* Top-Seiten */}
        <Card title="Top-Seiten">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 text-xs uppercase border-b border-slate-200">
                <th className="py-2 font-semibold">Pfad</th>
                <th className="py-2 font-semibold text-right">Views</th>
                <th className="py-2 font-semibold text-right">Ø Scroll</th>
                <th className="py-2 font-semibold text-right">Ø Zeit</th>
              </tr>
            </thead>
            <tbody>
              {topPages.map((p) => (
                <tr key={p.path} className="border-b border-slate-100 last:border-0">
                  <td className="py-2 font-mono text-xs truncate max-w-[220px]">{p.path}</td>
                  <td className="py-2 text-right font-semibold">{p.views}</td>
                  <td className="py-2 text-right text-slate-600">{p.avgScroll > 0 ? `${p.avgScroll} %` : "–"}</td>
                  <td className="py-2 text-right text-slate-600">{fmtDuration(p.avgTime)}</td>
                </tr>
              ))}
              {topPages.length === 0 && <EmptyRow cols={4} />}
            </tbody>
          </table>
        </Card>

        {/* Top-Referrer */}
        <Card title="Top-Referrer">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 text-xs uppercase border-b border-slate-200">
                <th className="py-2 font-semibold">Quelle</th>
                <th className="py-2 font-semibold text-right">Sessions</th>
                <th className="py-2 font-semibold text-right">Anteil</th>
              </tr>
            </thead>
            <tbody>
              {topReferrers.map((r) => (
                <tr key={r.host} className="border-b border-slate-100 last:border-0">
                  <td className="py-2">{r.host}</td>
                  <td className="py-2 text-right font-semibold">{r.count}</td>
                  <td className="py-2 text-right text-slate-600">{r.pct} %</td>
                </tr>
              ))}
              {topReferrers.length === 0 && <EmptyRow cols={3} />}
            </tbody>
          </table>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-10">
        {/* UTM-Kampagnen */}
        <Card title="UTM-Kampagnen">
          {topUtm.length === 0 ? (
            <p className="text-sm text-slate-500 py-4">Keine UTM-getaggten Sessions im Zeitraum.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 text-xs uppercase border-b border-slate-200">
                  <th className="py-2 font-semibold">Source / Medium / Kampagne</th>
                  <th className="py-2 font-semibold text-right">Sessions</th>
                </tr>
              </thead>
              <tbody>
                {topUtm.map((u) => (
                  <tr key={u.label} className="border-b border-slate-100 last:border-0">
                    <td className="py-2 text-xs">{u.label}</td>
                    <td className="py-2 text-right font-semibold">{u.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>

        {/* Formular-Funnel */}
        <Card title="Formular-Funnel">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 text-xs uppercase border-b border-slate-200">
                <th className="py-2 font-semibold">Formular</th>
                <th className="py-2 font-semibold text-right">Starts</th>
                <th className="py-2 font-semibold text-right">Submits</th>
                <th className="py-2 font-semibold text-right">Rate</th>
              </tr>
            </thead>
            <tbody>
              {funnel.map((f) => (
                <tr key={f.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-2 capitalize">{f.id}</td>
                  <td className="py-2 text-right">{f.starts}</td>
                  <td className="py-2 text-right font-semibold">{f.submits}</td>
                  <td className="py-2 text-right text-slate-600">{f.starts > 0 ? `${f.rate} %` : "–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      {/* Letzte Sessions */}
      <Card title="Letzte 20 Sessions">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 text-xs uppercase border-b border-slate-200">
                <th className="py-2 font-semibold">Zeit</th>
                <th className="py-2 font-semibold">Landing</th>
                <th className="py-2 font-semibold">Referrer</th>
                <th className="py-2 font-semibold">Browser</th>
                <th className="py-2 font-semibold">OS</th>
              </tr>
            </thead>
            <tbody>
              {lastSessions.map((s) => {
                const { browser, os } = parseUA(s.user_agent);
                return (
                  <tr key={s.session_id} className="border-b border-slate-100 last:border-0">
                    <td className="py-2 whitespace-nowrap text-slate-600">{fmtDate(s.created_at)}</td>
                    <td className="py-2 font-mono text-xs">{s.landing_page ?? "–"}</td>
                    <td className="py-2 text-slate-600">{hostOfReferrer(s.referrer)}</td>
                    <td className="py-2">{browser}</td>
                    <td className="py-2">{os}</td>
                  </tr>
                );
              })}
              {lastSessions.length === 0 && <EmptyRow cols={5} />}
            </tbody>
          </table>
        </div>
      </Card>

      <footer className="text-xs text-slate-400 mt-10 text-center">
        Daten werden nur erfasst, wenn Besucher der Cookie-Einwilligung zugestimmt haben.
        Keine IPs, keine Cookies zur Wiedererkennung, keine Fingerprints.
      </footer>
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5">
      <div className="text-xs uppercase tracking-wider text-slate-500">{label}</div>
      <div className="text-3xl font-black text-slate-900 mt-1">{value}</div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-5">
      <h2 className="font-bold text-slate-900 mb-4">{title}</h2>
      {children}
    </section>
  );
}

function EmptyRow({ cols }: { cols: number }) {
  return (
    <tr>
      <td colSpan={cols} className="py-6 text-center text-sm text-slate-400">
        Noch keine Daten
      </td>
    </tr>
  );
}
