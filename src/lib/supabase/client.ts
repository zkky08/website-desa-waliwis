import { createBrowserClient } from "@supabase/ssr";

/**
 * Client Supabase untuk Client Component. Dipakai HANYA di halaman yang butuh
 * sesi langsung di browser, misalnya /admin/reset-password (menangkap sesi
 * pemulihan kata sandi dari link email sebelum sempat mampir ke server kita).
 *
 * `url`/`anonKey` wajib dioper dari Server Component pemanggil (baca dari
 * process.env di server) karena project ini tidak memakai prefix
 * NEXT_PUBLIC_ — env var server biasa tidak otomatis masuk ke bundle browser.
 * Anon key aman diekspos ke browser (itu memang fungsinya), akses data tetap
 * dijaga oleh Row Level Security di Supabase.
 */
export function createClient(url: string, anonKey: string) {
  return createBrowserClient(url, anonKey);
}
