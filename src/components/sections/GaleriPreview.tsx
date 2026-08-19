import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import GaleriGrid from "../ui/GaleriGrid";
import { getGaleri } from "@/lib/db/galeri";
import { safe } from "@/lib/safe";

export default async function GaleriPreview() {
  const galeri = await safe(() => getGaleri(), []);

  return (
    <section className="bg-primary-50/60 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Galeri"
            title="Momen dan Aktivitas Warga"
            description="Dokumentasi visual kegiatan pemerintahan, sosial, dan lingkungan Desa Waliwis."
          />
          <Reveal delay={0.15}>
            <Link
              href="/galeri"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-5 py-2.5 text-sm font-semibold text-primary-800 transition-colors hover:border-primary-400"
            >
              Lihat Semua
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12">
          <GaleriGrid items={galeri.slice(0, 8)} />
        </div>
      </Container>
    </section>
  );
}
