import "server-only";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * Client service-role: bypass RLS by design. HANYA dipakai di server
 * (Server Actions, fetcher di lib/db/*) untuk baca/tulis seluruh konten situs.
 * Otorisasi ditegakkan di level aplikasi lewat requireAdmin(), bukan lewat RLS.
 * JANGAN PERNAH import file ini dari komponen client atau kirim key ini ke browser.
 */
export function createAdminClient() {
  return createSupabaseClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
