import { okMessage, handleError } from "@/lib/errors";
import { requireAuth } from "@/lib/guards/requireAuth";
import { saveReflection, unsaveReflection } from "@/lib/services/bookmark.service";

/** Save (bookmark) a published reflection. */
export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const { user, supabase } = await requireAuth(req);
    await saveReflection(supabase, user.id, params.id);
    return okMessage("Reflection saved", 201);
  } catch (err) {
    return handleError(err);
  }
}

/** Remove a reflection from the user's saved list. */
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const { user, supabase } = await requireAuth(req);
    await unsaveReflection(supabase, user.id, params.id);
    return okMessage("Reflection removed from saved");
  } catch (err) {
    return handleError(err);
  }
}
