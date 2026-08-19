import "server-only";

/**
 * Bungkus pemanggilan data Supabase di halaman yang di-prerender statis, supaya
 * build tidak gagal total kalau kredensial Supabase belum diisi (mis. saat
 * setup awal proyek). Saat kredensial sudah benar, ini transparan — hanya
 * menangkap error asli kalau memang terjadi.
 */
export async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch {
    return fallback;
  }
}
