import "server-only";
import { unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";

export type Berita = {
  id: string;
  slug: string;
  judul: string;
  tanggal: string;
  kategori: string;
  ringkasan: string;
  konten: string[];
  gambarUrl: string | null;
  gambarWarna: string;
};

type BeritaRow = {
  id: string;
  slug: string;
  judul: string;
  tanggal: string;
  kategori: string;
  ringkasan: string;
  konten: string[] | null;
  gambar_url: string | null;
  gambar_warna: string;
};

function mapRow(row: BeritaRow): Berita {
  return {
    id: row.id,
    slug: row.slug,
    judul: row.judul,
    tanggal: row.tanggal,
    kategori: row.kategori,
    ringkasan: row.ringkasan,
    konten: row.konten ?? [],
    gambarUrl: row.gambar_url,
    gambarWarna: row.gambar_warna,
  };
}

export const getBerita = unstable_cache(
  async (): Promise<Berita[]> => {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("berita")
      .select("*")
      .order("tanggal", { ascending: false });
    if (error) throw error;
    return (data ?? []).map(mapRow);
  },
  ["berita-all"],
  { tags: ["berita"] }
);

export async function getBeritaBySlug(slug: string): Promise<Berita | null> {
  const all = await getBerita();
  return all.find((b) => b.slug === slug) ?? null;
}

export async function getBeritaById(id: string): Promise<Berita | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("berita").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? mapRow(data) : null;
}
