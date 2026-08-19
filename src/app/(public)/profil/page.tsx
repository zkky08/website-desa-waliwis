import type { Metadata } from "next";
import { BookOpen, Compass, Target, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import {
  getSejarah,
  getGeografis,
  getVisiMisi,
  getIdentitas,
  DEFAULT_SEJARAH,
  DEFAULT_GEOGRAFIS,
  DEFAULT_VISI_MISI,
  DEFAULT_IDENTITAS,
} from "@/lib/db/profil";
import { safe } from "@/lib/safe";

export const metadata: Metadata = {
  title: "Profil Desa",
  description:
    "Sejarah, asal-usul nama, visi misi, serta letak geografis Desa Waliwis, Kecamatan Mekar Baru, Kabupaten Tangerang.",
};

const sections = [
  { href: "#sejarah", label: "Sejarah", icon: BookOpen },
  { href: "#visi-misi", label: "Visi & Misi", icon: Target },
  { href: "#geografis", label: "Geografis", icon: Compass },
];

export default async function ProfilPage() {
  const [sejarahValue, geografisValue, visiMisiValue, identitasValue] = await Promise.all([
    safe(() => getSejarah(), null),
    safe(() => getGeografis(), null),
    safe(() => getVisiMisi(), null),
    safe(() => getIdentitas(), null),
  ]);
  const sejarah = sejarahValue ?? DEFAULT_SEJARAH;
  const geografis = geografisValue ?? DEFAULT_GEOGRAFIS;
  const visiMisi = visiMisiValue ?? DEFAULT_VISI_MISI;
  const identitas = identitasValue ?? DEFAULT_IDENTITAS;

  return (
    <>
      <PageHero
        eyebrow="Profil Desa"
        title="Mengenal Lebih Dekat Desa Waliwis"
        description="Sejarah panjang, visi pembangunan, dan kondisi geografis yang membentuk identitas Desa Waliwis hingga hari ini."
      >
        <div className="flex flex-wrap gap-3">
          {sections.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/10"
            >
              <s.icon className="h-4 w-4 text-accent-300" />
              {s.label}
            </a>
          ))}
        </div>
      </PageHero>

      {/* SEJARAH */}
      <section id="sejarah" className="scroll-mt-24 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Asal Usul"
            title="Sejarah Desa Waliwis"
            description={sejarah.asalNama}
          />
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            <div className="space-y-5 lg:col-span-2">
              {sejarah.narasi.map((p, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p className="text-sm leading-relaxed text-neutral-700 sm:text-base">{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <div className="rounded-2xl border border-primary-100 bg-primary-50/60 p-6">
                <h3 className="font-display text-lg font-semibold text-primary-950">
                  Kampung di Desa Waliwis
                </h3>
                <p className="mt-2 text-sm text-neutral-600">
                  Wilayah desa terdiri dari {identitas.jumlahKampung} kampung yang masing-masing
                  memiliki identitas historisnya sendiri.
                </p>
                <ul className="mt-4 space-y-2">
                  {geografis.kampung.map((k) => (
                    <li
                      key={k}
                      className="flex items-center gap-2.5 rounded-lg bg-white px-3.5 py-2.5 text-sm font-medium text-primary-900 shadow-sm"
                    >
                      <MapPin className="h-3.5 w-3.5 flex-none text-accent-600" />
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* VISI MISI */}
      <section id="visi-misi" className="scroll-mt-24 bg-primary-50/60 py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Arah Pembangunan" title="Visi & Misi Desa" align="center" />
          <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl">
            <div className="rounded-2xl border border-primary-100 bg-white p-8 text-center shadow-sm">
              <span className="font-display text-5xl text-accent-400">&ldquo;</span>
              <p className="font-display -mt-4 text-xl font-medium italic leading-relaxed text-primary-950 sm:text-2xl">
                {visiMisi.visi}
              </p>
            </div>
          </Reveal>

          <div className="mx-auto mt-10 max-w-3xl">
            <h3 className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-primary-700">
              Misi
            </h3>
            <div className="mt-6 space-y-4">
              {visiMisi.misi.map((m, i) => (
                <Reveal key={i} delay={i * 0.07}>
                  <div className="flex items-start gap-4 rounded-xl border border-primary-100 bg-white p-5">
                    <span className="font-display flex h-8 w-8 flex-none items-center justify-center rounded-full bg-primary-700 text-sm font-semibold text-white">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-neutral-700 sm:text-base">{m}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* GEOGRAFIS */}
      <section id="geografis" className="scroll-mt-24 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Letak & Kondisi Alam"
            title="Geografis Desa Waliwis"
            description={geografis.letak}
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-primary-100 bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-primary-950">
                  Batas Wilayah
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {geografis.batasWilayah.map((b) => (
                    <div key={b.arah} className="rounded-xl bg-primary-50/70 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary-600">
                        {b.arah}
                      </p>
                      <p className="mt-1 text-sm font-medium text-primary-950">{b.desa}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-primary-100 bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-primary-950">
                  Iklim & Jarak Tempuh
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{geografis.iklim}</p>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-primary-50/70 p-3">
                    <p className="font-display text-xl font-semibold text-primary-950">
                      {identitas.jarakKecamatanKm} km
                    </p>
                    <p className="text-[11px] text-neutral-500">ke Kecamatan</p>
                  </div>
                  <div className="rounded-xl bg-primary-50/70 p-3">
                    <p className="font-display text-xl font-semibold text-primary-950">
                      {identitas.jarakKabupatenKm} km
                    </p>
                    <p className="text-[11px] text-neutral-500">ke Kabupaten</p>
                  </div>
                  <div className="rounded-xl bg-primary-50/70 p-3">
                    <p className="font-display text-xl font-semibold text-primary-950">
                      {identitas.jarakProvinsiKm} km
                    </p>
                    <p className="text-[11px] text-neutral-500">ke Provinsi</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="mt-6">
            <div className="rounded-2xl border border-primary-100 bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-primary-950">
                Penggunaan Lahan ({identitas.luasWilayahHa} Ha)
              </h3>
              <div className="mt-5 space-y-3">
                {geografis.penggunaanLahan.map((l) => {
                  const pct = Math.min(100, (l.luasHa / identitas.luasWilayahHa) * 100);
                  return (
                    <div key={l.jenis}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-neutral-700">{l.jenis}</span>
                        <span className="text-neutral-500">{l.luasHa} Ha</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-primary-50">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-primary-700"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
