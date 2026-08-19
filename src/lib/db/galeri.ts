import "server-only";
import { unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";

export type FotoGaleri = {
  id: string;
  judul: string;
  kategori: string;
  gambarUrl: string | null;
  gambarWarna: string;
};

type GaleriRow = {
  id: string;
  judul: string;
  kategori: string;
  gambar_url: string | null;
  gambar_warna: string;
};

function mapRow(row: GaleriRow): FotoGaleri {
  return {
    id: row.id,
    judul: row.judul,
    kategori: row.kategori,
    gambarUrl: row.gambar_url,
    gambarWarna: row.gambar_warna,
  };
}

export const getGaleri = unstable_cache(
  async (): Promise<FotoGaleri[]> => {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("galeri")
      .select("*")
      .order("urutan", { ascending: true });
    if (error) throw error;
    return (data ?? []).map(mapRow);
  },
  ["galeri-all"],
  { tags: ["galeri"] }
);

export async function getGaleriById(id: string): Promise<FotoGaleri | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("galeri").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? mapRow(data) : null;
}
