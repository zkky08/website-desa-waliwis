import "server-only";
import { unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { makeSettingGetter } from "./settings";

export type Jabatan = { nama: string; pejabat?: string; jumlah: number; level: number; induk?: string };
export type StrukturOrganisasi = {
  dasarHukum: string;
  jabatan: Jabatan[];
  wilayah: { rw: number; rt: number };
};

export const DEFAULT_STRUKTUR_ORGANISASI: StrukturOrganisasi = {
  dasarHukum: "",
  jabatan: [{ nama: "Kepala Desa", jumlah: 1, level: 0 }],
  wilayah: { rw: 0, rt: 0 },
};

export const getStrukturOrganisasi = makeSettingGetter<StrukturOrganisasi>("struktur_organisasi");
export const getSumberPembangunan = makeSettingGetter<string[]>("sumber_pembangunan");

export type KepalaDesa = {
  id: string;
  no: number;
  periode: string;
  nama: string;
  jabatan: string;
  keterangan: string;
  fotoUrl: string | null;
  sedangMenjabat: boolean;
};

type KepalaDesaRow = {
  id: string;
  no: number;
  periode: string;
  nama: string;
  jabatan: string;
  keterangan: string;
  foto_url: string | null;
  sedang_menjabat: boolean;
};

function mapRow(row: KepalaDesaRow): KepalaDesa {
  return {
    id: row.id,
    no: row.no,
    periode: row.periode,
    nama: row.nama,
    jabatan: row.jabatan,
    keterangan: row.keterangan,
    fotoUrl: row.foto_url,
    sedangMenjabat: row.sedang_menjabat,
  };
}

export const getRiwayatKepalaDesa = unstable_cache(
  async (): Promise<KepalaDesa[]> => {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("kepala_desa")
      .select("*")
      .order("urutan", { ascending: true });
    if (error) throw error;
    return (data ?? []).map(mapRow);
  },
  ["kepala-desa-all"],
  { tags: ["kepala_desa"] }
);

export async function getKepalaDesaById(id: string): Promise<KepalaDesa | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("kepala_desa").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? mapRow(data) : null;
}

/** Kepala Desa yang sedang menjabat saat ini, kalau sudah ditandai di admin. */
export async function getKepalaDesaAktif(): Promise<KepalaDesa | null> {
  const riwayat = await getRiwayatKepalaDesa();
  return riwayat.find((k) => k.sedangMenjabat) ?? null;
}
