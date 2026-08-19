"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, LogOut, ExternalLink } from "lucide-react";
import clsx from "clsx";
import { adminNavLinks } from "@/lib/adminNav";
import { logout } from "@/lib/actions/auth";
import SiteLogo from "@/components/ui/SiteLogo";

export default function AdminShell({
  email,
  logoUrl,
  children,
}: {
  email: string;
  logoUrl?: string | null;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  const NavList = (
    <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
      {adminNavLinks.map((link) => {
        const active = link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={clsx(
              "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-primary-700 text-white"
                : "text-primary-100/80 hover:bg-white/10 hover:text-white"
            )}
          >
            <link.icon className="h-4.5 w-4.5 flex-none" />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex flex-1 flex-col bg-neutral-50 lg:flex-row">
      {/* Mobile top bar */}
      <div className="flex items-center justify-between border-b border-primary-900/10 bg-primary-950 px-4 py-3 lg:hidden">
        <span className="flex items-center gap-2 text-white">
          <SiteLogo logoUrl={logoUrl} className="h-7 w-7" iconClassName="h-4 w-4" />
          <span className="font-display text-sm font-semibold">Admin Desa Waliwis</span>
        </span>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Buka menu admin"
          className="flex h-9 w-9 items-center justify-center rounded-full text-white hover:bg-white/10"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={clsx(
          "flex-col bg-primary-950 lg:flex lg:w-64 lg:flex-none",
          open ? "flex" : "hidden"
        )}
      >
        <div className="hidden items-center gap-2.5 px-5 py-6 lg:flex">
          <SiteLogo logoUrl={logoUrl} className="h-9 w-9" iconClassName="h-5 w-5" />
          <span className="font-display text-sm font-semibold leading-tight text-white">
            Admin
            <br />
            Desa Waliwis
          </span>
        </div>

        {NavList}

        <div className="border-t border-white/10 p-3">
          <p className="truncate px-3.5 py-1 text-xs text-primary-200/60">{email}</p>
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-primary-100/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="h-4.5 w-4.5 flex-none" />
            Lihat Situs Publik
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-red-300 transition-colors hover:bg-red-500/10"
            >
              <LogOut className="h-4.5 w-4.5 flex-none" />
              Keluar
            </button>
          </form>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-x-hidden p-5 sm:p-8">{children}</main>
    </div>
  );
}
