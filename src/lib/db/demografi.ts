import "server-only";
import { unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { makeSettingGetter } from "./settings";

export type PendudukRingkasan = {
  total: number;
  lakiLaki: number;
  perempuan: number;
  jumlahKK: number;
  rumahPermanen: number;
};
export const DEFAULT_PENDUDUK: PendudukRingkasan = {
  total: 0,
  lakiLaki: 0,
  perempuan: 0,
  jumlahKK: 0,
  rumahPermanen: 0,
};
export const getPendudukRingkasan = makeSettingGetter<PendudukRingkasan>("demografi_ringkasan");

export type AgamaRow = { agama: string; jumlah: number };
export const getAgama = makeSettingGetter<AgamaRow[]>("agama");

export type SosialPolitik = { pemilihPemula: number; pemilihNonPemula: number; totalPemilih: number };
export const DEFAULT_SOSIAL_POLITIK: SosialPolitik = {
  pemilihPemula: 0,
  pemilihNonPemula: 0,
  totalPemilih: 0,
};
export const getSosialPolitik = makeSettingGetter<SosialPolitik>("sosial_politik");

export type PendudukPerRW = { rw: string; lakiLaki: number; perempuan: number; jumlah: number };
export const getPendudukPerRW = unstable_cache(
  async (): Promise<PendudukPerRW[]> => {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("demografi_rw")
      .select("*")
      .order("urutan", { ascending: true });
    if (error) throw error;
    return (data ?? []).map((r) => ({
      rw: r.rw,
      lakiLaki: r.laki_laki,
      perempuan: r.perempuan,
      jumlah: r.laki_laki + r.perempuan,
    }));
  },
  ["demografi-rw-all"],
  { tags: ["demografi_rw"] }
);

export type PendudukPerRT = { rt: string; lakiLaki: number; perempuan: number; jumlah: number; kk: number };
export const getPendudukPerRT = unstable_cache(
  async (): Promise<PendudukPerRT[]> => {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("demografi_rt")
      .select("*")
      .order("urutan", { ascending: true });
    if (error) throw error;
    return (data ?? []).map((r) => ({
      rt: r.rt,
      lakiLaki: r.laki_laki,
      perempuan: r.perempuan,
      jumlah: r.laki_laki + r.perempuan,
      kk: r.kk,
    }));
  },
  ["demografi-rt-all"],
  { tags: ["demografi_rt"] }
);

export type PendudukPerUsia = { kelompok: string; jumlah: number };
export const getPendudukPerUsia = unstable_cache(
  async (): Promise<PendudukPerUsia[]> => {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("demografi_usia")
      .select("*")
      .order("urutan", { ascending: true });
    if (error) throw error;
    return (data ?? []).map((r) => ({ kelompok: r.kelompok, jumlah: r.jumlah }));
  },
  ["demografi-usia-all"],
  { tags: ["demografi_usia"] }
);

export type PendidikanPenduduk = { kategori: string; jumlah: number };
export const getPendidikanPenduduk = unstable_cache(
  async (): Promise<PendidikanPenduduk[]> => {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("demografi_pendidikan")
      .select("*")
      .order("urutan", { ascending: true });
    if (error) throw error;
    return (data ?? []).map((r) => ({ kategori: r.kategori, jumlah: r.jumlah }));
  },
  ["demografi-pendidikan-all"],
  { tags: ["demografi_pendidikan"] }
);

export type MataPencaharian = { jenis: string; jumlah: number };
export const getMataPencaharian = unstable_cache(
  async (): Promise<MataPencaharian[]> => {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("demografi_pekerjaan")
      .select("*")
      .order("urutan", { ascending: true });
    if (error) throw error;
    return (data ?? []).map((r) => ({ jenis: r.jenis, jumlah: r.jumlah }));
  },
  ["demografi-pekerjaan-all"],
  { tags: ["demografi_pekerjaan"] }
);
