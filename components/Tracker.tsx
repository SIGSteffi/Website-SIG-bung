"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const CONSENT_KEY = "cookie-consent";
const SESSION_KEY = "sig-session-id";
const SESSION_INIT_KEY = "sig-session-initialized";

type EventItem = {
  event_type: string;
  path?: string;
  data?: Record<string, unknown>;
};

function uuid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return "sess-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function hasConsent(): boolean {
  try {
    return localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

function getSessionId(): string {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = uuid();
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return uuid();
  }
}

function parseUtm(): Record<string, string | undefined> {
  if (typeof window === "undefined") return {};
  const p = new URLSearchParams(window.location.search);
  return {
    utm_source: p.get("utm_source") ?? undefined,
    utm_medium: p.get("utm_medium") ?? undefined,
    utm_campaign: p.get("utm_campaign") ?? undefined,
    utm_term: p.get("utm_term") ?? undefined,
    utm_content: p.get("utm_content") ?? undefined,
  };
}

export default function Tracker() {
  const pathname = usePathname();
  // Interner Bereich (/intern/*) wird nie getrackt — sonst würden Admin-Aufrufe die Statistik verfälschen
  const isIntern = pathname?.startsWith("/intern") ?? false;
  const queue = useRef<EventItem[]>([]);
  const flushTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollDepthReached = useRef<Set<number>>(new Set());
  const pageEnterTs = useRef<number>(Date.now());
  const consentRef = useRef<boolean>(false);
  const sessionIdRef = useRef<string>("");

  const flush = (useBeacon = false) => {
    if (queue.current.length === 0) return;
    if (!consentRef.current || !sessionIdRef.current) return;
    const events = queue.current;
    queue.current = [];
    const body = JSON.stringify({
      kind: "events",
      session_id: sessionIdRef.current,
      events,
    });
    try {
      if (useBeacon && "sendBeacon" in navigator) {
        const blob = new Blob([body], { type: "application/json" });
        navigator.sendBeacon("/api/track", blob);
      } else {
        fetch("/api/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
          keepalive: true,
        }).catch(() => {
          /* swallow */
        });
      }
    } catch {
      /* swallow */
    }
  };

  const scheduleFlush = () => {
    if (flushTimer.current) return;
    flushTimer.current = setTimeout(() => {
      flushTimer.current = null;
      flush(false);
    }, 1500);
  };

  const enqueue = (e: EventItem) => {
    if (!consentRef.current) return;
    if (e.path?.startsWith("/intern")) return;
    queue.current.push(e);
    if (queue.current.length >= 10) {
      if (flushTimer.current) {
        clearTimeout(flushTimer.current);
        flushTimer.current = null;
      }
      flush(false);
    } else {
      scheduleFlush();
    }
  };

  const initSession = async () => {
    if (typeof window === "undefined") return;
    if (window.location.pathname.startsWith("/intern")) return;
    const sid = getSessionId();
    sessionIdRef.current = sid;
    const alreadyInit = sessionStorage.getItem(SESSION_INIT_KEY) === "1";
    if (alreadyInit) return;
    try {
      const payload = {
        kind: "session" as const,
        session_id: sid,
        landing_page: window.location.pathname,
        referrer: document.referrer || null,
        user_agent: navigator.userAgent,
        screen_width: window.screen.width,
        screen_height: window.screen.height,
        viewport_width: window.innerWidth,
        viewport_height: window.innerHeight,
        language: navigator.language,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        utm: parseUtm(),
      };
      const res = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) sessionStorage.setItem(SESSION_INIT_KEY, "1");
    } catch {
      /* swallow */
    }
  };

  useEffect(() => {
    const updateConsent = () => {
      const has = hasConsent();
      const wasActive = consentRef.current;
      consentRef.current = has;
      if (has && !wasActive) {
        initSession();
      }
    };
    updateConsent();

    const onStorage = (e: StorageEvent) => {
      if (e.key === CONSENT_KEY) updateConsent();
    };
    const onConsentChange = () => updateConsent();
    window.addEventListener("storage", onStorage);
    window.addEventListener("sig-consent-change", onConsentChange);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("sig-consent-change", onConsentChange);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    scrollDepthReached.current = new Set();
    pageEnterTs.current = Date.now();
    if (consentRef.current) {
      enqueue({
        event_type: "pageview",
        path: pathname,
        data: {
          title: typeof document !== "undefined" ? document.title : undefined,
          search: window.location.search || undefined,
        },
      });
    }
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop + window.innerHeight;
      const total = h.scrollHeight;
      if (total <= 0) return;
      const pct = Math.round((scrolled / total) * 100);
      for (const t of [25, 50, 75, 100]) {
        if (pct >= t && !scrollDepthReached.current.has(t)) {
          scrollDepthReached.current.add(t);
          enqueue({
            event_type: "scroll_depth",
            path: window.location.pathname,
            data: { depth: t },
          });
        }
      }
    };

    const onClick = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null;
      if (!target) return;
      const el = target.closest("a, button, [role=button]") as HTMLElement | null;
      if (!el) return;
      const tag = el.tagName.toLowerCase();
      const text = (el.textContent || "").trim().slice(0, 120);
      const href = el instanceof HTMLAnchorElement ? el.href : undefined;
      const dataCta = el.getAttribute("data-cta") || undefined;
      enqueue({
        event_type: "click",
        path: window.location.pathname,
        data: { tag, text, href, cta: dataCta },
      });
    };

    const formStarted = new WeakSet<HTMLFormElement>();
    const onFocusIn = (ev: FocusEvent) => {
      const t = ev.target as HTMLElement | null;
      if (!t) return;
      const form = t.closest("form") as HTMLFormElement | null;
      if (!form) return;
      if (!formStarted.has(form)) {
        formStarted.add(form);
        enqueue({
          event_type: "form_start",
          path: window.location.pathname,
          data: { form_id: form.id || form.getAttribute("name") || "unknown" },
        });
      }
      if (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement) {
        enqueue({
          event_type: "form_field",
          path: window.location.pathname,
          data: {
            form_id: form.id || form.getAttribute("name") || "unknown",
            field_name: t.name || t.id || "unknown",
            field_type: (t as HTMLInputElement).type || t.tagName.toLowerCase(),
          },
        });
      }
    };

    const onSubmit = (ev: SubmitEvent) => {
      const form = ev.target as HTMLFormElement | null;
      if (!form) return;
      enqueue({
        event_type: "form_submit",
        path: window.location.pathname,
        data: { form_id: form.id || form.getAttribute("name") || "unknown" },
      });
    };

    const sendTimeOnPage = (useBeacon: boolean) => {
      const dur = Date.now() - pageEnterTs.current;
      if (dur < 500) return;
      queue.current.push({
        event_type: "time_on_page",
        path: window.location.pathname,
        data: { duration_ms: dur },
      });
      flush(useBeacon);
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        sendTimeOnPage(true);
      }
    };
    const onBeforeUnload = () => {
      sendTimeOnPage(true);
    };

    let scrollThrottle: ReturnType<typeof setTimeout> | null = null;
    const onScrollThrottled = () => {
      if (scrollThrottle) return;
      scrollThrottle = setTimeout(() => {
        scrollThrottle = null;
        onScroll();
      }, 250);
    };

    window.addEventListener("scroll", onScrollThrottled, { passive: true });
    window.addEventListener("click", onClick, { capture: true });
    window.addEventListener("focusin", onFocusIn);
    window.addEventListener("submit", onSubmit, { capture: true });
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("beforeunload", onBeforeUnload);

    return () => {
      window.removeEventListener("scroll", onScrollThrottled);
      window.removeEventListener("click", onClick, { capture: true } as EventListenerOptions);
      window.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("submit", onSubmit, { capture: true } as EventListenerOptions);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("beforeunload", onBeforeUnload);
      if (scrollThrottle) clearTimeout(scrollThrottle);
    };
  }, []);

  return null;
}
