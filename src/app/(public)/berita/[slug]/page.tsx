import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import BeritaCard from "@/components/ui/BeritaCard";
import { getBerita, getBeritaBySlug } from "@/lib/db/berita";

export async function generateStaticParams() {
  try {
    const berita = await getBerita();
    return berita.map((item) => ({ slug: item.slug }));
  } catch {
    // Supabase belum terhubung saat build (mis. env var belum diisi) — jangan
    // gagalkan build, cukup render halaman ini secara dinamis saat diakses.
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getBeritaBySlug(slug);
  if (!item) return {};
  return { title: item.judul, description: item.ringkasan };
}

function formatTanggal(tanggal: string) {
  return new Date(tanggal).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getBeritaBySlug(slug);
  if (!item) notFound();

  const berita = await getBerita();
  const lainnya = berita.filter((b) => b.slug !== slug).slice(0, 3);

  return (
    <>
      <div className={clsx("relative flex h-64 items-end bg-gradient-to-br sm:h-80", item.gambarWarna)}>
        {item.gambarUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.gambarUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-black/10" />
        <Container className="relative pb-10">
          <Reveal>
            <Link
              href="/berita"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Berita
            </Link>
            <div className="mt-4 flex items-center gap-4 text-xs font-medium text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5" />
                {item.kategori}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {formatTanggal(item.tanggal)}
              </span>
            </div>
            <h1 className="font-display mt-3 max-w-3xl text-3xl font-semibold text-white sm:text-4xl">
              {item.judul}
            </h1>
          </Reveal>
        </Container>
      </div>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-5">
            {item.konten.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className="text-sm leading-relaxed text-neutral-700 sm:text-base">{p}</p>
              </Reveal>
            ))}
          </div>

          {lainnya.length > 0 && (
            <div className="mx-auto mt-20 max-w-5xl">
              <h2 className="font-display text-xl font-semibold text-primary-950">
                Berita Lainnya
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {lainnya.map((b, i) => (
                  <BeritaCard key={b.slug} item={b} delay={i * 0.08} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
