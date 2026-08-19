import Link from "next/link";
import { ArrowUpRight, Bird } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { getSejarah, DEFAULT_SEJARAH } from "@/lib/db/profil";
import { safe } from "@/lib/safe";

export default async function TentangDesa() {
  const sejarah = (await safe(() => getSejarah(), null)) ?? DEFAULT_SEJARAH;

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <div className="relative">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 shadow-xl shadow-primary-900/20">
                <div className="flex h-full flex-col items-center justify-center gap-4 p-10 text-center text-primary-50">
                  <Bird className="h-16 w-16 text-accent-300" />
                  <p className="font-display text-2xl italic leading-snug text-white">
                    &ldquo;Waliwis&rdquo; — dari burung belibis yang dahulu
                    beterbangan di atas kerbau-kerbau penduduk
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-accent-500 px-6 py-4 shadow-lg sm:block">
                <p className="font-display text-2xl font-bold text-primary-950">1934</p>
                <p className="text-xs font-medium text-primary-900">Awal kepemimpinan desa</p>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Tentang Desa Kami"
              title="Sejarah dan Asal-Usul Nama Waliwis"
              description={sejarah.ringkasan}
            />
            <Reveal delay={0.1}>
              <p className="mt-6 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {sejarah.narasi[0]}
              </p>
              <Link
                href="/profil"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary-950 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-800"
              >
                Baca Sejarah Lengkap
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
