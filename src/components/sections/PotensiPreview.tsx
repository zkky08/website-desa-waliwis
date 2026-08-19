import Link from "next/link";
import { ArrowUpRight, Wheat, Store, Hammer, Users2 } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const icons = [Wheat, Users2, Store, Hammer];

import { getPotensiUnggulan } from "@/lib/db/fasilitas";
import { safe } from "@/lib/safe";

export default async function PotensiPreview() {
  const potensiUnggulan = (await safe(() => getPotensiUnggulan(), null)) ?? [];

  return (
    <section className="bg-primary-50/60 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Potensi Desa"
            title="Sektor Unggulan yang Menopang Warga"
            description="Dari sawah yang membentang hingga usaha mikro warga, inilah tulang punggung ekonomi Desa Waliwis."
          />
          <Reveal delay={0.15}>
            <Link
              href="/potensi"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-5 py-2.5 text-sm font-semibold text-primary-800 transition-colors hover:border-primary-400"
            >
              Selengkapnya
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {potensiUnggulan.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={item.judul} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-primary-100 bg-white p-6 transition-all hover:-translate-y-1.5 hover:shadow-lg hover:shadow-primary-900/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-100 text-accent-700 transition-colors group-hover:bg-primary-700 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-5 text-lg font-semibold text-primary-950">
                    {item.judul}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {item.deskripsi}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
