import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import clsx from "clsx";
import Reveal from "./Reveal";
import type { Berita } from "@/lib/db/berita";

function formatTanggal(tanggal: string) {
  return new Date(tanggal).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BeritaCard({ item, delay = 0 }: { item: Berita; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <Link href={`/berita/${item.slug}`} className="group block h-full">
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-primary-100 bg-white transition-all hover:-translate-y-1.5 hover:shadow-lg hover:shadow-primary-900/10">
          <div
            className={clsx(
              "relative flex h-44 items-center justify-center bg-gradient-to-br text-white/90",
              item.gambarWarna
            )}
          >
            {item.gambarUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.gambarUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
            )}
            <span className="relative text-xs font-semibold uppercase tracking-[0.2em]">
              {item.kategori}
            </span>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
              <Calendar className="h-3.5 w-3.5" />
              {formatTanggal(item.tanggal)}
            </div>
            <h3 className="font-display mt-3 text-lg font-semibold leading-snug text-primary-950 transition-colors group-hover:text-primary-700">
              {item.judul}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
              {item.ringkasan}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700">
              Baca selengkapnya
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </article>
      </Link>
    </Reveal>
  );
}
