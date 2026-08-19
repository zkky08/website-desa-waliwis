"use client";

import { useMemo, useSyncExternalStore } from "react";
import { MapPin, Clock } from "lucide-react";
import clsx from "clsx";
import Reveal from "../ui/Reveal";
import type { Agenda } from "@/lib/db/agenda";

function getDiffDays(tanggal: string, today: Date) {
  const target = new Date(`${tanggal}T00:00:00`);
  return Math.round((target.getTime() - today.getTime()) / 86_400_000);
}

// "Hari ini" berbeda antara waktu build/server dan waktu perangkat pengunjung.
// useSyncExternalStore memastikan HTML dari server (getServerSnapshot -> 0, belum diketahui)
// tidak pernah mismatch dengan render pertama di client, lalu otomatis diperbarui setelah mount.
function subscribeNoop() {
  return () => {};
}
function getTodaySnapshot() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
function getServerSnapshot() {
  return 0;
}
function useToday(): Date | null {
  const ms = useSyncExternalStore(subscribeNoop, getTodaySnapshot, getServerSnapshot);
  return ms > 0 ? new Date(ms) : null;
}

function formatTanggal(tanggal: string) {
  return new Date(`${tanggal}T00:00:00`).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function AgendaBadge({ diffDays }: { diffDays: number }) {
  const label = diffDays === 0 ? "Hari Ini" : diffDays === 1 ? "Besok" : `${diffDays} hari lagi`;
  return (
    <span
      className={clsx(
        "inline-flex flex-none items-center rounded-full px-3 py-1 text-xs font-semibold",
        diffDays === 0
          ? "bg-red-100 text-red-700"
          : diffDays <= 3
          ? "bg-accent-100 text-accent-800"
          : "bg-primary-50 text-primary-700"
      )}
    >
      {label}
    </span>
  );
}

function AgendaItem({ item, diffDays, delay }: { item: Agenda; diffDays: number; delay: number }) {
  const date = new Date(`${item.tanggal}T00:00:00`);

  return (
    <Reveal delay={delay}>
      <div className="flex gap-5 rounded-2xl border border-primary-100 bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-900/10 sm:p-6">
        <div
          className={clsx(
            "flex h-16 w-16 flex-none flex-col items-center justify-center rounded-2xl bg-gradient-to-br text-white sm:h-20 sm:w-20",
            item.gambarWarna
          )}
        >
          <span className="font-display text-xl font-bold leading-none sm:text-2xl">
            {date.getDate()}
          </span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider sm:text-xs">
            {date.toLocaleDateString("id-ID", { month: "short" })}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary-600">
              {item.kategori}
            </span>
            <AgendaBadge diffDays={diffDays} />
          </div>
          <h3 className="font-display mt-1.5 text-lg font-semibold leading-snug text-primary-950">
            {item.judul}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{item.deskripsi}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-neutral-500">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 flex-none" />
              {formatTanggal(item.tanggal)}, {item.waktu}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 flex-none" />
              {item.lokasi}
            </span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function AgendaList({ items, limit }: { items: Agenda[]; limit?: number }) {
  const today = useToday();

  const upcoming = useMemo(() => {
    if (!today) return null;
    const withDiff = items
      .map((item) => ({ item, diffDays: getDiffDays(item.tanggal, today) }))
      .filter((x) => x.diffDays >= 0)
      .sort((a, b) => a.diffDays - b.diffDays);
    return limit ? withDiff.slice(0, limit) : withDiff;
  }, [items, limit, today]);

  if (upcoming === null) {
    return (
      <div className="space-y-4">
        {Array.from({ length: limit ?? 3 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-primary-50/60" />
        ))}
      </div>
    );
  }

  if (upcoming.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-primary-200 bg-primary-50/40 px-6 py-10 text-center text-sm text-neutral-500">
        Belum ada agenda kegiatan dalam waktu dekat.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {upcoming.map(({ item, diffDays }, i) => (
        <AgendaItem key={item.judul} item={item} diffDays={diffDays} delay={i * 0.07} />
      ))}
    </div>
  );
}
