export { DESA_COORDS } from "./location";

// Ringkasan kode cuaca WMO (dipakai Open-Meteo) ke Bahasa Indonesia + kategori ikon.
export const WEATHER_CODES: Record<number, { label: string; icon: "sun" | "cloud" | "cloud-sun" | "rain" | "storm" | "fog" }> = {
  0: { label: "Cerah", icon: "sun" },
  1: { label: "Cerah Berawan", icon: "cloud-sun" },
  2: { label: "Berawan Sebagian", icon: "cloud-sun" },
  3: { label: "Berawan", icon: "cloud" },
  45: { label: "Berkabut", icon: "fog" },
  48: { label: "Kabut Beku", icon: "fog" },
  51: { label: "Gerimis Ringan", icon: "rain" },
  53: { label: "Gerimis", icon: "rain" },
  55: { label: "Gerimis Lebat", icon: "rain" },
  61: { label: "Hujan Ringan", icon: "rain" },
  63: { label: "Hujan", icon: "rain" },
  65: { label: "Hujan Lebat", icon: "rain" },
  80: { label: "Hujan Lokal", icon: "rain" },
  81: { label: "Hujan Lokal Lebat", icon: "rain" },
  82: { label: "Hujan Lokal Sangat Lebat", icon: "rain" },
  95: { label: "Badai Petir", icon: "storm" },
  96: { label: "Badai Petir + Hujan Es", icon: "storm" },
  99: { label: "Badai Petir Hebat", icon: "storm" },
};

export function describeWeatherCode(code: number) {
  return WEATHER_CODES[code] ?? { label: "Tidak diketahui", icon: "cloud" as const };
}
