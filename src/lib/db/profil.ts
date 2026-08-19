import "server-only";
import { makeSettingGetter } from "./settings";

export type Identitas = {
  nama: string;
  kecamatan: string;
  kabupaten: string;
  provinsi: string;
  logoUrl: string | null;
  heroImageUrl: string | null;
  tahunProfil: number;
  luasWilayahHa: number;
  jumlahPenduduk: number;
  jumlahKK: number;
  jumlahRW: number;
  jumlahRT: number;
  jumlahKampung: number;
  ketinggianMdpl: number;
  suhuMin: number;
  suhuMax: number;
  jarakKecamatanKm: number;
  jarakKabupatenKm: number;
  jarakProvinsiKm: number;
};

export const DEFAULT_IDENTITAS: Identitas = {
  nama: "",
  kecamatan: "",
  kabupaten: "",
  provinsi: "",
  logoUrl: null,
  heroImageUrl: null,
  tahunProfil: new Date().getFullYear(),
  luasWilayahHa: 0,
  jumlahPenduduk: 0,
  jumlahKK: 0,
  jumlahRW: 0,
  jumlahRT: 0,
  jumlahKampung: 0,
  ketinggianMdpl: 0,
  suhuMin: 0,
  suhuMax: 0,
  jarakKecamatanKm: 0,
  jarakKabupatenKm: 0,
  jarakProvinsiKm: 0,
};

export const getIdentitas = makeSettingGetter<Identitas>("identitas");

export type VisiMisi = { visi: string; misi: string[] };
export const DEFAULT_VISI_MISI: VisiMisi = { visi: "", misi: [] };
export const getVisiMisi = makeSettingGetter<VisiMisi>("visi_misi");

export type Sejarah = { ringkasan: string; narasi: string[]; asalNama: string };
export const DEFAULT_SEJARAH: Sejarah = { ringkasan: "", narasi: [], asalNama: "" };
export const getSejarah = makeSettingGetter<Sejarah>("sejarah");

export type BatasWilayah = { arah: string; desa: string };
export type PenggunaanLahan = { jenis: string; luasHa: number };
export type Geografis = {
  letak: string;
  batasWilayah: BatasWilayah[];
  penggunaanLahan: PenggunaanLahan[];
  iklim: string;
  kampung: string[];
};
export const DEFAULT_GEOGRAFIS: Geografis = {
  letak: "",
  batasWilayah: [
    { arah: "Utara", desa: "" },
    { arah: "Timur", desa: "" },
    { arah: "Selatan", desa: "" },
    { arah: "Barat", desa: "" },
  ],
  penggunaanLahan: [],
  iklim: "",
  kampung: [],
};
export const getGeografis = makeSettingGetter<Geografis>("geografis");
