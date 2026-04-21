import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      anfragen: {
        Row: {
          id: string;
          created_at: string;
          kundentyp: string;
          projektart: string;
          geruest_typ: string;
          baustellen_adresse: string;
          starttermin: string | null;
          standzeit: string | null;
          gebaeude_hoehe: string | null;
          geruest_laenge: string | null;
          etagen: string | null;
          innen_aussen: string;
          gehweg_betroffen: boolean;
          besonderheiten: string | null;
          zusatzleistungen: string[];
          firma: string | null;
          name: string;
          email: string;
          telefon: string;
          nachricht: string | null;
          status: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["anfragen"]["Row"],
          "id" | "created_at" | "status"
        > & { status?: string };
        Update: Partial<Database["public"]["Tables"]["anfragen"]["Insert"]>;
      };
      kontakt_nachrichten: {
        Row: {
          id: string;
          created_at: string;
          name: string;
          email: string;
          telefon: string | null;
          betreff: string;
          nachricht: string;
          status: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["kontakt_nachrichten"]["Row"],
          "id" | "created_at" | "status"
        > & { status?: string };
        Update: Partial<
          Database["public"]["Tables"]["kontakt_nachrichten"]["Insert"]
        >;
      };
      bewerbungen: {
        Row: {
          id: string;
          created_at: string;
          stelle: string;
          vorname: string;
          nachname: string;
          email: string;
          telefon: string;
          nachricht: string | null;
          status: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["bewerbungen"]["Row"],
          "id" | "created_at" | "status"
        > & { status?: string };
        Update: Partial<Database["public"]["Tables"]["bewerbungen"]["Insert"]>;
      };
    };
  };
};
