import type { Metadata } from "next";
import { ImageOff } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import GaleriExplorer from "@/components/sections/GaleriExplorer";
import { getGaleri } from "@/lib/db/galeri";
import { safe } from "@/lib/safe";

export const metadata: Metadata = {
  title: "Galeri",
  description: "Dokumentasi visual kegiatan dan suasana Desa Waliwis.",
};

export default async function GaleriPage() {
  const galeri = await safe(() => getGaleri(), []);

  return (
    <>
      <PageHero
        eyebrow="Galeri"
        title="Dokumentasi Desa Waliwis"
        description="Kumpulan momen kegiatan pemerintahan, sosial, kesehatan, dan lingkungan di Desa Waliwis."
      />
      <section className="py-20 sm:py-28">
        <Container>
          <div className="mb-8 flex items-center gap-2.5 rounded-xl border border-dashed border-primary-200 bg-primary-50/60 px-4 py-3 text-xs text-primary-800 sm:text-sm">
            <ImageOff className="h-4 w-4 flex-none" />
            Foto yang belum diunggah masih memakai placeholder warna. Klik salah satu kartu
            untuk melihat pratinjau, atau gunakan filter kategori di bawah.
          </div>
          <GaleriExplorer items={galeri} />
        </Container>
      </section>
    </>
  );
}
