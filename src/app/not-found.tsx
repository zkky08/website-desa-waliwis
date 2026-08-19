import Link from "next/link";
import { Home, SearchX } from "lucide-react";
import SiteLogo from "@/components/ui/SiteLogo";
import { getIdentitas } from "@/lib/db/profil";
import { safe } from "@/lib/safe";

export default async function NotFound() {
  const logoUrl = (await safe(() => getIdentitas(), null))?.logoUrl ?? null;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-primary-950 px-5 text-center">
      <SiteLogo logoUrl={logoUrl} className="h-14 w-14" iconClassName="h-7 w-7" />
      <span className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-300">
        <SearchX className="h-4 w-4" />
        404
      </span>
      <h1 className="font-display mt-3 max-w-md text-3xl font-semibold text-white sm:text-4xl">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-100/70">
        Halaman yang Anda cari mungkin sudah dipindahkan, dihapus, atau alamatnya salah ketik.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary-700 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-800"
      >
        <Home className="h-4 w-4" />
        Kembali ke Beranda
      </Link>
    </div>
  );
}
