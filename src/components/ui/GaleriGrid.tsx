"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import clsx from "clsx";
import Reveal from "./Reveal";
import type { FotoGaleri } from "@/lib/db/galeri";

export default function GaleriGrid({ items }: { items: FotoGaleri[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = () => setOpenIndex(null);
  const prev = () =>
    setOpenIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length));
  const next = () =>
    setOpenIndex((i) => (i === null ? null : (i + 1) % items.length));

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowLeft")
        setOpenIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length));
      if (e.key === "ArrowRight")
        setOpenIndex((i) => (i === null ? null : (i + 1) % items.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, items.length]);

  const active = openIndex !== null ? items[openIndex] : null;

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((foto, i) => (
          <Reveal key={foto.id} delay={(i % 8) * 0.06}>
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={`Perbesar foto: ${foto.judul}`}
              className={clsx(
                "group relative flex aspect-square w-full cursor-pointer items-end overflow-hidden rounded-2xl bg-gradient-to-br p-4 text-left transition-transform duration-300 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2",
                !foto.gambarUrl && foto.gambarWarna
              )}
            >
              {foto.gambarUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={foto.gambarUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/85 via-primary-950/15 to-transparent transition-opacity duration-300 group-hover:from-primary-950/90" />
              <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                <ImageIcon className="h-4 w-4" />
              </div>
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary-300">
                  {foto.kategori}
                </p>
                <p className="font-display mt-0.5 text-sm font-semibold leading-snug text-primary-100">
                  {foto.judul}
                </p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-950/90 p-4 backdrop-blur-sm sm:p-8"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Tutup"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-8 sm:top-8"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Foto sebelumnya"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Foto berikutnya"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={openIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl"
            >
              {active.gambarUrl ? (
                <div className="overflow-hidden rounded-3xl shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={active.gambarUrl} alt={active.judul} className="max-h-[70vh] w-full object-contain bg-primary-950" />
                  <div className="bg-primary-950 px-6 py-4 text-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                      {active.kategori}
                    </p>
                    <p className="font-display mt-1 text-lg font-semibold text-white">{active.judul}</p>
                  </div>
                </div>
              ) : (
                <div
                  className={clsx(
                    "flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-3xl bg-gradient-to-br p-10 text-center shadow-2xl",
                    active.gambarWarna
                  )}
                >
                  <ImageIcon className="h-10 w-10 text-white/70" />
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                    {active.kategori}
                  </p>
                  <p className="font-display max-w-md text-2xl font-semibold text-white">
                    {active.judul}
                  </p>
                  <p className="max-w-sm text-xs text-white/60">
                    Foto asli akan tampil di sini setelah dokumentasi kegiatan diunggah.
                  </p>
                </div>
              )}
              <p className="mt-4 text-center text-xs text-white/50">
                {(openIndex ?? 0) + 1} / {items.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
