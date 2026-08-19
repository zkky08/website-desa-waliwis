import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Client Supabase untuk Server Component / Server Action.
 * Dipakai HANYA untuk login/logout dan verifikasi sesi admin (anon key + cookie sesi).
 * Bukan untuk baca/tulis data konten — itu semua lewat lib/supabase/admin.ts.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Dipanggil dari Server Component (cookie store read-only) — aman diabaikan,
          // proxy.ts yang menjaga sesi tetap ter-refresh untuk request berikutnya.
        }
      },
    },
  });
}
