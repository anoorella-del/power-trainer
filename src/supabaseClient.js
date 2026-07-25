// ============================================================
// SUPABASE — auth + cloud sync for progress
// Configured via env vars (set these in Vercel, and in a local .env):
//   VITE_SUPABASE_URL       = https://YOUR-PROJECT.supabase.co
//   VITE_SUPABASE_ANON_KEY  = your project's anon/public key
// When they're absent (e.g. the standalone Claude page), the app runs in
// local-only mode with no network calls.
// ============================================================
import { createClient } from "@supabase/supabase-js";

// Project defaults are baked in so the deployed app works with zero config.
// Env vars (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY) override them if set.
// The anon key is a public, browser-safe key; data is protected by the
// row-level-security policies in supabase-setup.sql.
const DEFAULT_URL = "https://gphvhszlrutvwuwratuy.supabase.co";
const DEFAULT_ANON =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdwaHZoc3pscnV0dnd1d3JhdHV5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ2MjQ0MjAsImV4cCI6MjEwMDIwMDQyMH0.OGK_5CeSxi_6wGw4oPiPgpP-Cu2McoyeC6nYZ5KBmG4";

const url = import.meta.env.VITE_SUPABASE_URL || DEFAULT_URL;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY || DEFAULT_ANON;

export const isSupabaseConfigured = Boolean(url && anon);

export const supabase = isSupabaseConfigured
  ? createClient(url, anon, { auth: { persistSession: true, autoRefreshToken: true } })
  : null;

const TABLE = "laws_progress";

/** Load the signed-in user's progress row. Returns { data, updatedAt } or null. */
export async function loadProgress(userId) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from(TABLE)
    .select("data, updated_at")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) {
    console.warn("[sync] load:", error.message);
    return null;
  }
  return data ? { data: data.data, updatedAt: data.updated_at } : null;
}

/** Upsert the signed-in user's progress row. */
export async function saveProgress(userId, data) {
  if (!supabase) return { error: null };
  const { error } = await supabase
    .from(TABLE)
    .upsert({ user_id: userId, data, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
  if (error) console.warn("[sync] save:", error.message);
  return { error };
}

/** Realtime subscription so other devices update live. Returns an unsubscribe fn. */
export function subscribeProgress(userId, cb) {
  if (!supabase) return () => {};
  const channel = supabase
    .channel(`laws_progress_${userId}`)
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: TABLE, filter: `user_id=eq.${userId}` },
      (payload) => { if (payload.new?.data) cb(payload.new.data); }
    )
    .subscribe();
  return () => supabase.removeChannel(channel);
}
