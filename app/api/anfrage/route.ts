import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { error } = await supabase.from("anfragen").insert({
      kundentyp: body.kundentyp,
      projektart: body.projektart,
      geruest_typ: body.geruest_typ,
      baustellen_adresse: body.baustellen_adresse,
      starttermin: body.starttermin || null,
      standzeit: body.standzeit || null,
      gebaeude_hoehe: body.gebaeude_hoehe || null,
      geruest_laenge: body.geruest_laenge || null,
      etagen: body.etagen || null,
      innen_aussen: body.innen_aussen,
      gehweg_betroffen: body.gehweg_betroffen ?? false,
      besonderheiten: body.besonderheiten || null,
      zusatzleistungen: body.zusatzleistungen ?? [],
      firma: body.firma || null,
      name: body.name,
      email: body.email,
      telefon: body.telefon,
      nachricht: body.nachricht || null,
      status: "neu",
    });

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Datenbankfehler" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json(
      { error: "Serverfehler" },
      { status: 500 }
    );
  }
}
