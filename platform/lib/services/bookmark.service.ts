import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/database.types";
import type { Bookmark, SavedReflection } from "@/lib/types";
import { Errors } from "@/lib/errors";

type DB = SupabaseClient<Database>;

const COLS = "id, user_id, surah_number, ayah_number, created_at";

export async function addBookmark(
  db: DB,
  userId: string,
  surah: number,
  ayah: number
): Promise<Bookmark> {
  const { data, error } = await db
    .from("bookmarks")
    .upsert(
      { user_id: userId, surah_number: surah, ayah_number: ayah },
      { onConflict: "user_id,surah_number,ayah_number", ignoreDuplicates: false }
    )
    .select(COLS)
    .single();
  if (error) throw Errors.internal("Failed to add bookmark");
  return data as Bookmark;
}

export async function removeBookmark(
  db: DB,
  userId: string,
  surah: number,
  ayah: number
): Promise<void> {
  const { error } = await db
    .from("bookmarks")
    .delete()
    .eq("user_id", userId)
    .eq("surah_number", surah)
    .eq("ayah_number", ayah);
  if (error) throw Errors.internal("Failed to remove bookmark");
}

export async function listBookmarks(db: DB, userId: string): Promise<Bookmark[]> {
  const { data, error } = await db
    .from("bookmarks")
    .select(COLS)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw Errors.internal("Failed to load bookmarks");
  return (data ?? []) as Bookmark[];
}

// ---------- Saved (bookmarked) reflections -----------------------------------
// Only published reflections can be saved; RLS enforces it on insert.

const SAVED_COLS =
  "id, created_at, reflection:reflections!inner(id, user_id, surah_number, ayah_number, title, language, published_body, tags, created_at, profiles!inner(display_name))";

export async function saveReflection(
  db: DB,
  userId: string,
  reflectionId: string
): Promise<void> {
  const { data: target, error: findErr } = await db
    .from("reflections")
    .select("id, is_published")
    .eq("id", reflectionId)
    .maybeSingle();
  if (findErr) throw Errors.internal("Failed to load reflection");
  if (!target || !target.is_published) {
    throw Errors.notFound("Reflection not found");
  }

  // Saving twice is fine: the unique (user_id, reflection_id) just ignores it.
  const { error } = await db
    .from("reflection_bookmarks")
    .upsert(
      { user_id: userId, reflection_id: reflectionId },
      { onConflict: "user_id,reflection_id", ignoreDuplicates: true }
    );
  if (error) throw Errors.internal("Failed to save reflection");
}

export async function unsaveReflection(
  db: DB,
  userId: string,
  reflectionId: string
): Promise<void> {
  const { error } = await db
    .from("reflection_bookmarks")
    .delete()
    .eq("user_id", userId)
    .eq("reflection_id", reflectionId);
  if (error) throw Errors.internal("Failed to remove saved reflection");
}

export async function listSavedReflections(
  db: DB,
  userId: string
): Promise<SavedReflection[]> {
  const { data, error } = await db
    .from("reflection_bookmarks")
    .select(SAVED_COLS)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw Errors.internal("Failed to load saved reflections");

  return (data ?? []).map((row: any) => ({
    bookmark_id: row.id,
    saved_at: row.created_at,
    reflection: {
      id: row.reflection.id,
      user_id: row.reflection.user_id,
      display_name: row.reflection.profiles?.display_name ?? "Anonymous",
      surah_number: row.reflection.surah_number,
      ayah_number: row.reflection.ayah_number,
      title: row.reflection.title ?? null,
      language: row.reflection.language ?? "en",
      published_body: row.reflection.published_body ?? "",
      tags: row.reflection.tags ?? null,
      created_at: row.reflection.created_at,
    },
  }));
}