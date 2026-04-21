import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

type SessionPayload = {
  kind: "session";
  session_id: string;
  landing_page?: string;
  referrer?: string;
  user_agent?: string;
  screen_width?: number;
  screen_height?: number;
  viewport_width?: number;
  viewport_height?: number;
  language?: string;
  timezone?: string;
  utm?: Record<string, string | undefined>;
};

type EventItem = {
  event_type: string;
  path?: string;
  data?: Record<string, unknown>;
};

type EventsPayload = {
  kind: "events";
  session_id: string;
  events: EventItem[];
};

type Payload = SessionPayload | EventsPayload;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Payload;

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    if (body.kind === "session") {
      if (!body.session_id) {
        return NextResponse.json({ error: "session_id fehlt" }, { status: 400 });
      }
      const { error } = await supabase.from("tracking_sessions").upsert(
        {
          session_id: body.session_id,
          landing_page: body.landing_page ?? null,
          referrer: body.referrer ?? null,
          user_agent: body.user_agent ?? null,
          screen_width: body.screen_width ?? null,
          screen_height: body.screen_height ?? null,
          viewport_width: body.viewport_width ?? null,
          viewport_height: body.viewport_height ?? null,
          language: body.language ?? null,
          timezone: body.timezone ?? null,
          utm_source: body.utm?.utm_source ?? null,
          utm_medium: body.utm?.utm_medium ?? null,
          utm_campaign: body.utm?.utm_campaign ?? null,
          utm_term: body.utm?.utm_term ?? null,
          utm_content: body.utm?.utm_content ?? null,
        },
        { onConflict: "session_id", ignoreDuplicates: true }
      );
      if (error) {
        console.error("tracking_sessions insert error:", error);
        return NextResponse.json({ error: "DB-Fehler" }, { status: 500 });
      }
      return NextResponse.json({ success: true });
    }

    if (body.kind === "events") {
      if (!body.session_id || !Array.isArray(body.events) || body.events.length === 0) {
        return NextResponse.json({ error: "ungültige events" }, { status: 400 });
      }
      const rows = body.events.slice(0, 100).map((e) => ({
        session_id: body.session_id,
        event_type: String(e.event_type).slice(0, 64),
        path: e.path ? String(e.path).slice(0, 512) : null,
        data: e.data ?? null,
      }));
      const { error } = await supabase.from("tracking_events").insert(rows);
      if (error) {
        console.error("tracking_events insert error:", error);
        return NextResponse.json({ error: "DB-Fehler" }, { status: 500 });
      }
      return NextResponse.json({ success: true, count: rows.length });
    }

    return NextResponse.json({ error: "unbekannter kind" }, { status: 400 });
  } catch (err) {
    console.error("track API error:", err);
    return NextResponse.json({ error: "Serverfehler" }, { status: 500 });
  }
}
