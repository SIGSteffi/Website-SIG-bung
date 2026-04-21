import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { error } = await supabase.from("kontakt_nachrichten").insert({
      name: body.name,
      email: body.email,
      telefon: body.telefon || null,
      betreff: body.betreff,
      nachricht: body.nachricht,
      status: "neu",
    });

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: "Datenbankfehler" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Serverfehler" }, { status: 500 });
  }
}
