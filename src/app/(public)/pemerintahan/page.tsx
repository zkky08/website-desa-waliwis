import type { Metadata } from "next";
import { Landmark, ScrollText, Wallet, UserRound, Quote } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TableScrollHint from "@/components/ui/TableScrollHint";
import {
  getRiwayatKepalaDesa,
  getKepalaDesaAktif,
  getStrukturOrganisasi,
  getSumberPembangunan,
  DEFAULT_STRUKTUR_ORGANISASI,
} from "@/lib/db/pemerintahan";
import { safe } from "@/lib/safe";

export const metadata: Metadata = {
  title: "Pemerintahan Desa",
  description:
    "Struktur organisasi pemerintahan dan riwayat kepemimpinan Kepala Desa Waliwis dari masa ke masa.",
};

export default async function PemerintahanPage() {
  const [riwayatKepalaDesa, kepalaDesaAktif, strukturOrganisasiValue, sumberPembangunanValue] =
    await Promise.all([
      safe(() => getRiwayatKepalaDesa(), []),
      safe(() => getKepalaDesaAktif(), null),
      safe(() => getStrukturOrganisasi(), null),
      safe(() => getSumberPembangunan(), null),
    ]);
  const strukturOrganisasi = strukturOrganisasiValue ?? DEFAULT_STRUKTUR_ORGANISASI;
  const sumberPembangunan = sumberPembangunanValue ?? [];
  const kaur = strukturOrganisasi.jabatan.filter((j) => j.level === 2);
  const kasiSekdes = strukturOrganisasi.jabatan.filter((j) => j.level === 1);

  return (
    <>
      <PageHero
        eyebrow="Pemerintahan Desa"
        title="Struktur & Riwayat Kepemimpinan"
        description="Tata kelola pemerintahan Desa Waliwis dijalankan berdasarkan struktur organisasi resmi, didukung oleh sejarah panjang kepemimpinan sejak tahun 1934."
      />

      {/* KEPALA DESA AKTIF */}
      {kepalaDesaAktif && (
        <section className="relative -mt-12 pb-4 sm:-mt-16">
          <Container>
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-primary-100 bg-white shadow-xl shadow-primary-950/10">
                <div className="grid sm:grid-cols-[260px_1fr] sm:items-stretch">
                  <div className="relative aspect-[4/5] w-full sm:aspect-auto">
                    {kepalaDesaAktif.fotoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={kepalaDesaAktif.fotoUrl}
                        alt={kepalaDesaAktif.nama}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary-700 to-primary-950 text-white/30">
                        <UserRound className="h-20 w-20" />
                      </div>
                    )}
                  </div>

                  <div className="relative flex flex-col justify-center gap-4 p-8 sm:p-10">
                    <Quote
                      className="pointer-events-none absolute right-6 top-6 h-14 w-14 text-primary-50 sm:right-10 sm:top-8"
                      aria-hidden
                    />
                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
                      Kepala Desa Aktif
                    </span>
                    <div className="relative">
                      <h2 className="font-display text-2xl font-semibold text-primary-950 sm:text-3xl">
                        {kepalaDesaAktif.nama}
                      </h2>
                      <p className="mt-1.5 text-sm font-medium text-primary-700">
                        {kepalaDesaAktif.jabatan} Waliwis &middot; Periode {kepalaDesaAktif.periode}
                      </p>
                    </div>
                    <p className="max-w-lg text-sm leading-relaxed text-neutral-600">
                      Memimpin penyelenggaraan pemerintahan, pembangunan, dan pelayanan masyarakat
                      Desa Waliwis sesuai amanah yang diberikan warga.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* STRUKTUR ORGANISASI */}
      <section className={kepalaDesaAktif ? "pb-20 pt-4 sm:pb-28" : "py-20 sm:py-28"}>
        <Container>
          <SectionHeading
            eyebrow="Struktur Organisasi"
            title="Susunan Pemerintah Desa"
            description={strukturOrganisasi.dasarHukum}
          />

          <div className="mt-14 flex flex-col items-center gap-6">
            <Reveal>
              <div className="rounded-2xl bg-primary-800 px-8 py-4 text-center text-white shadow-lg shadow-primary-900/20">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-300">
                  Pimpinan
                </p>
                <p className="font-display text-lg font-semibold">Kepala Desa</p>
                {kepalaDesaAktif && (
                  <p className="mt-0.5 text-xs text-primary-100/80">{kepalaDesaAktif.nama}</p>
                )}
              </div>
            </Reveal>

            <div className="h-8 w-px bg-primary-200" aria-hidden />

            <div className="grid w-full max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
              {kasiSekdes.map((j, i) => (
                <Reveal key={j.nama} delay={i * 0.08}>
                  <div className="flex h-full flex-col items-center justify-center rounded-xl border border-primary-200 bg-primary-50 px-4 py-5 text-center">
                    <p className="font-display text-sm font-semibold text-primary-950">
                      {j.nama}
                    </p>
                    {j.pejabat && (
                      <p className="mt-1 text-xs text-neutral-500">{j.pejabat}</p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="h-8 w-px bg-primary-200" aria-hidden />
            <p className="-mt-2 text-xs font-medium uppercase tracking-wider text-neutral-400">
              Dibawahi Sekretaris Desa
            </p>

            <div className="grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
              {kaur.map((j, i) => (
                <Reveal key={j.nama} delay={i * 0.08}>
                  <div className="flex h-full flex-col items-center justify-center rounded-xl border border-accent-200 bg-accent-50 px-4 py-5 text-center">
                    <p className="font-display text-sm font-semibold text-accent-800">{j.nama}</p>
                    {j.pejabat && (
                      <p className="mt-1 text-xs text-accent-700/70">{j.pejabat}</p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.15}>
            <div className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-primary-100 bg-white p-5 text-center">
                <Landmark className="mx-auto h-6 w-6 text-primary-700" />
                <p className="font-display mt-2 text-2xl font-semibold text-primary-950">
                  {strukturOrganisasi.wilayah.rw}
                </p>
                <p className="text-xs text-neutral-500">Rukun Warga (RW)</p>
              </div>
              <div className="rounded-2xl border border-primary-100 bg-white p-5 text-center">
                <Landmark className="mx-auto h-6 w-6 text-primary-700" />
                <p className="font-display mt-2 text-2xl font-semibold text-primary-950">
                  {strukturOrganisasi.wilayah.rt}
                </p>
                <p className="text-xs text-neutral-500">Rukun Tetangga (RT)</p>
              </div>
              <div className="rounded-2xl border border-primary-100 bg-white p-5 text-center">
                <ScrollText className="mx-auto h-6 w-6 text-primary-700" />
                <p className="font-display mt-2 text-2xl font-semibold text-primary-950">2004</p>
                <p className="text-xs text-neutral-500">SK Struktur Organisasi</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* RIWAYAT KEPALA DESA */}
      <section className="bg-primary-50/60 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Sejarah Kepemimpinan"
            title="Daftar Kepala Desa Waliwis"
            description={
              kepalaDesaAktif
                ? "Tercatat sejak tahun 1934 hingga data terakhir pada profil desa ini."
                : "Tercatat sejak tahun 1934 hingga data terakhir pada profil desa ini. Untuk informasi Kepala Desa yang menjabat saat ini, silakan hubungi Kantor Desa."
            }
          />
          <TableScrollHint />
          <Reveal delay={0.1} className="mt-4 overflow-hidden rounded-2xl border border-primary-100 bg-white sm:mt-10">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-primary-900 text-white">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">No</th>
                    <th className="px-5 py-3.5 font-medium">Periode</th>
                    <th className="px-5 py-3.5 font-medium">Nama</th>
                    <th className="px-5 py-3.5 font-medium">Jabatan</th>
                    <th className="px-5 py-3.5 font-medium">Keterangan</th>
                  </tr>
                </thead>
                <tbody>
                  {riwayatKepalaDesa.map((k, i) => (
                    <tr
                      key={k.id}
                      className={k.sedangMenjabat ? "bg-accent-50" : i % 2 === 0 ? "bg-white" : "bg-primary-50/50"}
                    >
                      <td className="px-5 py-3.5 text-neutral-500">{k.no}</td>
                      <td className="px-5 py-3.5 font-medium text-primary-900">{k.periode}</td>
                      <td className="px-5 py-3.5 font-semibold text-primary-950">
                        <span className="flex items-center gap-2">
                          {k.nama}
                          {k.sedangMenjabat && (
                            <span className="rounded-full bg-accent-500 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                              Aktif
                            </span>
                          )}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-neutral-600">{k.jabatan}</td>
                      <td className="px-5 py-3.5 text-neutral-500">{k.keterangan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 rounded-2xl border border-primary-100 bg-white p-6">
              <div className="flex items-center gap-3">
                <Wallet className="h-5 w-5 text-primary-700" />
                <h3 className="font-display text-lg font-semibold text-primary-950">
                  Sumber Pembangunan Desa
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {sumberPembangunan.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-800"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                Berdasarkan perencanaan pembangunan partisipatif yang tertuang dalam Musyawarah
                Perencanaan Pembangunan Desa (Musrenbangdes).
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
