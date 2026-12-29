import { ok, handleError } from "@/lib/errors";
import { requireAuth } from "@/lib/guards/requireAuth";
import { listPublic } from "@/lib/services/reflection.service";

export async function GET(req: Request) {
  try {
    const { supabase } = await requireAuth(req);
    const url = new URL(req.url);
    const tag = url.searchParams.get("tag") ?? undefined;
    const surah = url.searchParams.get("surah");
    const ayah = url.searchParams.get("ayah");
    // `lang` = en | ar filters by the reflection's language; omit for all.
    const lang = url.searchParams.get("lang");
    const reflections = await listPublic(supabase, {
      tag,
      language: lang === "en" || lang === "ar" ? lang : undefined,
      surah: surah ? Number(surah) : undefined,
      ayah: ayah ? Number(ayah) : undefined,
    });
    return ok(reflections);
  } catch (err) {
    return handleError(err);
  }
}
