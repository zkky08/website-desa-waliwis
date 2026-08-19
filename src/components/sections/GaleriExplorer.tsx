"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import GaleriGrid from "../ui/GaleriGrid";
import type { FotoGaleri } from "@/lib/db/galeri";

export default function GaleriExplorer({ items }: { items: FotoGaleri[] }) {
  const kategoris = useMemo(
    () => ["Semua", ...Array.from(new Set(items.map((f) => f.kategori)))],
    [items]
  );
  const [active, setActive] = useState("Semua");

  const filtered = active === "Semua" ? items : items.filter((f) => f.kategori === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        {kategoris.map((kat) => (
          <button
            key={kat}
            type="button"
            onClick={() => setActive(kat)}
            className={clsx(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              active === kat
                ? "bg-primary-800 text-white"
                : "bg-white text-neutral-600 ring-1 ring-inset ring-primary-100 hover:bg-primary-50"
            )}
          >
            {kat}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {filtered.length > 0 ? (
          <GaleriGrid items={filtered} />
        ) : (
          <p className="rounded-2xl border border-dashed border-primary-200 bg-primary-50/40 px-6 py-10 text-center text-sm text-neutral-500">
            Belum ada foto untuk kategori ini.
          </p>
        )}
      </div>
    </div>
  );
}
