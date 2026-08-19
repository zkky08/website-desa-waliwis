import Link from "next/link";
import { ArrowRight, Newspaper, Images, CalendarClock, Users, ExternalLink } from "lucide-react";
import { adminNavLinks } from "@/lib/adminNav";
import { getBerita } from "@/lib/db/berita";
import { getGaleri } from "@/lib/db/galeri";
import { getAgenda } from "@/lib/db/agenda";
import { getIdentitas, DEFAULT_IDENTITAS } from "@/lib/db/profil";
import { safe } from "@/lib/safe";

function isUpcoming(tanggal: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(tanggal) >= today;
}

export default async function AdminDashboardPage() {
  const sections = adminNavLinks.filter((l) => l.href !== "/admin");

  const [berita, galeri, agenda, identitas] = await Promise.all([
    safe(() => getBerita(), []),
    safe(() => getGaleri(), []),
    safe(() => getAgenda(), []),
    safe(() => getIdentitas(), null),
  ]);

  const stats = [
    {
      label: "Berita Diterbitkan",
      value: berita.length,
      icon: Newspaper,
      href: "/admin/berita",
    },
    {
      label: "Foto Galeri",
      value: galeri.length,
      icon: Images,
      href: "/admin/galeri",
    },
    {
      label: "Agenda Mendatang",
      value: agenda.filter((a) => isUpcoming(a.tanggal)).length,
      icon: CalendarClock,
      href: "/admin/agenda",
    },
    {
      label: "Jumlah Penduduk",
      value: (identitas ?? DEFAULT_IDENTITAS).jumlahPenduduk.toLocaleString("id-ID"),
      icon: Users,
      href: "/admin/data-desa",
    },
  ];

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 rounded-3xl bg-primary-950 p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-300">
            Panel Admin
          </p>
          <h1 className="font-display mt-1.5 text-2xl font-semibold text-white">
            Selamat datang kembali
          </h1>
          <p className="mt-1.5 text-sm text-primary-100/70">
            Pilih bagian yang ingin diperbarui. Perubahan langsung tampil di situs publik.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex flex-none items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
        >
          <ExternalLink className="h-4 w-4" />
          Lihat Situs Publik
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="group rounded-2xl border border-primary-100 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-primary-900/10"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
              <s.icon className="h-4.5 w-4.5" />
            </span>
            <p className="font-display mt-3 text-2xl font-semibold text-primary-950">{s.value}</p>
            <p className="mt-0.5 text-xs text-neutral-500">{s.label}</p>
          </Link>
        ))}
      </div>

      <h2 className="font-display mt-10 text-lg font-semibold text-primary-950">
        Kelola Konten
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="group flex items-center justify-between rounded-2xl border border-primary-100 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-primary-900/10"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
                <section.icon className="h-5 w-5" />
              </span>
              <span className="font-medium text-primary-950">{section.label}</span>
            </span>
            <ArrowRight className="h-4 w-4 text-neutral-300 transition-transform group-hover:translate-x-0.5 group-hover:text-primary-600" />
          </Link>
        ))}
      </div>
    </div>
  );
}
