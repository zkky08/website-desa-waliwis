import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/**
 * Data Access Layer untuk auth admin. Dipanggil di:
 * - awal setiap Server Action yang menulis data (requireAdmin)
 * - halaman /admin/* untuk menampilkan info user & tombol logout (getAdminUser)
 *
 * Selalu memvalidasi sesi lewat Supabase Auth server (getUser), bukan sekadar
 * membaca cookie — supaya token yang sudah dicabut/expired tetap ditolak.
 */
export const getAdminUser = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
});

export async function requireAdmin() {
  const user = await getAdminUser();
  if (!user) {
    redirect("/admin/login");
  }
  return user;
}
