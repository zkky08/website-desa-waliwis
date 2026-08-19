import "server-only";
import { makeSettingGetter } from "./settings";

export type FasilitasPendidikan = { nama: string; sekolah: number; murid: number; guru: number };
export const getFasilitasPendidikan = makeSettingGetter<FasilitasPendidikan[]>("fasilitas_pendidikan");

export type FasilitasKesehatan = { nama: string; jumlah: number; satuan: string };
export const getFasilitasKesehatan = makeSettingGetter<FasilitasKesehatan[]>("fasilitas_kesehatan");

export type FasilitasEkonomi = { nama: string; jumlah: number };
export const getFasilitasEkonomi = makeSettingGetter<FasilitasEkonomi[]>("fasilitas_ekonomi");

export type FasilitasIbadah = { nama: string; jumlah: number };
export const getFasilitasIbadah = makeSettingGetter<FasilitasIbadah[]>("fasilitas_ibadah");

export type PotensiUnggulan = { judul: string; deskripsi: string };
export const getPotensiUnggulan = makeSettingGetter<PotensiUnggulan[]>("potensi_unggulan");

export const getProgramKesehatan = makeSettingGetter<string[]>("program_kesehatan");

export type DataKBRincian = { metode: string; jumlah: number };
export type DataKB = { pasanganUsiaSubur: number; akseptorKB: number; rincian: DataKBRincian[] };
export const DEFAULT_DATA_KB: DataKB = { pasanganUsiaSubur: 0, akseptorKB: 0, rincian: [] };
export const getDataKB = makeSettingGetter<DataKB>("data_kb");
