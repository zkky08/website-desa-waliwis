import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import AgendaList from "@/components/sections/AgendaList";
import { getAgenda } from "@/lib/db/agenda";
import { safe } from "@/lib/safe";

export const metadata: Metadata = {
  title: "Agenda Kegiatan",
  description: "Jadwal kegiatan pemerintahan, sosial, kesehatan, dan ekonomi Desa Waliwis yang akan datang.",
};

export default async function AgendaPage() {
  const agenda = await safe(() => getAgenda(), []);

  return (
    <>
      <PageHero
        eyebrow="Agenda Kegiatan"
        title="Jadwal Kegiatan Desa Waliwis"
        description="Kegiatan resmi maupun sosial yang akan berlangsung di Desa Waliwis. Agenda yang sudah lewat otomatis tidak ditampilkan."
      />
      <section className="py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <AgendaList items={agenda} />
          </div>
        </Container>
      </section>
    </>
  );
}
