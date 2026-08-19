import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import BeritaCard from "../ui/BeritaCard";
import { getBerita } from "@/lib/db/berita";
import { safe } from "@/lib/safe";

export default async function BeritaPreview() {
  const berita = await safe(() => getBerita(), []);
  const terbaru = [...berita]
    .sort((a, b) => (a.tanggal < b.tanggal ? 1 : -1))
    .slice(0, 3);

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Berita & Kegiatan"
            title="Kabar Terbaru dari Desa Waliwis"
            description="Informasi kegiatan pemerintahan, kesehatan, dan ekonomi yang berlangsung di desa."
          />
          <Reveal delay={0.15}>
            <Link
              href="/berita"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-5 py-2.5 text-sm font-semibold text-primary-800 transition-colors hover:border-primary-400"
            >
              Semua Berita
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {terbaru.map((item, i) => (
            <BeritaCard key={item.slug} item={item} delay={i * 0.1} />
          ))}
        </div>
      </Container>
    </section>
  );
}
