import { ok, handleError } from "@/lib/errors";
import { createServiceClient } from "@/lib/supabase/server";
import { getPublicSettings } from "@/lib/services/settings.service";

export const dynamic = "force-dynamic";

/** Public (no login): flags the UI needs, e.g. `collection_mode`. */
export async function GET() {
  try {
    return ok(await getPublicSettings(createServiceClient()));
  } catch (err) {
    return handleError(err);
  }
}
