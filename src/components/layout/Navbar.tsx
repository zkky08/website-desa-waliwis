"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ShieldCheck } from "lucide-react";
import clsx from "clsx";
import { navLinks, desktopNavGroups } from "@/lib/nav";
import Container from "../ui/Container";
import SearchPalette from "../search/SearchPalette";
import NavDropdown from "./NavDropdown";
import SiteLogo from "../ui/SiteLogo";
import type { Berita } from "@/lib/db/berita";

export default function Navbar({ berita, logoUrl }: { berita: Berita[]; logoUrl?: string | null }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "bg-white/90 backdrop-blur-md shadow-sm shadow-primary-950/5"
          : "bg-transparent"
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between sm:h-20">
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.location.assign("/");
            }}
            className="flex items-center gap-2.5 group"
          >
            <SiteLogo
              logoUrl={logoUrl}
              className="h-9 w-9 transition-transform group-hover:scale-105 sm:h-10 sm:w-10"
              iconClassName="h-5 w-5"
            />
            <span className="font-display leading-tight">
              <span className="block text-sm font-semibold text-primary-950 sm:text-base">
                Desa Waliwis
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-wider text-neutral-500 sm:text-xs">
                Kec. Mekar Baru
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {desktopNavGroups.map((item) => {
              if (item.children) {
                const active = item.children.some((c) => pathname.startsWith(c.href));
                return (
                  <NavDropdown key={item.label} label={item.label} items={item.children} active={active} />
                );
              }
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    active
                      ? "text-primary-800"
                      : "text-neutral-600 hover:text-primary-700"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-primary-100"
                      transition={{ type: "spring", duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <SearchPalette berita={berita} />

            <Link
              href="/admin/login"
              className="hidden items-center gap-1.5 rounded-full border border-primary-200 px-4 py-2 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50 sm:inline-flex"
            >
              <ShieldCheck className="h-4 w-4" />
              Admin
            </Link>

            <Link
              href="/admin/login"
              aria-label="Login Admin"
              title="Login Admin"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-primary-50 hover:text-primary-700 sm:hidden"
            >
              <ShieldCheck className="h-4.5 w-4.5" />
            </Link>

            <Link
              href="/kontak"
              className="hidden rounded-full bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-primary-700/30 transition-all hover:bg-primary-800 hover:shadow-md lg:inline-flex"
            >
              Hubungi Kami
            </Link>

            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-primary-900 hover:bg-primary-50 lg:hidden"
              aria-label="Buka menu"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-primary-100 bg-white lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => {
                const active =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={clsx(
                      "rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      active
                        ? "bg-primary-50 text-primary-800"
                        : "text-neutral-600 hover:bg-neutral-50"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
