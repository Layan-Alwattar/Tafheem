import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/database.types";
import { Errors } from "@/lib/errors";

type DB = SupabaseClient<Database>;

export interface PublicSettings {
  /**
   * Launch "collection phase": users can share reflections, but other people
   * can't see them yet. The UI shows the "first reflections" message.
   * Switched off by an admin in Supabase (app_settings.collection_mode).
   */
  collection_mode: boolean;
}

export async function getPublicSettings(db: DB): Promise<PublicSettings> {
  const { data, error } = await db
    .from("app_settings")
    .select("collection_mode")
    .eq("id", true)
    .maybeSingle();
  if (error) throw Errors.internal("Failed to load settings");
  return { collection_mode: data?.collection_mode ?? false };
}
