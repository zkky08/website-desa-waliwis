import "server-only";
import { makeSettingGetter } from "./settings";

export type Kontak = {
  alamat: string;
  telepon: string;
  teleponWa: string;
  email: string;
  jamLayanan: string;
};

export const DEFAULT_KONTAK: Kontak = {
  alamat: "",
  telepon: "",
  teleponWa: "",
  email: "",
  jamLayanan: "",
};

export const getKontak = makeSettingGetter<Kontak>("kontak");
