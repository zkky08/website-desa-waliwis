"use client";

import { useEffect, useState } from "react";
import { Sun, Cloud, CloudSun, CloudRain, CloudLightning, CloudFog, Droplets, Wind } from "lucide-react";
import { DESA_COORDS, describeWeatherCode } from "@/lib/weather";

const ICONS = {
  sun: Sun,
  cloud: Cloud,
  "cloud-sun": CloudSun,
  rain: CloudRain,
  storm: CloudLightning,
  fog: CloudFog,
};

type WeatherState =
  | { status: "loading" }
  | { status: "error" }
  | {
      status: "ready";
      temp: number;
      humidity: number;
      wind: number;
      label: string;
      icon: keyof typeof ICONS;
    };

export default function WeatherWidget() {
  const [state, setState] = useState<WeatherState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const { latitude, longitude } = DESA_COORDS;
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FJakarta`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error("Gagal memuat cuaca");
        const data = await res.json();
        const current = data.current;
        const desc = describeWeatherCode(current.weather_code);
        setState({
          status: "ready",
          temp: Math.round(current.temperature_2m),
          humidity: Math.round(current.relative_humidity_2m),
          wind: Math.round(current.wind_speed_10m),
          label: desc.label,
          icon: desc.icon,
        });
      } catch {
        if (!controller.signal.aborted) setState({ status: "error" });
      }
    }

    load();
    return () => controller.abort();
  }, []);

  if (state.status === "loading") {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/60 backdrop-blur">
        <span className="h-3.5 w-3.5 animate-pulse rounded-full bg-white/30" />
        Memuat cuaca...
      </span>
    );
  }

  if (state.status === "error") {
    return null;
  }

  const Icon = ICONS[state.icon];

  return (
    <span
      title={`Kelembapan ${state.humidity}% · Angin ${state.wind} km/j`}
      className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur"
    >
      <Icon className="h-4 w-4 text-accent-300" />
      {state.temp}°C
      <span className="hidden text-white/60 sm:inline">· {state.label}</span>
      <span className="hidden items-center gap-1 text-white/50 sm:inline-flex">
        <Droplets className="h-3 w-3" />
        {state.humidity}%
      </span>
      <span className="hidden items-center gap-1 text-white/50 md:inline-flex">
        <Wind className="h-3 w-3" />
        {state.wind}km/j
      </span>
    </span>
  );
}
