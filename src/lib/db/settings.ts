import "server-only";
import { unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * `site_settings` menyimpan konten "singleton" (bukan daftar) sebagai JSONB
 * key-value — satu baris per bagian situs (identitas, kontak, visi-misi, dst).
 * Helper di file ini dipakai oleh lib/db/<bagian>.ts untuk baca, dan
 * lib/actions/<bagian>.ts untuk tulis, supaya tiap bagian tinggal deklarasi
 * tipe + key-nya tanpa mengulang boilerplate Supabase.
 */

async function fetchSetting<T>(key: string): Promise<T | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", key)
    .maybeSingle();
  if (error) throw error;
  return (data?.value as T) ?? null;
}

export function makeSettingGetter<T>(key: string) {
  return unstable_cache(() => fetchSetting<T>(key), [`setting-${key}`], {
    tags: [`setting:${key}`],
  });
}

export async function updateSetting(key: string, value: unknown) {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("site_settings")
    .upsert({ key, value, updated_at: new Date().toISOString() });
  if (error) throw error;
}
