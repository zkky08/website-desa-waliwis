import type { Metadata } from "next";
import { Wheat, Store, Hammer, Users2, GraduationCap, HeartPulse, Building2, CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TableScrollHint from "@/components/ui/TableScrollHint";
import {
  getPotensiUnggulan,
  getFasilitasPendidikan,
  getFasilitasKesehatan,
  getDataKB,
  getProgramKesehatan,
  getFasilitasEkonomi,
  getFasilitasIbadah,
  DEFAULT_DATA_KB,
} from "@/lib/db/fasilitas";
import { safe } from "@/lib/safe";

export const metadata: Metadata = {
  title: "Potensi Desa",
  description:
    "Potensi ekonomi, fasilitas pendidikan, kesehatan, dan keagamaan yang dimiliki Desa Waliwis.",
};

const icons = [Wheat, Users2, Store, Hammer];

export default async function PotensiPage() {
  const [
    potensiUnggulanValue,
    fasilitasPendidikanValue,
    fasilitasKesehatanValue,
    dataKBValue,
    programKesehatanValue,
    fasilitasEkonomiValue,
    fasilitasIbadahValue,
  ] = await Promise.all([
    safe(() => getPotensiUnggulan(), null),
    safe(() => getFasilitasPendidikan(), null),
    safe(() => getFasilitasKesehatan(), null),
    safe(() => getDataKB(), null),
    safe(() => getProgramKesehatan(), null),
    safe(() => getFasilitasEkonomi(), null),
    safe(() => getFasilitasIbadah(), null),
  ]);
  const potensiUnggulan = potensiUnggulanValue ?? [];
  const fasilitasPendidikan = fasilitasPendidikanValue ?? [];
  const fasilitasKesehatan = fasilitasKesehatanValue ?? [];
  const dataKB = dataKBValue ?? DEFAULT_DATA_KB;
  const programKesehatan = programKesehatanValue ?? [];
  const fasilitasEkonomi = fasilitasEkonomiValue ?? [];
  const fasilitasIbadah = fasilitasIbadahValue ?? [];

  return (
    <>
      <PageHero
        eyebrow="Potensi Desa"
        title="Potensi & Fasilitas Desa Waliwis"
        description="Sektor ekonomi unggulan serta sarana pendidikan, kesehatan, dan keagamaan yang mendukung kehidupan masyarakat Desa Waliwis."
      />

      {/* POTENSI UNGGULAN */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Sektor Unggulan" title="Potensi Ekonomi Desa" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {potensiUnggulan.map((item, i) => {
              const Icon = icons[i % icons.length];
              return (
                <Reveal key={item.judul} delay={i * 0.08}>
                  <div className="group h-full rounded-2xl border border-primary-100 bg-white p-6 transition-all hover:-translate-y-1.5 hover:shadow-lg hover:shadow-primary-900/10">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-100 text-accent-700 transition-colors group-hover:bg-primary-700 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display mt-5 text-lg font-semibold text-primary-950">
                      {item.judul}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.deskripsi}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* FASILITAS EKONOMI */}
      <section className="bg-primary-50/60 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Sarana Perekonomian"
            title="Fasilitas Perdagangan Warga"
            description="Sarana usaha mikro yang tumbuh di tengah masyarakat Desa Waliwis."
          />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {fasilitasEkonomi.map((f, i) => (
              <Reveal key={f.nama} delay={i * 0.06}>
                <div className="rounded-2xl border border-primary-100 bg-white p-5 text-center">
                  <p className="font-display text-3xl font-semibold text-primary-950">{f.jumlah}</p>
                  <p className="mt-1 text-xs font-medium text-neutral-500">{f.nama}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* PENDIDIKAN */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="flex items-center gap-3">
            <GraduationCap className="h-6 w-6 text-primary-700" />
            <SectionHeading eyebrow="Sumber Daya Manusia" title="Fasilitas Pendidikan" />
          </div>
          <TableScrollHint />
          <Reveal delay={0.1} className="mt-4 overflow-hidden rounded-2xl border border-primary-100 bg-white sm:mt-8">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead className="bg-primary-900 text-white">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">Jenjang</th>
                    <th className="px-5 py-3.5 font-medium">Jumlah Sekolah</th>
                    <th className="px-5 py-3.5 font-medium">Murid</th>
                    <th className="px-5 py-3.5 font-medium">Guru</th>
                  </tr>
                </thead>
                <tbody>
                  {fasilitasPendidikan.map((f, i) => (
                    <tr key={f.nama} className={i % 2 === 0 ? "bg-white" : "bg-primary-50/50"}>
                      <td className="px-5 py-3 font-medium text-primary-900">{f.nama}</td>
                      <td className="px-5 py-3 text-neutral-600">{f.sekolah} Buah</td>
                      <td className="px-5 py-3 text-neutral-600">{f.murid} Orang</td>
                      <td className="px-5 py-3 text-neutral-600">{f.guru} Orang</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* KESEHATAN */}
      <section className="bg-primary-50/60 py-20 sm:py-28">
        <Container>
          <div className="flex items-center gap-3">
            <HeartPulse className="h-6 w-6 text-primary-700" />
            <SectionHeading eyebrow="Kesejahteraan Warga" title="Fasilitas & Program Kesehatan" />
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-primary-100 bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-primary-950">Sarana Kesehatan</h3>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {fasilitasKesehatan.map((f) => (
                    <div key={f.nama} className="rounded-xl bg-primary-50/70 p-4">
                      <p className="font-display text-2xl font-semibold text-primary-950">{f.jumlah}</p>
                      <p className="text-xs text-neutral-500">{f.nama}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 border-t border-primary-100 pt-5">
                  <p className="text-sm font-semibold text-primary-900">Keluarga Berencana (KB)</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {dataKB.rincian.filter((r) => r.jumlah > 0).map((r) => (
                      <span key={r.metode} className="rounded-full bg-accent-50 px-3 py-1.5 text-xs font-medium text-accent-800">
                        {r.metode}: {r.jumlah}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-neutral-500">
                    {dataKB.akseptorKB} dari {dataKB.pasanganUsiaSubur} Pasangan Usia Subur aktif mengikuti program KB.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-primary-100 bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-primary-950">Program Kesehatan Berjalan</h3>
                <ul className="mt-4 space-y-3">
                  {programKesehatan.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-primary-600" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* KEAGAMAAN */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="flex items-center gap-3">
            <Building2 className="h-6 w-6 text-primary-700" />
            <SectionHeading eyebrow="Sarana Ibadah" title="Fasilitas Keagamaan" />
          </div>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {fasilitasIbadah.map((f, i) => (
              <Reveal key={f.nama} delay={i * 0.08}>
                <div className="rounded-2xl border border-primary-100 bg-white p-6 text-center">
                  <p className="font-display text-3xl font-semibold text-primary-950">{f.jumlah}</p>
                  <p className="mt-1 text-sm font-medium text-neutral-500">{f.nama}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
