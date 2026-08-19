import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink, Navigation } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/sections/ContactForm";
import GoogleMapEmbed from "@/components/ui/GoogleMapEmbed";
import { getKontak, DEFAULT_KONTAK } from "@/lib/db/kontak";
import { safe } from "@/lib/safe";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi Kantor Desa Waliwis untuk informasi, layanan, atau aspirasi warga.",
};

export default async function KontakPage() {
  const kontak = (await safe(() => getKontak(), null)) ?? DEFAULT_KONTAK;
  const mapQuery = encodeURIComponent(kontak.alamat);
  const mapOpenUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  const mapDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  const infoItems = [
    { icon: MapPin, label: "Alamat", value: kontak.alamat, href: undefined as string | undefined },
    { icon: Phone, label: "Telepon", value: kontak.telepon, href: `tel:${kontak.telepon.replace(/[^\d+]/g, "")}` },
    { icon: Mail, label: "Email", value: kontak.email, href: `mailto:${kontak.email}` },
    { icon: Clock, label: "Jam Layanan", value: kontak.jamLayanan, href: undefined },
  ];

  return (
    <>
      <PageHero
        eyebrow="Kontak"
        title="Hubungi Kantor Desa Waliwis"
        description="Sampaikan pertanyaan, aspirasi, atau kebutuhan layanan administrasi Anda kepada Pemerintah Desa Waliwis."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
            <div className="lg:col-span-2">
              <Reveal>
                <h2 className="font-display text-2xl font-semibold text-primary-950">
                  Informasi Kontak
                </h2>
                <div className="mt-6 space-y-4">
                  {infoItems.map((item) => (
                    <div key={item.label} className="flex items-start gap-4 rounded-2xl border border-primary-100 bg-white p-5">
                      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-primary-50 text-primary-700">
                        <item.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-0.5 block text-sm font-medium text-primary-950 transition-colors hover:text-primary-700"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-sm font-medium text-primary-950">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <a
                  href={waLink(kontak.teleponWa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 transition-colors hover:border-emerald-300 hover:bg-emerald-100"
                >
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                      Respon Cepat
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-emerald-900">
                      Chat via WhatsApp Kantor Desa
                    </p>
                  </div>
                </a>
              </Reveal>
            </div>

            <div className="lg:col-span-3">
              <Reveal delay={0.1}>
                <div className="rounded-3xl border border-primary-100 bg-white p-7 shadow-sm shadow-primary-950/5 sm:p-10">
                  <h2 className="font-display text-2xl font-semibold text-primary-950">
                    Kirim Pesan
                  </h2>
                  <p className="mt-2 text-sm text-neutral-600">
                    Isi formulir di bawah ini, pesan Anda akan dikirim langsung melalui email.
                  </p>
                  <div className="mt-7">
                    <ContactForm officeEmail={kontak.email} />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.15} className="mt-14">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-2xl font-semibold text-primary-950">
                  Lokasi Kantor Desa
                </h2>
                <p className="mt-1 text-sm text-neutral-600">
                  Geser dan perbesar peta untuk melihat lokasi lebih jelas, atau buka langsung di aplikasi Maps.
                </p>
              </div>
              <div className="flex flex-none flex-wrap gap-3">
                <a
                  href={mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary-800"
                >
                  <Navigation className="h-4 w-4" />
                  Dapatkan Rute
                </a>
                <a
                  href={mapOpenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-5 py-2.5 text-sm font-semibold text-primary-800 transition-colors hover:border-primary-400"
                >
                  <ExternalLink className="h-4 w-4" />
                  Buka di Google Maps
                </a>
              </div>
            </div>

            <div className="mt-6 h-[420px] overflow-hidden rounded-3xl border border-primary-100 shadow-sm shadow-primary-950/5">
              <GoogleMapEmbed address={kontak.alamat} />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
