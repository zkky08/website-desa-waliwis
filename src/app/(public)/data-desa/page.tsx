import type { Metadata } from "next";
import { Users, UserRound, Home, Vote } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import StatCard from "@/components/ui/StatCard";
import TableScrollHint from "@/components/ui/TableScrollHint";
import PendudukPerWilayahChart from "@/components/charts/PendudukPerWilayahChart";
import UsiaChart from "@/components/charts/UsiaChart";
import PendidikanChart from "@/components/charts/PendidikanChart";
import MataPencaharianChart from "@/components/charts/MataPencaharianChart";
import {
  getPendudukRingkasan,
  getPendudukPerRW,
  getPendudukPerRT,
  getPendudukPerUsia,
  getPendidikanPenduduk,
  getMataPencaharian,
  getAgama,
  getSosialPolitik,
  DEFAULT_PENDUDUK,
  DEFAULT_SOSIAL_POLITIK,
} from "@/lib/db/demografi";
import { safe } from "@/lib/safe";

export const metadata: Metadata = {
  title: "Data Desa",
  description:
    "Data kependudukan Desa Waliwis: sebaran per RW/RT, kelompok usia, tingkat pendidikan, mata pencaharian, dan data sosial.",
};

export default async function DataDesaPage() {
  const [
    pendudukValue,
    pendudukPerRW,
    pendudukPerRT,
    pendudukPerUsia,
    pendidikanPenduduk,
    mataPencaharian,
    agamaValue,
    sosialPolitikValue,
  ] = await Promise.all([
    safe(() => getPendudukRingkasan(), null),
    safe(() => getPendudukPerRW(), []),
    safe(() => getPendudukPerRT(), []),
    safe(() => getPendudukPerUsia(), []),
    safe(() => getPendidikanPenduduk(), []),
    safe(() => getMataPencaharian(), []),
    safe(() => getAgama(), null),
    safe(() => getSosialPolitik(), null),
  ]);
  const penduduk = pendudukValue ?? DEFAULT_PENDUDUK;
  const agama = agamaValue ?? [];
  const sosialPolitik = sosialPolitikValue ?? DEFAULT_SOSIAL_POLITIK;

  return (
    <>
      <PageHero
        eyebrow="Data & Statistik"
        title="Data Kependudukan Desa Waliwis"
        description="Rangkuman data kependudukan berdasarkan Profil Desa Waliwis tahun 2025, disajikan secara visual agar mudah dipahami."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <StatCard icon={Users} value={penduduk.total} label="Total Penduduk" />
            <StatCard icon={UserRound} value={penduduk.lakiLaki} label="Laki-laki" delay={0.08} />
            <StatCard icon={UserRound} value={penduduk.perempuan} label="Perempuan" delay={0.16} />
            <StatCard icon={Home} value={penduduk.jumlahKK} label="Kepala Keluarga" delay={0.24} />
          </div>

          {/* PER RW */}
          <div className="mt-16">
            <SectionHeading
              eyebrow="Sebaran Wilayah"
              title="Penduduk Berdasarkan RW"
              description="Distribusi penduduk laki-laki dan perempuan pada setiap Rukun Warga (RW)."
            />
            <Reveal delay={0.1}>
              <div className="mt-8 rounded-2xl border border-primary-100 bg-white p-4 sm:p-6">
                <PendudukPerWilayahChart data={pendudukPerRW} />
              </div>
            </Reveal>
          </div>

          {/* PER USIA */}
          <div className="mt-16">
            <SectionHeading
              eyebrow="Struktur Usia"
              title="Penduduk Berdasarkan Kelompok Umur"
            />
            <Reveal delay={0.1}>
              <div className="mt-8 rounded-2xl border border-primary-100 bg-white p-4 sm:p-6">
                <UsiaChart data={pendudukPerUsia} />
              </div>
            </Reveal>
          </div>

          {/* PENDIDIKAN & PEKERJAAN */}
          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Sumber Daya Manusia" title="Tingkat Pendidikan" />
              <Reveal delay={0.1}>
                <div className="mt-8 rounded-2xl border border-primary-100 bg-white p-4 sm:p-6">
                  <PendidikanChart data={pendidikanPenduduk} />
                </div>
              </Reveal>
            </div>
            <div>
              <SectionHeading eyebrow="Ekonomi Warga" title="Mata Pencaharian Pokok" />
              <Reveal delay={0.15}>
                <div className="mt-8 rounded-2xl border border-primary-100 bg-white p-4 sm:p-6">
                  <MataPencaharianChart data={mataPencaharian} />
                </div>
              </Reveal>
            </div>
          </div>

          {/* AGAMA & POLITIK */}
          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-primary-100 bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-primary-950">
                  Kehidupan Beragama
                </h3>
                <div className="mt-4 space-y-2.5">
                  {agama.map((a) => (
                    <div key={a.agama} className="flex items-center justify-between rounded-lg bg-primary-50/60 px-4 py-2.5 text-sm">
                      <span className="font-medium text-primary-900">{a.agama}</span>
                      <span className="text-neutral-600">{a.jumlah.toLocaleString("id-ID")} orang</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-neutral-500">
                  100% penduduk Desa Waliwis memeluk agama Islam, dengan kehidupan beragama yang
                  rukun dan penuh gotong royong.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-primary-100 bg-white p-6">
                <div className="flex items-center gap-2.5">
                  <Vote className="h-5 w-5 text-primary-700" />
                  <h3 className="font-display text-lg font-semibold text-primary-950">
                    Data Sosial Politik
                  </h3>
                </div>
                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between rounded-lg bg-primary-50/60 px-4 py-2.5 text-sm">
                    <span className="font-medium text-primary-900">Pemilih Pemula</span>
                    <span className="text-neutral-600">{sosialPolitik.pemilihPemula.toLocaleString("id-ID")} orang</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-primary-50/60 px-4 py-2.5 text-sm">
                    <span className="font-medium text-primary-900">Pemilih Non-Pemula</span>
                    <span className="text-neutral-600">{sosialPolitik.pemilihNonPemula.toLocaleString("id-ID")} orang</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-accent-50 px-4 py-2.5 text-sm">
                    <span className="font-semibold text-accent-800">Total Hak Pilih</span>
                    <span className="font-semibold text-accent-800">{sosialPolitik.totalPemilih.toLocaleString("id-ID")} orang</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* TABEL RT */}
          <div className="mt-16">
            <SectionHeading
              eyebrow="Data Rinci"
              title="Penduduk Berdasarkan RT"
              description="Rincian jumlah penduduk dan kepala keluarga pada 14 Rukun Tetangga di Desa Waliwis."
            />
            <TableScrollHint />
            <Reveal delay={0.1} className="mt-4 overflow-hidden rounded-2xl border border-primary-100 bg-white sm:mt-8">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="bg-primary-900 text-white">
                    <tr>
                      <th className="px-5 py-3.5 font-medium">RT</th>
                      <th className="px-5 py-3.5 font-medium">Laki-laki</th>
                      <th className="px-5 py-3.5 font-medium">Perempuan</th>
                      <th className="px-5 py-3.5 font-medium">Jumlah</th>
                      <th className="px-5 py-3.5 font-medium">KK</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendudukPerRT.map((rt, i) => (
                      <tr key={rt.rt} className={i % 2 === 0 ? "bg-white" : "bg-primary-50/50"}>
                        <td className="px-5 py-3 font-medium text-primary-900">{rt.rt}</td>
                        <td className="px-5 py-3 text-neutral-600">{rt.lakiLaki}</td>
                        <td className="px-5 py-3 text-neutral-600">{rt.perempuan}</td>
                        <td className="px-5 py-3 font-semibold text-primary-950">{rt.jumlah}</td>
                        <td className="px-5 py-3 text-neutral-600">{rt.kk}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
