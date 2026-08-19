import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import FloatingActions from "@/components/ui/FloatingActions";
import { getBerita } from "@/lib/db/berita";
import { getKontak, DEFAULT_KONTAK } from "@/lib/db/kontak";
import { getIdentitas } from "@/lib/db/profil";
import { getPengumuman, DEFAULT_PENGUMUMAN } from "@/lib/db/pengumuman";
import { safe } from "@/lib/safe";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const berita = await safe(() => getBerita(), []);
  const kontak = (await safe(() => getKontak(), null)) ?? DEFAULT_KONTAK;
  const logoUrl = (await safe(() => getIdentitas(), null))?.logoUrl ?? null;
  const pengumuman = (await safe(() => getPengumuman(), null)) ?? DEFAULT_PENGUMUMAN;

  return (
    <>
      <AnnouncementBar pengumuman={pengumuman} />
      <Navbar berita={berita} logoUrl={logoUrl} />
      <main className="flex-1">{children}</main>
      <Footer kontak={kontak} logoUrl={logoUrl} />
      <FloatingActions teleponWa={kontak.teleponWa} />
    </>
  );
}
