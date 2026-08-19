import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import BeritaExplorer from "@/components/sections/BeritaExplorer";
import { getBerita } from "@/lib/db/berita";
import { safe } from "@/lib/safe";

export const metadata: Metadata = {
  title: "Berita & Kegiatan",
  description: "Kumpulan berita dan kegiatan terbaru dari Desa Waliwis.",
};

export default async function BeritaPage() {
  const berita = await safe(() => getBerita(), []);
  const sorted = [...berita].sort((a, b) => (a.tanggal < b.tanggal ? 1 : -1));

  return (
    <>
      <PageHero
        eyebrow="Berita & Kegiatan"
        title="Kabar Terbaru Desa Waliwis"
        description="Informasi seputar kegiatan pemerintahan, kesehatan, ekonomi, dan sosial masyarakat Desa Waliwis."
      />
      <section className="py-20 sm:py-28">
        <Container>
          <BeritaExplorer items={sorted} />
        </Container>
      </section>
    </>
  );
}
