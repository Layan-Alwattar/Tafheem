import { ok, handleError } from "@/lib/errors";
import { requireAuth } from "@/lib/guards/requireAuth";
import { listSavedReflections } from "@/lib/services/bookmark.service";

/** The signed-in user's saved (bookmarked) reflections, newest first. */
export async function GET(req: Request) {
  try {
    const { user, supabase } = await requireAuth(req);
    return ok(await listSavedReflections(supabase, user.id));
  } catch (err) {
    return handleError(err);
  }
}
