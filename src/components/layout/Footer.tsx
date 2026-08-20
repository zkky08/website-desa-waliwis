import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import Container from "../ui/Container";
import SiteLogo from "../ui/SiteLogo";
import { navLinks } from "@/lib/nav";
import type { Kontak } from "@/lib/db/kontak";

export default function Footer({ kontak, logoUrl }: { kontak: Kontak; logoUrl?: string | null }) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-primary-950 text-primary-100">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <SiteLogo logoUrl={logoUrl} className="h-10 w-10" iconClassName="h-5 w-5" />
              <span className="font-display text-lg font-semibold text-white">
                Desa Waliwis
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-200/80">
              Situs resmi Pemerintah Desa Waliwis, Kecamatan Mekar Baru, Kabupaten
              Tangerang, Provinsi Banten. Dibangun untuk mendekatkan informasi dan
              pelayanan kepada seluruh warga.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-200/80">
              {navLinks.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Halaman Lain
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-200/80">
              {navLinks.slice(5).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Kontak Kantor Desa
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-200/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-accent-400" />
                <span>{kontak.alamat}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 flex-none text-accent-400" />
                <a href={`tel:${kontak.telepon.replace(/[^\d+]/g, "")}`} className="transition-colors hover:text-white">
                  {kontak.telepon}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-none text-accent-400" />
                <a href={`mailto:${kontak.email}`} className="transition-colors hover:text-white">
                  {kontak.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 flex-none text-accent-400" />
                <span>{kontak.jamLayanan}</span>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-primary-300/70 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-start">
            <p>© {year} Pemerintah Desa Waliwis. Seluruh hak cipta dilindungi.</p>
            <Link
              href="/admin/login"
              className="flex items-center gap-1.5 text-primary-300/70 transition-colors hover:text-white"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Login Admin
            </Link>
          </div>
          <p>Dibangun untuk Program Kerja KKM 98 Universitas Bina Bangsa 2026</p>
        </Container>
      </div>
    </footer>
  );
}
