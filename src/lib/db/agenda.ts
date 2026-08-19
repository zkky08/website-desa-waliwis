import "server-only";
import { unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";

export type Agenda = {
  id: string;
  judul: string;
  tanggal: string;
  waktu: string;
  lokasi: string;
  kategori: string;
  deskripsi: string;
  gambarWarna: string;
};

type AgendaRow = {
  id: string;
  judul: string;
  tanggal: string;
  waktu: string;
  lokasi: string;
  kategori: string;
  deskripsi: string;
  gambar_warna: string;
};

function mapRow(row: AgendaRow): Agenda {
  return {
    id: row.id,
    judul: row.judul,
    tanggal: row.tanggal,
    waktu: row.waktu,
    lokasi: row.lokasi,
    kategori: row.kategori,
    deskripsi: row.deskripsi,
    gambarWarna: row.gambar_warna,
  };
}

export const getAgenda = unstable_cache(
  async (): Promise<Agenda[]> => {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("agenda")
      .select("*")
      .order("tanggal", { ascending: true });
    if (error) throw error;
    return (data ?? []).map(mapRow);
  },
  ["agenda-all"],
  { tags: ["agenda"] }
);

export async function getAgendaById(id: string): Promise<Agenda | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("agenda").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? mapRow(data) : null;
}
