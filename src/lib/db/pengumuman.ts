import "server-only";
import { makeSettingGetter } from "./settings";

export type Pengumuman = {
  aktif: boolean;
  pesan: string;
  labelLink: string;
  link: string;
};

export const DEFAULT_PENGUMUMAN: Pengumuman = {
  aktif: false,
  pesan: "",
  labelLink: "",
  link: "",
};

export const getPengumuman = makeSettingGetter<Pengumuman>("pengumuman");
