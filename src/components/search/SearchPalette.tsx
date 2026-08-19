"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, CornerDownLeft, ArrowUp, ArrowDown, X } from "lucide-react";
import { staticSearchIndex, type SearchEntry } from "@/lib/searchIndex";
import type { Berita } from "@/lib/db/berita";

function matches(entry: SearchEntry, query: string) {
  const haystack = [entry.title, entry.description, entry.group, ...(entry.keywords ?? [])]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

export default function SearchPalette({ berita }: { berita: Berita[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [lastQuery, setLastQuery] = useState(query);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const allEntries = useMemo(() => {
    const beritaEntries: SearchEntry[] = berita.map((b) => ({
      title: b.judul,
      description: b.ringkasan,
      href: `/berita/${b.slug}`,
      keywords: [b.kategori],
      group: "Berita",
    }));
    return [...staticSearchIndex, ...beritaEntries];
  }, [berita]);

  const results = useMemo(() => {
    if (!query.trim()) return allEntries.slice(0, 8);
    return allEntries.filter((e) => matches(e, query)).slice(0, 10);
  }, [query, allEntries]);

  if (query !== lastQuery) {
    setLastQuery(query);
    setActiveIndex(0);
  }

  const close = () => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  const go = (href: string) => {
    close();
    router.push(href);
  };

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const isShortcut = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      if (isShortcut) {
        e.preventDefault();
        setOpen((v) => !v);
        return;
      }
      if (!open) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, results.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      }
      if (e.key === "Enter" && results[activeIndex]) {
        go(results[activeIndex].href);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, results, activeIndex]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 10);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Cari di situs"
        title="Cari (Ctrl K)"
        className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full text-primary-900 transition-colors hover:bg-primary-50"
      >
        <Search className="h-[18px] w-[18px]" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-start justify-center bg-primary-950/70 px-4 pt-24 backdrop-blur-sm sm:pt-32"
            onClick={close}
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-primary-100 px-5 py-4">
                <Search className="h-4.5 w-4.5 flex-none text-neutral-400" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari halaman, data, atau berita..."
                  className="w-full text-sm text-primary-950 outline-none placeholder:text-neutral-400"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Tutup pencarian"
                  className="flex h-7 w-7 flex-none items-center justify-center rounded-full text-neutral-400 hover:bg-primary-50 hover:text-primary-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-2">
                {results.length === 0 ? (
                  <p className="px-4 py-8 text-center text-sm text-neutral-500">
                    Tidak ada hasil untuk &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  results.map((entry, i) => (
                    <button
                      key={entry.href + entry.title}
                      type="button"
                      onMouseEnter={() => setActiveIndex(i)}
                      onClick={() => go(entry.href)}
                      className={`flex w-full items-start gap-1 rounded-xl px-4 py-3 text-left transition-colors ${
                        i === activeIndex ? "bg-primary-50" : "hover:bg-primary-50/60"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-semibold text-primary-950">
                            {entry.title}
                          </span>
                          <span className="flex-none rounded-full bg-primary-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-primary-700">
                            {entry.group}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-neutral-500">
                          {entry.description}
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>

              <div className="flex items-center justify-end gap-4 border-t border-primary-100 px-5 py-2.5 text-[11px] text-neutral-400">
                <span className="inline-flex items-center gap-1">
                  <ArrowUp className="h-3 w-3" />
                  <ArrowDown className="h-3 w-3" />
                  Navigasi
                </span>
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft className="h-3 w-3" />
                  Pilih
                </span>
                <span>Esc Tutup</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
