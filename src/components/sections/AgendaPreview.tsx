import Link from "next/link";
import { ArrowUpRight, CalendarClock } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import AgendaList from "./AgendaList";
import { getAgenda } from "@/lib/db/agenda";
import { safe } from "@/lib/safe";

export default async function AgendaPreview() {
  const agenda = await safe(() => getAgenda(), []);

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Agenda"
            title="Kegiatan Desa Mendatang"
            description="Jadwal kegiatan pemerintahan, sosial, kesehatan, dan ekonomi terdekat di Desa Waliwis."
          />
          <Reveal delay={0.15}>
            <Link
              href="/agenda"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-5 py-2.5 text-sm font-semibold text-primary-800 transition-colors hover:border-primary-400"
            >
              <CalendarClock className="h-4 w-4" />
              Lihat Semua Agenda
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12">
          <AgendaList items={agenda} limit={3} />
        </div>
      </Container>
    </section>
  );
}
